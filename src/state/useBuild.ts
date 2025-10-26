import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { telemetry } from '@/lib/telemetry';

export type BuildChannel = 'live' | 'ptu' | 'canary';

export type BuildState = {
  channel: BuildChannel;
  setChannel: (channel: BuildChannel) => void;
  getChannelColor: () => string;
  getChannelDot: () => string;
};

export const useBuild = create<BuildState>()(
  persist(
    (set, get) => ({
      channel: 'live',
      setChannel: (channel) => {
        set({ channel });
        telemetry.buildChannelChange(channel);
      },
      getChannelColor: () => {
        const { channel } = get();
        switch (channel) {
          case 'live': return '#00FF88'; // bright green
          case 'ptu': return '#FFB347'; // orange
          case 'canary': return '#FF6B6B'; // red
          default: return '#00FF88';
        }
      },
      getChannelDot: () => {
        const { channel } = get();
        switch (channel) {
          case 'live': return '●';
          case 'ptu': return '▲';
          case 'canary': return '◆';
          default: return '●';
        }
      },
    }),
    {
      name: 'build-storage',
    }
  )
);
