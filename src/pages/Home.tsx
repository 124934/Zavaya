import React from 'react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight, ShieldCheck, Truck, RotateCcw, MessageCircle } from 'lucide-react';

import { HeroSlider } from '../components/HeroSlider';

interface HomeProps {
  products: Product[];
  setCurrentPage: (page: string) => void;
  setSelectedGender: (gender: 'women' | 'men') => void;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export const Home: React.FC<HomeProps> = ({
  products,
  setCurrentPage,
  setSelectedGender,
  onAddToCart,
  onViewDetails,
}) => {
  const pickDiverse = (list: Product[]) => {
    const picked: Product[] = [];
    const seenSub = new Set<string>();
    for (const item of list) {
      const key = `${item.gender}-${item.subcategory}`;
      if (!seenSub.has(key)) {
        seenSub.add(key);
        picked.push(item);
      }
      if (picked.length >= 3) break;
    }
    return picked.length >= 3 ? picked : list.slice(0, 3);
  };

  const newArrivals = pickDiverse(products.filter((p) => p.isNewArrival));
  const bestSellers = pickDiverse(products.filter((p) => p.isBestSeller));
  const affordableItems = pickDiverse(products.filter((p) => p.isAffordable || p.price <= 1650));

  return (
    <div className="space-y-10 sm:space-y-16 pb-12 sm:pb-20 bg-white text-[#1A1816]">
      <h1 className="sr-only">
        ZAVAYAA — Artificial Jewellery &amp; Fashion Accessories in Pakistan
      </h1>

      {/* Top Full-Bleed Automatic 4-Picture Hero Slider */}
      <HeroSlider
        onShopNow={() => setCurrentPage('shop')}
        onExploreJewellery={() => {
          setSelectedGender('women');
          setCurrentPage('jewellery');
        }}
      />

      {/* Features Bar (Hidden on mobile view, visible on tablet & desktop) */}
      <section className="hidden sm:block max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6 bg-[#FAF8F3] p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#C5A46D]/25 shadow-sm">
          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B8924A] shrink-0">
              <Truck className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-xs sm:text-sm text-[#1A1816] leading-tight">Fast Delivery</h3>
              <p className="text-[11px] sm:text-xs text-[#5C564E] leading-snug">Reliable nationwide shipping</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B8924A] shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-xs sm:text-sm text-[#1A1816] leading-tight">Premium Finish</h3>
              <p className="text-[11px] sm:text-xs text-[#5C564E] leading-snug">Long-lasting luster</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#25D366]/15 flex items-center justify-center text-[#1FA855] shrink-0">
              <MessageCircle className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-xs sm:text-sm text-[#1A1816] leading-tight">WhatsApp Orders</h3>
              <p className="text-[11px] sm:text-xs text-[#5C564E] leading-snug">Instant direct assistance</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B8924A] shrink-0">
              <RotateCcw className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-xs sm:text-sm text-[#1A1816] leading-tight">Cash on Delivery</h3>
              <p className="text-[11px] sm:text-xs text-[#5C564E] leading-snug">Pay upon delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section (2 items on mobile, 3 per row desktop) */}
      <section className="max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6 space-y-5 sm:space-y-8">
        <div className="flex items-end justify-between gap-2">
          <div>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#B8924A] font-bold">Just Added</span>
            <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#1A1816] mt-0.5 sm:mt-1">New Arrivals</h2>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-xs font-semibold text-[#B8924A] hover:text-[#1A1816] transition-colors flex items-center gap-1 cursor-pointer shrink-0"
          >
            View Catalogue <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-8">
          {newArrivals.map((product, idx) => (
            <div
              key={product.id}
              className={`transition-all duration-300 hover:-translate-y-1 ${idx >= 2 ? 'hidden sm:block' : ''}`}
            >
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers Section (2 items on mobile, 3 per row desktop) */}
      <section className="max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6">
        <div className="space-y-5 sm:space-y-8 bg-[#FAF8F3] px-3.5 sm:px-6 py-8 sm:py-16 rounded-2xl sm:rounded-3xl border border-[#C5A46D]/25 shadow-sm">
          <div className="flex items-end justify-between gap-2 sm:px-2">
            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#B8924A] font-bold">Customer Favourites</span>
              <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#1A1816] mt-0.5 sm:mt-1">Best Sellers</h2>
            </div>
            <button
              onClick={() => setCurrentPage('shop')}
              className="text-xs font-semibold text-[#B8924A] hover:text-[#1A1816] transition-colors flex items-center gap-1 cursor-pointer shrink-0"
            >
              View Catalogue <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-8 sm:px-2">
            {bestSellers.map((product, idx) => (
              <div
                key={product.id}
                className={`transition-all duration-300 hover:-translate-y-1 ${idx >= 2 ? 'hidden sm:block' : ''}`}
              >
                <ProductCard
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetails={onViewDetails}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Affordable Collection Section (2 items on mobile, 3 per row desktop) */}
      <section className="max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6 space-y-5 sm:space-y-8">
        <div className="flex items-end justify-between gap-2">
          <div>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#B8924A] font-bold">Value Range</span>
            <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#1A1816] mt-0.5 sm:mt-1">Affordable Daily Wear</h2>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-xs font-semibold text-[#B8924A] hover:text-[#1A1816] transition-colors flex items-center gap-1 cursor-pointer shrink-0"
          >
            View Catalogue <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-8">
          {affordableItems.map((product, idx) => (
            <div
              key={product.id}
              className={`transition-all duration-300 hover:-translate-y-1 ${idx >= 2 ? 'hidden sm:block' : ''}`}
            >
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
