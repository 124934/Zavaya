import React from 'react';
import { Product, Gender, Subcategory } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { FloatingImage } from '../components/FloatingImage';

interface JewelleryProps {
  products: Product[];
  selectedGender: Gender | null;
  setSelectedGender: (gender: Gender | null) => void;
  selectedSubcategory: Subcategory | null;
  setSelectedSubcategory: (sub: Subcategory | null) => void;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  setCurrentPage: (page: string) => void;
  expandedMobileCategory: string | null;
  setExpandedMobileCategory: (key: string | null) => void;
}

export const Jewellery: React.FC<JewelleryProps> = ({
  products,
  selectedGender,
  setSelectedGender,
  selectedSubcategory,
  setSelectedSubcategory,
  onAddToCart,
  onViewDetails,
  setCurrentPage,
  expandedMobileCategory,
  setExpandedMobileCategory,
}) => {
  const womenSubcategories: { id: Subcategory; name: string; image: string }[] = [
    { id: 'earrings', name: 'Earrings', image: '/src/assets/images/catalog/wEarrings_clean_12.jpeg' },
    { id: 'necklaces', name: 'Necklaces', image: '/src/assets/images/cat_womens_necklace_1796823034381.jpg' },
    { id: 'rings', name: 'Rings', image: '/src/assets/images/catalog/wRings_clean_12.webp' },
    { id: 'bracelets', name: 'Bracelets', image: '/src/assets/images/catalog/wBracelets_clean_1.jpeg' },
    { id: 'glasses', name: 'Glasses', image: '/src/assets/images/catalog/wSunglasses_cat_clean.jpg' },
  ];

  const menSubcategories: { id: Subcategory; name: string; image: string }[] = [
    { id: 'chains', name: 'Chains', image: '/src/assets/images/catalog/mChains_12.jpg' },
    { id: 'rings', name: 'Rings', image: '/src/assets/images/cat_mens_ring_1796823034285.jpg' },
    { id: 'bracelets', name: 'Bracelets', image: '/src/assets/images/catalog/mBracelets_12.png' },
    { id: 'glasses', name: 'Glasses', image: '/src/assets/images/catalog/mSunglasses_12.webp' },
  ];

  const filteredProducts = products.filter((p) => {
    if (selectedGender && p.gender !== selectedGender) return false;
    if (selectedSubcategory && p.subcategory !== selectedSubcategory) return false;
    return true;
  });

  const activeSubcategories = selectedGender === 'women' ? womenSubcategories : menSubcategories;
  const currentCategoryKey = `${selectedGender || 'all'}-${selectedSubcategory || 'all'}`;
  const isMobileExpanded = expandedMobileCategory === currentCategoryKey;

  const handleSelectGender = (gender: Gender | null) => {
    setExpandedMobileCategory(null);
    setSelectedGender(gender);
    setSelectedSubcategory(null);
  };

  const handleSelectSubcategory = (sub: Subcategory | null) => {
    setExpandedMobileCategory(null);
    setSelectedSubcategory(sub);
  };

  const renderSubcategoryButton = (
    sub: { id: Subcategory; name: string; image: string },
    idx: number
  ) => {
    const isSelected = selectedSubcategory === sub.id;
    return (
      <button
        key={sub.id}
        type="button"
        onClick={() => handleSelectSubcategory(isSelected ? null : sub.id)}
        className="group cursor-pointer flex flex-col items-center p-1 sm:p-2 text-center focus:outline-none"
      >
        <FloatingImage
          src={sub.image}
          alt={sub.name}
          seed={300 + idx}
          framed={true}
          floatAmplitude={5}
          maxTilt={10}
          className={`w-20 h-20 sm:w-32 sm:h-32 mb-2 sm:mb-3 rounded-full bg-white overflow-hidden transition-all duration-300 ${
            isSelected
              ? 'border-2 border-[#C5A46D] ring-4 ring-[#C5A46D]/30 scale-105 shadow-md'
              : 'border-2 border-[#C5A46D]/40 group-hover:border-[#C5A46D] shadow-sm'
          }`}
          imgClassName="w-full h-full object-cover rounded-full"
        />
        <span
          className={`font-serif font-bold text-xs sm:text-sm transition-all duration-200 px-2.5 sm:px-3.5 py-0.5 rounded-full ${
            isSelected
              ? 'text-[#B8924A]/80 bg-[#C5A46D]/12 backdrop-blur-sm shadow-sm'
              : 'text-[#1A1816] group-hover:text-[#B8924A]'
          }`}
        >
          {sub.name}
        </span>
      </button>
    );
  };

  return (
    <div className="max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6 py-6 sm:py-12 space-y-6 sm:space-y-10 text-[#1A1816]">
      
      {/* Sticky Back button on the LEFT — goes directly back to For Women / For Men */}
      <div className="sticky top-20 sm:top-24 z-30 flex justify-start pointer-events-none">
        <button
          onClick={() => {
            if (selectedGender) {
              handleSelectGender(null);
            } else {
              setCurrentPage('home');
            }
          }}
          className="pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white/95 backdrop-blur-sm border border-[#C5A46D] text-[#B8924A] text-xs font-semibold rounded-full hover:bg-[#C5A46D] hover:text-white transition-colors shadow-md cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Back
        </button>
      </div>

      {/* Breadcrumb & Header */}
      <div>
        <nav className="flex items-center gap-2 text-xs text-[#6B645C] mb-3 sm:mb-4">
          <button onClick={() => handleSelectGender(null)} className="hover:text-[#B8924A] cursor-pointer">
            Jewellery
          </button>
          {selectedGender && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <button onClick={() => handleSelectSubcategory(null)} className="capitalize hover:text-[#B8924A] cursor-pointer">
                For {selectedGender}
              </button>
            </>
          )}
          {selectedSubcategory && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="capitalize text-[#1A1816] font-semibold">
                {selectedSubcategory.replace('-', ' ')}
              </span>
            </>
          )}
        </nav>

        <div>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#1A1816]">
            {!selectedGender ? (
              <>
                All Jewellery
                <span className="hidden sm:inline"> &amp; Eyewear Collections</span>
              </>
            ) : selectedSubcategory ? (
              `${selectedSubcategory.replace('-', ' ').toUpperCase()}`
            ) : (
              `FOR ${selectedGender.toUpperCase()} COLLECTION`
            )}
          </h1>
          {!selectedGender ? (
            <p className="hidden sm:block text-xs sm:text-sm text-[#5C564E] mt-1 font-light">
              Select For Women or For Men to explore our exquisite jewellery and glasses.
            </p>
          ) : (
            <p className="text-xs sm:text-sm text-[#5C564E] mt-1 font-light">
              {selectedSubcategory
                ? `Showing exclusive ${selectedSubcategory.replace('-', ' ')} collection (${filteredProducts.length} items).`
                : `Select a category below to browse or explore the full collection.`}
            </p>
          )}
        </div>
      </div>

      {/* VIEW 1: NO GENDER SELECTED -> TWO PURE CIRCULAR CATEGORIES SIDE BY SIDE */}
      {!selectedGender && (
        <div className="py-2 sm:py-8">
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-12">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">Select Category</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1816] mt-1.5 sm:mt-2">Explore Our Collections</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-12 max-w-4xl mx-auto">
            
            <div
              onClick={() => handleSelectGender('women')}
              className="group cursor-pointer flex flex-col items-center p-2 sm:p-6 text-center"
            >
              <FloatingImage
                src="/src/assets/images/cat_for_women_portrait_1796913674904.jpg"
                alt="For Women"
                seed={101}
                framed={true}
                floatAmplitude={6}
                maxTilt={10}
                className="w-36 h-36 sm:w-56 sm:h-56 md:w-64 md:h-64 mb-3 sm:mb-6 rounded-full bg-white border-2 border-[#C5A46D] overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300"
                imgClassName="w-full h-full object-cover rounded-full"
              />
              <h3 className="font-serif text-lg sm:text-3xl font-bold text-[#1A1816] group-hover:text-[#B8924A] transition-colors">
                For Women
              </h3>
            </div>

            <div
              onClick={() => handleSelectGender('men')}
              className="group cursor-pointer flex flex-col items-center p-2 sm:p-6 text-center"
            >
              <FloatingImage
                src="/src/assets/images/cat_for_men_1796823034524.jpg"
                alt="For Men"
                seed={202}
                framed={true}
                floatAmplitude={6}
                maxTilt={10}
                className="w-36 h-36 sm:w-56 sm:h-56 md:w-64 md:h-64 mb-3 sm:mb-6 rounded-full bg-white border-2 border-[#C5A46D] overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300"
                imgClassName="w-full h-full object-cover rounded-full"
              />
              <h3 className="font-serif text-lg sm:text-3xl font-bold text-[#1A1816] group-hover:text-[#B8924A] transition-colors">
                For Men
              </h3>
            </div>

          </div>
        </div>
      )}

      {/* VIEW 2 & 3 COMBINED: PERSISTENT TOP SUBCATEGORIES ROW + PRODUCTS BELOW */}
      {selectedGender && (
        <div className="py-2 sm:py-4 space-y-6 sm:space-y-10">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">Categories</span>
            <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#1A1816] mt-1 capitalize">
              Explore For {selectedGender}
            </h2>
          </div>

          {/* Mobile Subcategories Layout:
              - Women: Row 1 (Earrings, Necklaces, Rings), Row 2 centered (Bracelets, Glasses)
              - Men: Row 1 centered (Chains), Row 2 (Rings, Bracelets, Glasses) */}
          {selectedGender === 'women' ? (
            <div className="sm:hidden space-y-3 max-w-sm mx-auto">
              <div className="grid grid-cols-3 gap-2">
                {womenSubcategories.slice(0, 3).map((sub, idx) => renderSubcategoryButton(sub, idx))}
              </div>
              <div className="flex items-start justify-center gap-6">
                {womenSubcategories.slice(3).map((sub, idx) => renderSubcategoryButton(sub, idx + 3))}
              </div>
            </div>
          ) : (
            <div className="sm:hidden space-y-3 max-w-sm mx-auto">
              <div className="flex justify-center">
                {renderSubcategoryButton(menSubcategories[0], 0)}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {menSubcategories.slice(1).map((sub, idx) => renderSubcategoryButton(sub, idx + 1))}
              </div>
            </div>
          )}

          {/* Desktop & Tablet Subcategories Grid (preserved) */}
          <div className={`hidden sm:grid gap-6 mx-auto ${
            selectedGender === 'women'
              ? 'sm:grid-cols-3 lg:grid-cols-5 max-w-5xl'
              : 'sm:grid-cols-4 max-w-4xl'
          }`}>
            {activeSubcategories.map((sub, idx) => renderSubcategoryButton(sub, idx))}
          </div>

          <div className="pt-6 sm:pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between mb-4 sm:mb-6 flex-wrap gap-2 sm:gap-3">
              <h3 className="font-serif text-base sm:text-xl font-bold text-[#1A1816] uppercase tracking-wider">
                {selectedSubcategory
                  ? `${selectedSubcategory} (${filteredProducts.length} Items)`
                  : `All For ${selectedGender} Collection (${filteredProducts.length} Items)`}
              </h3>

              <div className="flex items-center gap-3">
                {/* Mobile View More button on the side to reveal remaining category items */}
                {filteredProducts.length > 2 && !isMobileExpanded && (
                  <button
                    type="button"
                    onClick={() => setExpandedMobileCategory(currentCategoryKey)}
                    className="sm:hidden text-xs font-semibold text-[#B8924A] hover:text-[#1A1816] transition-colors inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    View More <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {selectedSubcategory && (
                  <button
                    onClick={() => handleSelectSubcategory(null)}
                    className="hidden sm:inline-block text-xs font-semibold text-[#B8924A] hover:text-[#1A1816] transition-colors underline underline-offset-4 cursor-pointer"
                  >
                    Show All For {selectedGender}
                  </button>
                )}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12 sm:py-16 bg-[#FAF8F3] rounded-2xl sm:rounded-3xl border border-[#C5A46D]/25">
                <p className="text-[#5C564E] font-light">No products found in this category.</p>
                <button
                  onClick={() => handleSelectSubcategory(null)}
                  className="mt-4 px-6 py-2.5 bg-[#C5A46D] text-white text-xs font-semibold rounded-full hover:bg-[#1A1816] transition-colors cursor-pointer"
                >
                  View All For {selectedGender} Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-8">
                {filteredProducts.map((product, idx) => (
                  <div
                    key={product.id}
                    className={!isMobileExpanded && idx >= 2 ? 'hidden sm:block' : ''}
                  >
                    <ProductCard
                      product={product}
                      onAddToCart={onAddToCart}
                      onViewDetails={onViewDetails}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
