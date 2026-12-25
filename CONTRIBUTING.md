# Contributing to AllyHub

Thanks for your interest. AllyHub is a small, focused project: contributions
that keep it simple, safe and useful are the ones that land.

## Getting set up

```bash
git clone https://github.com/gessamarco/Allyhub.git
cd Allyhub
npm install
npm start
```

## Ground rules

1. **The safety model is not negotiable.** The PC bridge stays allow-list based.
   PRs that add commands must explain why the command is safe and read-only
   or user-initiated; destructive commands are rejected by design.
2. **No credential handling.** Never add code that reads, stores or transmits
   the user's service credentials or session cookies.
3. **No tracking.** No analytics, telemetry or remote code loading.
4. Keep the UI bilingual-friendly: user-facing strings currently Italian-first;
   English equivalents are welcome.

## Pull requests

- One topic per PR, with a short description of what changes and why
- Run the app (`npm start`) and describe what you verified
- Update `CHANGELOG.md` under an "Unreleased" heading

## Issues

Use the issue templates: bug reports need the AllyHub version, Windows version
and steps to reproduce; feature requests should name the service or workflow
they improve.
