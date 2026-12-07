import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSliderProps {
  onShopNow: () => void;
  onExploreJewellery: () => void;
}

interface Slide {
  id: number;
  image: string;
  alt: string;
}

interface GlassShard {
  id: number;
  clipPath: string;
  tx: string;
  ty: string;
  tz: string;
  rx: string;
  ry: string;
  rz: string;
  delay: string;
  sheenOpacity: number;
}

// 24 irregular triangular glass shards seamlessly tiling 100% of the hero frame
const SHARD_VERTICES: [number, number][][] = [
  [
    [0, 0],
    [25, 0],
    [52, 0],
    [76, 0],
    [100, 0],
  ],
  [
    [0, 33],
    [21, 29],
    [55, 38],
    [74, 28],
    [100, 36],
  ],
  [
    [0, 67],
    [29, 73],
    [46, 62],
    [80, 71],
    [100, 65],
  ],
  [
    [0, 100],
    [24, 100],
    [51, 100],
    [77, 100],
    [100, 100],
  ],
];

const GLASS_SHARDS: GlassShard[] = (() => {
  const shards: GlassShard[] = [];
  let id = 0;

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const tl = SHARD_VERTICES[row][col];
      const tr = SHARD_VERTICES[row][col + 1];
      const bl = SHARD_VERTICES[row + 1][col];
      const br = SHARD_VERTICES[row + 1][col + 1];

      const triangles: [[number, number], [number, number], [number, number]][] =
        (row + col) % 2 === 0
          ? [
              [tl, tr, br],
              [tl, br, bl],
            ]
          : [
              [tl, tr, bl],
              [tr, br, bl],
            ];

      triangles.forEach((tri, tIdx) => {
        const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
        const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;

        // Impact origin near center-left
        const dx = cx - 48;
        const dy = cy - 46;
        const dist = Math.hypot(dx, dy) || 1;
        const impulse = 190 + ((id * 43) % 180);

        const tx = Math.round((dx / dist) * impulse + ((id % 3) - 1) * 40);
        const ty = Math.round((dy / dist) * impulse + 85 + tIdx * 35);
        const tz = 160 + ((id * 61) % 280);
        const rx = (id % 2 === 0 ? 1 : -1) * (35 + ((id * 19) % 55));
        const ry = (id % 3 === 0 ? 1 : -1) * (25 + ((id * 29) % 55));
        const rz = (id % 2 === 0 ? 1 : -1) * (20 + ((id * 23) % 50));
        const delay = Math.round((dist / 75) * 110);
        const sheenOpacity = id % 3 === 0 ? 0.32 : id % 2 === 0 ? 0.18 : 0.08;

        shards.push({
          id: id++,
          clipPath: `polygon(${tri[0][0]}% ${tri[0][1]}%, ${tri[1][0]}% ${tri[1][1]}%, ${tri[2][0]}% ${tri[2][1]}%)`,
          tx: `${tx}px`,
          ty: `${ty}px`,
          tz: `${tz}px`,
          rx: `${rx}deg`,
          ry: `${ry}deg`,
          rz: `${rz}deg`,
          delay: `${delay}ms`,
          sheenOpacity,
        });
      });
    }
  }
  return shards;
})();

const CRACK_LINES: string[] = (() => {
  const lines: string[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const tl = SHARD_VERTICES[row][col];
      const tr = SHARD_VERTICES[row][col + 1];
      const bl = SHARD_VERTICES[row + 1][col];
      const br = SHARD_VERTICES[row + 1][col + 1];
      lines.push(`M${tl[0]},${tl[1]} L${tr[0]},${tr[1]}`);
      lines.push(`M${tl[0]},${tl[1]} L${bl[0]},${bl[1]}`);
      if ((row + col) % 2 === 0) {
        lines.push(`M${tl[0]},${tl[1]} L${br[0]},${br[1]}`);
      } else {
        lines.push(`M${tr[0]},${tr[1]} L${bl[0]},${bl[1]}`);
      }
    }
  }
  return lines;
})();

