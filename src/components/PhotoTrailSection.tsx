import React, { useState, useRef } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface PhotoTrailSectionProps {
  title: string;
  subtitle: string;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

interface TrailItem {
  id: number;
  x: number;
  y: number;
  img: string;
}

export const PhotoTrailSection: React.FC<PhotoTrailSectionProps> = ({
  title,
  subtitle,
  products,
  onAddToCart,
  onViewDetails,
}) => {
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const lastTimeRef = useRef(0);
  const counterRef = useRef(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastTimeRef.current < 80) return; // throttle
    lastTimeRef.current = now;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const randomProduct = products[Math.floor(Math.random() * products.length)];
    if (!randomProduct) return;

    const newItem: TrailItem = {
      id: counterRef.current++,
      x,
      y,
      img: randomProduct.image,
    };

    setTrail((prev) => [...prev.slice(-6), newItem]);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden py-10 px-4 sm:px-6 lg:px-8 rounded-3xl bg-[#1C1A17] border border-[#C5A46D]/20 shadow-xl my-12"
    >
      {/* Photo Trail Floating Elements */}
      {trail.map((item) => (
        <div
          key={item.id}
          className="absolute pointer-events-none w-16 h-16 rounded-full overflow-hidden border-2 border-[#C5A46D] shadow-2xl animate-ping opacity-30 transition-all duration-700 z-10"
          style={{
            left: item.x - 32,
            top: item.y - 32,
          }}
        >
          <img src={item.img} alt="Trail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      ))}

      <div className="relative z-20 max-w-7xl mx-auto space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-bold">{subtitle}</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF8F3]">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-[#161513] rounded-2xl border border-[#C5A46D]/30 overflow-hidden shadow-md">
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
