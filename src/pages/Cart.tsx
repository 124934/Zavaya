import React from 'react';
import { CartItem } from '../types';
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { FloatingImage } from '../components/FloatingImage';

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  setCurrentPage: (page: string) => void;
}

export const Cart: React.FC<CartProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  setCurrentPage,
}) => {
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 3000 || subtotal === 0 ? 0 : 250;
  const total = subtotal + deliveryFee;

  // WhatsApp generator
  const generateWhatsAppOrderLink = () => {
    let text = `*New Order Inquiry - ZAVAYAA*\n\n`;
    cart.forEach((item, index) => {
      text += `${index + 1}. *${item.product.name}* (Qty: ${item.quantity}) - Rs. ${(item.product.price * item.quantity).toLocaleString()}\n`;
    });
    text += `\n*Subtotal:* Rs. ${subtotal.toLocaleString()}`;
    text += `\n*Delivery Fee:* ${deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}`;
    text += `\n*Total Amount:* Rs. ${total.toLocaleString()}\n\n`;
    text += `Please confirm my order and dispatch details.`;

    return `https://wa.me/923156658726?text=${encodeURIComponent(text)}`;
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6 text-[#1A1816]">
        <div className="w-20 h-20 rounded-full bg-[#FAF8F3] text-[#B8924A] flex items-center justify-center mx-auto border border-[#C5A46D]/35 shadow-sm">
          <ShoppingCart className="w-10 h-10" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-[#1A1816]">Your Shopping Cart is Empty</h2>
        <p className="text-sm text-[#5C564E] font-light max-w-md mx-auto">
          Explore our exquisite artificial jewellery collection for women and men and add your favourite pieces.
        </p>
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentPage('shop')}
            className="px-8 py-3.5 bg-[#1A1816] text-white font-bold text-sm rounded-full hover:bg-[#C5A46D] transition-all shadow-sm inline-flex items-center gap-2 cursor-pointer"
          >
            Explore Catalogue <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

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

      <div>
        <span className="text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">Shopping Cart</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1816] mt-1">
          Your Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="bg-[#FAF8F3] p-4 sm:p-6 rounded-2xl border border-[#C5A46D]/25 shadow-sm flex flex-col sm:flex-row items-center gap-6"
            >
              <FloatingImage
                src={item.product.image}
                alt={item.product.name}
                framed={true}
                floatAmplitude={4}
                maxTilt={8}
                className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl bg-white overflow-hidden border border-[#C5A46D]/30"
                imgClassName="w-full h-full object-cover"
              />

              <div className="flex-grow space-y-2 text-center sm:text-left">
                <span className="text-[10px] uppercase tracking-wider text-[#B8924A] font-semibold">
                  For {item.product.gender} · {item.product.subcategory}
                </span>
                <h3 className="font-serif text-base font-bold text-[#1A1816]">
                  {item.product.name}
                </h3>
                <div className="font-serif font-bold text-base text-[#1A1816] tabular-nums">
                  Rs. {item.product.price.toLocaleString()}
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#C5A46D]/40 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, -1)}
                    className="p-2 hover:bg-[#C5A46D] hover:text-white text-[#1A1816] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-1 text-sm font-bold text-[#1A1816] tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, 1)}
                    className="p-2 hover:bg-[#C5A46D] hover:text-white text-[#1A1816] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="p-2.5 text-[#5C564E] hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                  title="Remove item"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary & Actions */}
        <div className="bg-[#FAF8F3] p-6 sm:p-8 rounded-3xl border border-[#C5A46D]/25 shadow-sm space-y-6 h-fit">
          <h3 className="font-serif text-xl font-bold text-[#1A1816] border-b border-gray-200 pb-4">
            Order Summary
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-[#5C564E]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#1A1816] tabular-nums">Rs. {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-[#5C564E]">
              <span>Delivery Fee</span>
              <span className="font-semibold text-[#1A1816] tabular-nums">
                {deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}
              </span>
            </div>
            <div className="pt-3 border-t border-gray-200 flex justify-between text-base font-bold text-[#1A1816]">
              <span>Total Amount</span>
              <span className="font-serif text-xl text-[#B8924A] tabular-nums">Rs. {total.toLocaleString()}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => setCurrentPage('checkout')}
              className="w-full py-4 bg-[#1A1816] text-white font-bold text-sm rounded-xl hover:bg-[#C5A46D] transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={generateWhatsAppOrderLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#25D366] text-white font-semibold text-sm rounded-xl hover:bg-[#20ba5a] transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" /> Instant WhatsApp Order
            </a>
          </div>

          <p className="text-[11px] text-[#5C564E] text-center font-light">
            Cash on Delivery available nationwide.
          </p>
        </div>

      </div>

    </div>
  );
};
