# Phase 2

## 0.0.1

[mysterious travis pixel pack](mysterious_travis_assets/)

Contents (under `mysterious_travis_assets/`):

* `hero_1080.png` (1920×1080), `hero_4k.png` (3840×2160)
* Tiles: `tile_scanline_64.png`, `tile_noise_64.png`
* Icons (128×128, pixel-scaled): `icon_play.png`, `icon_settings.png`, `icon_news.png`, `icon_patch.png`, `icon_back.png`, `icon_audio.png`, `icon_display.png`, `icon_keybind.png`
* Cursors (64×64, pixel-scaled): `cursor_default.png`, `cursor_hover.png`, `cursor_forbidden.png`
* Badges: `badge_willow_watcher.png`, `badge_tied_ends.png`, `badge_night_vendor.png`, `badge_string_theory.png`, `badge_streetlight.png`, `badge_menace_denied.png`
* `manifest.json` (palette + file list)

### Wire-up notes

* Put `hero_1080.png` in `apps/web/public/img/hero_1080.png` (or keep the generated path and update your code).
* Replace the SVG hero in `TitleScreen` by setting a CSS background (or an `<img>` behind the UI panels).
* You already have a scanline overlay via CSS; you can also use the provided `tile_scanline_64.png`/`tile_noise_64.png` as repeating backgrounds for extra grit.

Example swap (TitleScreen background):

```tsx
<div
  className="absolute inset-0 bg-center bg-cover opacity-60"
  style={{ backgroundImage: "url(/img/hero_1080.png)", imageRendering: "pixelated" }}
/>
```

---

# Tiny mock API (Express) — optional, but makes it feel real

Create `services/mock-api/` with these files:

## `services/mock-api/package.json`

```json
{
  "name": "mt-mock-api",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "node index.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.19.2"
  }
}
```

## `services/mock-api/index.js`

```js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

app.get("/news", async (_req, res) => {
  await delay(400 + Math.random()*400);
  res.json([
    {
      id: "n-001",
      title: "LOCAL MENACE REPORTED",
      ts: "2025-10-20T18:22:00Z",
      body_md: "Authorities investigate a *weeping willow* made of... hotdogs.",
      image: "/img/news/hotdog_willow_thumb.png"
    }
  ]);
});

app.get("/patch-notes", async (_req, res) => {
  await delay(300);
  res.json({
    version: "0.1.0",
    date: "2025-10-25",
    notes_md: "- Added Start Menu\n- Implemented fake anti-cheat\n- Known Issue: Prototype servers offline"
  });
});

app.post("/login", async (_req, res) => {
  await delay(250);
  res.json({ token: "demo", user: { name: "Guest", avatar: "/img/avatars/t-01.png" } });
});

app.post("/queue", async (_req, res) => {
  await delay(600);
  res.json([
    { status: "searching", eta: 35 },
    { status: "allocating" },
    { status: "error", code: "MT-BUILD-019", msg: "Prototype server offline" }
  ]);
});

app.post("/telemetry", async (_req, res) => {
  await delay(120);
  res.status(204).end();
});

const PORT = process.env.PORT || 5179;
app.listen(PORT, () => console.log(`[mt-mock-api] on http://localhost:${PORT}`));
```

### Run the server

```bash
cd services/mock-api
npm i
npm run dev
```

### Point the frontend at the API

Add a tiny config in your web app:

**`src/lib/apiClient.ts`**

```ts
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5179";

const withLatency = async <T>(p: Promise<T>) => p;

export const api = {
  get: async (path: string) => {
    const r = await fetch(`${API_BASE}${path}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  },
  post: async (path: string, body?: any) => {
    const r = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!r.ok && r.status !== 204) throw new Error(`HTTP ${r.status}`);
    return r.status === 204 ? null : r.json();
  }
};
```

Swap your existing mock calls:

**`src/lib/fakeApi.ts` (replace contents)**

```ts
import { api } from "./apiClient";

export type NewsItem = { id: string; title: string; ts: string; body_md: string; image?: string };

export async function fetchNews(): Promise<NewsItem[]> {
  return api.get("/news");
}

export async function fetchPatchNotes(): Promise<{ version: string; date: string; notes_md: string }> {
  return api.get("/patch-notes");
}

export async function startQueue(): Promise<{ status: string; eta?: number; code?: string; msg?: string }[]> {
  return api.post("/queue");
}
```

Add a `.env.local` in the web app root (next to `index.html`) if you want a custom port:

```
VITE_API_BASE=http://localhost:5179
```

---

## 0.0.2 Palette packs

* Noir-Redux: [mysterious_travis_assets_noir](mysterious_travis_assets_noir/)
* Max-Payne: [mysterious_travis_assets_maxpayne](mysterious_travis_assets_maxpayne/)

```
hero_1080.png, hero_4k.png
tile_scanline_64.png, tile_noise_64.png
icon_*.png (play, settings, news, patch, back, audio, display, keybind)
cursor_*.png (default, hover, forbidden)
badge_*.png
manifest.json (hex palette)
```

### Quick wire-up

Example (TitleScreen background):

```tsx
<div
  className="absolute inset-0 bg-center bg-cover opacity-60"
  style={{ backgroundImage: "url(/mysterious_travis_assets_noir/hero_1080.png)", imageRendering: "pixelated" }}
/>
```

Swap `noir` ↔ `maxpayne` ↔ original as needed.

---

## 0.0.3 Additional requirements

Short, surgical adds that make the shell feel AAA while staying cosmetic:

* Tip Rotator + Error Code Plate
  * Add `src/data/tips.json` (10–15 suspense/horror tips).
  * In PlayFlow, rotate a random tip every 2–3s during queue, and render error codes on a metal plate image (already provided in icons style) for drama.

* “Build Channel” Switcher (dev realism)
  * `src/state/useBuild.ts` with `channel: 'live' | 'ptu' | 'canary'` → toggles the base image and a tiny colored dot near version text.
  * Affect queue outcome text only (no real logic change).

* Accessibility Flags
  * Respect `Reduce Motion` by disabling Framer Motion animations and ticker scroll.
  * `High Contrast` flips to Max-Payne icons automatically (gold accents read well).

* Idle Attract Events
  * After 25s on Title, subtle change in hero art: swap background to `hero_1080.png` → `hero_1080.png` (noir→maxpayne or vice versa) for a single beat.
  * Optional: play a faint “metal creak” SFX.

* Screenshot Mode (dev-leak vibe)
  * Press `F10`: hide UI panels, show 4:3 mask bars, insert watermark “MYSTERIOUS TRAVIS • INTERNAL • 0.1.0-early (1731)”.
  * Save canvas as `PNG` via `<canvas>` capture (still cosmetic—just the UI layer).

* Version & Maintenance Windows
  * Rotate build number daily via `localStorage` seed.
  * Between `19:00–20:00` local time, `/queue` always returns `MT-BUILD-022 Maintenance Extended`, otherwise `MT-BUILD-019`.

* Keybind UI (real-looking)
  * Create `src/data/keybinds.json`; UI writes to localStorage but has no gameplay.
  * Include a “Restore Defaults” button (just resets JSON).

* Telemetry Stubs (believable)
* Fire `POST /telemetry` with `{ ev: 'menu_click', id: 'play' }`, etc. Ignore failures.
