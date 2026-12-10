import React, { useState, useEffect, useCallback, useRef } from 'react';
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
import { CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { SparkleParticles } from './components/SparkleParticles';
import {
  applyHeadSEO,
  buildPathForState,
  parseRouteFromLocation,
} from './utils/seo';

interface ProductReturnOrigin {
  page: string;
  gender: Gender | null;
  subcategory: Subcategory | null;
  query: string;
  scrollY: number;
}

export default function App() {
  const initialRoute = parseRouteFromLocation(PRODUCTS);

  const [currentPage, setCurrentPageState] = useState<string>(initialRoute.state.page);
  const [selectedGender, setSelectedGender] = useState<Gender | null>(
    initialRoute.state.gender
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<Subcategory | null>(
    initialRoute.state.subcategory
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(
    initialRoute.product
  );
  const [searchQuery, setSearchQuery] = useState<string>(initialRoute.state.query || '');

  // Persisted Shop All filter states so Back from ProductDetail restores exact Shop filters
  const [shopGenderFilter, setShopGenderFilter] = useState<Gender | 'all'>('all');
  const [shopSubcategoryFilter, setShopSubcategoryFilter] = useState<string>('all');
  const [shopSortBy, setShopSortBy] = useState<string>('featured');
  const [shopMaxPrice, setShopMaxPrice] = useState<number>(4000);

  // Origin tracking for returning to the exact previous page/section/scroll position
  const [productReturnOrigin, setProductReturnOrigin] = useState<ProductReturnOrigin | null>(null);
  const productReturnOriginRef = useRef<ProductReturnOrigin | null>(null);
  const pendingScrollRestoreRef = useRef<number | null>(null);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null);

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

  const setCurrentPage = useCallback((page: string) => {
    setCurrentPageState(page);
    if (page !== 'product-detail') {
      setSelectedProduct(null);
      setProductReturnOrigin(null);
      productReturnOriginRef.current = null;
    }
  }, []);

  // Synchronize clean SEO URLs & browser history + apply per-page meta tags, canonicals, and Schema.org JSON-LD
  useEffect(() => {
    if (currentPage !== 'not-found') {
      const targetPath = buildPathForState(
        currentPage,
        selectedGender,
        selectedSubcategory,
        selectedProduct
      );
      const currentSearch = currentPage === 'shop' && searchQuery.trim()
        ? `?q=${encodeURIComponent(searchQuery.trim())}`
        : '';
      const nextFullUrl = `${targetPath}${currentSearch}`;
      const existingFullUrl = `${window.location.pathname || '/'}${window.location.search || ''}`;

      if (existingFullUrl !== nextFullUrl) {
        window.history.pushState({ page: currentPage }, '', nextFullUrl);
      }
    }

    applyHeadSEO(currentPage, selectedGender, selectedSubcategory, selectedProduct);
  }, [currentPage, selectedGender, selectedSubcategory, selectedProduct, searchQuery]);

  // Listen to browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRouteFromLocation(PRODUCTS);
      const savedOrigin = productReturnOriginRef.current;
      if (
        !parsed.product &&
        savedOrigin &&
        parsed.state.page === savedOrigin.page
      ) {
        pendingScrollRestoreRef.current = savedOrigin.scrollY;
        productReturnOriginRef.current = null;
        setProductReturnOrigin(null);
      }
      setCurrentPageState(parsed.state.page);
      setSelectedGender(parsed.state.gender);
      setSelectedSubcategory(parsed.state.subcategory);
      setSelectedProduct(parsed.product);
      setSearchQuery(parsed.state.query || '');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('zavayaa_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  }, [cart]);

  // Scroll to restored origin Y when navigating back from product, otherwise scroll cleanly to top
  useEffect(() => {
    if (pendingScrollRestoreRef.current !== null) {
      const targetY = pendingScrollRestoreRef.current;
      pendingScrollRestoreRef.current = null;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          window.scrollTo({ top: targetY, behavior: 'auto' });
        });
      });
      return;
    }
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
    if (currentPage !== 'product-detail') {
      const origin: ProductReturnOrigin = {
        page: currentPage,
        gender: selectedGender,
        subcategory: selectedSubcategory,
        query: searchQuery,
        scrollY: window.scrollY,
      };
      productReturnOriginRef.current = origin;
      setProductReturnOrigin(origin);
    }
    setSelectedProduct(product);
    setCurrentPageState('product-detail');
  };

  const handleBackFromProduct = () => {
    const origin = productReturnOriginRef.current || productReturnOrigin;
    const target: ProductReturnOrigin = origin || {
      page: 'jewellery',
      gender: selectedProduct?.gender ?? null,
      subcategory: selectedProduct?.subcategory ?? null,
      query: '',
      scrollY: 0,
    };

    pendingScrollRestoreRef.current = target.scrollY;
    productReturnOriginRef.current = null;
    setProductReturnOrigin(null);
    setSelectedProduct(null);
    setSelectedGender(target.gender);
    setSelectedSubcategory(target.subcategory);
    setSearchQuery(target.query);
    setCurrentPageState(target.page);
  };

  const getProductBackLabel = (): string => {
    const origin = productReturnOrigin;
    if (!origin) {
      if (selectedProduct) {
        const gLabel = selectedProduct.gender === 'women' ? "Women's" : "Men's";
        const subLabel =
          selectedProduct.subcategory.charAt(0).toUpperCase() +
          selectedProduct.subcategory.slice(1).replace('-', ' ');
        return `Back to ${gLabel} ${subLabel}`;
      }
      return 'Back';
    }
    if (origin.page === 'home') return 'Back to Home';
    if (origin.page === 'shop') return 'Back to Shop All';
    if (origin.page === 'jewellery') {
      if (origin.gender && origin.subcategory) {
        const gLabel = origin.gender === 'women' ? "Women's" : "Men's";
        const subLabel =
          origin.subcategory.charAt(0).toUpperCase() +
          origin.subcategory.slice(1).replace('-', ' ');
        return `Back to ${gLabel} ${subLabel}`;
      }
      if (origin.gender) {
        return `Back to For ${origin.gender === 'women' ? 'Women' : 'Men'}`;
      }
      return 'Back to Jewellery';
    }
    return 'Back';
  };

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setCurrentPageState('shop');
    setSelectedProduct(null);
    setProductReturnOrigin(null);
    productReturnOriginRef.current = null;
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
            expandedMobileCategory={expandedMobileCategory}
            setExpandedMobileCategory={setExpandedMobileCategory}
          />
        )}

        {currentPage === 'shop' && (
          <ShopAll
            products={PRODUCTS}
            onAddToCart={handleAddToCart}
            onViewDetails={handleViewDetails}
            initialSearchQuery={searchQuery}
            setCurrentPage={setCurrentPage}
            selectedGender={shopGenderFilter}
            setSelectedGender={setShopGenderFilter}
            selectedSubcategory={shopSubcategoryFilter}
            setSelectedSubcategory={setShopSubcategoryFilter}
            sortBy={shopSortBy}
            setSortBy={setShopSortBy}
            maxPrice={shopMaxPrice}
            setMaxPrice={setShopMaxPrice}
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
            onBack={handleBackFromProduct}
            backLabel={getProductBackLabel()}
          />
        )}

        {currentPage === 'not-found' && (
          <section className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#B8924A] font-bold">
              Error 404
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1816]">
              Page Not Found
            </h1>
            <p className="text-sm sm:text-base text-[#5C564E] font-light max-w-md mx-auto">
              The page you requested could not be found. Explore our curated collections of artificial jewellery and fashion glasses instead.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={() => {
                  window.history.pushState({}, '', '/');
                  setCurrentPage('home');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A1816] text-white text-xs font-bold rounded-full hover:bg-[#C5A46D] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Return Home
              </button>
              <button
                onClick={() => {
                  window.history.pushState({}, '', '/shop');
                  setCurrentPage('shop');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-[#C5A46D] text-[#B8924A] text-xs font-semibold rounded-full hover:bg-[#C5A46D] hover:text-white transition-colors cursor-pointer"
              >
                Shop All Jewellery <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />

      {/* Professional Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
