"""Device operations: create, update and delete for the three kinds, and the
discovery write.

Typed entry points over private helpers, so the sequencing that a delete
needs -- close the device's own plug history and each of its sockets' before
the row goes -- exists once, whatever the kind.

A device given to an operation of another kind is treated as not found, with
the same message: `WrongKindError` for an id that names a different kind,
`NotFoundError` for one that names nothing. A delete or unplug of the wrong
kind is a no-op, as one of a missing id is.
"""

import sqlite3
from typing import assert_never

from ...domain.appliance_capacity import check_appliance_socket_count, plan_appliance_resize
from ...domain.appliance_mirrors import appliance_label
from ...domain.device_switch import NoSwitchError
from ...domain.discovery import ProposedCo
from ...domain.identifiers import (
    ApplianceId,
    ApplianceTypeId,
    CoId,
    DeviceId,
    HaAreaId,
    SocketId,
    Timestamp,
    UoId,
)
from ...domain.models import ApplianceType, Device, DeviceType, Socket
from ...domain.new_ids import (
    DUMB_SOCKETS_PER_NEW_UO,
    mint_appliance_id,
    mint_uo_id,
    new_appliance_socket,
    new_dumb_socket,
    next_dumb_socket,
)
from ...domain.uo_capacity import check_count, plan_resize
from ...entity_slug import appliance_id_part, device_switch_entity_id
from ..sql import appliance_types as appliance_types_sql
from ..sql import devices as devices_sql
from ..sql import plug_log as plug_log_sql
from ..sql import sockets as sockets_sql
from ..sql import transaction
from .errors import DuplicateError, NotFoundError, WrongKindError


def _require(
    conn: sqlite3.Connection, device_id: DeviceId, *, device_type: DeviceType, message: str
) -> Device:
    """The device, if it exists and is of `device_type`; otherwise the
    not-found error carrying `message`."""
    device = devices_sql.get(conn, device_id)
    if device is None:
        raise NotFoundError(message)
    if device.device_type is not device_type:
        raise WrongKindError(message)
    return device


def _require_appliance_type(
    conn: sqlite3.Connection, appliance_type_id: ApplianceTypeId
) -> ApplianceType:
    """Return the Appliance Type row for `appliance_type_id`, else raise `NotFoundError`."""
    appliance_type = appliance_types_sql.get(conn, appliance_type_id)
    if appliance_type is None:
        raise NotFoundError("That Appliance Type no longer exists.")
    return appliance_type


def _reread_committed(conn: sqlite3.Connection, device_id: DeviceId) -> Device:
    """Re-read a device row after COMMIT so the returned row reflects committed state."""
    updated = devices_sql.get(conn, device_id)
    assert updated is not None  # just wrote this row
    return updated


def _delete(
    conn: sqlite3.Connection, device_id: DeviceId, *, device_type: DeviceType, now: Timestamp
) -> None:
    """Delete a device of `device_type`, if there is one; otherwise do
    nothing.

    The cascade removes the device's sockets and sets to `NULL` the plug of
    anything plugged into them, but a cascade never touches a log table, so
    the open rows -- the device's own stay in a socket, and every stay in
    one of its sockets -- are closed first.
    """
    device = devices_sql.get(conn, device_id)
    if device is None or device.device_type is not device_type:
        return
    plug_log_sql.close_for_device(conn, device_id=device_id, now=now)
    for socket in sockets_sql.list_for_device(conn, device_id=device_id):
        plug_log_sql.close_for_socket(conn, socket_id=socket.socket_id, now=now)
    devices_sql.delete(conn, device_id)


