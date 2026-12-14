"""Migration 2: first-class `appliance_types` table and `devices.appliance_type_id`.

Every DDL statement is written out as literal SQL, with no values taken from
live code, so nothing outside this file can change what Migration 2 builds
(docs/MIGRATIONS.md).
"""

import sqlite3
import uuid
from datetime import UTC, datetime

_SEED_TIMESTAMP = "2026-12-08T00:00:00+00:00"
_OTHER_TYPE_ID = "at_other"
_ASCII_UPPER_TO_LOWER = str.maketrans("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz")

_SYSTEM_TYPES: tuple[tuple[str, str, int, int], ...] = (
    ("at_audio", "Audio", 0, 0),
    ("at_charger", "Charger", 0, 0),
    ("at_computer", "Computer", 0, 0),
    ("at_dehumidifier", "Dehumidifier", 0, 0),
    ("at_extension", "Extension", 1, 0),
    ("at_fan", "Fan", 0, 0),
    ("at_freezer", "Freezer", 0, 1),
    ("at_fridge", "Fridge", 0, 1),
    ("at_heater", "Heater", 0, 0),
    ("at_kettle", "Kettle", 0, 0),
    ("at_lamp", "Lamp", 0, 0),
    ("at_lighting", "Lighting", 0, 0),
    ("at_medical", "Medical", 0, 1),
    ("at_network", "Network", 0, 1),
    ("at_other", "Other", 0, 0),
    ("at_power_strip", "Power Strip", 1, 0),
    ("at_tv", "TV", 0, 0),
    ("at_ups", "UPS", 1, 1),
)

PRE_STATEMENTS: tuple[str, ...] = (
    """
        CREATE TABLE appliance_types (
          appliance_type_id      TEXT PRIMARY KEY
            CHECK (substr(appliance_type_id, 1, 3) = 'at_' AND length(appliance_type_id) > 3),
          name                   TEXT NOT NULL
            CHECK (name <> '' AND name = trim(name, ' ' || char(9) || char(10) || char(13))),
          name_norm              TEXT GENERATED ALWAYS AS (lower(name)) VIRTUAL,
          is_system              INTEGER NOT NULL CHECK (is_system IN (0, 1)),
          has_downstream_sockets INTEGER NOT NULL CHECK (has_downstream_sockets IN (0, 1)),
          is_critical            INTEGER NOT NULL CHECK (is_critical IN (0, 1)),
          created_at             TEXT NOT NULL,
          updated_at             TEXT NOT NULL
        )
        """,
    """
        CREATE UNIQUE INDEX ux_appliance_types_name_norm
          ON appliance_types(name_norm, is_system)
        """,
    """
        CREATE TABLE devices_new (
          device_id                     TEXT PRIMARY KEY,
          device_name                   TEXT NOT NULL
            CHECK (trim(device_name, ' ' || char(9) || char(10) || char(13)) <> ''),
          device_type                   TEXT NOT NULL
            CHECK (device_type IN ('UO', 'CO', 'APPLIANCE')),
          has_plug                      INTEGER NOT NULL CHECK (has_plug IN (0, 1)),
          appliance_type_id             TEXT
            REFERENCES appliance_types(appliance_type_id) ON DELETE RESTRICT,
          description                   TEXT,
          ha_area_id                    TEXT,
          location_note                 TEXT,
          all_on_off_entity_registry_id TEXT,
          plugged_into_socket_id        TEXT UNIQUE
            REFERENCES sockets(socket_id) ON DELETE SET NULL,
          created_at                    TEXT NOT NULL,
          updated_at                    TEXT NOT NULL,
          name_norm TEXT GENERATED ALWAYS AS (lower(replace(device_name,' ','_'))) VIRTUAL,
          CHECK (device_type <> 'UO' OR has_plug = 0),
          CHECK (device_type <> 'APPLIANCE' OR has_plug = 1),
          CHECK (has_plug = 1 OR plugged_into_socket_id IS NULL),
          CHECK (device_type <> 'UO'
                 OR (substr(device_id, 1, 3) = 'uo_')),
          CHECK (device_type <> 'APPLIANCE'
                 OR (substr(device_id, 1, 3) = 'ap_')),
          CHECK (device_type <> 'CO'
                 OR NOT (substr(device_id, 1, 3) = 'uo_' OR substr(device_id, 1, 3) = 'ap_')),
          CHECK (device_type = 'APPLIANCE' OR description IS NULL),
          CHECK ((device_type = 'APPLIANCE') = (appliance_type_id IS NOT NULL)),
          CHECK (device_type = 'CO' OR all_on_off_entity_registry_id IS NULL)
        )
        """,
)


