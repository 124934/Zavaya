import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingCart, MessageCircle, ArrowLeft, ShieldCheck, Truck, RotateCcw, Check } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product, qty: number) => void;
  setCurrentPage: (page: string) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
  product,
  onAddToCart,
  setCurrentPage,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const whatsappOrderUrl = `https://wa.me/923156658726?text=${encodeURIComponent(
    `Hello Zavayaa, I would like to order:\n*${product.name}* (Qty: ${quantity}) - Rs. ${(product.price * quantity).toLocaleString()}\nPlease confirm availability and delivery.`
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-white">
      
      {/* Back button on the LEFT */}
      <div className="flex justify-start">
        <button
          onClick={() => setCurrentPage('shop')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#181818] border border-[#D4AF37] text-[#D4AF37] text-xs font-semibold rounded-full hover:bg-[#D4AF37] hover:text-[#121212] transition-colors shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalogue
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Image Showcase */}
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#181818] border border-[#D4AF37]/30 shadow-md">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {product.discount && (
            <span className="absolute top-4 left-4 bg-[#D4AF37] text-[#121212] text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
              {product.discount}% OFF
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6 bg-[#181818] p-8 sm:p-10 rounded-3xl border border-[#D4AF37]/30 shadow-md">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              For {product.gender} · {product.subcategory}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 pt-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-white tabular-nums">
                Rs. {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-base text-gray-500 line-through tabular-nums">
                  Rs. {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-gray-300 font-light leading-relaxed border-t border-b border-white/10 py-4">
            {product.description}
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-gray-300">Quantity:</span>
              <div className="flex items-center border border-[#D4AF37]/40 rounded-xl overflow-hidden bg-[#222222]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-1.5 hover:bg-[#D4AF37] hover:text-[#121212] text-gray-300 font-bold transition-colors cursor-pointer"
                >
                  -
                </button>
                <span className="px-4 py-1 text-sm font-bold text-white tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-1.5 hover:bg-[#D4AF37] hover:text-[#121212] text-gray-300 font-bold transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons: Add to Cart with Cart Logo */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAdd}
                className={`flex-1 py-4 font-bold text-sm rounded-xl transition-all shadow-lg flex items-center justify-center gap-2.5 cursor-pointer ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#D4AF37] text-[#121212] hover:bg-white'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5 text-[#121212]" /> Add to Cart
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  onAddToCart(product, quantity);
                  setCurrentPage('cart');
                }}
                className="px-6 py-4 bg-[#222222] border border-[#D4AF37]/60 text-[#D4AF37] font-semibold text-sm rounded-xl hover:bg-[#D4AF37] hover:text-[#121212] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                View Cart
              </button>
            </div>

            <div className="pt-1">
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-black/40 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-white font-semibold text-xs rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Quick Inquire on WhatsApp
              </a>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-center text-xs text-gray-400">
            <div className="flex flex-col items-center gap-1">
              <Truck className="w-5 h-5 text-[#D4AF37]" />
              <span>Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
              <span>Premium Finish</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="w-5 h-5 text-[#D4AF37]" />
              <span>Cash on Delivery</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