def create_uo(
    conn: sqlite3.Connection,
    *,
    name: str,
    ha_area_id: HaAreaId | None,
    location_note: str | None,
    now: Timestamp,
) -> Device:
    """Create an Unmanaged Outlet with its starting dumb sockets, in one
    transaction. The id is app-generated, since there is no HA registry id
    to draw from."""
    uo = Device(
        device_id=mint_uo_id(),
        device_name=name,
        device_type=DeviceType.UO,
        has_plug=False,
        appliance_type_id=None,
        description=None,
        ha_area_id=ha_area_id,
        location_note=location_note,
        all_on_off_entity_registry_id=None,
        plugged_into_socket_id=None,
        created_at=now,
        updated_at=now,
    )
    with transaction.immediate(conn):
        try:
            devices_sql.insert(conn, uo)
        except sqlite3.IntegrityError as err:
            raise DuplicateError(f"A Wall Socket named {name!r} already exists") from err
        for position in range(1, DUMB_SOCKETS_PER_NEW_UO + 1):
            sockets_sql.insert(conn, new_dumb_socket(device_id=uo.device_id, position=position))
    return uo


def update_uo(
    conn: sqlite3.Connection,
    *,
    uo_id: UoId,
    name: str,
    ha_area_id: HaAreaId | None,
    location_note: str | None,
    socket_count: int,
    now: Timestamp,
) -> Device:
    """Update an Unmanaged Outlet's editable fields and its socket count, in one
    transaction, so a refused count leaves the name as it was. Raises
    `NotFoundError` if `uo_id` is not an Unmanaged Outlet -- this is an
    edit of a specific existing row, not an idempotent unlink -- and
    `SocketCountError` for a count below one or below the plugs in use.

    Raising adds sockets and lowering removes free ones only, so a plug is
    never dropped; the count is checked against the stored sockets.
    """
    with transaction.immediate(conn):
        uo = _require(
            conn,
            uo_id,
            device_type=DeviceType.UO,
            message="That Wall Socket no longer exists.",
        )
        sockets = sockets_sql.list_for_device(conn, device_id=uo_id)
        occupied = devices_sql.list_occupied_socket_ids(conn)
        check_count(
            name=uo.device_name,
            requested=socket_count,
            in_use=sum(1 for socket in sockets if socket.socket_id in occupied),
        )
        resize = plan_resize(
            sockets=[(socket.socket_id, socket.socket_id in occupied) for socket in sockets],
            requested=socket_count,
        )
        for socket_id in resize.remove:
            sockets_sql.delete(conn, socket_id)
        for _ in range(resize.add):
            grown = next_dumb_socket(device_id=uo_id, sockets=sockets)
            sockets_sql.insert(conn, grown)
            sockets = [*sockets, grown]
        try:
            devices_sql.update_name_and_location(
                conn,
                device_id=uo_id,
                name=name,
                ha_area_id=ha_area_id,
                location_note=location_note,
                now=now,
            )
        except sqlite3.IntegrityError as err:
            raise DuplicateError(f"A Wall Socket named {name!r} already exists") from err

    # Deliberately re-read *after* COMMIT, not inside the block: the
    # returned row should reflect committed state.
    return _reread_committed(conn, uo_id)


def delete_uo(conn: sqlite3.Connection, uo_id: UoId, *, now: Timestamp) -> None:
    """Delete an Unmanaged Outlet, closing the open history row of every device
    plugged into one of its sockets first. A no-op for an id that is not a
    Unmanaged Outlet."""
    with transaction.immediate(conn):
        _delete(conn, uo_id, device_type=DeviceType.UO, now=now)


def _clash_key(*, device_type: DeviceType, name: str, appliance_type: str | None) -> str:
    """What two devices of one kind would both be given by HA, so cannot
    both have: an Appliance's entity ids all begin with `ob_<label>`; a
    PCO's switch has one entity id."""
    match device_type:
        case DeviceType.APPLIANCE:
            return appliance_id_part(appliance_label(name=name, appliance_type=appliance_type))
        case DeviceType.CO:
            return device_switch_entity_id(name=name)
        case DeviceType.UO:
            raise NoSwitchError("A Wall Socket has no plug, so no switch")
        case _:
            assert_never(device_type)


