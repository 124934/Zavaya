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
    <div className="space-y-16 pb-20 bg-white text-[#1A1816]">
      
      {/* Top Full-Bleed Automatic 4-Picture Hero Slider */}
      <HeroSlider
        onShopNow={() => setCurrentPage('shop')}
        onExploreJewellery={() => {
          setSelectedGender('women');
          setCurrentPage('jewellery');
        }}
      />

      {/* Features Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 bg-[#FAF8F3] p-8 rounded-3xl border border-[#C5A46D]/25 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B8924A] shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-[#1A1816]">Fast Delivery</h4>
              <p className="text-xs text-[#5C564E]">Reliable nationwide shipping</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B8924A] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-[#1A1816]">Premium Finish</h4>
              <p className="text-xs text-[#5C564E]">Long-lasting luster</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#25D366]/15 flex items-center justify-center text-[#1FA855] shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-[#1A1816]">WhatsApp Orders</h4>
              <p className="text-xs text-[#5C564E]">Instant direct assistance</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B8924A] shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-[#1A1816]">Cash on Delivery</h4>
              <p className="text-xs text-[#5C564E]">Pay upon delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section (3 items per row) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">Just Added</span>
            <h2 className="font-serif text-3xl font-bold text-[#1A1816] mt-1">New Arrivals</h2>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-xs font-semibold text-[#B8924A] hover:text-[#1A1816] transition-colors flex items-center gap-1 cursor-pointer"
          >
            View Catalogue <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newArrivals.map((product) => (
            <div key={product.id} className="transition-all duration-300 hover:-translate-y-1">
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers Section (3 items per row) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-[#FAF8F3] py-16 rounded-3xl border border-[#C5A46D]/25 shadow-sm">
        <div className="flex items-end justify-between px-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">Customer Favourites</span>
            <h2 className="font-serif text-3xl font-bold text-[#1A1816] mt-1">Best Sellers</h2>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-xs font-semibold text-[#B8924A] hover:text-[#1A1816] transition-colors flex items-center gap-1 cursor-pointer"
          >
            View Catalogue <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          {bestSellers.map((product) => (
            <div key={product.id} className="transition-all duration-300 hover:-translate-y-1">
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Affordable Collection Section (3 items per row) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">Value Range</span>
            <h2 className="font-serif text-3xl font-bold text-[#1A1816] mt-1">Affordable Daily Wear</h2>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-xs font-semibold text-[#B8924A] hover:text-[#1A1816] transition-colors flex items-center gap-1 cursor-pointer"
          >
            View Catalogue <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {affordableItems.map((product) => (
            <div key={product.id} className="transition-all duration-300 hover:-translate-y-1">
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
