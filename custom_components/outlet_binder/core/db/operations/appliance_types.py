"""Appliance Type operations: create user-defined types."""

import sqlite3

from ...domain.identifiers import Timestamp
from ...domain.models import ApplianceType
from ...domain.new_ids import mint_appliance_type_id
from ..sql import appliance_types as appliance_types_sql
from ..sql import transaction
from .errors import DuplicateError


def create_appliance_type(
    conn: sqlite3.Connection,
    *,
    name: str,
    has_downstream_sockets: bool,
    is_critical: bool,
    now: Timestamp,
) -> ApplianceType:
    """Create a user-defined Appliance Type (`is_system=False`)."""
    name = name.strip()
    appliance_type = ApplianceType(
        appliance_type_id=mint_appliance_type_id(),
        name=name,
        is_system=False,
        has_downstream_sockets=has_downstream_sockets,
        is_critical=is_critical,
        created_at=now,
        updated_at=now,
    )
    with transaction.immediate(conn):
        try:
            appliance_types_sql.insert(conn, appliance_type)
        except sqlite3.IntegrityError as err:
            if "UNIQUE constraint failed" in str(err):
                raise DuplicateError(f"An Appliance Type named {name!r} already exists") from err
            raise
    return appliance_type
