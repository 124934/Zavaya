import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSliderProps {
  onShopNow: () => void;
  onExploreJewellery: () => void;
}

interface Slide {
  id: number;
  image: string;
  alt: string;
}

interface Interactive3DPieceProps {
  image: string;
  alt: string;
  isActive: boolean;
  priority?: boolean;
  onInteractChange: (interacting: boolean) => void;
}

const Interactive3DPiece: React.FC<Interactive3DPieceProps> = ({
  image,
  alt,
  isActive,
  priority = false,
  onInteractChange,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const objectRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef({
    dragging: false,
    hovered: false,
    startX: 0,
    startY: 0,
    startRotY: 0,
    startRotX: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    lastMoveTs: 0,
    lastInteractionTs: 0,
    // Unrestricted drag/inertia rotation (degrees)
    spinRotY: 0,
    spinRotX: 0,
    velY: 0,
    velX: 0,
    // Cursor hover tilt offset (degrees)
    hoverRotY: 0,
    hoverRotX: 0,
    // Rendered smoothed transforms
    currentRotY: 0,
    currentRotX: 0,
    targetScale: 1,
    currentScale: 1,
    idlePhase: 0,
  });

  useEffect(() => {
    const st = stateRef.current;
    if (!isActive) {
      st.dragging = false;
      st.hovered = false;
      st.spinRotY = 0;
      st.spinRotX = 0;
      st.velY = 0;
      st.velX = 0;
      st.hoverRotY = 0;
      st.hoverRotX = 0;
      st.targetScale = 1;
      onInteractChange(false);
      return;
    }

    const obj = objectRef.current;
    const shadow = shadowRef.current;
    const sheen = sheenRef.current;
    if (!obj) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      obj.style.transform = 'none';
      return;
    }

    let rafId: number;
    let lastTs = performance.now();

    const animate = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      const st = stateRef.current;

      if (!st.dragging) {
        // Apply rotational inertia coasting after drag release
        if (Math.abs(st.velY) > 0.05 || Math.abs(st.velX) > 0.05) {
          st.spinRotY += st.velY * dt * 60;
          st.spinRotX = Math.max(-72, Math.min(72, st.spinRotX + st.velX * dt * 60));
          st.velY *= Math.pow(0.93, dt * 60);
          st.velX *= Math.pow(0.92, dt * 60);
        } else {
          st.velY = 0;
          st.velX = 0;
        }

        // Gradually ease vertical tilt back & let user-inspected Y settle gently after dwell
        const msSinceInteract = ts - st.lastInteractionTs;
        if (!st.hovered && msSinceInteract > 3500) {
          // Normalize spinRotY to nearest full turn before easing back to idle
          const nearestTurn = Math.round(st.spinRotY / 360) * 360;
          st.spinRotY += (nearestTurn - st.spinRotY) * 0.025;
          st.spinRotX += (0 - st.spinRotX) * 0.035;
        }

        if (!st.hovered) {
          st.hoverRotY += (0 - st.hoverRotY) * 0.08;
          st.hoverRotX += (0 - st.hoverRotX) * 0.08;
        }

        st.idlePhase += dt * 1.2;
        st.targetScale = st.hovered ? 1.04 : 1;
      }

      const isUserControlling = st.dragging || st.hovered || Math.abs(st.velY) > 0.2;
      const idleY = isUserControlling ? 0 : Math.sin(st.idlePhase) * 12;
      const idleX = isUserControlling ? 0 : Math.cos(st.idlePhase * 0.75) * 5;

      const targetY = st.spinRotY + st.hoverRotY + idleY;
      const targetX = Math.max(-72, Math.min(72, st.spinRotX + st.hoverRotX + idleX));

      const ease = st.dragging ? 0.34 : 0.14;
      st.currentRotY += (targetY - st.currentRotY) * ease;
      st.currentRotX += (targetX - st.currentRotX) * ease;
      st.currentScale += (st.targetScale - st.currentScale) * 0.14;

      const floatY = st.dragging ? -6 : Math.sin(st.idlePhase * 1.35) * 8;

      obj.style.transform = `perspective(1200px) translate3d(0px, ${floatY.toFixed(
        2
      )}px, 40px) rotateX(${st.currentRotX.toFixed(2)}deg) rotateY(${st.currentRotY.toFixed(
        2
      )}deg) scale3d(${st.currentScale.toFixed(3)}, ${st.currentScale.toFixed(3)}, 1)`;

      if (shadow) {
        // Compute projected horizontal shadow shift cleanly across full 360° wraps
        const normAngle = (((st.currentRotY % 360) + 540) % 360) - 180;
        const sx = (-Math.sin((normAngle * Math.PI) / 180) * 26).toFixed(1);
        const sWidthFactor = (0.72 + 0.28 * Math.abs(Math.cos((normAngle * Math.PI) / 180))).toFixed(3);
        const sScale = (1 - Math.abs(floatY) * 0.008).toFixed(3);
        shadow.style.transform = `translate3d(${sx}px, 0px, 0px) scaleX(${sWidthFactor}) scale(${sScale})`;
      }

      if (sheen) {
        const normAngle = (((st.currentRotY % 360) + 540) % 360) - 180;
        const lightPos = 50 + normAngle * 0.35;
        sheen.style.background = `radial-gradient(circle at ${lightPos.toFixed(
          1
        )}% ${(45 - st.currentRotX * 0.5).toFixed(1)}%, rgba(255,255,255,0.24) 0%, transparent 56%)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, [isActive, onInteractChange]);

  const handlePointerEnter = () => {
    stateRef.current.hovered = true;
    stateRef.current.lastInteractionTs = performance.now();
    onInteractChange(true);
  };

  const handlePointerLeave = () => {
    const st = stateRef.current;
    st.hovered = false;
    if (!st.dragging) {
      st.hoverRotY = 0;
      st.hoverRotX = 0;
      st.lastInteractionTs = performance.now();
      onInteractChange(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.setPointerCapture(e.pointerId);
    const st = stateRef.current;
    st.dragging = true;
    st.hovered = true;
    st.velY = 0;
    st.velX = 0;
    st.startX = e.clientX;
    st.startY = e.clientY;
    st.lastPointerX = e.clientX;
    st.lastPointerY = e.clientY;
    st.lastMoveTs = performance.now();
    st.lastInteractionTs = performance.now();
    st.startRotY = st.spinRotY;
    st.startRotX = st.spinRotX;
    st.targetScale = 1.07;
    onInteractChange(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = stateRef.current;
    const now = performance.now();
    st.lastInteractionTs = now;

    if (st.dragging) {
      const dx = e.clientX - st.startX;
      const dy = e.clientY - st.startY;
      // Full unrestricted 360-degree+ rotation on horizontal drag + rich vertical tilt
      st.spinRotY = st.startRotY + dx * 0.85;
      st.spinRotX = Math.max(-72, Math.min(72, st.startRotX - dy * 0.5));

      const dtMs = Math.max(8, now - st.lastMoveTs);
      const stepDx = e.clientX - st.lastPointerX;
      const stepDy = e.clientY - st.lastPointerY;
      st.velY = Math.max(-14, Math.min(14, (stepDx * 0.85) / (dtMs / 16)));
      st.velX = Math.max(-6, Math.min(6, (-stepDy * 0.45) / (dtMs / 16)));
      st.lastPointerX = e.clientX;
      st.lastPointerY = e.clientY;
      st.lastMoveTs = now;
      return;
    }

    // Smooth cursor-hover 3D inspection even without clicking
    if (e.pointerType === 'mouse' && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      st.hovered = true;
      st.hoverRotY = nx * 90;
      st.hoverRotX = -ny * 46;
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (stage && stage.hasPointerCapture(e.pointerId)) {
      stage.releasePointerCapture(e.pointerId);
    }
    const st = stateRef.current;
    st.dragging = false;
    st.lastInteractionTs = performance.now();
    st.targetScale = st.hovered ? 1.04 : 1;
    if (!st.hovered) {
      onInteractChange(false);
    }
  };

  return (
    <div
      ref={stageRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className="relative w-[280px] h-[280px] sm:w-[min(480px,64svh)] sm:h-[min(480px,64svh)] lg:w-[min(580px,70svh)] lg:h-[min(580px,70svh)] xl:w-[min(640px,74svh)] xl:h-[min(640px,74svh)] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none select-none"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Dynamic 3D Floor Cast Shadow */}
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 sm:-bottom-4 w-44 sm:w-64 h-8 sm:h-11 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(26,24,22,0.22)_0%,rgba(197,164,109,0.14)_45%,transparent_72%)] blur-md will-change-transform"
      />

      {/* Multi-Depth Volumetric 3D Object Stack for True 360° Rotation */}
      <div
        ref={objectRef}
        className="relative w-full h-full flex items-center justify-center will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Rear Backplate (-10px) so 180° reverse views stay dimensional & metallic */}
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading={priority ? 'eager' : 'lazy'}
          className="pointer-events-none absolute max-w-[94%] max-h-[94%] w-auto h-auto object-contain opacity-90 brightness-[0.82] contrast-110"
          style={{ transform: 'translateZ(-10px)', backfaceVisibility: 'visible' }}
          draggable={false}
        />

        {/* Core Thickness Slices (-6px, -2px, +2px) */}
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading={priority ? 'eager' : 'lazy'}
          className="pointer-events-none absolute max-w-[94%] max-h-[94%] w-auto h-auto object-contain opacity-75 brightness-75"
          style={{ transform: 'translateZ(-6px)', backfaceVisibility: 'visible' }}
          draggable={false}
        />

        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading={priority ? 'eager' : 'lazy'}
          className="pointer-events-none absolute max-w-[94%] max-h-[94%] w-auto h-auto object-contain opacity-85 brightness-90"
          style={{ transform: 'translateZ(-2px)', backfaceVisibility: 'visible' }}
          draggable={false}
        />

        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading={priority ? 'eager' : 'lazy'}
          className="pointer-events-none absolute max-w-[94%] max-h-[94%] w-auto h-auto object-contain opacity-85 brightness-95"
          style={{ transform: 'translateZ(2px)', backfaceVisibility: 'visible' }}
          draggable={false}
        />

        {/* Primary Front 3D Cutout */}
        <img
          src={image}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className="relative max-w-[94%] max-h-[94%] w-auto h-auto object-contain select-none"
          style={{
            transform: 'translateZ(6px)',
            backfaceVisibility: 'visible',
            filter:
              'drop-shadow(0 22px 24px rgba(26, 24, 22, 0.22)) drop-shadow(0 8px 12px rgba(197, 164, 109, 0.16))',
          }}
          draggable={false}
        />

        {/* Dynamic Specular Light Reflection Layer */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full mix-blend-screen"
          style={{ transform: 'translateZ(10px)' }}
        />
      </div>
    </div>
  );
};

export const HeroSlider: React.FC<HeroSliderProps> = () => {
  const slides: Slide[] = [
    {
      id: 1,
      image: '/src/assets/images/hero_3d_earrings_real.png',
      alt: 'Lustrous Pearl Square Studs — ZAVAYAA',
    },
    {
      id: 2,
      image: '/src/assets/images/hero_3d_bracelet_torque.png',
      alt: 'Twisted Silver Torque Bracelet — ZAVAYAA',
    },
    {
      id: 3,
      image: '/src/assets/images/hero_3d_ring_real.png',
      alt: 'Simple Cute Solitaire Ring — ZAVAYAA',
    },
    {
      id: 4,
      image: '/src/assets/images/hero_3d_glasses_real.png',
      alt: 'Minimalist Square Gold-Bridge Glasses — ZAVAYAA',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (isInteracting) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [slides.length, isInteracting]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full h-[380px] sm:h-[calc(100svh-5rem)] lg:min-h-[580px] overflow-hidden bg-gradient-to-b from-white via-[#FAF8F3]/60 to-white select-none flex items-center justify-center group">
      {/* Interactive 3D Floating Transparent Cutout Jewellery Slides */}
      {slides.map((slide, idx) => {
        const isActive = idx === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 flex items-center justify-center px-4 pb-10 sm:pb-12 transition-all duration-700 ease-out ${
              isActive
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-0 scale-95 z-0 pointer-events-none'
            }`}
          >
            <Interactive3DPiece
              image={slide.image}
              alt={slide.alt}
              isActive={isActive}
              priority={idx === 0}
              onInteractChange={setIsInteracting}
            />
          </div>
        );
      })}

      {/* Navigation Arrows (accessible on mobile & desktop) */}
      <button
        onClick={prevSlide}
        aria-label="Previous piece"
        className="flex absolute left-2.5 sm:left-6 lg:left-12 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full items-center justify-center bg-white/90 border border-[#C5A46D]/35 text-[#1A1816] hover:bg-[#1A1816] hover:text-white transition-all sm:opacity-0 sm:group-hover:opacity-100 shadow-sm cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next piece"
        className="flex absolute right-2.5 sm:right-6 lg:right-12 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full items-center justify-center bg-white/90 border border-[#C5A46D]/35 text-[#1A1816] hover:bg-[#1A1816] hover:text-white transition-all sm:opacity-0 sm:group-hover:opacity-100 shadow-sm cursor-pointer"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Slide Indicators (Dots) */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-2.5 bg-white/85 backdrop-blur-sm border border-[#C5A46D]/30 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-sm">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === currentSlide
                ? 'w-7 sm:w-8 h-2 sm:h-2.5 bg-[#C5A46D]'
                : 'w-2 sm:w-2.5 h-2 sm:h-2.5 bg-[#1A1816]/25 hover:bg-[#1A1816]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
