import React, { useState, useMemo } from 'react';
import { Product, Gender } from '../types';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal, X, Search, ArrowLeft } from 'lucide-react';

interface ShopAllProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  initialSearchQuery?: string;
  setCurrentPage?: (page: string) => void;
}

export const ShopAll: React.FC<ShopAllProps> = ({
  products,
  onAddToCart,
  onViewDetails,
  initialSearchQuery = '',
  setCurrentPage,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedGender, setSelectedGender] = useState<Gender | 'all'>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter & Sort logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchSub = p.subcategory.toLowerCase().includes(q);
          const matchGender = p.gender.toLowerCase().includes(q);
          const matchKw = p.searchKeywords.some((kw) => kw.toLowerCase().includes(q));
          if (!matchName && !matchDesc && !matchSub && !matchGender && !matchKw) {
            return false;
          }
        }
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
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - b.price ? b.price - a.price : 0;
        if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      });
  }, [products, searchQuery, selectedGender, selectedSubcategory, maxPrice, sortBy]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedGender('all');
    setSelectedSubcategory('all');
    setMaxPrice(1000);
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-white">
      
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">Catalogue</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
            Shop All Artificial Jewellery
          </h1>
          <p className="text-sm text-gray-400 mt-1 font-light">
            Exquisite designs available for delivery nationwide.
          </p>
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-[#181818] border border-[#D4AF37]/30 rounded-xl px-4 py-2 shadow-sm">
            <span className="text-xs text-gray-400 font-medium">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold bg-transparent focus:outline-none text-[#D4AF37]"
            >
              <option value="featured" className="bg-[#181818] text-white">Featured</option>
              <option value="price-low" className="bg-[#181818] text-white">Price: Low to High</option>
              <option value="price-high" className="bg-[#181818] text-white">Price: High to Low</option>
              <option value="newest" className="bg-[#181818] text-white">Newest Arrivals</option>
            </select>
          </div>

          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-[#D4AF37] text-[#121212] text-xs font-semibold rounded-xl shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filters */}
        <aside className={`lg:block ${mobileFilterOpen ? 'fixed inset-0 z-50 bg-[#121212] p-6 overflow-y-auto' : 'hidden'} lg:static lg:bg-transparent lg:p-0 space-y-8`}>
          {mobileFilterOpen && (
            <div className="flex items-center justify-between pb-4 border-b border-white/10 lg:hidden">
              <h3 className="font-serif text-lg font-bold text-white">Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-2 text-gray-400">
                <X className="w-6 h-6" />
              </button>
            </div>
          )}

          {/* Search Filter */}
          <div className="space-y-3 bg-[#181818] p-6 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
            <h4 className="font-serif text-sm font-bold text-white">Search Product</h4>
            <div className="relative">
              <input
                type="text"
                placeholder="Search name, category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-[#121212] border border-white/20 rounded-xl focus:outline-none focus:border-[#D4AF37] text-white placeholder-gray-500"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Gender Filter */}
          <div className="space-y-3 bg-[#181818] p-6 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
            <h4 className="font-serif text-sm font-bold text-white">Category</h4>
            <div className="space-y-2 text-xs">
              {[
                { id: 'all', name: 'All Collections' },
                { id: 'women', name: 'For Women' },
                { id: 'men', name: 'For Men' },
              ].map((g) => (
                <label key={g.id} className="flex items-center gap-2.5 cursor-pointer text-gray-300 hover:text-[#D4AF37]">
                  <input
                    type="radio"
                    name="gender"
                    checked={selectedGender === g.id}
                    onChange={() => setSelectedGender(g.id as Gender | 'all')}
                    className="accent-[#D4AF37]"
                  />
                  <span>{g.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Subcategory Filter */}
          <div className="space-y-3 bg-[#181818] p-6 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
            <h4 className="font-serif text-sm font-bold text-white">Subcategory</h4>
            <div className="space-y-2 text-xs max-h-48 overflow-y-auto">
              <label className="flex items-center gap-2.5 cursor-pointer text-gray-300 hover:text-[#D4AF37]">
                <input
                  type="radio"
                  name="subcategory"
                  checked={selectedSubcategory === 'all'}
                  onChange={() => setSelectedSubcategory('all')}
                  className="accent-[#D4AF37]"
                />
                <span>All Subcategories</span>
              </label>
              {[
                'earrings',
                'necklaces',
                'rings',
                'bracelets',
                'bangles',
                'chains',
                'pendants',
              ].map((sub) => (
                <label key={sub} className="flex items-center gap-2.5 cursor-pointer text-gray-300 hover:text-[#D4AF37] capitalize">
                  <input
                    type="radio"
                    name="subcategory"
                    checked={selectedSubcategory === sub}
                    onChange={() => setSelectedSubcategory(sub)}
                    className="accent-[#D4AF37]"
                  />
                  <span>{sub.replace('-', ' ')}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3 bg-[#181818] p-6 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
            <div className="flex items-center justify-between">
              <h4 className="font-serif text-sm font-bold text-white">Max Price</h4>
              <span className="text-xs font-semibold text-[#D4AF37] tabular-nums">Rs. {maxPrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="300"
              max="1000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#D4AF37] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>Rs. 300</span>
              <span>Rs. 1,000</span>
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={clearAllFilters}
            className="w-full py-3 bg-[#121212] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold rounded-xl hover:bg-[#D4AF37] hover:text-[#121212] transition-colors"
          >
            Clear All Filters
          </button>
        </aside>

        {/* Product Grid */}
        <main className="lg:col-span-3 space-y-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-[#181818] rounded-3xl border border-[#D4AF37]/30 space-y-4">
              <p className="text-gray-400 font-light">No products matched your search or filter criteria.</p>
              <button
                onClick={clearAllFilters}
                className="px-6 py-2.5 bg-[#D4AF37] text-[#121212] text-xs font-semibold rounded-full hover:bg-white transition-colors"
              >
                Reset Filters & Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
