"""How many dumb sockets a multi-socket Appliance has, and how resizing compacts them.

An Appliance's downstream sockets are gated on its Appliance Type's
`has_downstream_sockets` trait: non-socket-bearing types must have 0 sockets,
and socket-bearing types have at least 1 and never fewer than are in use.
Unlike a Wall Socket's interchangeable sockets, an Appliance's sockets are
numbered `1..N`, so removing free sockets compacts remaining sockets to
contiguous `1..len(kept)` while preserving each socket's `socket_id`.

Dependency-free: no `hass`, no persistence. Keyword arguments only.
"""

from collections.abc import Sequence
from dataclasses import dataclass

from .identifiers import SocketId
from .uo_capacity import SocketCountError


@dataclass(frozen=True)
class ApplianceResize:
    """Plan for resizing an Appliance's dumb sockets.

    `remove` lists free sockets to delete, `renumber` lists `(socket_id, new_position)`
    for kept sockets whose position changes to stay contiguous `1..N`, and `add`
    is how many new sockets to append after compacting.
    """

    remove: tuple[SocketId, ...]
    renumber: tuple[tuple[SocketId, int], ...]
    add: int


def check_appliance_socket_count(
    *,
    name: str,
    appliance_type_name: str,
    has_downstream_sockets: bool,
    requested: int,
    in_use: int,
) -> None:
    """Validate `requested` socket count against type capability and occupancy."""
    if not has_downstream_sockets:
        if in_use > 0:
            raise SocketCountError(
                f"'{name}' has {in_use} sockets in use;"
                f" unplug them before changing to type {appliance_type_name!r}"
            )
        if requested != 0:
            raise SocketCountError(
                f"An Appliance of type {appliance_type_name!r} cannot have downstream sockets"
            )
        return
    if requested < 1:
        raise SocketCountError(
            f"An Appliance of type {appliance_type_name!r} needs at least one socket"
        )
    if requested < in_use:
        raise SocketCountError(
            f"'{name}' has {in_use} sockets in use; its socket count cannot be below {in_use}"
        )


def plan_appliance_resize(
    *,
    sockets: Sequence[tuple[SocketId, int, bool]],
    requested: int,
) -> ApplianceResize:
    """Plan deletions, contiguous `1..N` compaction, and additions for `requested` sockets.

    `sockets` is `(socket_id, position, occupied)` ordered by ascending `position`.
    """
    surplus = len(sockets) - requested
    if surplus > 0:
        free = [socket_id for socket_id, _position, occupied in sockets if not occupied]
        if len(free) < surplus:
            raise SocketCountError(
                f"Cannot remove {surplus} sockets when only {len(free)} are free"
            )
        remove: tuple[SocketId, ...] = tuple(reversed(free))[:surplus]
        add = 0
    else:
        remove = ()
        add = -surplus

    remove_set = set(remove)
    kept = [
        (socket_id, pos) for socket_id, pos, _occupied in sockets if socket_id not in remove_set
    ]
    renumber = tuple(
        (socket_id, new_pos)
        for new_pos, (socket_id, old_pos) in enumerate(kept, start=1)
        if old_pos != new_pos
    )
    return ApplianceResize(remove=remove, renumber=renumber, add=add)
