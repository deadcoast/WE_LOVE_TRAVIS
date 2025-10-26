import { useSettings } from '@/state/useSettings';
import { useBuild } from '@/state/useBuild';
import { Panel } from '@/components/ui/Panel';
import { KeybindSettings } from '@/components/KeybindSettings';

export function Settings() {
  const { reduceMotion, setReduceMotion, contrast, setContrast, volume, setVolume } = useSettings();
  const { channel, setChannel, getChannelColor, getChannelDot } = useBuild();
  return (
    <div className="min-h-screen bg-background text-onBackground p-8">
      <h2 className="text-3xl font-bold text-primary mb-6">Settings</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <Panel title="Graphics">
          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" checked={reduceMotion} onChange={(e) => setReduceMotion(e.target.checked)} />
            Reduce Motion
          </label>
          <div className="mt-4">
            <div className="text-xs mb-1">Contrast</div>
            <select
              className="bg-surface border border-border rounded px-2 py-1 text-sm text-onBackground"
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
        <Panel title="Build Channel">
          <div className="text-xs mb-2">Current: <span style={{ color: getChannelColor() }}>{getChannelDot()}</span> {channel.toUpperCase()}</div>
          <div className="flex gap-2">
            {(['live', 'ptu', 'canary'] as const).map((ch) => (
              <button
                key={ch}
                onClick={() => setChannel(ch)}
                className={`px-3 py-1 text-xs rounded border ${
                  channel === ch 
                    ? 'border-primary bg-primary/20 text-primary' 
                    : 'border-border bg-surface text-onSurface hover:border-primary/50'
                }`}
              >
                {ch.toUpperCase()}
              </button>
            ))}
          </div>
        </Panel>
      </div>
      
      <div className="mt-8">
        <KeybindSettings />
      </div>
    </div>
  );
}