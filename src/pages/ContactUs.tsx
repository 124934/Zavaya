import React, { useState } from 'react';
import { MessageCircle, Instagram, Send, CheckCircle2 } from 'lucide-react';

export const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6 py-8 sm:py-16 space-y-8 sm:space-y-16 bg-white text-[#1A1816]">
      
      {/* Header */}
      <div className="text-center space-y-2.5 sm:space-y-3 max-w-2xl mx-auto">
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">Get In Touch</span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1816]">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base text-[#5C564E] font-light leading-relaxed">
          Have questions about our artificial jewellery or need assistance with an order? We are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
        
        {/* Contact Information */}
        <div className="bg-[#FAF8F3] p-5 sm:p-12 rounded-2xl sm:rounded-3xl border border-[#C5A46D]/25 shadow-sm space-y-5 sm:space-y-8">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1816]">
            Customer Support
          </h2>
          <p className="text-xs sm:text-sm text-[#5C564E] font-light">
            Reach out instantly via WhatsApp or our official Instagram community.
          </p>

          <div className="space-y-3.5 sm:space-y-6">
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/923156658726"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-3 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-[#25D366] text-white font-semibold text-sm shadow-sm hover:bg-[#20ba5a] transition-colors"
              >
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/zavayaa.pk?lqvp=MW5qa2hydW9zMzE5bQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-3 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white font-semibold text-sm shadow-sm hover:opacity-95 transition-opacity"
              >
                <Instagram className="w-5 h-5" /> Follow on Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[#FAF8F3] p-5 sm:p-12 rounded-2xl sm:rounded-3xl border border-[#C5A46D]/25 shadow-sm flex flex-col justify-center">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#C5A46D]/15 text-[#B8924A] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#1A1816]">Message Sent Successfully</h3>
              <p className="text-sm text-[#5C564E] font-light max-w-md mx-auto">
                Thank you for contacting Zavayaa. Our support team will review your message and get back to you shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', message: '' });
                }}
                className="mt-6 px-6 py-2.5 bg-[#1A1816] text-white text-xs font-semibold rounded-full hover:bg-[#C5A46D] transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-[#1A1816]">Send Us a Message</h3>
              
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1A1816]">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#C5A46D] text-[#1A1816] placeholder-gray-400"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1A1816]">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#C5A46D] text-[#1A1816] placeholder-gray-400"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#1A1816]">Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help you with your jewellery selection?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#C5A46D] text-[#1A1816] placeholder-gray-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#1A1816] text-white font-bold text-sm rounded-xl hover:bg-[#C5A46D] transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};
