import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FloatingImage } from './FloatingImage';

interface HeroSliderProps {
  onShopNow: () => void;
  onExploreJewellery: () => void;
}

interface Slide {
  id: number;
  image: string;
  alt: string;
}

export const HeroSlider: React.FC<HeroSliderProps> = () => {
  const slides: Slide[] = [
    {
      id: 1,
      image: '/src/assets/images/hero_3d_bracelet.png',
      alt: 'Zavayaa Braided Chain Bracelet',
    },
    {
      id: 2,
      image: '/src/assets/images/hero_3d_ring.png',
      alt: 'Zavayaa Sculpted Signet Ring',
    },
    {
      id: 3,
      image: '/src/assets/images/hero_3d_earrings.png',
      alt: 'Zavayaa Filigree Crystal Chandelier Earrings',
    },
    {
      id: 4,
      image: '/src/assets/images/hero_3d_glasses.png',
      alt: 'Zavayaa Rimless Amber Gradient Glasses',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full h-[420px] sm:h-[510px] lg:h-[580px] overflow-hidden bg-gradient-to-b from-white via-[#FAF8F3]/60 to-white select-none flex items-center justify-center group">
      {/* Subtle 3D Ambient Stage Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-14 mx-auto w-[280px] sm:w-[420px] h-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(197,164,109,0.22)_0%,rgba(26,24,22,0.06)_45%,transparent_75%)] blur-xl"
      />

      {/* 3D Floating Transparent Cutout Jewellery Slides */}
      {slides.map((slide, idx) => {
        const isActive = idx === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 flex items-center justify-center px-6 pb-10 transition-all duration-700 ease-out ${
              isActive
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-0 scale-95 z-0 pointer-events-none'
            }`}
          >
            <FloatingImage
              src={slide.image}
              alt={slide.alt}
              seed={slide.id * 97}
              floatAmplitude={15}
              maxTilt={15}
              parallaxSpeed={0.04}
              framed={false}
              dropShadow="drop-shadow(0 26px 30px rgba(26, 24, 22, 0.20)) drop-shadow(0 10px 16px rgba(197, 164, 109, 0.16))"
              className="w-[290px] h-[290px] sm:w-[390px] sm:h-[390px] lg:w-[440px] lg:h-[440px] flex items-center justify-center"
              imgClassName="max-w-full max-h-full w-auto h-auto object-contain"
            />
          </div>
        );
      })}

      {/* Minimal Navigation Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous piece"
        className="hidden sm:flex absolute left-6 lg:left-12 z-20 w-10 h-10 rounded-full items-center justify-center bg-white/85 border border-[#C5A46D]/35 text-[#1A1816] hover:bg-[#1A1816] hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-sm cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next piece"
        className="hidden sm:flex absolute right-6 lg:right-12 z-20 w-10 h-10 rounded-full items-center justify-center bg-white/85 border border-[#C5A46D]/35 text-[#1A1816] hover:bg-[#1A1816] hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-sm cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators (Dots) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 bg-white/85 backdrop-blur-sm border border-[#C5A46D]/30 px-3.5 py-2 rounded-full shadow-sm">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === currentSlide
                ? 'w-8 h-2.5 bg-[#C5A46D]'
                : 'w-2.5 h-2.5 bg-[#1A1816]/25 hover:bg-[#1A1816]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
