# Project: mysterious-travis

Below is a complete, runnable Vite/React + Tailwind + Framer Motion + Zustand skeleton with a cosmetic start menu and a small pixel‑art asset pack (SVG). Copy these files into a folder named `mysterious-travis/` preserving paths.

---

## package.json
```json
{
  "name": "mysterious-travis",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "framer-motion": "^11.0.0",
    "howler": "^2.2.4",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.2",
    "zustand": "^4.5.2"
  },
  "devDependencies": {
    "@types/howler": "^2.2.11",
    "@types/node": "^22.5.4",
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.14",
    "typescript": "^5.6.2",
    "vite": "^5.4.6"
  }
}
```

---

## tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"]
}
```

---

## index.html
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MYSTERIOUS TRAVIS</title>
  </head>
  <body class="bg-slate-950">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## vite.config.ts
```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

---

## tailwind.config.js
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: '#142022',      // night-slate
        deepTeal: '#0A2A2F',   // deep teal
        rust: '#B2563F',       // rust
        willowLime: '#9BCB70', // willow-lime
      },
      fontFamily: {
        ui: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Inter', 'Arial'],
      },
    },
  },
  plugins: [],
};
```

---

## postcss.config.js
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

---

## src/index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --scanline-opacity: 0.08;
}

/* Subtle CRT scanline effect */
.scanlines::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    rgba(255,255,255,var(--scanline-opacity)) 0px,
    rgba(255,255,255,var(--scanline-opacity)) 1px,
    transparent 2px,
    transparent 3px
  );
  mix-blend-mode: overlay;
}

.pixelate {
  image-rendering: pixelated;
}
```

---

## src/main.tsx
```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import { TitleScreen } from './screens/TitleScreen';
import { PlayFlow } from './screens/PlayFlow';
import { News } from './screens/News';
import { PatchNotes } from './screens/PatchNotes';
import { Settings } from './screens/Settings';
import { Credits } from './screens/Credits';

const router = createBrowserRouter([
  { path: '/', element: <TitleScreen /> },
  { path: '/play', element: <PlayFlow /> },
  { path: '/news', element: <News /> },
  { path: '/patch', element: <PatchNotes /> },
  { path: '/settings', element: <Settings /> },
  { path: '/credits', element: <Credits /> },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
```

---

## src/state/useAudio.ts
```ts
import { Howl } from 'howler';

const sounds: Record<string, Howl> = {
  boot: new Howl({ src: ['/sfx/boot.mp3'], volume: 0.5 }),
  hover: new Howl({ src: ['/sfx/hover.mp3'], volume: 0.25 }),
  accept: new Howl({ src: ['/sfx/accept.mp3'], volume: 0.35 }),
  error: new Howl({ src: ['/sfx/error.mp3'], volume: 0.35 }),
};

export const play = (key: keyof typeof sounds) => {
  const s = sounds[key];
  if (s && s.state() === 'loaded') s.play();
};
```

---

## src/state/useSettings.ts
```ts
import { create } from 'zustand';

export type SettingsState = {
  reduceMotion: boolean;
  contrast: 'normal' | 'high';
  volume: number; // 0..1
  setReduceMotion: (v: boolean) => void;
  setContrast: (v: 'normal' | 'high') => void;
  setVolume: (v: number) => void;
};

export const useSettings = create<SettingsState>((set) => ({
  reduceMotion: false,
  contrast: 'normal',
  volume: 0.8,
  setReduceMotion: (v) => set({ reduceMotion: v }),
  setContrast: (v) => set({ contrast: v }),
  setVolume: (v) => set({ volume: Math.max(0, Math.min(1, v)) }),
}));
```

---

## src/lib/fakeApi.ts
```ts
// Minimal mock API with artificial latency
export type NewsItem = { id: string; title: string; ts: string; body_md: string; image?: string };

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function fetchNews(): Promise<NewsItem[]> {
  await delay(400 + Math.random() * 400);
  return [
    {
      id: 'n-001',
      title: 'LOCAL MENACE REPORTED',
      ts: '2025-10-20T18:22:00Z',
      body_md: 'Authorities investigate a *weeping willow* made of... hotdogs.',
      image: '/img/news/hotdog_willow_thumb.png',
    },
  ];
}

export async function fetchPatchNotes(): Promise<{ version: string; date: string; notes_md: string }> {
  await delay(300);
  return {
    version: '0.1.0',
    date: '2025-10-25',
    notes_md: '- Added Start Menu\n- Implemented fake anti-cheat\n- Known Issue: Prototype servers offline',
  };
}

export async function startQueue(): Promise<{ status: string; eta?: number; code?: string; msg?: string }[]> {
  // staged responses to simulate matchmaking
  await delay(600);
  return [
    { status: 'searching', eta: 35 },
    { status: 'allocating' },
    { status: 'error', code: 'MT-BUILD-019', msg: 'Prototype server offline' },
  ];
}
```

