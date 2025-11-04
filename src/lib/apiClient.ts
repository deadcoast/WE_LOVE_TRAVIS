const API_BASE = (import.meta as any).env?.VITE_API_BASE || "http://localhost:5179";

const withLatency = async <T>(p: Promise<T>) => p;

// Fallback data when API is not available
const fallbackData = {
  '/news': [
    {
      id: 'n-001',
      title: 'LOCAL MENACE REPORTED',
      ts: '2025-10-20T18:22:00Z',
      body_md: 'Authorities investigate a *weeping willow* made of... hotdogs.',
      image: '/assets/news/hotdog_willow_thumb.png'
    }
  ],
  '/patch-notes': {
    version: '0.1.0',
    date: '2025-10-25',
    notes_md: '- Added Start Menu\n- Implemented fake anti-cheat\n- Known Issue: Prototype servers offline'
  },
  '/queue': [
    { status: 'searching', eta: 35 },
    { status: 'allocating' },
    { status: 'error', code: 'MT-BUILD-019', msg: 'Prototype server offline' }
  ]
};

export const api = {
  get: async (path: string) => {
    try {
      const r = await fetch(`${API_BASE}${path}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    } catch (error) {
      console.warn('API not available, using fallback data:', error);
      return fallbackData[path as keyof typeof fallbackData];
    }
  },
  post: async (path: string, body?: any) => {
    try {
      const r = await fetch(`${API_BASE}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined
      });
      if (!r.ok && r.status !== 204) throw new Error(`HTTP ${r.status}`);
      return r.status === 204 ? null : r.json();
    } catch (error) {
      console.warn('API not available, using fallback data:', error);
      return fallbackData[path as keyof typeof fallbackData];
    }
  }
};
