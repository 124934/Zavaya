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
    { name: 'Home', id: 'home', href: '/' },
    { name: 'Jewellery', id: 'jewellery', href: '/jewellery' },
    { name: 'Shop All', id: 'shop', href: '/shop' },
    { name: 'Blog', id: 'blog', href: '/blog' },
    { name: 'About Us', id: 'about-us', href: '/about-us' },
    { name: 'Contact Us', id: 'contact-us', href: '/contact-us' },
  ];

  return (
    <>
      {/* Sticky White Glass Navbar */}
      <header className="sticky top-0 z-40 glass-nav transition-all duration-300">
        <div className="max-w-[1540px] mx-auto px-3 sm:px-5 lg:px-6 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Logo Zone */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setCurrentPage('home');
            }}
            className="flex items-center gap-2 sm:gap-3 group text-left focus:outline-none cursor-pointer shrink-0"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-[#C5A46D] shadow-md group-hover:scale-105 transition-transform bg-white shrink-0">
              <img
                src="/public/assets/aistudio/image_7c5f93e8.png"
                alt="Zavayaa Artificial Jewellery Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-2xl font-bold tracking-widest text-[#1A1816] block leading-tight">
                ZAVAYAA
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentPage(link.id);
                }}
                className={`transition-colors relative py-1 cursor-pointer whitespace-nowrap ${
                  currentPage === link.id
                    ? 'text-[#B8924A] font-semibold'
                    : 'text-[#3F3A34] hover:text-[#B8924A]'
                }`}
              >
                {link.name}
                {currentPage === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A46D] rounded-full" />
                )}
              </a>
            ))}
          </nav>

          {/* Actions Zone: Search, Cart Logo, and Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Search Trigger */}
            <div className="relative">
              {searchOpen ? (
                <div className="fixed sm:absolute left-3 right-3 top-2.5 sm:left-auto sm:right-0 sm:top-1/2 sm:-translate-y-1/2 z-50 flex items-center bg-white border border-[#C5A46D] rounded-full shadow-xl px-3.5 py-2 sm:py-1.5 sm:w-80">
                  <input
                    type="text"
                    placeholder="Try 'black earrings', 'korean chain', 'under 2000'..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearchKey}
                    autoFocus
                    className="w-full text-sm bg-transparent focus:outline-none text-[#1A1816] placeholder-gray-400"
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
                    className="text-[#B8924A] hover:text-[#1A1816] p-1 cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-gray-400 hover:text-[#1A1816] ml-1 p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 sm:p-2.5 rounded-full hover:bg-[#FAF8F3] text-[#1A1816] transition-colors cursor-pointer"
                  title="Search products"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setCurrentPage('cart')}
              className={`relative flex items-center gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-full transition-all duration-300 shadow-sm group cursor-pointer border ${
                currentPage === 'cart'
                  ? 'bg-[#C5A46D] text-white border-[#C5A46D]'
                  : 'bg-[#FAF8F3] text-[#1A1816] border-[#C5A46D]/60 hover:bg-[#C5A46D] hover:text-white'
              }`}
              title="Shopping Cart"
              aria-label="View Shopping Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <span className={`absolute -top-2 -right-2.5 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-sm ${
                    currentPage === 'cart'
                      ? 'bg-[#1A1816] text-white'
                      : 'bg-[#C5A46D] text-white group-hover:bg-[#1A1816]'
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
              className="lg:hidden p-2 rounded-full hover:bg-[#FAF8F3] text-[#1A1816] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-[#C5A46D]/30 shadow-xl py-6 px-6 space-y-4">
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
                      ? 'bg-[#C5A46D]/15 text-[#B8924A] font-semibold'
                      : 'text-[#1A1816] hover:bg-[#FAF8F3]'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </nav>
            <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
              <button
                onClick={() => {
                  setCurrentPage('cart');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2.5 py-3 px-4 bg-[#C5A46D] text-white font-bold rounded-xl shadow-md hover:bg-[#1A1816] transition-colors cursor-pointer"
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
