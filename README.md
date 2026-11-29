# FlowBreak

A gentle break reminder for developers with shoulder, neck, and back issues.

FlowBreak sits quietly in your system tray, nudges you every so often to stand up and move, and gets out of your way the rest of the time. It detects when you step away from the keyboard and doesn't count that time against your break interval (so you get reminded when you actually need it, not after a long lunch).

> **Status:** v0.2 (early and usable, MIT-licensed). Windows and Linux builds are available; macOS is not yet shipped.

> **Built with AI assistance:** FlowBreak was developed in collaboration with multiple AIs (Manus, CoPilot and Claude Code), out of curiosity and to some degree as a research how they differ in output and which model is better for which needs (market research, Coding, Review). I found, that Manus is the best in "market research, automation and conception"; claude domintaed with large contexts, especially by code reviews.
> This is my first public release of an application produced primarily through AI-assisted development, shared as an open experiment in how this way of building software evolves.

---

## Features

- **Tray-resident timer** with a live countdown in the tooltip.
- **Idle-aware:** if you're away from the keyboard longer than the idle threshold, the countdown pauses — you won't get a break reminder the moment you sit back down.
- **Grace period + snooze:** a corner toast precedes every break with *Start now* and *Snooze* buttons, so you're never yanked out of deep focus.
- **Break window:** fullscreen (taskbar stays accessible), dark, distraction-free. Shows one movement from the built-in library with step-by-step instructions.
- **9-movement library** covering shoulder, neck, upper-back, and chest stretches.
- **Custom YouTube playback:** paste a YouTube URL in Settings and FlowBreak plays it during the break instead of showing a movement from the library. Handy if you're following a specific physiotherapist's routine on YouTube.
- **Localized UI:** English, Deutsch, العربية (auto-detected from your system).
- **Live settings:** change any value in Settings and it applies immediately — no restart.
- **Single-instance lock:** launching FlowBreak twice focuses the running instance instead of spawning a second tray icon.

---

## Install

**Windows:** download the installer from the [latest release](https://github.com/ghefarm/flowbreak/releases) and run it. The NSIS installer lets you pick your install directory.

**Linux:** download the `.AppImage` from the [latest release](https://github.com/ghefarm/flowbreak/releases), mark it executable (`chmod +x FlowBreak-Linux-*.AppImage`), and run it — no installation required.

**macOS:** not yet published.

---

## Usage

1. Launch FlowBreak. A clock icon appears in your system tray.
2. Keep working. FlowBreak ticks down in the background and shows a corner toast when a break is due.
3. Accept, snooze, or let the toast run out → the break window takes over for the duration you set.
4. To tweak timings or change the language, right-click the tray icon → *Settings…*.

### Settings at a glance

All values are applied live; no restart needed.

| Setting | Default | Range | What it does |
|---|---|---|---|
| Break interval | 60 min | 1–240 min | How often you're reminded to break. |
| Break duration | 60 s | 10–600 s | How long the break window stays up. |
| Idle threshold | 10 min | 10–60 min | Countdown pauses after you've been idle this long. |
| Grace period | 5 s | 0–60 s | Heads-up countdown shown before the break opens (0 = skip the toast). |
| Snooze duration | 5 min | 1–60 min | How long *Snooze* postpones the break. |
| Interface language | Auto | en · de · ar | *Auto* follows your OS; anything else overrides. |

### Tray menu

| Item | What it does |
|---|---|
| *Next break in mm:ss* | Status line (disabled). Also shows "Break starting in 0:05…" during the grace period. |
| *Take break now* | Skip the wait and go straight to a break (no grace period). |
| *Pause / Resume* | Stop/resume the countdown. |
| *Reset timer* | Reset to the full interval. |
| *Settings…* | Open the settings window. |
| *Quit FlowBreak* | Shut down the tray process. |

During the grace period the menu changes to offer *Start now* and *Snooze N min* directly, so you can act from the tray if the toast is covered.

---

## Build from source

Prerequisites: **Node 18+** and **npm**. On Linux you also need the usual Electron build deps (`fakeroot`, `dpkg`); on Windows you need nothing extra; macOS builds require a macOS host.

```bash
git clone https://github.com/ghefarm/flowbreak.git
cd flowbreak
npm install
```

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server + Electron with hot reload. |
| `npm run build` | Type-check, bundle, and package an installer for your host OS (Windows = NSIS, macOS = DMG). |
| `npm run build:linux` | Package a Linux `.AppImage`. |
| `npm run lint` | ESLint (zero-warnings policy). |

Installers land in `release/<version>/`.

---

## Support

FlowBreak is free and open source. If it helps you, a small donation keeps it going: **[mansourtech.org/flowbreak](https://mansourtech.org/flowbreak)**.

- **Bug reports / feature requests:** [open an issue](https://github.com/ghefarm/flowbreak/issues).
- **Other inquiries:** **support@mansourtech.org**

---

## License

MIT — see [LICENSE](LICENSE). Fork, modify, redistribute, and use commercially as you like; just keep the copyright notice.

The movement videos in `public/movements/` are **not** covered by the MIT license. They are from [Pexels](https://www.pexels.com) and are used under the [Pexels License](https://www.pexels.com/license/). If you reuse them outside FlowBreak, that license applies (among other things: don't imply that the people shown endorse your product).

Privacy policy: [mansourtech.org/flowbreak/privacy](https://mansourtech.org/flowbreak/privacy)
