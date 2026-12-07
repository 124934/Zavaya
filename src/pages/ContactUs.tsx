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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 bg-[#121212] text-[#FAF8F3]">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Get In Touch</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
          Contact Us
        </h1>
        <p className="text-base text-gray-400 font-light leading-relaxed">
          Have questions about our artificial jewellery or need assistance with an order? We are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Information */}
        <div className="bg-[#181818] p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/30 shadow-lg space-y-8">
          <h2 className="font-serif text-2xl font-bold text-white">
            Customer Support
          </h2>
          <p className="text-sm text-gray-400 font-light">
            Reach out instantly via WhatsApp or our official Instagram community.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/923156658726"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#25D366] text-white font-semibold text-sm shadow-md hover:bg-[#20ba5a] transition-colors"
              >
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/zavayaa.pk?lqvp=MW5qa2hydW9zMzE5bQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white font-semibold text-sm shadow-md hover:opacity-95 transition-opacity"
              >
                <Instagram className="w-5 h-5" /> Follow on Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[#181818] p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/30 shadow-lg flex flex-col justify-center">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">Message Sent Successfully</h3>
              <p className="text-sm text-gray-400 font-light max-w-md mx-auto">
                Thank you for contacting Zavayaa. Our support team will review your message and get back to you shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', message: '' });
                }}
                className="mt-6 px-6 py-2.5 bg-[#D4AF37] text-[#121212] text-xs font-semibold rounded-full hover:bg-white transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-white">Send Us a Message</h3>
              
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#121212] border border-white/20 rounded-xl text-sm focus:outline-none focus:border-[#D4AF37] text-white placeholder-gray-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#121212] border border-white/20 rounded-xl text-sm focus:outline-none focus:border-[#D4AF37] text-white placeholder-gray-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300">Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help you with your jewellery selection?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[#121212] border border-white/20 rounded-xl text-sm focus:outline-none focus:border-[#D4AF37] text-white placeholder-gray-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#D4AF37] text-[#121212] font-bold text-sm rounded-xl hover:bg-white transition-colors shadow-md flex items-center justify-center gap-2"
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
