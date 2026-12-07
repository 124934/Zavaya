import React from 'react';
import { CartItem } from '../types';
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';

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
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6 text-white">
        <div className="w-20 h-20 rounded-full bg-[#181818] text-[#D4AF37] flex items-center justify-center mx-auto border border-[#D4AF37]/30 shadow-xl">
          <ShoppingCart className="w-10 h-10" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-white">Your Shopping Cart is Empty</h2>
        <p className="text-sm text-gray-400 font-light max-w-md mx-auto">
          Explore our exquisite artificial jewellery collection for women and men and add your favourite pieces.
        </p>
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentPage('shop')}
            className="px-8 py-3.5 bg-[#D4AF37] text-[#121212] font-bold text-sm rounded-full hover:bg-white transition-all shadow-md inline-flex items-center gap-2"
          >
            Explore Catalogue <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-white">
      
      {/* Back button on the LEFT */}
      <div className="flex justify-start">
        <button
          onClick={() => setCurrentPage('shop')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#181818] border border-[#D4AF37] text-[#D4AF37] text-xs font-semibold rounded-full hover:bg-[#D4AF37] hover:text-[#121212] transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalogue
        </button>
      </div>

      <div>
        <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Shopping Cart</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
          Your Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="bg-[#181818] p-4 sm:p-6 rounded-2xl border border-[#D4AF37]/30 shadow-md flex flex-col sm:flex-row items-center gap-6"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#222222] shrink-0 border border-white/10">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-grow space-y-2 text-center sm:text-left">
                <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                  For {item.product.gender} · {item.product.subcategory}
                </span>
                <h3 className="font-serif text-base font-bold text-white">
                  {item.product.name}
                </h3>
                <div className="font-serif font-bold text-base text-white tabular-nums">
                  Rs. {item.product.price.toLocaleString()}
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#D4AF37]/40 rounded-xl overflow-hidden bg-[#222222]">
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, -1)}
                    className="p-2 hover:bg-[#D4AF37] hover:text-[#121212] text-gray-300 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-1 text-sm font-bold text-white tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, 1)}
                    className="p-2 hover:bg-[#D4AF37] hover:text-[#121212] text-gray-300 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="p-2.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary & Actions */}
        <div className="bg-[#181818] p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 shadow-lg space-y-6 h-fit">
          <h3 className="font-serif text-xl font-bold text-white border-b border-white/10 pb-4">
            Order Summary
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-300">
              <span>Subtotal</span>
              <span className="font-semibold text-white tabular-nums">Rs. {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Delivery Fee</span>
              <span className="font-semibold text-white tabular-nums">
                {deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}
              </span>
            </div>
            <div className="pt-3 border-t border-white/10 flex justify-between text-base font-bold text-white">
              <span>Total Amount</span>
              <span className="font-serif text-xl text-[#D4AF37] tabular-nums">Rs. {total.toLocaleString()}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => setCurrentPage('checkout')}
              className="w-full py-4 bg-[#D4AF37] text-[#121212] font-bold text-sm rounded-xl hover:bg-white transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={generateWhatsAppOrderLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#25D366] text-white font-semibold text-sm rounded-xl hover:bg-[#20ba5a] transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" /> Instant WhatsApp Order
            </a>
          </div>

          <p className="text-[11px] text-gray-400 text-center font-light">
            Cash on Delivery available nationwide.
          </p>
        </div>

      </div>

    </div>
  );
};
