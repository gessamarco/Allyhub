# Changelog

All notable changes to AllyHub are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versioning follows [Semantic Versioning](https://semver.org/).

## [2.0.0] — 2026-12-25

### Added
- Command center with three autonomy modes: Manual, Assisted, Autonomous (limits always on)
- Task queue with typed steps: `open:`, `prompt:`, `cmd:`, `wait:`
- Broadcast: insert one message into every open panel
- Live activity log and an always-available STOP button
- PC bridge (Electron IPC) restricted to an allow-list of read/open commands,
  with hard bans on destructive operations in every mode

### Notes
- Portable Windows build is unsigned; SmartScreen shows "unknown publisher" on first run

## [1.0.0] — 2026-12-25

### Added
- Initial release: 10 AI services in one Windows app (Electron)
- Multiple accounts per service with isolated persistent sessions
- 1 / 2 / 4 panel layouts
- Local prompt library (copy on click)
- Three themes: Notte, Luce, Crepuscolo
