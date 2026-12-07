import React, { useState } from 'react';
import { Search, Menu, X, ShoppingCart } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  cartCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  cartCount = 0,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearchSubmit(searchQuery);
      setSearchOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Jewellery', id: 'jewellery' },
    { name: 'Shop All', id: 'shop' },
    { name: 'About Us', id: 'about-us' },
    { name: 'Contact Us', id: 'contact-us' },
  ];

  return (
    <>
      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 glass-nav transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo Zone */}
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-3 group text-left focus:outline-none cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-md group-hover:scale-105 transition-transform bg-[#181818]">
              <img
                src="/public/assets/aistudio/image_7c5f93e8.png"
                alt="Zavayaa Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-widest text-white block leading-tight">
                ZAVAYAA
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id)}
                className={`transition-colors relative py-1 cursor-pointer ${
                  currentPage === link.id
                    ? 'text-[#D4AF37] font-semibold'
                    : 'text-gray-300 hover:text-[#D4AF37]'
                }`}
              >
                {link.name}
                {currentPage === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4AF37] rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Actions Zone: Search, Cart Logo, and Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* Search Trigger */}
            <div className="relative">
              {searchOpen ? (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-[#181818] border border-[#D4AF37] rounded-full shadow-lg px-3 py-1.5 w-64 sm:w-80">
                  <input
                    type="text"
                    placeholder="Search rings, necklaces..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearchKey}
                    autoFocus
                    className="w-full text-sm bg-transparent focus:outline-none text-white"
                  />
                  <button
                    onClick={() => {
                      if (searchQuery.trim()) {
                        onSearchSubmit(searchQuery);
                        setSearchOpen(false);
                      } else {
                        setSearchOpen(false);
                      }
                    }}
                    className="text-[#D4AF37] hover:text-white p-1 cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-gray-400 hover:text-white ml-1 p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2.5 rounded-full hover:bg-white/10 text-gray-200 transition-colors cursor-pointer"
                  title="Search products"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Prominent Cart Logo Button (Replacing WhatsApp button) */}
            <button
              onClick={() => setCurrentPage('cart')}
              className={`relative flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all duration-300 shadow-md group cursor-pointer border ${
                currentPage === 'cart'
                  ? 'bg-[#D4AF37] text-[#121212] border-[#D4AF37]'
                  : 'bg-[#181818] text-[#D4AF37] border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-[#121212]'
              }`}
              title="Shopping Cart"
              aria-label="View Shopping Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <span className={`absolute -top-2 -right-2.5 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-sm ${
                    currentPage === 'cart'
                      ? 'bg-[#121212] text-[#D4AF37]'
                      : 'bg-[#D4AF37] text-[#121212] group-hover:bg-[#121212] group-hover:text-[#D4AF37]'
                  }`}>
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-bold tracking-wider uppercase">
                Cart
              </span>
              {cartCount > 0 && (
                <span className="hidden sm:inline text-xs font-bold opacity-90">
                  ({cartCount})
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full hover:bg-white/10 text-white cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#181818] border-b border-[#D4AF37]/30 shadow-xl py-6 px-6 space-y-4">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setCurrentPage(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left py-2 px-3 rounded-lg text-base font-medium transition-colors cursor-pointer ${
                    currentPage === link.id
                      ? 'bg-[#D4AF37]/20 text-[#D4AF37] font-semibold'
                      : 'text-gray-200 hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </nav>
            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <button
                onClick={() => {
                  setCurrentPage('cart');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2.5 py-3 px-4 bg-[#D4AF37] text-[#121212] font-bold rounded-xl shadow-md hover:bg-white transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>View Shopping Cart ({cartCount})</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
