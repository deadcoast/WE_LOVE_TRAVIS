# 1) High-level concept

* Goal: A desktop-quality “launcher/start menu” that convinces users the game exists: animated hero screen, selectable modes, accounts, settings, patch notes, newsfeed, and “Play” that triggers believable pre-game flows (anti-cheat check, shader compile, region select, matchmaking) then a stylish “prototype build unavailable” interstitial.
* Tone/Genre: Suspense/Thriller/Horror with playful menace. Pixel-art UI, moody audio stingers, subtle glitch.
* Secret/Lore surfacing: “GLIZZY DANGER” hints appear in micro-details (news ticker, achievement names, background silhouette), escalating if the user idles.

# 2) Tech stack (AI-friendly & fast to build)

* Language & platform (LANG): TypeScript + React (Vite) — ubiquitous, easy to make hyper-polished UI quickly.
* Core UI libs (LIBS):

  * Styling/UX: Tailwind CSS, Framer Motion (micro-animations), Radix UI (accessible primitives).
  * State & data: Zustand (lightweight state), TanStack Query (fake API cache/latency).
  * Media: Howler.js (audio), Lottie or Motion for SVG micro-loops, CSS filters for pixel sheen.
  * Visual FX (optional): PixiJS for subtle scanlines/CRT grain or particles.
  * Routing/Meta: React Router, zod (schema safety).
* Dev env: Vite + ESLint + Prettier; single repo. “Vibe coding” permissible; keep SRP per component.

# 3) Screens & flows (all cosmetic but convincing)

1. Boot → Ephemeral Splash

   * 1.5s publisher card + faint CRT sweep → auto-advance.
2. Title / Start Menu (Hero)

   * Menu: Play, Continue (disabled until “save” exists), Modes, Settings, News, Patch Notes, Credits, Quit.
   * Background: pixel-art alley with “weeping willow of hotdogs” silhouette that animates on hover/idles.
   * Idle attract loop reveals GLIZZY DANGER breadcrumb (ticker: “Local Menace Strikes Again”).
3. Play Flow (fake, timed & branched)

   * Anti-Cheat check → Shaders precompile bar → Region select → “Queueing/Matchmaking” spinner (randomized tips) → “Build mismatch” or “prototype server offline” screen with shareable error code (persisted to logs).
4. Modes (all cosmetic)

   * Story (locked with trailer popup), Arcade (enabled, leads to “Coming in Update 0.2”), Free Look (opens a looping pixel diorama you can pan—still cosmetic).
5. Settings

   * Graphics (toggles change post-processing CSS variables), Audio (sliders hooked to Howler), Controls (rebinding UI that writes to localStorage), Accessibility (reduce motion, high contrast).
6. News / Patch Notes

   * Markdown fed from JSON. Supports images/gifs. Time-stamped. Patch 0.1 lists “Known Issues”.
7. Account

   * “Sign in” modal (email only) → writes localStorage token; “link account” does nothing but shows success toast. Avatar cycles between pixel portraits.
8. Credits

   * Vertical scroll of fake studio departments; secret highlight on “Frontend Phantom: Travis”.

# 4) Minimal “backend” (to sell the illusion)

* Option A (zero server): LocalStorage + timed Promises to simulate network → perfect for single-machine demo.
* Option B (thin Node/Express): 3–4 endpoints behind an artificial 200–600ms latency:

  * `GET /news`, `GET /patch-notes`, `POST /telemetry`, `POST /login` (always success), `POST /queue` (returns queue position updates then “maintenance”).
* Telemetry (cosmetic): Fire-and-forget `POST /telemetry` on key actions; log success to console & local ring buffer.

# 5) Visual direction & assets (pixel-art forward)

Deliverables to generate:

* Hero key art (1920×1080 & 3840×2160): night alley; distant hotdog-willow silhouette; subtle parallax layers.
* Clickable menu glyphs (pixelated): Play, Modes, Settings, News, Patch, Account, Quit.
* Cursor set (normal/hover/forbidden) pixel sprites.
* Badges/Achievements (6): “Willow Watcher”, “Tied Ends”, “Night Vendor”, “String Theory”, “Streetlight Sonata”, “Menace Denied”.
* Tiny tiles for CRT/scanline overlay, noise grains (repeatable 64×64).
* Icons: settings cog, audio, display, keybind, news, notes, back.
* Loading & error codes sheets: spinner frames (12-frame), code plate UI.
  *(We can generate these on request in a consistent palette—e.g., deep teal #0A2A2F, rust #B2563F, willow-lime #9BCB70, night-slate #142022.)*

# 6) Sound & motion polish

* Audio: 3 stingers (boot, hover, accept), 1 loop (title ambience), 4 UI blips (toggle, back, error, notify).
* Motion system: 120–200ms ease for focus/hover; 400–600ms fades; menu items bob on idle; subtle chromatic aberration on title text; parallax 2–3 layers at 4–8px shift.

# 7) Data models (JSON)

```json
// news.json
[
  {
    "id": "n-001",
    "title": "LOCAL MENACE REPORTED",
    "ts": "2025-10-20T18:22:00Z",
    "body_md": "Authorities investigate a *weeping willow* made of... hotdogs.",
    "image": "/img/news/hotdog_willow_thumb.png"
  }
]
// patch-notes.json
{
  "version": "0.1.0",
  "date": "2025-10-25",
  "notes_md": "- Added Start Menu\n- Implemented fake anti-cheat\n- Known Issue: Prototype servers offline"
}
```

# 8) Directory layout

```
mysterious-travis/
  ├─ apps/web/                # React + Vite
  │  ├─ public/               # pixel art, audio, lotties
  │  └─ src/
  │     ├─ assets/            # sprite sheets, palette, fonts
  │     ├─ components/
  │     │  ├─ menu/
  │     │  ├─ settings/
  │     │  ├─ news/
  │     │  ├─ patch/
  │     │  └─ shared/
  │     ├─ features/
  │     │  ├─ playflow/       # anti-cheat, shaders, queue
  │     │  ├─ account/
  │     │  └─ accessibility/
  │     ├─ lib/               # audio, fx, telemetry, api
  │     ├─ state/             # zustand stores
  │     ├─ data/              # news.json, patch-notes.json
  │     └─ main.tsx
  └─ services/mock-api/       # optional Node server (Express)
```

# 9) API façade (even if mocked)

* `POST /login` → `{token:"demo", user:{name:"Guest", avatar:"/img/avatars/t-01.png"}}`
* `GET /news` → `news.json`
* `GET /patch-notes` → `patch-notes.json`
* `POST /queue` → progressive payload:

  * t0: `{status:"searching", eta: 35}`
  * t+5s: `{status:"allocating"}`
  * t+10s: `{status:"error", code:"MT-BUILD-019", msg:"Prototype server offline"}`
* `POST /telemetry` → `204`

# 10) “Feels real” tricks

* Fake shader compilation: iterate through plausible GPU stages with variable speeds.
* Real keybind UI: show scan-coded inputs; write to localStorage.
* Screenshot mode: keypress hides UI and applies 4:3 mask for “dev leak” vibes.
* Version string: `0.1.0-early (build 1731)` rotates daily.
* Maintenance banner: time-based window where queue always errors with a different code.

---
