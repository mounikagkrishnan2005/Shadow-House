# G0229: Shadow House

A single-screen 2D HTML5 Canvas horror exploration game built with vanilla JavaScript, procedural Canvas 2D art, and synthesized Web Audio sound effects.

## Overview

- **Genre / Category:** Horror
- **Difficulty:** Easy
- **Core Mechanic:** Keep the lights active while exploring a haunted house.
- **Objective:** Rekindle and maintain the haunted house's lanterns to fill the **Ward Gauge** to 100% while avoiding darkness and roaming Shadow Wisps.

## Levels

1. **Level 1 — The Parlor**
   A low-hazard opening room designed to familiarize you with movement, lantern flame, lamp ignition, and wisp evasion. Keep the 5 brass lamps active to stabilize the room.
2. **Level 2 — The Shifting Hall**
   Adds shifting bookcase walls moving along glowing floor tracks and a **75-second countdown** to stabilize all 6 grand lanterns before midnight strikes.

## Controls

| Action | Keys / Input |
| --- | --- |
| Move | `WASD` or `Arrow Keys` |
| Kindle / Boost Light | `Space` or `E` (standing inside a lamp ring also gently warms it) |
| Pause / Resume | `P` or `Esc` |
| Mute / Unmute Audio | `M` or HUD audio button |
| Restart Level | `R` or HUD restart button |

## Run Locally

No build tools or dependencies are required.

1. Open `index.html` directly in any modern browser, or
2. Serve the folder with a local static server (e.g., `python -m http.server 8000`) and visit `http://localhost:8000`.

## Project Structure

```text
G0229-Shadow-House/
├── index.html          # Entry HTML page and canvas container
├── css/
│   └── styles.css      # Victorian horror UI theme and responsive layout
└── js/
    ├── config.js       # Constants, palette, tuning parameters
    ├── storage.js      # LocalStorage persistence for best score and audio mute
    ├── audio.js        # Procedural Web Audio ambience and SFX synthesizer
    ├── input.js        # Keyboard and touch control manager
    ├── particles.js    # Embers, dust motes, smoke, and light spark particles
    ├── levels.js       # Level 1 and Level 2 geometry, lamps, and wall tracks
    ├── sprites.js      # Procedural house tiles, props, explorer, and wisp art
    ├── renderer.js     # Offscreen lighting mask, vignette, and Canvas renderer
    ├── ui.js           # HUD binding and state overlays
    ├── game.js         # Core loop, collision, AI, ward gauge, and win/lose logic
    └── main.js         # App bootstrap and resize wiring
```

## GitHub Notes

See [GIT_PUSH_GUIDE.md](GIT_PUSH_GUIDE.md) and `push-commits.ps1` for connecting your GitHub remote and pushing commits on a 5–8 minute interval.
