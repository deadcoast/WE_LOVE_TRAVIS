import { useEffect, useState } from 'react';
import { fetchNews, NewsItem } from '@/lib/fakeApi';
import { Panel } from '@/components/ui/Panel';

export function News() {
  const [items, setItems] = useState<NewsItem[]>([]);
  useEffect(() => { fetchNews().then(setItems); }, []);
  return (
    <div className="min-h-screen bg-background text-onBackground p-8">
      <h2 className="text-3xl font-bold text-primary mb-6">News</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((n) => (
          <Panel key={n.id}>
            <div className="text-xl font-semibold">{n.title}</div>
            <div className="text-xs text-onSurfaceVariant">{new Date(n.ts).toLocaleString()}</div>
            <p className="mt-3 text-sm">{n.body_md}</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}