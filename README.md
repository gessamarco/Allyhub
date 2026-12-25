# AllyHub

**All your AIs. One Windows app.**

AllyHub brings the web chats of **Muse, ChatGPT, Gemini, Claude, Grok, Copilot, Perplexity,
DeepSeek, Mistral and Meta AI** together in a single desktop workspace — with multiple
accounts per service, side-by-side panels, a prompt library, a command center and a
safety-bounded task queue that lets the AIs help operate the PC under clear limits.

![Version](https://img.shields.io/badge/version-2.0.0-e8b64c)
![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11-0078d4)
![Built with Electron](https://img.shields.io/badge/built%20with-Electron-47848f)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Why AllyHub

If you work with several AI assistants every day, you end up with a dozen browser tabs,
mixed-up sessions and prompts scattered across notes. AllyHub fixes that:

- **One window** for every AI service you use
- **Multiple accounts** of the same service, each with its own isolated, persistent session
- **Split panels** (1, 2 or 4) to compare answers and work in parallel
- **A prompt library** that lives on your PC and copies with one click
- **A command center** that coordinates the panels and a bounded set of local PC actions

## Features

### Workspace
- 10 services built in: Muse, ChatGPT, Gemini, Claude, Grok, Copilot, Perplexity,
  DeepSeek, Mistral, Meta AI
- Per-account session partitions (`persist:<service>-<n>`): logins stay separate,
  like different browser profiles, and survive restarts
- Layouts with 1, 2 or 4 panels; the active panel is highlighted
- Three themes from the Mardok design system: **Notte** (gold on midnight blue),
  **Luce** (light), **Crepuscolo** (warm dusk)

### Command center (v2)
- **Autonomy modes** — Manual (one step at a time), Assisted (auto-advance,
  PC commands ask first), Autonomous (auto-advance, safety limits always on)
- **Task queue** — jobs made of steps: `open:<service>`, `prompt:<text>`,
  `cmd:<command>`, `wait:<seconds>`, executed in order with a live log
- **Broadcast** — one message inserted into every open panel (you press Enter yourself)
- **STOP button** — halts the queue immediately, at any time

### Safety model (by design, not by promise)
- The PC bridge runs **only allow-listed commands** (directory listing, system info,
  process list, opening programs, ping, identity checks)
- **Hard-banned in every mode**: deleting or formatting, shutdown, registry edits,
  user management, downloading or executing remote code
- The app **never sees or stores your credentials**: you sign in inside each panel,
  sessions live only in the app's profile on your own PC
- No tracking, no analytics, no remote code

## Download & run

The portable build `AllyHub-v2.0.0.exe` (Windows, x64, no installation) is distributed
by the author. It is currently **unsigned**, so on first launch Windows SmartScreen
will show "unknown publisher": choose *More info → Run anyway*.

## Build from source

Requirements: Node.js LTS (18+), Windows 10/11 for packaging.

```bash
npm install     # install dependencies
npm start       # run in development
npm run dist    # package the Windows portable .exe into dist/
```

## Project structure

```text
allyhub-windows/
├── main.js          Electron main process + the allow-listed PC bridge (IPC)
├── preload.js       Minimal, isolated bridge exposed to the UI
├── package.json     Metadata and electron-builder configuration
└── src/
    ├── index.html   App shell: sidebar, command center, panels
    ├── styles.css   The three themes (Notte / Luce / Crepuscolo)
    └── renderer.js  Panels, accounts, prompt library, task queue engine
```

## Roadmap

- [ ] Custom AllyHub icon and signed builds
- [ ] Answer comparison view across panels
- [ ] Work-session saving and restore
- [ ] Planner with scheduled jobs
- [ ] More services and per-service quick actions

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
Please keep the safety model intact: any change that widens the PC bridge must
justify itself against the allow-list design.

## Changelog

See [CHANGELOG.md](CHANGELOG.md). Security notes: [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © Marco Gessa (Mardok)

---

### In italiano

AllyHub è il programma Windows che riunisce le chat di Muse, ChatGPT, Gemini, Claude,
Grok, Copilot, Perplexity, DeepSeek, Mistral e Meta AI in un unico spazio di lavoro:
account multipli con sessioni separate, pannelli affiancati, libreria prompt, centro di
comando con tre livelli di autonomia e una coda lavori con limiti di sicurezza tecnici
(lista bianca dei comandi PC, divieti assoluti in ogni modalità, pulsante STOP).
Le credenziali non passano mai dal programma: gli accessi li fa l'utente dentro i pannelli.
