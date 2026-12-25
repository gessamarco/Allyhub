# Security Policy

## Design commitments

- AllyHub never collects, stores or transmits user credentials. Sign-ins happen
  inside each service's own web panel; sessions are kept by Electron in the
  app's local profile, partitioned per service and account.
- The local PC bridge executes only an allow-list of commands and hard-bans
  destructive operations (delete, format, shutdown, registry edits, user
  management, remote code download/execution) in every autonomy mode.
- No analytics, no telemetry, no remote code.

## Reporting a vulnerability

Please report security issues privately to the repository owner via GitHub
(Security → Report a vulnerability) instead of opening a public issue.
You should receive an acknowledgement within a few days.

## Supported versions

Only the latest release is supported.
