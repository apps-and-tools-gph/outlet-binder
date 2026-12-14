# Changelog

## [Unreleased]

## [0.5.0] - 2026-12-14

This release upgrades the database schema on first start to support Appliance Types. Before upgrading, the integration saves a copy of your existing database as `outlet_binder.db.pre-migration.bak` in the Home Assistant configuration directory. Going back to an older release requires restoring that backup, because an older release refuses a newer database.

### Added

- **Non-smart multi-socket extensions**: Appliances whose type supports downstream sockets (such as extensions, power strips, and UPS units) can now have numbered non-smart sockets that other Appliances can plug into, supporting daisy-chaining from a Wall Socket, Smart Socket, or another extension.
- **Appliance Types**: Appliances now use a required Appliance Type selected from a dropdown — with 18 built-in types plus custom types you can add and manage from the header menu (now grouped into **Add**, **Manage**, and **Batch Tools**) — replacing the free-text type field. Existing custom types from earlier installs are migrated automatically.
- **About dialog**: The header menu now includes **About…**, showing the integration version, Home Assistant version, database schema version, and links to Settings and GitHub.
- **Unsaved changes indicator**: Edit dialogs now show `Unsaved changes` beside Cancel and Save whenever a field has been modified.

### Fixed

- **Smart Socket dialogs and labels**: Smart Socket edit dialogs now name their Smart Device in the title, sockets are consistently labelled `Smart Socket`, and connection status lines show plug and unplugged icons.
- **Touch info buttons**: Touch devices now show `"i"` info buttons wherever hover details or disabled reasons exist, while staying hidden on mouse/hover devices.
- **Stable edit dialog titles**: Edit dialog titles now keep showing the saved name until you save rather than changing as you type.

## [0.4.0] - 2026-11-15

### Added

- Support for smart plugs added to Home Assistant through Matter, starting with the IKEA GRILLPLATS. It is discovered with one socket, and its Appliance gets On/Off, Power, Energy, Voltage, Current, Apparent power, Reactive power, Frequency and Power factor.
- Four new readings an Appliance can show: apparent power, reactive power, frequency and power factor.

### Changed

- When a plug has a reading or control the app does not yet know, the Appliance no longer gets an entity for it under the integration's own name. The Repairs warning stays, and the plug, its sockets and every known reading are unaffected.

## [0.3.1] - 2026-11-13

The integration now lists its category, Plugs & switches, and names the organisation as its code owner. Nothing changes in how it works.

## [0.3.0] - 2026-11-11

First beta drop.

## [0.2.0] - 2026-11-01

Second alpha drop.

## [0.1.1] - 2026-10-25

Initial alpha drop.
