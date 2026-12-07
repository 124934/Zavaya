import React from 'react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { Sparkles } from 'lucide-react';

interface NewArrivalsProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export const NewArrivals: React.FC<NewArrivalsProps> = ({
  products,
  onAddToCart,
  onViewDetails,
}) => {
  const newArrivals = products.filter((p) => p.isNewArrival);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C5A46D]/15 text-[#C5A46D] text-xs font-semibold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" /> Latest Collection
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#292723]">
          New Artificial Jewellery Arrivals
        </h1>
        <p className="text-sm text-gray-600 font-light">
          Discover our freshest artificial jewellery designs crafted for modern elegance in Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
        {newArrivals.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
};
