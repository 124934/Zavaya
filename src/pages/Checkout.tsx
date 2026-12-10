import React, { useState } from 'react';
import { CartItem, OrderForm } from '../types';
import { MessageCircle, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { FloatingImage } from '../components/FloatingImage';

interface CheckoutProps {
  cart: CartItem[];
  setCurrentPage: (page: string) => void;
  onClearCart: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({
  cart,
  setCurrentPage,
  onClearCart,
}) => {
  const [form, setForm] = useState<OrderForm>({
    name: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 3000 || subtotal === 0 ? 0 : 250;
  const total = subtotal + deliveryFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address || !form.city) return;

    let text = `*New Order Confirmation - ZAVAYAA*\n\n`;
    text += `*Customer Name:* ${form.name}\n`;
    text += `*Phone Number:* ${form.phone}\n`;
    text += `*Delivery Address:* ${form.address}, ${form.city}\n`;
    if (form.notes) text += `*Order Notes:* ${form.notes}\n`;
    text += `\n*Ordered Items:*\n`;
    cart.forEach((item, index) => {
      text += `${index + 1}. ${item.product.name} (Qty: ${item.quantity}) - Rs. ${(item.product.price * item.quantity).toLocaleString()}\n`;
    });
    text += `\n*Subtotal:* Rs. ${subtotal.toLocaleString()}`;
    text += `\n*Delivery Fee:* ${deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}`;
    text += `\n*Total Amount:* Rs. ${total.toLocaleString()}\n`;
    text += `\n*Payment Method:* Cash on Delivery (COD)`;

    const whatsappUrl = `https://wa.me/923156658726?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');

    setOrderPlaced(true);
    onClearCart();
  };

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6 text-[#1A1816]">
        <div className="w-20 h-20 rounded-full bg-[#C5A46D]/15 text-[#B8924A] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-[#1A1816]">WhatsApp Order Generated!</h2>
        <p className="text-sm text-[#5C564E] font-light max-w-md mx-auto leading-relaxed">
          WhatsApp has opened with your complete order details for Zavayaa (+92 315 6658726). Please send the message to confirm your Cash on Delivery order.
        </p>
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentPage('home')}
            className="px-8 py-3.5 bg-[#1A1816] text-white font-bold text-sm rounded-full hover:bg-[#C5A46D] transition-all shadow-sm cursor-pointer"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6 text-[#1A1816]">
        <h2 className="font-serif text-2xl font-bold text-[#1A1816]">No items to checkout</h2>
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentPage('shop')}
            className="px-6 py-3 bg-[#1A1816] text-white text-xs font-semibold rounded-full hover:bg-[#C5A46D] transition-colors cursor-pointer"
          >
            Browse Catalogue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6 py-12 space-y-10 text-[#1A1816]">
      
      {/* Back button on the LEFT */}
      <div className="flex justify-start">
        <button
          onClick={() => setCurrentPage('cart')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#C5A46D] text-[#B8924A] text-xs font-semibold rounded-full hover:bg-[#C5A46D] hover:text-white transition-colors shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </button>
      </div>

      <div>
        <span className="text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">Secure Checkout</span>
        <h1 className="font-serif text-3xl font-bold text-[#1A1816] mt-1">Complete Your Order</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Checkout Form */}
        <form onSubmit={handleCheckoutSubmit} className="bg-[#FAF8F3] p-8 sm:p-10 rounded-3xl border border-[#C5A46D]/25 shadow-sm space-y-6">
          <h3 className="font-serif text-xl font-bold text-[#1A1816]">Delivery Information</h3>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1A1816]">Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Ayesha Khan"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#C5A46D] text-[#1A1816] placeholder-gray-400"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1A1816]">Phone Number (WhatsApp preferred) *</label>
            <input
              type="tel"
              required
              placeholder="e.g. 0300 1234567"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#C5A46D] text-[#1A1816] placeholder-gray-400"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1A1816]">Complete Delivery Address *</label>
            <textarea
              required
              rows={3}
              placeholder="House #, Street name, Area / Landmark"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#C5A46D] text-[#1A1816] placeholder-gray-400"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1A1816]">City *</label>
            <input
              type="text"
              required
              placeholder="e.g. Lahore, Karachi, Islamabad"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#C5A46D] text-[#1A1816] placeholder-gray-400"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1A1816]">Order Notes (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Special gift wrapping or delivery instructions"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#C5A46D] text-[#1A1816] placeholder-gray-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#25D366] text-white font-bold text-sm rounded-xl hover:bg-[#20ba5a] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" /> Generate WhatsApp Order & Confirm
          </button>
        </form>

        {/* Order Summary Sidebar */}
        <div className="space-y-6">
          <div className="bg-[#FAF8F3] p-8 rounded-3xl border border-[#C5A46D]/25 shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#1A1816] border-b border-gray-200 pb-4">
              Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} items)
            </h3>

            <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center justify-between gap-4 text-sm">
                  <div className="flex items-center gap-3">
                    <FloatingImage
                      src={item.product.image}
                      alt={item.product.name}
                      framed={true}
                      floatAmplitude={3}
                      maxTilt={8}
                      className="w-12 h-12 shrink-0 rounded-lg bg-white overflow-hidden border border-[#C5A46D]/25"
                      imgClassName="w-full h-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-[#1A1816] line-clamp-1">{item.product.name}</h4>
                      <span className="text-xs text-[#5C564E]">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-serif font-bold text-[#1A1816] tabular-nums">
                    Rs. {(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-200 text-sm">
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
                <span>Total Amount (COD)</span>
                <span className="font-serif text-xl text-[#B8924A] tabular-nums">Rs. {total.toLocaleString()}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#C5A46D]/25 flex items-center gap-3 text-xs text-[#5C564E]">
              <ShieldCheck className="w-6 h-6 text-[#B8924A] shrink-0" />
              <span>Cash on Delivery (COD) payment. Pay securely upon receiving your parcel.</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
