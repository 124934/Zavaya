import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingCart, MessageCircle, ArrowLeft, ShieldCheck, Truck, RotateCcw, Check } from 'lucide-react';
import { FloatingImage } from '../components/FloatingImage';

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
  const [showWorn, setShowWorn] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const whatsappOrderUrl = `https://wa.me/923156658726?text=${encodeURIComponent(
    `Hello Zavayaa, I would like to order:\n*${product.name}* (Qty: ${quantity}) - Rs. ${(product.price * quantity).toLocaleString()}\nPlease confirm availability and delivery.`
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-[#1A1816]">
      
      {/* Back button on the LEFT */}
      <div className="flex justify-start">
        <button
          onClick={() => setCurrentPage('shop')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#C5A46D] text-[#B8924A] text-xs font-semibold rounded-full hover:bg-[#C5A46D] hover:text-white transition-colors shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalogue
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Pure Edge-to-Edge Square Image Showcase */}
        <div className="space-y-3">
          <div className="group relative aspect-square w-full">
            <FloatingImage
              src={product.image}
              hoverSrc={product.hoverImage}
              forceHover={showWorn}
              alt={product.name}
              framed={true}
              maxTilt={10}
              floatAmplitude={6}
              className="w-full h-full rounded-3xl bg-white overflow-hidden shadow-md border border-[#C5A46D]/30"
              imgClassName="w-full h-full object-cover"
            />
            {product.discount && (
              <span className="absolute top-4 left-4 bg-[#1A1816] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md z-20">
                {product.discount}% OFF
              </span>
            )}
          </div>
          {product.hoverImage && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowWorn(false)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-white ${
                  !showWorn ? 'border-[#C5A46D] shadow-sm' : 'border-gray-200 opacity-70 hover:opacity-100'
                }`}
                aria-label="Product View"
              >
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </button>
              <button
                type="button"
                onClick={() => setShowWorn(true)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-white ${
                  showWorn ? 'border-[#C5A46D] shadow-sm' : 'border-gray-200 opacity-70 hover:opacity-100'
                }`}
                aria-label="Worn View"
              >
                <img src={product.hoverImage} alt={`${product.name} worn`} className="w-full h-full object-cover" />
              </button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6 bg-[#FAF8F3] p-8 sm:p-10 rounded-3xl border border-[#C5A46D]/25 shadow-sm">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#B8924A] font-semibold">
              For {product.gender} · {product.subcategory}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1816]">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 pt-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1816] tabular-nums">
                Rs. {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-base text-gray-400 line-through tabular-nums">
                  Rs. {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-[#5C564E] font-light leading-relaxed border-t border-b border-gray-200 py-4">
            {product.description}
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-[#1A1816]">Quantity:</span>
              <div className="flex items-center border border-[#C5A46D]/50 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 py-1.5 hover:bg-[#C5A46D] hover:text-white text-[#1A1816] font-bold transition-colors cursor-pointer"
                >
                  -
                </button>
                <span className="px-4 py-1 text-sm font-bold text-[#1A1816] tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 py-1.5 hover:bg-[#C5A46D] hover:text-white text-[#1A1816] font-bold transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons: Add to Cart with Cart Logo */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAdd}
                className={`flex-1 py-4 font-bold text-sm rounded-xl transition-all shadow-sm flex items-center justify-center gap-2.5 cursor-pointer ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#1A1816] text-white hover:bg-[#C5A46D]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" /> Add to Cart
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  onAddToCart(product, quantity);
                  setCurrentPage('cart');
                }}
                className="px-6 py-4 bg-white border border-[#C5A46D] text-[#B8924A] font-semibold text-sm rounded-xl hover:bg-[#C5A46D] hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                View Cart
              </button>
            </div>

            <div className="pt-1">
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-white border border-[#25D366]/60 text-[#1FA855] hover:bg-[#25D366] hover:text-white font-semibold text-xs rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Quick Inquire on WhatsApp
              </a>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200 text-center text-xs text-[#5C564E]">
            <div className="flex flex-col items-center gap-1">
              <Truck className="w-5 h-5 text-[#B8924A]" />
              <span>Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="w-5 h-5 text-[#B8924A]" />
              <span>Premium Finish</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="w-5 h-5 text-[#B8924A]" />
              <span>Cash on Delivery</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