def _ascii_lower(value: str) -> str:
    return value.translate(_ASCII_UPPER_TO_LOWER)


def seed_and_migrate_devices(conn: sqlite3.Connection) -> None:
    """Seed system appliance types, import unmatched v1 types, and populate `devices_new`."""
    for type_id, name, has_downstream_sockets, is_critical in _SYSTEM_TYPES:
        conn.execute(
            "INSERT INTO appliance_types"
            " (appliance_type_id, name, is_system, has_downstream_sockets,"
            "  is_critical, created_at, updated_at)"
            " VALUES (:appliance_type_id, :name, 1, :has_downstream_sockets,"
            "  :is_critical, :created_at, :updated_at)",
            {
                "appliance_type_id": type_id,
                "name": name,
                "has_downstream_sockets": has_downstream_sockets,
                "is_critical": is_critical,
                "created_at": _SEED_TIMESTAMP,
                "updated_at": _SEED_TIMESTAMP,
            },
        )

    id_by_norm: dict[str, str] = {
        row[1]: row[0]
        for row in conn.execute(
            "SELECT appliance_type_id, name_norm FROM appliance_types"
        ).fetchall()
    }
    migration_now = datetime.now(UTC).isoformat()

    rows = conn.execute(
        "SELECT device_id, device_name, device_type, has_plug, appliance_type,"
        " description, ha_area_id, location_note, all_on_off_entity_registry_id,"
        " plugged_into_socket_id, created_at, updated_at"
        " FROM devices"
    ).fetchall()

    for row in rows:
        (
            device_id,
            device_name,
            device_type,
            has_plug,
            legacy_type,
            description,
            ha_area_id,
            location_note,
            all_on_off_entity_registry_id,
            plugged_into_socket_id,
            created_at,
            updated_at,
        ) = row

        appliance_type_id: str | None = None
        if device_type == "APPLIANCE":
            if legacy_type is None or legacy_type.strip(" \t\n\r") == "":
                appliance_type_id = _OTHER_TYPE_ID
            else:
                trimmed = legacy_type.strip(" \t\n\r")
                norm = _ascii_lower(trimmed)
                appliance_type_id = id_by_norm.get(norm)
                if appliance_type_id is None:
                    appliance_type_id = "".join(("at_", str(uuid.uuid4())))
                    conn.execute(
                        "INSERT INTO appliance_types"
                        " (appliance_type_id, name, is_system, has_downstream_sockets,"
                        "  is_critical, created_at, updated_at)"
                        " VALUES (:appliance_type_id, :name, 0, 0, 0, :created_at, :updated_at)",
                        {
                            "appliance_type_id": appliance_type_id,
                            "name": trimmed,
                            "created_at": migration_now,
                            "updated_at": migration_now,
                        },
                    )
                    id_by_norm[norm] = appliance_type_id

        conn.execute(
            "INSERT INTO devices_new"
            " (device_id, device_name, device_type, has_plug, appliance_type_id,"
            "  description, ha_area_id, location_note, all_on_off_entity_registry_id,"
            "  plugged_into_socket_id, created_at, updated_at)"
            " VALUES (:device_id, :device_name, :device_type, :has_plug, :appliance_type_id,"
            "  :description, :ha_area_id, :location_note, :all_on_off_entity_registry_id,"
            "  :plugged_into_socket_id, :created_at, :updated_at)",
            {
                "device_id": device_id,
                "device_name": device_name,
                "device_type": device_type,
                "has_plug": has_plug,
                "appliance_type_id": appliance_type_id,
                "description": description,
                "ha_area_id": ha_area_id,
                "location_note": location_note,
                "all_on_off_entity_registry_id": all_on_off_entity_registry_id,
                "plugged_into_socket_id": plugged_into_socket_id,
                "created_at": created_at,
                "updated_at": updated_at,
            },
        )


POST_STATEMENTS: tuple[str, ...] = (
    "DROP TABLE devices",
    "ALTER TABLE devices_new RENAME TO devices",
    """
        CREATE UNIQUE INDEX ux_devices_co_name_norm
          ON devices(name_norm) WHERE device_type = 'CO'
        """,
    """
        CREATE UNIQUE INDEX ux_devices_uo_name_norm
          ON devices(name_norm) WHERE device_type = 'UO'
        """,
    """
        CREATE UNIQUE INDEX ux_devices_appliance_name_type_norm
          ON devices(name_norm, appliance_type_id) WHERE device_type = 'APPLIANCE'
        """,
)
