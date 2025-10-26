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