export const HeroSlider: React.FC<HeroSliderProps> = ({
  onExploreJewellery,
}) => {
  const slides: Slide[] = [
    {
      id: 1,
      image: '/src/assets/images/hero_jewellery_banner_1796558918660.jpg',
      alt: 'Zavayaa Luxury Artificial Jewellery Collection',
    },
    {
      id: 2,
      image: '/src/assets/images/slider_royal_choker_1796565276780.jpg',
      alt: 'Zavayaa Royal Bridal Choker Collection',
    },
    {
      id: 3,
      image: '/src/assets/images/slider_men_collection_1796565276743.jpg',
      alt: "Zavayaa Men's Luxury Chains and Rings",
    },
    {
      id: 4,
      image: '/src/assets/images/featured_necklace_1796558919333.jpg',
      alt: 'Zavayaa Handcrafted Heritage Necklace',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [shatteringSlide, setShatteringSlide] = useState<number | null>(null);
  const [shatterKey, setShatterKey] = useState(0);
  const shatterTimerRef = useRef<number | null>(null);

  const triggerSlideTransition = useCallback(
    (nextIndex: number) => {
      if (nextIndex === currentSlide) return;
      if (shatterTimerRef.current) {
        window.clearTimeout(shatterTimerRef.current);
      }
      setShatteringSlide(currentSlide);
      setShatterKey((prev) => prev + 1);
      setCurrentSlide(nextIndex);

      shatterTimerRef.current = window.setTimeout(() => {
        setShatteringSlide(null);
      }, 1350);
    },
    [currentSlide]
  );

  // Automatic slide transition with glass shatter effect every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const next = (currentSlide + 1) % slides.length;
      triggerSlideTransition(next);
    }, 4000);
    return () => clearInterval(timer);
  }, [currentSlide, slides.length, triggerSlideTransition]);

  useEffect(() => {
    return () => {
      if (shatterTimerRef.current) {
        window.clearTimeout(shatterTimerRef.current);
      }
    };
  }, []);

  const activeSlide = slides[currentSlide];

  return (
    <div className="relative w-full h-[460px] sm:h-[560px] lg:h-[640px] overflow-hidden bg-[#0D0D0D] border-b border-[#D4AF37]/30 select-none">
      
      {/* Incoming / Active Slide Layer */}
      <div className="absolute inset-0 z-10">
        <img
          key={`active-img-${activeSlide.id}`}
          src={activeSlide.image}
          alt={activeSlide.alt}
          className="w-full h-full object-cover scale-105 transition-transform duration-7000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Subtle Edge Vignette so jewelry photos remain vivid and button stays crisp */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />
      </div>

      {/* Glass Shatter Effect Layer (Outgoing slide breaks into 24 3D glass shards) */}
      {shatteringSlide !== null && (
        <div
          key={`shatter-layer-${shatterKey}`}
          className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
          style={{ perspective: '1200px' }}
          aria-hidden="true"
        >
          {GLASS_SHARDS.map((shard) => (
            <div
              key={shard.id}
              className="absolute inset-0 glass-shard"
              style={
                {
                  clipPath: shard.clipPath,
                  '--tx': shard.tx,
                  '--ty': shard.ty,
                  '--tz': shard.tz,
                  '--rx': shard.rx,
                  '--ry': shard.ry,
                  '--rz': shard.rz,
                  '--delay': shard.delay,
                } as React.CSSProperties
              }
            >
              <img
                src={slides[shatteringSlide].image}
                alt=""
                className="w-full h-full object-cover scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Glossy Glass Facet Reflection */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, rgba(255,255,255,${shard.sheenOpacity}) 0%, rgba(212,175,55,0.08) 50%, rgba(0,0,0,0.35) 100%)`,
                }}
              />
            </div>
          ))}

          {/* Crisp White/Silver Glass Fracture Crack Lines */}
          <svg
            className="absolute inset-0 w-full h-full glass-crack-overlay"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {CRACK_LINES.map((d, idx) => (
              <path
                key={idx}
                d={d}
                stroke="rgba(255,255,255,0.88)"
                strokeWidth="0.28"
                fill="none"
              />
            ))}
          </svg>
        </div>
      )}

      {/* Only "Explore Jewellery" Option (No Extra Text on Slider) */}
      <div className="relative z-30 max-w-7xl mx-auto h-full px-6 sm:px-12 lg:px-16 flex items-center justify-start pointer-events-none">
        <button
          onClick={onExploreJewellery}
          className="pointer-events-auto px-7 py-3.5 bg-black/65 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold text-sm rounded-full hover:bg-[#D4AF37] hover:text-[#121212] transition-all backdrop-blur-md shadow-2xl flex items-center gap-2.5 group cursor-pointer"
        >
          <span>Explore Jewellery</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Slide Indicators (Dots) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => triggerSlideTransition(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === currentSlide
                ? 'w-8 h-2.5 bg-[#D4AF37]'
                : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

    </div>
  );
};
