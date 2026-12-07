import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingCart, Eye, Check, Gem } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onViewDetails,
}) => {
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1600);
    }
  };

  return (
    <div className="group bg-[#141414] rounded-2xl overflow-hidden border border-[#D4AF37]/25 shadow-md hover:shadow-2xl hover:border-[#D4AF37]/70 transition-all duration-300 flex flex-col justify-between">
      
      {/* Pure 4D Jewelry Image Container */}
      <div
        onClick={() => onViewDetails(product)}
        className="relative aspect-[4/3] overflow-hidden bg-[#060606] cursor-pointer flex items-center justify-center"
        title={product.name}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1712] to-[#0B0B0B] text-[#D4AF37] p-4 text-center">
            <Gem className="w-8 h-8 mb-2 opacity-80" />
            <span className="text-xs font-serif text-gray-300 line-clamp-1">{product.name}</span>
          </div>
        )}

        {/* Hover Overlay with Eye Icon Option */}
        <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="p-3.5 bg-[#121212]/90 text-[#D4AF37] border border-[#D4AF37] rounded-full shadow-lg hover:bg-[#D4AF37] hover:text-[#121212] transition-colors cursor-pointer"
            title="View Details"
            aria-label={`View details for ${product.name}`}
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom Area: Product Name, Price, Discount, and Add to Cart */}
      <div className="px-4 py-3.5 border-t border-white/10 bg-[#141414] space-y-2.5">
        <h3
          onClick={() => onViewDetails(product)}
          className="font-serif text-sm sm:text-base font-bold text-white line-clamp-1 cursor-pointer hover:text-[#D4AF37] transition-colors"
        >
          {product.name}
        </h3>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col min-w-0">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="font-serif font-bold text-base text-white tabular-nums whitespace-nowrap">
                Rs. {product.price.toLocaleString()}
              </span>
              {product.discount && (
                <span className="text-[11px] font-bold text-[#D4AF37] tracking-wide whitespace-nowrap">
                  {product.discount}% OFF
                </span>
              )}
            </div>
            {product.originalPrice && (
              <span className="text-xs text-gray-500 line-through tabular-nums whitespace-nowrap">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer shrink-0 whitespace-nowrap ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#D4AF37] text-[#121212] hover:bg-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5 text-[#121212]" /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
};
