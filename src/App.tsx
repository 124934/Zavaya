import React, { useState, useEffect } from 'react';
import { PRODUCTS } from './data/products';
import { Product, Gender, Subcategory, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Home } from './pages/Home';
import { Jewellery } from './pages/Jewellery';
import { ShopAll } from './pages/ShopAll';
import { AboutUs } from './pages/AboutUs';
import { ContactUs } from './pages/ContactUs';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Blog } from './pages/Blog';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { SparkleParticles } from './components/SparkleParticles';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedGender, setSelectedGender] = useState<Gender | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<Subcategory | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Persistent Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('zavayaa_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Cart toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('zavayaa_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  }, [cart]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedProduct]);

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      } else {
        return [...prevCart, { product, quantity }];
      }
    });

    // Show toast notification
    setToastMessage(`Added "${product.name}" to cart`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setCurrentPage('shop');
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1816] relative">
      {/* Background Sparkle Particles (pink & gold dots) */}
      <SparkleParticles />

      {/* Sticky Navbar with Cart Logo and Item Count */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        cartCount={totalCartCount}
      />

      {/* Floating Cart Toast Feedback */}
      {toastMessage && (
        <div className="fixed top-24 right-4 sm:right-8 z-50 animate-bounce duration-300">
          <div className="bg-white border border-[#C5A46D] text-[#1A1816] px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-xl">
            <CheckCircle className="w-5 h-5 text-[#B8924A]" />
            <div className="text-xs">
              <p className="font-semibold">{toastMessage}</p>
              <button
                onClick={() => {
                  setToastMessage(null);
                  setCurrentPage('cart');
                }}
                className="text-[#D4AF37] hover:underline flex items-center gap-1 font-bold mt-0.5 cursor-pointer"
              >
                View Cart ({totalCartCount}) <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-grow relative z-10">
        {currentPage === 'home' && (
          <Home
            products={PRODUCTS}
            setCurrentPage={setCurrentPage}
            setSelectedGender={setSelectedGender}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
          />
        )}

        {currentPage === 'jewellery' && (
          <Jewellery
            products={PRODUCTS}
            selectedGender={selectedGender}
            setSelectedGender={setSelectedGender}
            selectedSubcategory={selectedSubcategory}
            setSelectedSubcategory={setSelectedSubcategory}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
            setCurrentPage={setCurrentPage}
          />
        )}

        {currentPage === 'shop' && (
          <ShopAll
            products={PRODUCTS}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
            initialSearchQuery={searchQuery}
            setCurrentPage={setCurrentPage}
          />
        )}

        {currentPage === 'blog' && <Blog setCurrentPage={setCurrentPage} />}

        {currentPage === 'about-us' && <AboutUs setCurrentPage={setCurrentPage} />}

        {currentPage === 'contact-us' && <ContactUs />}

        {currentPage === 'cart' && (
          <Cart
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            setCurrentPage={setCurrentPage}
          />
        )}

        {currentPage === 'checkout' && (
          <Checkout
            cart={cart}
            setCurrentPage={setCurrentPage}
            onClearCart={handleClearCart}
          />
        )}

        {currentPage === 'product-detail' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            setCurrentPage={setCurrentPage}
          />
        )}
      </main>

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />

      {/* Professional Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
