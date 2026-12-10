import React from 'react';

interface Particle {
  id: number;
  left: string;
  top: string;
  size: number;
  color: string;
  glow: string;
  duration: string;
  delay: string;
  driftX: string;
  driftY: string;
}

const SPARKLES: Particle[] = Array.from({ length: 24 }, (_, idx) => {
  const isPink = idx % 2 === 0;
  const color = isPink
    ? idx % 4 === 0
      ? 'rgba(244, 114, 182, 0.42)'
      : 'rgba(236, 72, 153, 0.34)'
    : idx % 3 === 0
    ? 'rgba(197, 164, 109, 0.55)'
    : 'rgba(184, 146, 74, 0.48)';
  const glow = isPink
    ? '0 0 6px rgba(244, 114, 182, 0.35)'
    : '0 0 6px rgba(197, 164, 109, 0.4)';

  const leftPct = (idx * 41 + 7) % 96;
  const topPct = (idx * 29 + 11) % 92;
  const size = 2 + (idx % 3); // 2px to 4px tiny dots
  const duration = 6.5 + (idx % 6) * 1.1; // 6.5s to 12s
  const delay = -((idx * 0.9) % 7);
  const driftX = `${(idx % 2 === 0 ? 1 : -1) * (12 + (idx % 16))}px`;
  const driftY = `-${28 + (idx % 26)}px`;

  return {
    id: idx,
    left: `${leftPct}%`,
    top: `${topPct}%`,
    size,
    color,
    glow,
    duration: `${duration}s`,
    delay: `${delay.toFixed(1)}s`,
    driftX,
    driftY,
  };
});

export const SparkleParticles: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {SPARKLES.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full sparkle-particle will-change-transform"
          style={
            {
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: p.glow,
              '--sparkle-dx': p.driftX,
              '--sparkle-dy': p.driftY,
              animationDuration: p.duration,
              animationDelay: p.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
