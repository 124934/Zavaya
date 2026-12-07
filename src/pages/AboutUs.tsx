import React from 'react';
import { Sparkles, ShieldCheck, Heart, Award, ArrowLeft } from 'lucide-react';

interface AboutUsProps {
  setCurrentPage?: (page: string) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ setCurrentPage }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 text-white">
      
      {/* Back button on the LEFT */}
      {setCurrentPage && (
        <div className="flex justify-start">
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#181818] border border-[#D4AF37] text-[#D4AF37] text-xs font-semibold rounded-full hover:bg-[#D4AF37] hover:text-[#121212] transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
        </div>
      )}

      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">About Zavayaa</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
          Timeless Artificial Jewellery
        </h1>
        <p className="text-base text-gray-400 font-light leading-relaxed">
          Zavayaa is your premier destination for exquisite, high-quality artificial jewellery that redefines modern luxury and accessibility.
        </p>
      </div>

      {/* Story & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-[#181818] p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/30 shadow-lg">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" /> Our Story
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Crafting Graceful Moments
          </h2>
          <p className="text-sm text-gray-300 font-light leading-relaxed">
            Founded with a passion for timeless aesthetics, Zavayaa bridges the gap between traditional heritage artistry and contemporary minimalist style. We believe every individual deserves to adorn themselves with magnificent jewellery without compromise.
          </p>
          <p className="text-sm text-gray-300 font-light leading-relaxed">
            From earrings and necklaces to men's chains and signet rings, every piece in our catalogue is carefully curated and quality-inspected.
          </p>
        </div>

        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-[#D4AF37]/20">
          <img
            src="/src/assets/images/hero_jewellery_banner_1796558918660.jpg"
            alt="Zavayaa Craftsmanship"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-[#181818] p-8 rounded-2xl border border-[#D4AF37]/30 shadow-lg space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg font-bold text-white">Our Mission</h3>
          <p className="text-xs text-gray-400 font-light leading-relaxed">
            To make luxury artificial jewellery accessible through exceptional designs, affordable pricing, and seamless WhatsApp ordering.
          </p>
        </div>

        <div className="bg-[#181818] p-8 rounded-2xl border border-[#D4AF37]/30 shadow-lg space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg font-bold text-white">Our Vision</h3>
          <p className="text-xs text-gray-400 font-light leading-relaxed">
            To become the most trusted artificial jewellery brand, renowned for unmatched elegance and customer trust.
          </p>
        </div>

        <div className="bg-[#181818] p-8 rounded-2xl border border-[#D4AF37]/30 shadow-lg space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg font-bold text-white">Quality Promise</h3>
          <p className="text-xs text-gray-400 font-light leading-relaxed">
            We maintain strict transparency: our artificial jewellery features premium radiant finishes and precision stone work, priced fairly and honestly.
          </p>
        </div>
      </div>

    </div>
  );
};