def _reject_switch_slug_clash(
    conn: sqlite3.Connection,
    *,
    device_type: DeviceType,
    name: str,
    appliance_type: str | None,
    exclude: DeviceId | None,
) -> None:
    """Two devices of one kind whose names slugify to the same entity id(s)
    can't both get them (#337). The (name, type) unique index can't see
    this: the slug ignores punctuation, so "Lamp!" and "Lamp" clash despite
    being distinct there. An Appliance's label includes its type, so two
    Appliances of different types may share a name. An Appliance's entity
    ids (`ob_<label>_<facility>`) never meet a PCO's (`<alias>_plug`), so each
    kind is compared with its own."""
    key = _clash_key(device_type=device_type, name=name, appliance_type=appliance_type)
    type_names = (
        {t.appliance_type_id: t.name for t in appliance_types_sql.list_all(conn)}
        if device_type is DeviceType.APPLIANCE
        else {}
    )
    for other in devices_sql.list_of_type(conn, device_type=device_type):
        if other.device_id == exclude or not other.has_plug:
            continue
        other_type_name = (
            type_names.get(other.appliance_type_id) if other.appliance_type_id is not None else None
        )
        other_key = _clash_key(
            device_type=device_type,
            name=other.device_name,
            appliance_type=other_type_name,
        )
        if other_key == key:
            kind = "An Appliance" if device_type is DeviceType.APPLIANCE else "A Smart Device"
            raise DuplicateError(
                f"{kind} named {other.device_name!r} already exists with the same entity id ({key})"
            )


def _appliance_exists_message(name: str, appliance_type: str) -> str:
    return f"An Appliance named {name!r} of type {appliance_type!r} already exists"


def create_appliance(
    conn: sqlite3.Connection,
    *,
    name: str,
    appliance_type_id: ApplianceTypeId,
    description: str | None,
    socket_count: int = 0,
    now: Timestamp,
) -> Device:
    """Create a new Appliance and any downstream dumb sockets. The id is app-generated."""
    appliance = Device(
        device_id=mint_appliance_id(),
        device_name=name,
        device_type=DeviceType.APPLIANCE,
        has_plug=True,
        appliance_type_id=appliance_type_id,
        description=description,
        ha_area_id=None,
        location_note=None,
        all_on_off_entity_registry_id=None,
        plugged_into_socket_id=None,
        created_at=now,
        updated_at=now,
    )
    with transaction.immediate(conn):
        appliance_type = _require_appliance_type(conn, appliance_type_id)
        check_appliance_socket_count(
            name=name,
            appliance_type_name=appliance_type.name,
            has_downstream_sockets=appliance_type.has_downstream_sockets,
            requested=socket_count,
            in_use=0,
        )
        _reject_switch_slug_clash(
            conn,
            device_type=DeviceType.APPLIANCE,
            name=name,
            appliance_type=appliance_type.name,
            exclude=None,
        )
        try:
            devices_sql.insert(conn, appliance)
        except sqlite3.IntegrityError as err:
            raise DuplicateError(_appliance_exists_message(name, appliance_type.name)) from err
        for position in range(1, socket_count + 1):
            sockets_sql.insert(
                conn, new_appliance_socket(device_id=appliance.device_id, position=position)
            )
    return appliance


def _resize_appliance_sockets(
    conn: sqlite3.Connection,
    *,
    appliance_id: ApplianceId,
    sockets: list[Socket],
    occupied: set[SocketId],
    socket_count: int,
) -> None:
    """Delete surplus free sockets, compact remaining ones to `1..N`, and append additions."""
    resize = plan_appliance_resize(
        sockets=[
            (socket.socket_id, socket.position, socket.socket_id in occupied) for socket in sockets
        ],
        requested=socket_count,
    )
    for socket_id in resize.remove:
        sockets_sql.delete(conn, socket_id)
    if resize.renumber:
        # Two-pass temporary offset avoids UNIQUE(device_id, position) collisions
        # while compacting remaining sockets to contiguous 1..N.
        offset = max((socket.position for socket in sockets), default=0) + len(sockets) + 1
        for socket_id, new_position in resize.renumber:
            sockets_sql.update_position_and_alias(
                conn,
                socket_id=socket_id,
                position=offset + new_position,
                alias=str(new_position),
            )
        for socket_id, new_position in resize.renumber:
            sockets_sql.update_position_and_alias(
                conn,
                socket_id=socket_id,
                position=new_position,
                alias=str(new_position),
            )
    remaining_count = len(sockets) - len(resize.remove)
    for position in range(remaining_count + 1, remaining_count + resize.add + 1):
        sockets_sql.insert(conn, new_appliance_socket(device_id=appliance_id, position=position))


