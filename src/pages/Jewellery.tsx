import React from 'react';
import { Product, Gender, Subcategory } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ArrowLeft, ChevronRight } from 'lucide-react';

interface JewelleryProps {
  products: Product[];
  selectedGender: Gender | null;
  setSelectedGender: (gender: Gender | null) => void;
  selectedSubcategory: Subcategory | null;
  setSelectedSubcategory: (sub: Subcategory | null) => void;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  setCurrentPage: (page: string) => void;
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
}) => {
  const womenSubcategories: { id: Subcategory; name: string; image: string }[] = [
    { id: 'earrings', name: 'Earrings', image: '/src/assets/images/category_women_1796558919910.jpg' },
    { id: 'necklaces', name: 'Necklaces', image: '/src/assets/images/hero_jewellery_banner_1796558918660.jpg' },
    { id: 'rings', name: 'Rings', image: '/src/assets/images/category_women_1796558919910.jpg' },
    { id: 'bracelets', name: 'Bracelets', image: '/src/assets/images/category_women_1796558919910.jpg' },
    { id: 'bangles', name: 'Bangles', image: '/src/assets/images/hero_jewellery_banner_1796558918660.jpg' },
  ];

  const menSubcategories: { id: Subcategory; name: string; image: string }[] = [
    { id: 'chains', name: 'Chains', image: '/src/assets/images/category_men_1796558919523.jpg' },
    { id: 'rings', name: 'Rings', image: '/src/assets/images/category_men_1796558919523.jpg' },
    { id: 'bracelets', name: 'Bracelets', image: '/src/assets/images/category_men_1796558919523.jpg' },
    { id: 'pendants', name: 'Pendants', image: '/src/assets/images/category_men_1796558919523.jpg' },
  ];

  const filteredProducts = products.filter((p) => {
    if (selectedGender && p.gender !== selectedGender) return false;
    if (selectedSubcategory && p.subcategory !== selectedSubcategory) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-white">
      
      {/* Back button on the LEFT */}
      <div className="flex justify-start">
        <button
          onClick={() => {
            if (selectedSubcategory) {
              setSelectedSubcategory(null);
            } else if (selectedGender) {
              setSelectedGender(null);
            } else {
              setCurrentPage('home');
            }
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#181818] border border-[#D4AF37] text-[#D4AF37] text-xs font-semibold rounded-full hover:bg-[#D4AF37] hover:text-[#121212] transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      </div>

      {/* Breadcrumb & Header */}
      <div>
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-4">
          <button onClick={() => { setSelectedGender(null); setSelectedSubcategory(null); }} className="hover:text-[#D4AF37]">
            Jewellery
          </button>
          {selectedGender && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              <button onClick={() => setSelectedSubcategory(null)} className="capitalize hover:text-[#D4AF37]">
                For {selectedGender}
              </button>
            </>
          )}
          {selectedSubcategory && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              <span className="capitalize text-white font-semibold">
                {selectedSubcategory.replace('-', ' ')}
              </span>
            </>
          )}
        </nav>

        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            {!selectedGender
              ? 'All Jewellery Collections'
              : selectedSubcategory
              ? `${selectedSubcategory.replace('-', ' ').toUpperCase()}`
              : `FOR ${selectedGender.toUpperCase()} COLLECTION`}
          </h1>
          <p className="text-sm text-gray-400 mt-1 font-light">
            {!selectedGender
              ? 'Select For Women or For Men to explore our exquisite artificial jewellery.'
              : selectedSubcategory
              ? `Showing exclusive ${selectedSubcategory.replace('-', ' ')} collection.`
              : `Select a subcategory to browse.`}
          </p>
        </div>
      </div>

      {/* VIEW 1: NO GENDER SELECTED -> TWO LARGE CIRCULAR CATEGORIES */}
      {!selectedGender && (
        <div className="py-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Select Category</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-2">Explore Our Collections</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            
            <div
              onClick={() => setSelectedGender('women')}
              className="group cursor-pointer flex flex-col items-center p-10 rounded-3xl bg-[#181818] border-2 border-[#D4AF37]/30 shadow-lg hover:shadow-2xl hover:border-[#D4AF37] transition-all duration-300 text-center"
            >
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-[#D4AF37] shadow-md group-hover:scale-105 transition-transform duration-500 mb-6 bg-[#222222]">
                <img
                  src="/src/assets/images/category_women_1796558919910.jpg"
                  alt="For Women"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-serif text-3xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                For Women
              </h3>
            </div>

            <div
              onClick={() => setSelectedGender('men')}
              className="group cursor-pointer flex flex-col items-center p-10 rounded-3xl bg-[#181818] border-2 border-[#D4AF37]/30 shadow-lg hover:shadow-2xl hover:border-[#D4AF37] transition-all duration-300 text-center"
            >
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-[#D4AF37] shadow-md group-hover:scale-105 transition-transform duration-500 mb-6 bg-[#222222]">
                <img
                  src="/src/assets/images/category_men_1796558919523.jpg"
                  alt="For Men"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-serif text-3xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                For Men
              </h3>
            </div>

          </div>
        </div>
      )}

      {/* VIEW 2: GENDER SELECTED, BUT NO SUBCATEGORY SELECTED */}
      {selectedGender && !selectedSubcategory && (
        <div className="py-8 space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Subcategories</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1 capitalize">
              Explore For {selectedGender}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {(selectedGender === 'women' ? womenSubcategories : menSubcategories).map((sub) => (
              <div
                key={sub.id}
                onClick={() => setSelectedSubcategory(sub.id)}
                className="group cursor-pointer flex flex-col items-center p-4 rounded-2xl bg-[#181818] border border-white/10 shadow-sm hover:shadow-lg hover:border-[#D4AF37] transition-all text-center"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-md group-hover:scale-105 transition-transform mb-3 bg-[#222222]">
                  <img
                    src={sub.image}
                    alt={sub.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-serif font-bold text-sm text-white group-hover:text-[#D4AF37] transition-colors">
                  {sub.name}
                </h4>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t border-white/10">
            <h3 className="font-serif text-xl font-bold text-white mb-6 uppercase tracking-wider">
              All For {selectedGender} Collection
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetails={onViewDetails}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: SUBCATEGORY SELECTED */}
      {selectedGender && selectedSubcategory && (
        <div className="py-6 space-y-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-[#181818] rounded-3xl border border-white/10">
              <p className="text-gray-400 font-light">No products found in this subcategory.</p>
              <button
                onClick={() => setSelectedSubcategory(null)}
                className="mt-4 px-6 py-2.5 bg-[#D4AF37] text-[#121212] text-xs font-semibold rounded-full hover:bg-white transition-colors"
              >
                View All For {selectedGender} Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetails={onViewDetails}
                />
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