---

## src/assets/palette.ts
```ts
export const PALETTE = {
  night: '#142022',
  deepTeal: '#0A2A2F',
  rust: '#B2563F',
  willowLime: '#9BCB70',
  offWhite: '#E6F1EE',
};
```

---

## src/assets/svg/HotdogWillow.tsx
```tsx
// Pixel‑style SVG silhouette (hotdog weeping willow)
import { PALETTE } from '../palette';

export function HotdogWillow({ className = '' }: { className?: string }) {
  const c = PALETTE;
  return (
    <svg
      className={className}
      viewBox="0 0 128 72"
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="128" height="72" fill="none" />
      {/* trunk */}
      <rect x="60" y="28" width="8" height="30" fill={c.rust} />
      {/* crown strings */}
      {[20, 32, 44, 56, 72, 84, 96, 108].map((x, i) => (
        <rect key={i} x={x} y={16 + (i % 2)} width="2" height="24" fill={c.willowLime} />
      ))}
      {/* hotdog pods (hanging) */}
      {[22, 34, 46, 58, 74, 86, 98, 110].map((x, i) => (
        <rect key={i} x={x} y={40 + ((i + 1) % 2)} width="6" height="3" fill={c.rust} />
      ))}
      {/* ground shadow */}
      <rect x="40" y="60" width="48" height="3" fill={c.deepTeal} />
    </svg>
  );
}
```

---

## src/assets/svg/PixelCursor.tsx
```tsx
export function PixelCursor({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
      <rect x="1" y="1" width="1" height="8" fill="#E6F1EE"/>
      <rect x="2" y="2" width="1" height="7" fill="#E6F1EE"/>
      <rect x="3" y="3" width="1" height="6" fill="#E6F1EE"/>
      <rect x="4" y="4" width="1" height="5" fill="#E6F1EE"/>
      <rect x="5" y="5" width="1" height="4" fill="#E6F1EE"/>
      <rect x="6" y="6" width="1" height="3" fill="#E6F1EE"/>
      <rect x="7" y="7" width="1" height="2" fill="#E6F1EE"/>
      <rect x="8" y="8" width="1" height="1" fill="#E6F1EE"/>
    </svg>
  );
}
```

---

## src/assets/svg/Badge.tsx
```tsx
import { PALETTE } from '../palette';
export function Badge({ label = 'WILLOW WATCHER', className = '' }: { label?: string; className?: string }) {
  const stroke = '#0C3A40';
  return (
    <svg className={className} viewBox="0 0 160 48" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
      <rect x="1" y="1" width="158" height="46" fill={PALETTE.deepTeal} stroke={stroke} />
      <rect x="6" y="6" width="36" height="36" fill={PALETTE.willowLime} />
      {/* medal stripes */}
      <rect x="10" y="10" width="6" height="28" fill="#23393B" />
      <rect x="18" y="10" width="6" height="28" fill={PALETTE.rust} />
      <rect x="26" y="10" width="6" height="28" fill="#23393B" />
      <text x="52" y="30" fontFamily="monospace" fontSize="14" fill="#E6F1EE">{label}</text>
    </svg>
  );
}
```

---

## src/components/ui/Button.tsx
```tsx
import { motion } from 'framer-motion';
import { play } from '@/state/useAudio';
import { clsx } from 'clsx';

export function UIButton({
  children,
  onClick,
  variant = 'primary',
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  className?: string;
}) {
  return (
    <motion.button
      onHoverStart={() => play('hover')}
      onClick={() => {
        play('accept');
        onClick?.();
      }}
      className={clsx(
        'px-6 py-3 rounded-md font-ui text-sm tracking-wide',
        variant === 'primary' && 'bg-willowLime text-night hover:brightness-95',
        variant === 'ghost' && 'bg-transparent text-willowLime hover:text-offWhite',
        'border border-deepTeal/60 shadow-[0_0_0_1px_rgba(0,0,0,0.4)_inset] transition',
        className
      )}
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
    >
      {children}
    </motion.button>
  );
}
```

---