def update_appliance(
    conn: sqlite3.Connection,
    *,
    appliance_id: ApplianceId,
    name: str,
    appliance_type_id: ApplianceTypeId,
    description: str | None,
    socket_count: int,
    now: Timestamp,
) -> Device:
    """Update an Appliance's editable fields and downstream socket count in one
    transaction. Raises `NotFoundError` if `appliance_id` is not an Appliance or
    `appliance_type_id` does not exist, and `SocketCountError` if `socket_count`
    violates the type's capability or the sockets currently in use."""
    with transaction.immediate(conn):
        appliance = _require(
            conn,
            appliance_id,
            device_type=DeviceType.APPLIANCE,
            message="That Appliance no longer exists.",
        )
        appliance_type = _require_appliance_type(conn, appliance_type_id)
        sockets = sockets_sql.list_for_device(conn, device_id=appliance_id)
        occupied = devices_sql.list_occupied_socket_ids(conn)
        in_use = sum(1 for socket in sockets if socket.socket_id in occupied)
        check_appliance_socket_count(
            name=appliance.device_name,
            appliance_type_name=appliance_type.name,
            has_downstream_sockets=appliance_type.has_downstream_sockets,
            requested=socket_count,
            in_use=in_use,
        )
        _resize_appliance_sockets(
            conn,
            appliance_id=appliance_id,
            sockets=sockets,
            occupied=occupied,
            socket_count=socket_count,
        )
        _reject_switch_slug_clash(
            conn,
            device_type=DeviceType.APPLIANCE,
            name=name,
            appliance_type=appliance_type.name,
            exclude=appliance_id,
        )
        try:
            devices_sql.update_appliance_fields(
                conn,
                device_id=appliance_id,
                name=name,
                appliance_type_id=appliance_type_id,
                description=description,
                now=now,
            )
        except sqlite3.IntegrityError as err:
            raise DuplicateError(_appliance_exists_message(name, appliance_type.name)) from err

    # Deliberately re-read *after* COMMIT, not inside the block.
    return _reread_committed(conn, appliance_id)


def delete_appliance(
    conn: sqlite3.Connection, appliance_id: ApplianceId, *, now: Timestamp
) -> None:
    """Delete an Appliance, closing its open history row first. A no-op for
    an id that is not an Appliance."""
    with transaction.immediate(conn):
        _delete(conn, appliance_id, device_type=DeviceType.APPLIANCE, now=now)


def _build_discovered_co(proposal: ProposedCo, *, now: Timestamp) -> Device:
    """Build the CO `Device` row for a discovery match, narrowing HA's device registry id."""
    return Device(
        device_id=CoId(DeviceId(proposal.ha_device_registry_id)),
        device_name=proposal.alias,
        device_type=DeviceType.CO,
        has_plug=proposal.kind.has_plug,
        appliance_type_id=None,
        description=None,
        ha_area_id=None,
        location_note=None,
        all_on_off_entity_registry_id=proposal.all_on_off_entity_registry_id,
        plugged_into_socket_id=None,
        created_at=now,
        updated_at=now,
    )


def _insert_discovered_sockets(
    conn: sqlite3.Connection, *, co: Device, proposal: ProposedCo
) -> None:
    """Insert each proposed smart socket for `co`, mapping constraint failures to DuplicateError."""
    for socket in proposal.sockets:
        try:
            sockets_sql.insert(
                conn,
                Socket(
                    socket_id=SocketId(socket.on_off_entity_registry_id),
                    device_id=co.device_id,
                    is_smart=True,
                    alias=str(socket.position),
                    socket_type=None,
                    position=socket.position,
                    physical_position=None,
                    monitoring_entity_registry_id=socket.monitoring_entity_registry_id,
                ),
            )
        except sqlite3.IntegrityError as err:
            # A socket's own PK collision or its UNIQUE(device_id,
            # position) is just as much a "this proposal can't be
            # written" case as a duplicate CO alias, and the caller
            # (handle_discover_cos) treats DuplicateError as "skip this
            # device, keep going" -- a raw IntegrityError would instead
            # abort the rest of the discovery pass (#340).
            raise DuplicateError(
                f"A Socket for Smart Device {co.device_name!r} could not be created: {err}"
            ) from err


