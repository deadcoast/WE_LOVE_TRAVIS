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