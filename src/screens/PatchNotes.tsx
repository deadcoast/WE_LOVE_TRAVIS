import { useEffect, useState } from 'react';
import { fetchPatchNotes } from '@/lib/fakeApi';
import { Panel } from '@/components/ui/Panel';

export function PatchNotes() {
  const [data, setData] = useState<{ version: string; date: string; notes_md: string } | null>(null);
  useEffect(() => { fetchPatchNotes().then(setData); }, []);
  return (
    <div className="min-h-screen bg-background text-onBackground p-8">
      <h2 className="text-3xl font-bold text-primary mb-6">Patch Notes</h2>
      {data && (
        <Panel>
          <div className="text-lg font-semibold">Version {data.version}</div>
          <div className="text-xs text-onSurfaceVariant">{data.date}</div>
          <pre className="mt-3 text-sm whitespace-pre-wrap">{data.notes_md}</pre>
        </Panel>
      )}
    </div>
  );
}