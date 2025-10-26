import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import defaultKeybinds from '@/data/keybinds.json';
import { telemetry } from '@/lib/telemetry';

export type KeybindCategory = 'movement' | 'combat' | 'interface' | 'special';
export type KeybindState = Record<string, string>;

export type KeybindsState = {
  keybinds: Record<KeybindCategory, KeybindState>;
  setKeybind: (category: KeybindCategory, action: string, key: string) => void;
  resetToDefaults: () => void;
  getKeybind: (category: KeybindCategory, action: string) => string;
};

export const useKeybinds = create<KeybindsState>()(
  persist(
    (set, get) => ({
      keybinds: defaultKeybinds as Record<KeybindCategory, KeybindState>,
      setKeybind: (category, action, key) => {
        set((state) => ({
          keybinds: {
            ...state.keybinds,
            [category]: {
              ...state.keybinds[category],
              [action]: key
            }
          }
        }));
        telemetry.keybindChange(action, key);
      },
      resetToDefaults: () => set({ keybinds: defaultKeybinds as Record<KeybindCategory, KeybindState> }),
      getKeybind: (category, action) => get().keybinds[category]?.[action] || '',
    }),
    {
      name: 'keybinds-storage',
    }
  )
);
