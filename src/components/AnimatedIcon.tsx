import { useEffect, useRef } from 'react';

interface AnimatedIconProps {
  type: 'radial-pulse' | 'orbital-pulse' | 'pendulum-wave' | 'pulse-wave' | 'concentric-rings' | 'sequential-pulse' | 'oscillating-dots' | 'pulsing-grid' | 'spiral-galaxy';
  size?: number;
  className?: string;
  iconPath?: string;
}

export const AnimatedIcon: React.FC<AnimatedIconProps> = ({ 
  type, 
  size = 48, 
  className = '',
  iconPath
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = size;
    canvas.height = size;

    let time = 0;
    let lastTime = 0;

    const animate = (timestamp: number) => {
      if (!lastTime) lastTime = timestamp;
      const deltaTime = timestamp - lastTime;
      lastTime = timestamp;
      time += deltaTime * 0.001;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const maxRadius = (size * 0.4);

      // Apply strawberry milk palette colors
      const tickleMePink = '#FF8DBD';
      const amaranthPink = '#DD8BAE';
      const lavenderPink = '#FFB3D1';
      const fairyTale = '#E8C5D5';

      switch (type) {
        case 'radial-pulse':
          // Central dot
          ctx.beginPath();
          ctx.arc(centerX, centerY, 3, 0, Math.PI * 2);
          ctx.fillStyle = fairyTale;
          ctx.fill();

          // Pulse waves - exact implementation from template
          const ringCount = 8;
          const dotsPerRing = 12;
          const pulseSpeed = 0.35;
          
          for (let i = 0; i < ringCount; i++) {
            const pulsePhase = (time * pulseSpeed + i / ringCount) % 1;
            const ringRadius = pulsePhase * maxRadius;
            
            if (ringRadius < 5) continue;
            
            const opacity = 1 - pulsePhase;
            
            for (let j = 0; j < dotsPerRing; j++) {
              const angle = (j / dotsPerRing) * Math.PI * 2;
              const x = centerX + Math.cos(angle) * ringRadius;
              const y = centerY + Math.sin(angle) * ringRadius;
              const dotSize = 2.5 * (1 - pulsePhase * 0.5);
              
              ctx.beginPath();
              ctx.arc(x, y, dotSize, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
              ctx.fill();
            }
          }
          break;

        case 'orbital-pulse':
          // Orbital rings
          for (let i = 0; i < 3; i++) {
            const radius = 20 + i * 15;
            const rotation = time * 0.5 + i * Math.PI / 3;
            
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 141, 189, ${0.8 - i * 0.2})`;
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Orbiting dots
            for (let j = 0; j < 3; j++) {
              const angle = rotation + (j * Math.PI * 2 / 3);
              const x = centerX + Math.cos(angle) * radius;
              const y = centerY + Math.sin(angle) * radius;
              
              ctx.beginPath();
              ctx.arc(x, y, 3, 0, Math.PI * 2);
              ctx.fillStyle = amaranthPink;
              ctx.fill();
            }
          }
          break;

        case 'pendulum-wave':
          // Pendulum wave - exact implementation from template
          const pendulumCount = 15;
          const baseFrequency = 0.5;
          const pendulumLength = 90;
          const maxAngle = Math.PI / 12;
          
          // Calculate single angle for all pendulums
          const angle = Math.sin(time * baseFrequency * Math.PI) * maxAngle;
          
          // Draw pendulums - all moving in unison
          for (let i = 0; i < pendulumCount; i++) {
            const pendulumX = centerX - pendulumCount * 4 + i * 8;
            const pendulumY = centerY - pendulumLength;
            const bobX = pendulumX + Math.sin(angle) * pendulumLength;
            const bobY = pendulumY + Math.cos(angle) * pendulumLength;
            
            // Draw pendulum line
            ctx.beginPath();
            ctx.moveTo(pendulumX, pendulumY);
            ctx.lineTo(bobX, bobY);
            ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
            ctx.lineWidth = 1;
            ctx.stroke();
            
            // Draw pendulum bob
            ctx.beginPath();
            ctx.arc(bobX, bobY, 3, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
            ctx.fill();
            
            // Draw center
            ctx.beginPath();
            ctx.arc(pendulumX, pendulumY, 1, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
            ctx.fill();
          }
          break;

        case 'pulse-wave':
          // Pulse wave - exact implementation from template
          const dotRings = [
            { radius: 15, count: 6 },
            { radius: 30, count: 12 },
            { radius: 45, count: 18 },
            { radius: 60, count: 24 },
            { radius: 75, count: 30 }
          ];
          
          dotRings.forEach((ring, ringIndex) => {
            const wavePhase = (time * 0.8 + ringIndex * 0.2) % 1;
            const waveIntensity = Math.sin(wavePhase * Math.PI);
            
            for (let i = 0; i < ring.count; i++) {
              const angle = (i / ring.count) * Math.PI * 2;
              const x = centerX + Math.cos(angle) * ring.radius;
              const y = centerY + Math.sin(angle) * ring.radius;
              const dotSize = 1.5 + waveIntensity * 2;
              const opacity = 0.3 + waveIntensity * 0.7;
              
              ctx.beginPath();
              ctx.arc(x, y, dotSize, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
              ctx.fill();
            }
          });
          break;

        case 'concentric-rings':
          // Concentric rings
          for (let i = 0; i < 5; i++) {
            const radius = 10 + i * 8;
            const opacity = 0.8 - i * 0.15;
            const rotation = time * 0.3 + i * 0.2;
            
            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(rotation);
            
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 141, 189, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
            
            ctx.restore();
          }
          break;

        case 'sequential-pulse':
          // Sequential dots
          for (let i = 0; i < 5; i++) {
            const phase = (time * 2 + i * 0.4) % 1;
            const x = centerX - 20 + i * 10;
            const y = centerY + Math.sin(phase * Math.PI) * 10;
            const size = 2 + phase * 3;
            const opacity = 0.5 + phase * 0.5;
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 141, 189, ${opacity})`;
            ctx.fill();
          }
          break;

        case 'oscillating-dots':
          // Oscillating dots
          for (let i = 0; i < 3; i++) {
            const phase = (time * 1.5 + i * 0.3) % 1;
            const x = centerX - 15 + i * 15;
            const y = centerY + Math.sin(phase * Math.PI * 2) * 15;
            const size = 3 + Math.sin(phase * Math.PI) * 2;
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = i === 0 ? tickleMePink : i === 1 ? amaranthPink : lavenderPink;
            ctx.fill();
          }
          break;

        case 'pulsing-grid':
          // Grid of pulsing squares
          const gridSize = 3;
          const cellSize = size / gridSize;
          
          for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
              const phase = (time * 2 + i + j) % 1;
              const x = i * cellSize + cellSize / 2;
              const y = j * cellSize + cellSize / 2;
              const scale = 0.3 + phase * 0.7;
              const opacity = 0.5 + phase * 0.5;
              
              ctx.save();
              ctx.translate(x, y);
              ctx.scale(scale, scale);
              ctx.fillStyle = `rgba(255, 141, 189, ${opacity})`;
              ctx.fillRect(-cellSize/4, -cellSize/4, cellSize/2, cellSize/2);
              ctx.restore();
            }
          }
          break;

        case 'spiral-galaxy':
          // Spiral galaxy
          const spiralTurns = 3;
          const spiralRadius = maxRadius * 0.8;
          
          for (let i = 0; i < 50; i++) {
            const t = i / 50;
            const angle = t * spiralTurns * Math.PI * 2 + time * 0.5;
            const radius = t * spiralRadius;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            const size = 1 + t * 2;
            const opacity = 1 - t;
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 141, 189, ${opacity})`;
            ctx.fill();
          }
          break;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [type, size]);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className="block"
        style={{ width: size, height: size }}
      />
      {iconPath && (
        <img
          src={iconPath}
          alt=""
          className="absolute inset-0 w-full h-full object-contain"
          style={{ mixBlendMode: 'multiply' }}
        />
      )}
    </div>
  );
};
