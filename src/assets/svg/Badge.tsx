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