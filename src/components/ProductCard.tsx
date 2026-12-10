import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingCart, Eye, Check } from 'lucide-react';
import { FloatingImage } from './FloatingImage';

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

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1600);
    }
  };

  return (
    <div className="group bg-transparent flex flex-col justify-between">
      
      {/* Pure Edge-to-Edge Square Image Container */}
      <FloatingImage
        src={product.image}
        hoverSrc={product.hoverImage}
        alt={`${product.name} — ${product.gender === 'women' ? "Women's" : "Men's"} ${product.subcategory} by ZAVAYAA`}
        onClick={() => onViewDetails(product)}
        title={product.name}
        framed={true}
        maxTilt={10}
        floatAmplitude={5}
        className="relative aspect-square w-full cursor-pointer rounded-xl sm:rounded-2xl bg-white border border-[#C5A46D]/25 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        imgClassName="w-full h-full object-cover"
      >
        {/* Hover Overlay with Eye Icon Option */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex ${
            product.hoverImage
              ? 'items-end justify-end p-2.5 sm:p-3 bg-transparent'
              : 'items-center justify-center bg-black/15'
          } z-10 pointer-events-none`}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className={`pointer-events-auto ${
              product.hoverImage ? 'p-2 sm:p-2.5' : 'p-3 sm:p-3.5'
            } bg-white/95 text-[#1A1816] border border-[#C5A46D] rounded-full shadow-lg hover:bg-[#C5A46D] hover:text-white transition-colors cursor-pointer`}
            title="View Details"
            aria-label={`View details for ${product.name}`}
          >
            <Eye className={product.hoverImage ? 'w-3.5 h-3.5 sm:w-4 sm:h-4' : 'w-4 h-4 sm:w-5 sm:h-5'} />
          </button>
        </div>
      </FloatingImage>

      {/* Bottom Area: Product Name, Price, Discount, and Add to Cart */}
      <div className="px-0.5 sm:px-1 py-2.5 sm:py-3.5 space-y-2 sm:space-y-2.5">
        <h3 className="font-serif text-xs sm:text-base font-bold text-[#1A1816] line-clamp-1">
          <a
            href={`/product/${product.id}`}
            onClick={(e) => {
              e.preventDefault();
              onViewDetails(product);
            }}
            className="hover:text-[#B8924A] transition-colors cursor-pointer"
          >
            {product.name}
          </a>
        </h3>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex flex-col min-w-0">
            <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
              <span className="font-serif font-bold text-sm sm:text-base text-[#1A1816] tabular-nums whitespace-nowrap">
                Rs. {product.price.toLocaleString()}
              </span>
              {product.discount && (
                <span className="text-[10px] sm:text-[11px] font-bold text-[#B8924A] tracking-wide whitespace-nowrap">
                  {product.discount}% OFF
                </span>
              )}
            </div>
            {product.originalPrice && (
              <span className="text-[11px] sm:text-xs text-gray-400 line-through tabular-nums whitespace-nowrap">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`w-full sm:w-auto justify-center px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold rounded-lg sm:rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer shrink-0 whitespace-nowrap ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#1A1816] text-white hover:bg-[#C5A46D]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
};
