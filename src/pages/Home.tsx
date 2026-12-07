import React from 'react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight, Sparkles, ShieldCheck, Truck, RotateCcw, MessageCircle } from 'lucide-react';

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
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const affordableItems = products.filter((p) => p.isAffordable || p.price < 600).slice(0, 4);

  return (
    <div className="space-y-16 pb-20 bg-[#121212] text-[#FAF8F3]">
      
      {/* Top Automatic 4-Picture Hero Slider with High Visibility */}
      <HeroSlider
        onShopNow={() => setCurrentPage('shop')}
        onExploreJewellery={() => {
          setSelectedGender('women');
          setCurrentPage('jewellery');
        }}
      />

      {/* Features Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 bg-[#181818] p-8 rounded-3xl border border-[#D4AF37]/20 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Fast Delivery</h4>
              <p className="text-xs text-gray-400">Reliable nationwide shipping</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Premium Finish</h4>
              <p className="text-xs text-gray-400">Long-lasting luster</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#25D366] shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">WhatsApp Orders</h4>
              <p className="text-xs text-gray-400">Instant direct assistance</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Cash on Delivery</h4>
              <p className="text-xs text-gray-400">Pay upon delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Just Added</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1">New Arrivals</h2>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-xs font-semibold text-[#D4AF37] hover:text-white transition-colors flex items-center gap-1"
          >
            View Catalogue <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* Best Sellers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-[#181818] py-16 rounded-3xl border border-[#D4AF37]/20 shadow-lg">
        <div className="flex items-end justify-between px-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Customer Favourites</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1">Best Sellers</h2>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-xs font-semibold text-[#D4AF37] hover:text-white transition-colors flex items-center gap-1"
          >
            View Catalogue <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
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

      {/* Affordable Collection Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Value Range</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1">Affordable Daily Wear</h2>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-xs font-semibold text-[#D4AF37] hover:text-white transition-colors flex items-center gap-1"
          >
            View Catalogue <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