## src/components/ui/Panel.tsx
```tsx
import { clsx } from 'clsx';
export const Panel: React.FC<React.PropsWithChildren<{ title?: string; className?: string }>> = ({ title, className, children }) => (
  <div className={clsx('bg-deepTeal/60 border border-deepTeal/50 rounded-xl p-6 backdrop-blur', className)}>
    {title && <div className="text-offWhite/80 text-xs mb-3 tracking-widest">{title}</div>}
    {children}
  </div>
);
```

---

## src/screens/TitleScreen.tsx
```tsx
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { HotdogWillow } from '@/assets/svg/HotdogWillow';
import { UIButton } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';

export function TitleScreen() {
  const nav = useNavigate();
  return (
    <div className="relative min-h-screen text-offWhite overflow-hidden bg-gradient-to-b from-night to-deepTeal">
      <div className="absolute inset-0 scanlines" />
      {/* Parallax Layers */}
      <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ duration: 1.2 }}>
        <div className="absolute left-1/2 -translate-x-1/2 top-24">
          <HotdogWillow className="w-[640px] h-auto pixelate" />
        </div>
      </motion.div>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <motion.h1
          className="text-5xl md:text-7xl font-black tracking-widest text-willowLime drop-shadow"
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          MYSTERIOUS TRAVIS
        </motion.h1>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Panel title="MENU">
            <div className="flex flex-col gap-3">
              <UIButton onClick={() => nav('/play')}>Play</UIButton>
              <UIButton variant="ghost">Continue (Locked)</UIButton>
              <UIButton onClick={() => nav('/settings')} variant="ghost">Settings</UIButton>
              <UIButton onClick={() => nav('/news')} variant="ghost">News</UIButton>
              <UIButton onClick={() => nav('/patch')} variant="ghost">Patch Notes</UIButton>
              <UIButton onClick={() => nav('/credits')} variant="ghost">Credits</UIButton>
            </div>
          </Panel>

          <Panel title="LORE" className="md:col-span-2">
            <p className="text-sm leading-relaxed text-offWhite/90">
              TRAVIS, THE MYSTERIOUS FRONT END DEVELOPER—ELUSIVE, RESERVED. LITTLE DID ANYONE KNOW HIS SECRET IDENTITY: <span className="text-willowLime font-semibold">GLIZZY DANGER</span>.
              THE PRESS CLAIMS HE LEAVES A WEEPING WILLOW OF HOTDOGS IN HIS WAKE.
            </p>
            <div className="mt-4 text-xs text-offWhite/60">Tip: Idle here and watch for… movement.</div>
          </Panel>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Panel title="NEWS TICKER" className="md:col-span-2">
            <div className="whitespace-nowrap overflow-hidden">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: '-100%' }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="text-sm"
              >
                LOCAL MENACE STRIKES AGAIN • UNKNOWN STRING ART FOUND IN ALLEY • WEEPING WILLOW? OR WEEPING BUNS? • AUTHORITIES BAFFLED •
              </motion.div>
            </div>
          </Panel>
          <Panel title="BUILD">
            <div className="text-xs text-offWhite/80">
              Version 0.1.0-early (build 1731)
            </div>
          </Panel>
        </div>
      </main>
    </div>
  );
}
```

---

## src/screens/PlayFlow.tsx
```tsx
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { startQueue } from '@/lib/fakeApi';
import { Panel } from '@/components/ui/Panel';

export function PlayFlow() {
  const [stage, setStage] = useState<'anti' | 'shader' | 'queue' | 'done'>('anti');
  const [log, setLog] = useState<string[]>([]);
  const [error, setError] = useState<{ code: string; msg: string } | null>(null);

  useEffect(() => {
    const go = async () => {
      setLog((l) => [...l, 'Running anti-cheat…']);
      await new Promise((r) => setTimeout(r, 900));
      setStage('shader');
      setLog((l) => [...l, 'Compiling shaders (7/7)…']);
      await new Promise((r) => setTimeout(r, 1200));
      setStage('queue');
      setLog((l) => [...l, 'Connecting to queue…']);
      const frames = await startQueue();
      for (const f of frames) {
        await new Promise((r) => setTimeout(r, 1000));
        if (f.status === 'searching') setLog((l) => [...l, `Searching (ETA ${f.eta}s)…`]);
        if (f.status === 'allocating') setLog((l) => [...l, 'Allocating server…']);
        if (f.status === 'error') {
          setError({ code: f.code!, msg: f.msg! });
          setStage('done');
          setLog((l) => [...l, `${f.code}: ${f.msg}`]);
        }
      }
    };
    void go();
  }, []);

  return (
    <div className="min-h-screen bg-night text-offWhite px-6 py-16">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <h2 className="text-3xl font-bold text-willowLime">Launching…</h2>
        <Panel>
          <ul className="text-sm space-y-1">
            {log.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </Panel>

        {error ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 border border-rust/60 bg-rust/10 rounded-md">
            <div className="text-rust font-mono text-sm">{error.code}</div>
            <div className="text-offWhite/90">{error.msg}</div>
            <div className="text-offWhite/60 text-xs mt-2">Retry later. Maintenance window may be active.</div>
          </motion.div>
        ) : (
          <div className="text-offWhite/60 text-sm">Working…</div>
        )}
      </div>
    </div>
  );
}
```

