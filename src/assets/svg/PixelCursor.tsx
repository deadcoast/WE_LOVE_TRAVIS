export function PixelCursor({ className = '' }: { className?: string }) {
    return (
      <svg className={className} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
        <rect x="1" y="1" width="1" height="8" fill="#E6F1EE"/>
        <rect x="2" y="2" width="1" height="7" fill="#E6F1EE"/>
        <rect x="3" y="3" width="1" height="6" fill="#E6F1EE"/>
        <rect x="4" y="4" width="1" height="5" fill="#E6F1EE"/>
        <rect x="5" y="5" width="1" height="4" fill="#E6F1EE"/>
        <rect x="6" y="6" width="1" height="3" fill="#E6F1EE"/>
        <rect x="7" y="7" width="1" height="2" fill="#E6F1EE"/>
        <rect x="8" y="8" width="1" height="1" fill="#E6F1EE"/>
      </svg>
    );
  }