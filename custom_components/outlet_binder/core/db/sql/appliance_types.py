"""Every SQL statement about the ApplianceType concept.

`name_norm` is a `VIRTUAL` generated column (`lower(name)`) on the trimmed
`name` column; it backs `ux_appliance_types_name_norm` for case-insensitive
uniqueness within the `(name_norm, is_system)` natural key and provides
case-insensitive alphabetical ordering in `list_all`.
"""

import sqlite3

from ...domain.identifiers import ApplianceTypeId, Timestamp
from ...domain.models import ApplianceType

_COLUMNS = (
    "appliance_type_id, name, is_system, has_downstream_sockets,"
    " is_critical, created_at, updated_at"
)


def _to_appliance_type(row: sqlite3.Row) -> ApplianceType:
    return ApplianceType(
        appliance_type_id=row["appliance_type_id"],
        name=row["name"],
        is_system=bool(row["is_system"]),
        has_downstream_sockets=bool(row["has_downstream_sockets"]),
        is_critical=bool(row["is_critical"]),
        created_at=row["created_at"],
        updated_at=row["updated_at"],
    )


def list_all(conn: sqlite3.Connection) -> list[ApplianceType]:
    rows = conn.execute(
        "SELECT " + _COLUMNS + " FROM appliance_types ORDER BY name_norm, is_system DESC"
    ).fetchall()
    return [_to_appliance_type(row) for row in rows]


def get(conn: sqlite3.Connection, appliance_type_id: ApplianceTypeId) -> ApplianceType | None:
    row = conn.execute(
        "SELECT " + _COLUMNS + " FROM appliance_types WHERE appliance_type_id = ?",
        (appliance_type_id,),
    ).fetchone()
    return _to_appliance_type(row) if row is not None else None


def insert(conn: sqlite3.Connection, appliance_type: ApplianceType) -> None:
    conn.execute(
        "INSERT INTO appliance_types"
        " (appliance_type_id, name, is_system, has_downstream_sockets,"
        "  is_critical, created_at, updated_at)"
        " VALUES (:appliance_type_id, :name, :is_system, :has_downstream_sockets,"
        "  :is_critical, :created_at, :updated_at)",
        {
            "appliance_type_id": appliance_type.appliance_type_id,
            "name": appliance_type.name,
            "is_system": int(appliance_type.is_system),
            "has_downstream_sockets": int(appliance_type.has_downstream_sockets),
            "is_critical": int(appliance_type.is_critical),
            "created_at": appliance_type.created_at,
            "updated_at": appliance_type.updated_at,
        },
    )


def delete(conn: sqlite3.Connection, appliance_type_id: ApplianceTypeId) -> None:
    conn.execute("DELETE FROM appliance_types WHERE appliance_type_id = ?", (appliance_type_id,))


_PROBE_ID = ApplianceTypeId("at__norm_probe__")


def name_norm_sql(conn: sqlite3.Connection, name: str) -> str:
    """The real `name_norm` generated column's computed value, read off a
    throwaway probe row inserted via `insert()` above."""
    insert(
        conn,
        ApplianceType(
            appliance_type_id=_PROBE_ID,
            name=name,
            is_system=False,
            has_downstream_sockets=False,
            is_critical=False,
            created_at=Timestamp("t"),
            updated_at=Timestamp("t"),
        ),
    )
    row = conn.execute(
        "SELECT name_norm FROM appliance_types WHERE appliance_type_id = ?", (_PROBE_ID,)
    ).fetchone()
    delete(conn, _PROBE_ID)
    return row[0]