---

## src/screens/News.tsx
```tsx
import { useEffect, useState } from 'react';
import { fetchNews, NewsItem } from '@/lib/fakeApi';
import { Panel } from '@/components/ui/Panel';

export function News() {
  const [items, setItems] = useState<NewsItem[]>([]);
  useEffect(() => { fetchNews().then(setItems); }, []);
  return (
    <div className="min-h-screen bg-night text-offWhite p-8">
      <h2 className="text-3xl font-bold text-willowLime mb-6">News</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((n) => (
          <Panel key={n.id}>
            <div className="text-xl font-semibold">{n.title}</div>
            <div className="text-xs text-offWhite/60">{new Date(n.ts).toLocaleString()}</div>
            <p className="mt-3 text-sm">{n.body_md}</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}
```

---

## src/screens/PatchNotes.tsx
```tsx
import { useEffect, useState } from 'react';
import { fetchPatchNotes } from '@/lib/fakeApi';
import { Panel } from '@/components/ui/Panel';

export function PatchNotes() {
  const [data, setData] = useState<{ version: string; date: string; notes_md: string } | null>(null);
  useEffect(() => { fetchPatchNotes().then(setData); }, []);
  return (
    <div className="min-h-screen bg-night text-offWhite p-8">
      <h2 className="text-3xl font-bold text-willowLime mb-6">Patch Notes</h2>
      {data && (
        <Panel>
          <div className="text-lg font-semibold">Version {data.version}</div>
          <div className="text-xs text-offWhite/60">{data.date}</div>
          <pre className="mt-3 text-sm whitespace-pre-wrap">{data.notes_md}</pre>
        </Panel>
      )}
    </div>
  );
}
```

---

## src/screens/Settings.tsx
```tsx
import { useSettings } from '@/state/useSettings';
import { Panel } from '@/components/ui/Panel';

export function Settings() {
  const { reduceMotion, setReduceMotion, contrast, setContrast, volume, setVolume } = useSettings();
  return (
    <div className="min-h-screen bg-night text-offWhite p-8">
      <h2 className="text-3xl font-bold text-willowLime mb-6">Settings</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <Panel title="Graphics">
          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" checked={reduceMotion} onChange={(e) => setReduceMotion(e.target.checked)} />
            Reduce Motion
          </label>
          <div className="mt-4">
            <div className="text-xs mb-1">Contrast</div>
            <select
              className="bg-deepTeal/70 border border-deepTeal/50 rounded px-2 py-1 text-sm"
              value={contrast}
              onChange={(e) => setContrast(e.target.value as any)}
            >
              <option value="normal">Normal</option>
              <option value="high">High</option>
            </select>
          </div>
        </Panel>
        <Panel title="Audio">
          <div className="text-xs mb-1">Master Volume ({Math.round(volume * 100)}%)</div>
          <input type="range" min={0} max={1} step={0.01} value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} />
        </Panel>
      </div>
    </div>
  );
}
```

---

## src/screens/Credits.tsx
```tsx
export function Credits() {
  return (
    <div className="min-h-screen bg-night text-offWhite p-8">
      <h2 className="text-3xl font-bold text-willowLime mb-6">Credits</h2>
      <ul className="space-y-1 text-sm">
        <li>Executive Producer – YOU</li>
        <li>Frontend Phantom – Travis</li>
        <li>Audio Stings – Generated</li>
        <li>Pixel Assets – In‑house</li>
        <li>Special Thanks – The Willow</li>
      </ul>
    </div>
  );
}
```

---

## public/sfx/ (placeholders)
```
public/sfx/boot.mp3
public/sfx/hover.mp3
public/sfx/accept.mp3
public/sfx/error.mp3
```
*(Use any short UI click/stinger WAV/MP3s; file names must match.)*

---

## public/img/news/hotdog_willow_thumb.png
- Small 256×144 thumbnail (can be any PNG initially). Replace later with real pixel art.

---

# Run
1) `npm i`
2) `npm run dev`
3) Open the Title Screen → Press **Play** to see the fake launch flow and error code.

---