def create_discovered_co(
    conn: sqlite3.Connection, proposal: ProposedCo, *, now: Timestamp
) -> Device:
    """Persist a discovery match as a new CO with its smart sockets.

    Always a CO row: the pattern's kind decides only whether it has a plug
    (`has_plug`), so a fixed outlet is a CO that cannot be plugged in.

    One `BEGIN IMMEDIATE` covering the CO row and its sockets, so a
    partially-created CO never becomes visible to a concurrent reader.
    Discovery has no way to infer an area or a note, so both are `None`.

    Ids come straight from HA's own registries (the device's registry id,
    each socket's on/off entity registry id) -- no `uuid.uuid4()`, since
    these ids already are the primary keys. This function is therefore where
    an HA registry id *becomes* one of ours: the `CoId(...)` and
    `SocketId(...)` calls in the helpers above are that decision written down,
    and the only narrowing of an HA id in the codebase.
    """
    co = _build_discovered_co(proposal, now=now)
    with transaction.immediate(conn):
        try:
            devices_sql.insert(conn, co)
        except sqlite3.IntegrityError as err:
            raise DuplicateError(
                f"A Smart Device named {co.device_name!r} already exists."
            ) from err
        # A backstop: `disambiguate_aliases` already renames a proposal
        # whose switch entity id would clash. After the insert, as in
        # `update_co`, so a name the unique index refuses keeps its own
        # message; the raise rolls the insert back.
        if co.has_plug:
            _reject_switch_slug_clash(
                conn,
                device_type=DeviceType.CO,
                name=co.device_name,
                appliance_type=None,
                exclude=co.device_id,
            )
        _insert_discovered_sockets(conn, co=co, proposal=proposal)
    return co


def update_co(
    conn: sqlite3.Connection,
    *,
    co_id: CoId,
    alias: str,
    ha_area_id: HaAreaId | None,
    location_note: str | None,
    now: Timestamp,
) -> Device:
    """Update a CO's editable fields (`alias`, `ha_area_id`, `location_note`;
    the last two are independent, either may be `None`). Which
    socket it is plugged into is a separate write path (the plug
    operations). Raises `NotFoundError` if `co_id` is not a CO."""
    with transaction.immediate(conn):
        co = _require(
            conn, co_id, device_type=DeviceType.CO, message="That Smart Device no longer exists."
        )
        try:
            devices_sql.update_name_and_location(
                conn,
                device_id=co_id,
                name=alias,
                ha_area_id=ha_area_id,
                location_note=location_note,
                now=now,
            )
        except sqlite3.IntegrityError as err:
            raise DuplicateError(f"A Smart Device named {alias!r} already exists.") from err
        # After the write, so an alias the unique index already refuses keeps its
        # own message; the raise rolls the write back.
        if co.has_plug:
            _reject_switch_slug_clash(
                conn,
                device_type=DeviceType.CO,
                name=alias,
                appliance_type=None,
                exclude=co_id,
            )

    # Deliberately re-read *after* COMMIT, not inside the block.
    return _reread_committed(conn, co_id)


def delete_co(conn: sqlite3.Connection, co_id: CoId, *, now: Timestamp) -> None:
    """Delete a CO. Its sockets go with it and anything plugged into them
    is released; the CO's own stay in an Unmanaged Outlet and every stay in one of
    its sockets are closed first. A no-op for an id that is not a CO."""
    with transaction.immediate(conn):
        _delete(conn, co_id, device_type=DeviceType.CO, now=now)
