import React from 'react';
import { Sparkles, ShieldCheck, Heart, Award, ArrowLeft } from 'lucide-react';
import { FloatingImage } from '../components/FloatingImage';

interface AboutUsProps {
  setCurrentPage?: (page: string) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ setCurrentPage }) => {
  return (
    <div
      className="max-w-[1500px] mx-auto px-3 sm:px-5 lg:px-6 py-8 sm:py-16 space-y-10 sm:space-y-16 text-[#1A1816]"
      style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
    >
      
      {/* Back button on the LEFT */}
      {setCurrentPage && (
        <div className="flex justify-start">
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white border border-[#C5A46D] text-[#B8924A] text-xs sm:text-sm font-semibold rounded-full hover:bg-[#C5A46D] hover:text-white transition-colors shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
        </div>
      )}

      {/* Header */}
      <div className="text-center space-y-3 sm:space-y-5 max-w-3xl mx-auto">
        <span className="text-xs sm:text-base uppercase tracking-[0.22em] text-[#B8924A] font-bold block">About Zavayaa</span>
        <h1 className="text-3xl sm:text-6xl font-bold text-[#1A1816] leading-tight">
          Timeless Artificial Jewellery
        </h1>
        <p className="text-base sm:text-xl text-[#5C564E] font-normal leading-relaxed">
          Zavayaa is your premier destination for exquisite, high-quality artificial jewellery that redefines modern luxury and accessibility.
        </p>
      </div>

      {/* Story & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12 items-center bg-[#FAF8F3] p-5 sm:p-12 rounded-2xl sm:rounded-3xl border border-[#C5A46D]/25 shadow-sm">
        <div className="space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 text-[#B8924A] text-xs sm:text-sm font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" /> Our Story
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#1A1816]">
            Crafting Graceful Moments
          </h2>
          <p className="text-sm sm:text-lg text-[#5C564E] font-normal leading-relaxed">
            Founded with a passion for timeless aesthetics, Zavayaa bridges the gap between traditional heritage artistry and contemporary minimalist style. We believe every individual deserves to adorn themselves with magnificent jewellery without compromise.
          </p>
          <p className="text-sm sm:text-lg text-[#5C564E] font-normal leading-relaxed">
            From earrings and necklaces to men&apos;s chains and signet rings, every piece in our catalogue is carefully curated and quality-inspected.
          </p>
        </div>

        <FloatingImage
          src="/src/assets/images/catalog/wNecklaces_clean_11.webp"
          alt="Zavayaa Craftsmanship"
          seed={77}
          framed={true}
          floatAmplitude={5}
          maxTilt={10}
          className="relative aspect-square w-full max-w-sm mx-auto rounded-2xl bg-white overflow-hidden border border-[#C5A46D]/25 shadow-sm"
          imgClassName="w-full h-full object-cover"
        />
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
        <div className="bg-[#FAF8F3] p-5 sm:p-8 rounded-2xl border border-[#C5A46D]/25 shadow-sm space-y-3 sm:space-y-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B8924A]">
            <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <h3 className="text-lg sm:text-2xl font-bold text-[#1A1816]">Our Mission</h3>
          <p className="text-sm sm:text-base text-[#5C564E] font-normal leading-relaxed">
            To make luxury artificial jewellery accessible through exceptional designs, affordable pricing, and seamless WhatsApp ordering.
          </p>
        </div>

        <div className="bg-[#FAF8F3] p-5 sm:p-8 rounded-2xl border border-[#C5A46D]/25 shadow-sm space-y-3 sm:space-y-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B8924A]">
            <Award className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <h3 className="text-lg sm:text-2xl font-bold text-[#1A1816]">Our Vision</h3>
          <p className="text-sm sm:text-base text-[#5C564E] font-normal leading-relaxed">
            To become the most trusted artificial jewellery brand, renowned for unmatched elegance and customer trust.
          </p>
        </div>

        <div className="bg-[#FAF8F3] p-5 sm:p-8 rounded-2xl border border-[#C5A46D]/25 shadow-sm space-y-3 sm:space-y-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B8924A]">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <h3 className="text-lg sm:text-2xl font-bold text-[#1A1816]">Quality Promise</h3>
          <p className="text-sm sm:text-base text-[#5C564E] font-normal leading-relaxed">
            We maintain strict transparency: our artificial jewellery features premium radiant finishes and precision stone work, priced fairly and honestly.
          </p>
        </div>
      </div>

    </div>
  );
};
