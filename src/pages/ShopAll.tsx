import React, { useState, useMemo, useEffect } from 'react';
import { Product, Gender } from '../types';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal, X, Search, ArrowLeft } from 'lucide-react';
import { searchProducts, QUICK_SEARCH_SUGGESTIONS } from '../utils/search';

interface ShopAllProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  initialSearchQuery?: string;
  setCurrentPage?: (page: string) => void;
  selectedGender?: Gender | 'all';
  setSelectedGender?: (gender: Gender | 'all') => void;
  selectedSubcategory?: string;
  setSelectedSubcategory?: (sub: string) => void;
  sortBy?: string;
  setSortBy?: (sort: string) => void;
  maxPrice?: number;
  setMaxPrice?: (price: number) => void;
}

export const ShopAll: React.FC<ShopAllProps> = ({
  products,
  onAddToCart,
  onViewDetails,
  initialSearchQuery = '',
  setCurrentPage,
  selectedGender: controlledGender,
  setSelectedGender: setControlledGender,
  selectedSubcategory: controlledSubcategory,
  setSelectedSubcategory: setControlledSubcategory,
  sortBy: controlledSortBy,
  setSortBy: setControlledSortBy,
  maxPrice: controlledMaxPrice,
  setMaxPrice: setControlledMaxPrice,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [localGender, setLocalGender] = useState<Gender | 'all'>('all');
  const [localSubcategory, setLocalSubcategory] = useState<string>('all');
  const [localSortBy, setLocalSortBy] = useState<string>('featured');
  const [localMaxPrice, setLocalMaxPrice] = useState<number>(4000);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const selectedGender = controlledGender ?? localGender;
  const setSelectedGender = setControlledGender ?? setLocalGender;
  const selectedSubcategory = controlledSubcategory ?? localSubcategory;
  const setSelectedSubcategory = setControlledSubcategory ?? setLocalSubcategory;
  const sortBy = controlledSortBy ?? localSortBy;
  const setSortBy = setControlledSortBy ?? setLocalSortBy;
  const maxPrice = controlledMaxPrice ?? localMaxPrice;
  const setMaxPrice = setControlledMaxPrice ?? setLocalMaxPrice;

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  // Smart Relevance Search + Filter & Sort logic
  const filteredProducts = useMemo(() => {
    const trimmed = searchQuery.trim();
    const searchResults = trimmed
      ? searchProducts(products, trimmed)
      : products.map((product) => ({ product, score: 0 }));

    return searchResults
      .filter(({ product: p }) => {
        if (selectedGender !== 'all' && p.gender !== selectedGender) {
          return false;
        }
        if (selectedSubcategory !== 'all' && p.subcategory !== selectedSubcategory) {
          return false;
        }
        if (p.price > maxPrice) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (trimmed && sortBy === 'featured' && b.score !== a.score) {
          return b.score - a.score;
        }
        if (sortBy === 'price-low') return a.product.price - b.product.price;
        if (sortBy === 'price-high') return b.product.price - a.product.price;
        if (sortBy === 'newest') {
          return (b.product.isNewArrival ? 1 : 0) - (a.product.isNewArrival ? 1 : 0);
        }
        return (b.product.isBestSeller ? 1 : 0) - (a.product.isBestSeller ? 1 : 0);
      })
      .map((item) => item.product);
  }, [products, searchQuery, selectedGender, selectedSubcategory, maxPrice, sortBy]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedGender('all');
    setSelectedSubcategory('all');
    setMaxPrice(4000);
    setSortBy('featured');
  };

  return (
    <div className="max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6 py-6 sm:py-12 space-y-5 sm:space-y-8 text-[#1A1816]">
      
      {/* Back button on the LEFT */}
      {setCurrentPage && (
        <div className="flex justify-start">
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white border border-[#C5A46D] text-[#B8924A] text-xs font-semibold rounded-full hover:bg-[#C5A46D] hover:text-white transition-colors shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Back to Home
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-4 sm:pb-6">
        <div>
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">Catalogue</span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#1A1816] mt-1">
            Shop All Artificial Jewellery
          </h1>
          <p className="text-xs sm:text-sm text-[#5C564E] mt-1 font-light">
            Exquisite designs available for delivery nationwide.
          </p>
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-4 w-full md:w-auto">
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 bg-[#FAF8F3] border border-[#C5A46D]/35 rounded-xl px-3 sm:px-4 py-2 shadow-sm min-w-0">
            <span className="text-[11px] sm:text-xs text-[#5C564E] font-medium shrink-0">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-[11px] sm:text-xs font-semibold bg-transparent focus:outline-none text-[#1A1816] min-w-0 truncate"
            >
              <option value="featured" className="bg-white text-[#1A1816]">Featured</option>
              <option value="price-low" className="bg-white text-[#1A1816]">Price: Low to High</option>
              <option value="price-high" className="bg-white text-[#1A1816]">Price: High to Low</option>
              <option value="newest" className="bg-white text-[#1A1816]">Newest Arrivals</option>
            </select>
          </div>

          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-[#1A1816] text-white text-xs font-semibold rounded-xl shadow-sm cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filters */}
        <aside className={`lg:block ${mobileFilterOpen ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden'} lg:static lg:bg-transparent lg:p-0 space-y-6`}>
          {mobileFilterOpen && (
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 lg:hidden">
              <h3 className="font-serif text-lg font-bold text-[#1A1816]">Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-2 text-[#5C564E]">
                <X className="w-6 h-6" />
              </button>
            </div>
          )}

          {/* Search Filter */}
          <div className="space-y-3 bg-[#FAF8F3] p-6 rounded-2xl border border-[#C5A46D]/25 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-sm font-bold text-[#1A1816]">Search Product</h2>
              {searchQuery.trim() && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-[11px] font-semibold text-[#B8924A] hover:underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Try 'black earrings', 'korean chain', 'under 2000'..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#C5A46D] text-[#1A1816] placeholder-gray-400"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>
            <div className="pt-1 space-y-1.5">
              <span className="block text-[11px] font-semibold text-[#5C564E]">
                Popular searches:
              </span>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {QUICK_SEARCH_SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    onClick={() => setSearchQuery(term)}
                    className="text-[11px] text-[#B8924A] hover:text-[#1A1816] hover:underline text-left cursor-pointer transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Gender Filter */}
          <div className="space-y-3 bg-[#FAF8F3] p-6 rounded-2xl border border-[#C5A46D]/25 shadow-sm">
            <h2 className="font-serif text-sm font-bold text-[#1A1816]">Category</h2>
            <div className="space-y-2 text-xs">
              {[
                { id: 'all', name: 'All Collections' },
                { id: 'women', name: 'For Women' },
                { id: 'men', name: 'For Men' },
              ].map((g) => (
                <label key={g.id} className="flex items-center gap-2.5 cursor-pointer text-[#5C564E] hover:text-[#B8924A]">
                  <input
                    type="radio"
                    name="gender"
                    checked={selectedGender === g.id}
                    onChange={() => setSelectedGender(g.id as Gender | 'all')}
                    className="accent-[#B8924A]"
                  />
                  <span>{g.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Subcategory Filter */}
          <div className="space-y-3 bg-[#FAF8F3] p-6 rounded-2xl border border-[#C5A46D]/25 shadow-sm">
            <h2 className="font-serif text-sm font-bold text-[#1A1816]">Subcategory</h2>
            <div className="space-y-2 text-xs max-h-48 overflow-y-auto">
              <label className="flex items-center gap-2.5 cursor-pointer text-[#5C564E] hover:text-[#B8924A]">
                <input
                  type="radio"
                  name="subcategory"
                  checked={selectedSubcategory === 'all'}
                  onChange={() => setSelectedSubcategory('all')}
                  className="accent-[#B8924A]"
                />
                <span>All Subcategories</span>
              </label>
              {[
                'earrings',
                'necklaces',
                'rings',
                'bracelets',
                'chains',
                'glasses',
              ].map((sub) => (
                <label key={sub} className="flex items-center gap-2.5 cursor-pointer text-[#5C564E] hover:text-[#B8924A] capitalize">
                  <input
                    type="radio"
                    name="subcategory"
                    checked={selectedSubcategory === sub}
                    onChange={() => setSelectedSubcategory(sub)}
                    className="accent-[#B8924A]"
                  />
                  <span>{sub.replace('-', ' ')}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3 bg-[#FAF8F3] p-6 rounded-2xl border border-[#C5A46D]/25 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-sm font-bold text-[#1A1816]">Max Price</h2>
              <span className="text-xs font-semibold text-[#B8924A] tabular-nums">Rs. {maxPrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="1000"
              max="4000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#B8924A] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#5C564E]">
              <span>Rs. 1,000</span>
              <span>Rs. 4,000</span>
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={clearAllFilters}
            className="w-full py-3 bg-white border border-[#C5A46D] text-[#B8924A] text-xs font-semibold rounded-xl hover:bg-[#C5A46D] hover:text-white transition-colors cursor-pointer"
          >
            Clear All Filters
          </button>
        </aside>

        {/* Product Grid (3 items per row) */}
        <main className="lg:col-span-3 space-y-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-[#FAF8F3] rounded-3xl border border-[#C5A46D]/25 space-y-4">
              <p className="text-[#5C564E] font-light">No products matched your search or filter criteria.</p>
              <button
                onClick={clearAllFilters}
                className="px-6 py-2.5 bg-[#1A1816] text-white text-xs font-semibold rounded-full hover:bg-[#C5A46D] transition-colors cursor-pointer"
              >
                Reset Filters & Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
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
        </main>

      </div>

    </div>
  );
};
