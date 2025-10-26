import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { startQueue } from '@/lib/fakeApi';
import { Panel } from '@/components/ui/Panel';
import tipsData from '@/data/tips.json';
import { telemetry } from '@/lib/telemetry';

export function PlayFlow() {
  const [stage, setStage] = useState<'anti' | 'shader' | 'queue' | 'done'>('anti');
  const [log, setLog] = useState<string[]>([]);
  const [error, setError] = useState<{ code: string; msg: string } | null>(null);
  const [currentTip, setCurrentTip] = useState<string>('');

  // Tip rotator
  useEffect(() => {
    if (stage === 'queue') {
      const tipInterval = setInterval(() => {
        const randomTip = tipsData[Math.floor(Math.random() * tipsData.length)];
        setCurrentTip(randomTip);
      }, 2500);
      return () => clearInterval(tipInterval);
    }
  }, [stage]);

  useEffect(() => {
    const go = async () => {
      telemetry.playFlowStart();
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
          telemetry.playFlowError(f.code!);
        }
      }
    };
    void go();
  }, []);

  return (
    <div className="min-h-screen bg-background text-onBackground px-6 py-16">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <h2 className="text-3xl font-bold text-primary">Launching…</h2>
        <Panel>
          <ul className="text-sm space-y-1">
            {log.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </Panel>

        {error ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 border border-error/60 bg-error/10 rounded-md">
            <div className="text-error font-mono text-sm">{error.code}</div>
            <div className="text-onBackground">{error.msg}</div>
            <div className="text-onSurfaceVariant text-xs mt-2">Retry later. Maintenance window may be active.</div>
          </motion.div>
        ) : stage === 'queue' && currentTip ? (
          <motion.div 
            key={currentTip}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 border border-secondary/30 bg-secondary/5 rounded-md"
          >
            <div className="text-secondary text-sm font-medium">Tip:</div>
            <div className="text-onSurface text-sm mt-1">{currentTip}</div>
          </motion.div>
        ) : (
          <div className="text-onSurfaceVariant text-sm">Working…</div>
        )}
      </div>
    </div>
  );
}