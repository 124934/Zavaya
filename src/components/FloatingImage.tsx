import React, { useEffect, useId, useMemo, useRef } from 'react';

interface FloatingImageProps {
  src: string;
  hoverSrc?: string;
  forceHover?: boolean;
  alt: string;
  className?: string;
  imgClassName?: string;
  seed?: number;
  floatAmplitude?: number;
  maxTilt?: number;
  parallaxSpeed?: number;
  dropShadow?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  title?: string;
  framed?: boolean;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  children?: React.ReactNode;
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export const FloatingImage: React.FC<FloatingImageProps> = ({
  src,
  hoverSrc,
  forceHover = false,
  alt,
  className = '',
  imgClassName = '',
  seed,
  floatAmplitude,
  maxTilt = 14,
  parallaxSpeed,
  dropShadow = 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.08))',
  onClick,
  title,
  framed = false,
  loading = 'lazy',
  fetchPriority = 'auto',
  children,
}) => {
  const reactId = useId();
  const outerRef = useRef<HTMLDivElement | null>(null);
  const tiltLayerRef = useRef<HTMLDivElement | null>(null);

  // Unique per-image timing, amplitude, sway, and scroll depth
  const config = useMemo(() => {
    const h = seed !== undefined ? Math.abs(seed * 2654435761) : hashString(`${reactId}-${src}`);
    const amp = floatAmplitude ?? (10 + (h % 7)); // 10px to 16px
    const duration = 4.4 + ((h % 24) / 10); // 4.4s to 6.7s
    const delay = -((h % 45) / 10); // -0.0s to -4.4s phase offset
    const swayX = ((h % 2 === 0 ? 1 : -1) * (3 + (h % 4))); // ±3px to ±6px
    const swayRot = ((h % 3 === 0 ? 1 : -1) * (1.2 + ((h % 12) / 10))); // ±1.2deg to ±2.3deg
    const pSpeed = parallaxSpeed ?? (0.03 + ((h % 6) * 0.01)); // 0.03 to 0.08
    const depthZ = 8 + (h % 18); // 8px to 25px
    const touchPhase = (h % 628) / 100;
    return { amp, duration, delay, swayX, swayRot, pSpeed, depthZ, touchPhase };
  }, [reactId, src, seed, floatAmplitude, parallaxSpeed]);

  useEffect(() => {
    const outer = outerRef.current;
    const layer = tiltLayerRef.current;
    if (!outer || !layer) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
      layer.style.transform = 'none';
      return;
    }

    const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    let rafId: number | null = null;
    let isHovering = false;

    let currentRx = 0;
    let currentRy = 0;
    let currentPy = 0;
    let currentScale = 1;

    let targetRx = 0;
    let targetRy = 0;
    let targetPy = 0;
    let targetScale = 1;

    const computeScrollTargets = () => {
      const rect = outer.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const centerOffset = rect.top + rect.height / 2 - viewportH / 2;
      targetPy = Math.max(-24, Math.min(24, -centerOffset * config.pSpeed));

      if (isTouchDevice && !isHovering) {
        const scrollWave = window.scrollY * 0.008 + config.touchPhase;
        targetRx = Math.sin(scrollWave) * 6;
        targetRy = Math.cos(scrollWave * 0.8) * 7;
      }
    };

    const tick = () => {
      const ease = 0.12;
      currentRx += (targetRx - currentRx) * ease;
      currentRy += (targetRy - currentRy) * ease;
      currentPy += (targetPy - currentPy) * ease;
      currentScale += (targetScale - currentScale) * ease;

      layer.style.transform = `perspective(950px) translate3d(0, ${currentPy.toFixed(2)}px, ${config.depthZ}px) rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg) scale3d(${currentScale.toFixed(3)}, ${currentScale.toFixed(3)}, 1)`;

      const settled =
        Math.abs(targetRx - currentRx) < 0.02 &&
        Math.abs(targetRy - currentRy) < 0.02 &&
        Math.abs(targetPy - currentPy) < 0.05 &&
        Math.abs(targetScale - currentScale) < 0.002;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleLocalPointerMove = (e: PointerEvent) => {
      if (isTouchDevice) return;
      const rect = outer.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      isHovering = true;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      const clampedX = Math.max(-1, Math.min(1, nx));
      const clampedY = Math.max(-1, Math.min(1, ny));

      targetRy = clampedX * maxTilt;
      targetRx = -clampedY * maxTilt;
      targetScale = 1.04;
      scheduleTick();
    };

    const handleLocalPointerLeave = () => {
      if (isTouchDevice) return;
      isHovering = false;
      targetRx = 0;
      targetRy = 0;
      targetScale = 1;
      scheduleTick();
    };

    const handleWindowPointerMove = (e: PointerEvent) => {
      if (isTouchDevice || isHovering) return;
      const vw = window.innerWidth || 1200;
      const vh = window.innerHeight || 800;
      const gx = (e.clientX / vw) * 2 - 1;
      const gy = (e.clientY / vh) * 2 - 1;
      targetRy = gx * 4.5;
      targetRx = -gy * 4.5;
      targetScale = 1;
      scheduleTick();
    };

    const handleScroll = () => {
      computeScrollTargets();
      scheduleTick();
    };

    computeScrollTargets();
    scheduleTick();

    outer.addEventListener('pointermove', handleLocalPointerMove);
    outer.addEventListener('pointerleave', handleLocalPointerLeave);
    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      outer.removeEventListener('pointermove', handleLocalPointerMove);
      outer.removeEventListener('pointerleave', handleLocalPointerLeave);
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [config, maxTilt]);

  return (
    <div
      ref={outerRef}
      onClick={onClick}
      title={title}
      className={`relative ${framed ? '' : 'bg-transparent border-0 shadow-none overflow-visible'} ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        ref={tiltLayerRef}
        className="w-full h-full will-change-transform bg-transparent"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="w-full h-full floating-3d-bob will-change-transform bg-transparent flex items-center justify-center"
          style={
            {
              '--float-y': `-${config.amp}px`,
              '--sway-x': `${config.swayX}px`,
              '--sway-r': `${config.swayRot}deg`,
              animationDuration: `${config.duration}s`,
              animationDelay: `${config.delay}s`,
            } as React.CSSProperties
          }
        >
          <img
            src={src}
            alt={alt}
            loading={loading}
            decoding="async"
            fetchPriority={fetchPriority}
            className={`bg-transparent select-none ${
              hoverSrc
                ? `transition-opacity duration-300 ease-out ${
                    forceHover ? 'opacity-0' : 'group-hover:opacity-0'
                  }`
                : ''
            } ${imgClassName}`}
            style={{ filter: dropShadow }}
            referrerPolicy="no-referrer"
            draggable={false}
          />
          {hoverSrc && (
            <img
              src={hoverSrc}
              alt={`${alt} worn view`}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 bg-transparent select-none pointer-events-none transition-opacity duration-300 ease-out ${
                forceHover ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              } ${imgClassName}`}
              style={{ filter: dropShadow }}
              referrerPolicy="no-referrer"
              draggable={false}
            />
          )}
        </div>
      </div>
      {children}
    </div>
  );
};
