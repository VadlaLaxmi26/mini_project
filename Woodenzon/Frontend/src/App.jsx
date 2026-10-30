import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect, createContext } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PublicCatalog from './pages/PublicCatalog';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import CustomerDashboard from './pages/CustomerDashboard';
import CarpenterDashboard from './pages/CarpenterDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import FAQChatWidget from './components/enhancements/FAQChatWidget';
import { NotFoundPage } from './components/enhancements/ErrorPages';
import PublicCartDrawer from './components/PublicCartDrawer';
import PublicWishlistDrawer from './components/PublicWishlistDrawer';
import VisualSearchModal from './components/VisualSearchModal';
import LivePurchaseToast from './components/LivePurchaseToast';
import LiveCarpenterChatWidget from './components/LiveCarpenterChatWidget';
import QuickViewModal from './components/QuickViewModal';
import AuthModal from './components/AuthModal';
import PublicArtisanProfile from './pages/PublicArtisanProfile';

export const AuthContext = createContext(null);

function App() {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: null,
    token: null,
    role: null
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'signup'
  const [authModalRole, setAuthModalRole] = useState('customer'); // 'customer' | 'carpenter'

  const openAuthModal = (mode = 'login', role = 'customer') => {
    setAuthModalMode(mode);
    setAuthModalRole(role);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const [globalQuickView, setGlobalQuickView] = useState(null);

  const ONE_HOUR_MS = 60 * 60 * 1000;

  // Helper to get initial guest cart with 1-hour expiration
  const getStoredGuestCart = () => {
    try {
      const timestamp = localStorage.getItem('woodenzon_guest_cart_time');
      if (timestamp && Date.now() - Number(timestamp) > ONE_HOUR_MS) {
        localStorage.removeItem('woodenzon_guest_cart');
        localStorage.removeItem('woodenzon_guest_wishlist');
        localStorage.removeItem('woodenzon_guest_cart_time');
        return [];
      }
      const saved = localStorage.getItem('woodenzon_guest_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  const getStoredGuestWishlist = () => {
    try {
      const timestamp = localStorage.getItem('woodenzon_guest_cart_time');
      if (timestamp && Date.now() - Number(timestamp) > ONE_HOUR_MS) {
        return [];
      }
      const saved = localStorage.getItem('woodenzon_guest_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  // Global eCommerce Cart State
  const [cartItems, setCartItems] = useState(() => {
    try {
      const user = localStorage.getItem('user');
      if (user) {
        const u = JSON.parse(user);
        const userCart = localStorage.getItem(`woodenzon_cart_user_${u.id}`);
        if (userCart) return JSON.parse(userCart);
      }
      return getStoredGuestCart();
    } catch {
      return [];
    }
  });

  // Global Wishlist State (starts empty, no hardcoded dummy items)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const user = localStorage.getItem('user');
      if (user) {
        const u = JSON.parse(user);
        const userWishlist = localStorage.getItem(`woodenzon_wishlist_user_${u.id}`);
        if (userWishlist) return JSON.parse(userWishlist);
      }
      return getStoredGuestWishlist();
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isVisualSearchOpen, setIsVisualSearchOpen] = useState(false);

  // Sync Cart to appropriate user storage or guest storage
  useEffect(() => {
    if (auth.isAuthenticated && auth.user?.id) {
      localStorage.setItem(`woodenzon_cart_user_${auth.user.id}`, JSON.stringify(cartItems));
    } else {
      localStorage.setItem('woodenzon_guest_cart', JSON.stringify(cartItems));
      localStorage.setItem('woodenzon_guest_cart_time', Date.now().toString());
    }
  }, [cartItems, auth.isAuthenticated, auth.user]);

  // Sync Wishlist to appropriate user storage or guest storage
  useEffect(() => {
    if (auth.isAuthenticated && auth.user?.id) {
      localStorage.setItem(`woodenzon_wishlist_user_${auth.user.id}`, JSON.stringify(wishlist));
    } else {
      localStorage.setItem('woodenzon_guest_wishlist', JSON.stringify(wishlist));
      localStorage.setItem('woodenzon_guest_cart_time', Date.now().toString());
    }
  }, [wishlist, auth.isAuthenticated, auth.user]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    const role = localStorage.getItem('role');
    
    if (token && user) {
      const parsedUser = JSON.parse(user);
      setAuth({
        isAuthenticated: true,
        user: parsedUser,
        token: token,
        role: role
      });
      // Load user-specific cart and wishlist
      try {
        const userCart = localStorage.getItem(`woodenzon_cart_user_${parsedUser.id}`);
        if (userCart) setCartItems(JSON.parse(userCart));
        const userWishlist = localStorage.getItem(`woodenzon_wishlist_user_${parsedUser.id}`);
        if (userWishlist) setWishlist(JSON.parse(userWishlist));
      } catch (e) {
        console.error('Error loading user cart/wishlist', e);
      }
    } else {
      // Check 1-hour expiry for guest cart/wishlist on refresh
      setCartItems(getStoredGuestCart());
      setWishlist(getStoredGuestWishlist());
    }

    if (localStorage.getItem('woodenzon_reopen_cart') === 'true') {
      localStorage.removeItem('woodenzon_reopen_cart');
      setIsCartOpen(true);
    }
  }, []);

  const login = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('role', userData.role);
    
    setAuth({
      isAuthenticated: true,
      user: userData,
      token: token,
      role: userData.role
    });

    // Merge guest cart into user cart if guest had items
    try {
      const userCartKey = `woodenzon_cart_user_${userData.id}`;
      const userWishlistKey = `woodenzon_wishlist_user_${userData.id}`;
      const savedUserCart = localStorage.getItem(userCartKey);
      const existingUserCart = savedUserCart ? JSON.parse(savedUserCart) : [];
      
      let mergedCart = [...existingUserCart];
      if (cartItems.length > 0) {
        cartItems.forEach(guestItem => {
          const idx = mergedCart.findIndex(it => it.id === guestItem.id);
          if (idx >= 0) {
            mergedCart[idx].quantity = (mergedCart[idx].quantity || 1) + (guestItem.quantity || 1);
          } else {
            mergedCart.push(guestItem);
          }
        });
      }
      localStorage.setItem(userCartKey, JSON.stringify(mergedCart));
      setCartItems(mergedCart);

      const savedUserWishlist = localStorage.getItem(userWishlistKey);
      const existingUserWishlist = savedUserWishlist ? JSON.parse(savedUserWishlist) : [];
      const mergedWishlist = Array.from(new Set([...existingUserWishlist, ...wishlist]));
      localStorage.setItem(userWishlistKey, JSON.stringify(mergedWishlist));
      setWishlist(mergedWishlist);

      // Clear guest session
      localStorage.removeItem('woodenzon_guest_cart');
      localStorage.removeItem('woodenzon_guest_wishlist');
      localStorage.removeItem('woodenzon_guest_cart_time');
    } catch (e) {
      console.error('Error syncing cart on login', e);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    
    setAuth({
      isAuthenticated: false,
      user: null,
      token: null,
      role: null
    });

    // Reset to clean guest cart & wishlist
    setCartItems([]);
    setWishlist([]);
    localStorage.removeItem('woodenzon_guest_cart');
    localStorage.removeItem('woodenzon_guest_wishlist');
    localStorage.removeItem('woodenzon_guest_cart_time');
  };

  // Cart operations
  const handleAddToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === product.id);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].quantity = (updated[existingIdx].quantity || 1) + quantity;
        return updated;
      } else {
        return [...prev, { ...product, quantity }];
      }
    });
  };

  const handleBuyNow = (product, quantity = 1) => {
    handleAddToCart(product, quantity);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId, newQty) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist toggle
  const handleToggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <AuthContext.Provider value={{ auth, login, logout, openAuthModal, closeAuthModal }}>
      <Router>
        <div className="app">
          {/* Woodenzon Global Navigation Bar with scrolling discount ticker */}
          <Navbar
            cartCount={totalCartCount}
            wishlistCount={wishlist.length}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onOpenVisualSearch={() => setIsVisualSearchOpen(true)}
          />

          <Routes>
            {/* Public eCommerce Home */}
            <Route
              path="/"
              element={
                <Home
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              }
            />

            {/* Public eCommerce Store & Furniture Catalog */}
            <Route
              path="/shop"
              element={
                <PublicCatalog
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                  cartItems={cartItems}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              }
            />
            <Route
              path="/catalog"
              element={
                <PublicCatalog
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                  cartItems={cartItems}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              }
            />
            <Route
              path="/furniture"
              element={
                <PublicCatalog
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                  cartItems={cartItems}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              }
            />

            {/* Public Artisan Storefront & Profile */}
            <Route
              path="/artisan/:id"
              element={
                <PublicArtisanProfile
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              }
            />
            <Route
              path="/artisans"
              element={
                <PublicArtisanProfile
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              }
            />
            <Route
              path="/store/:id"
              element={
                <PublicArtisanProfile
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              }
            />

            {/* Login routes */}
            <Route
              path="/login"
              element={
                auth.isAuthenticated ? (
                  <Navigate
                    to={
                      auth.role === 'customer'
                        ? '/dashboard/customer'
                        : auth.role === 'admin'
                        ? '/dashboard/admin'
                        : '/dashboard/carpenter'
                    }
                  />
                ) : (
                  <Login />
                )
              }
            />
            <Route
              path="/login-carpenter"
              element={
                auth.isAuthenticated && auth.role === 'carpenter' ? (
                  <Navigate to="/dashboard/carpenter" />
                ) : (
                  <Login isCarpenter={true} />
                )
              }
            />

            <Route
              path="/admin/login"
              element={
                auth.isAuthenticated && auth.role === 'admin' ? (
                  <Navigate to="/dashboard/admin" />
                ) : (
                  <AdminLogin />
                )
              }
            />
            <Route
              path="/admin-login"
              element={
                auth.isAuthenticated && auth.role === 'admin' ? (
                  <Navigate to="/dashboard/admin" />
                ) : (
                  <AdminLogin />
                )
              }
            />

            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:uid/:token" element={<ResetPassword />} />

            {/* Role-protected dashboard routes */}
            <Route
              path="/dashboard/customer"
              element={
                auth.isAuthenticated && auth.role !== 'customer' ? (
                  <Navigate to={`/dashboard/${auth.role}`} />
                ) : (
                  <CustomerDashboard />
                )
              }
            />
            <Route
              path="/dashboard/carpenter"
              element={
                auth.isAuthenticated && auth.role === 'carpenter' ? (
                  <CarpenterDashboard />
                ) : auth.isAuthenticated ? (
                  <Navigate to={`/dashboard/${auth.role}`} />
                ) : (
                  <Navigate to="/login-carpenter" />
                )
              }
            />
            <Route
              path="/dashboard/admin"
              element={
                auth.isAuthenticated && auth.role === 'admin' ? (
                  <AdminDashboard />
                ) : auth.isAuthenticated ? (
                  <Navigate to={`/dashboard/${auth.role}`} />
                ) : (
                  <Navigate to="/admin/login" />
                )
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>

          {/* Public Shopping Cart Drawer */}
          <PublicCartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />

          {/* Public Wishlist Drawer */}
          <PublicWishlistDrawer
            isOpen={isWishlistOpen}
            onClose={() => setIsWishlistOpen(false)}
            wishlistIds={wishlist}
            onRemoveFromWishlist={handleToggleWishlist}
            onAddToCart={(product, qty) => {
              handleAddToCart(product, qty);
              setIsCartOpen(true);
            }}
          />

          {/* Visual Camera & Photo Search Modal */}
          <VisualSearchModal
            isOpen={isVisualSearchOpen}
            onClose={() => setIsVisualSearchOpen(false)}
          />

          {/* Real-Time Live Activity & Purchase Notification */}
          <LivePurchaseToast onSelectProduct={(p) => setGlobalQuickView(p)} />

          {/* Real-Time Live Artisan Chat Widget */}
          <LiveCarpenterChatWidget onOpenQuickView={(p) => setGlobalQuickView(p)} />

          {/* Global Quick View Modal for Live Toast triggers */}
          <QuickViewModal
            product={globalQuickView}
            isOpen={!!globalQuickView}
            onClose={() => setGlobalQuickView(null)}
            onAddToCart={(p, qty) => {
              handleAddToCart(p, qty);
              setGlobalQuickView(null);
            }}
            onBuyNow={(p, qty) => {
              handleBuyNow(p, qty);
              setGlobalQuickView(null);
            }}
            isWishlisted={globalQuickView ? wishlist.includes(globalQuickView.id) : false}
            onToggleWishlist={handleToggleWishlist}
          />

          {/* Redesigned Pop-up Window for Sign In and Sign Up (with Email OTP) */}
          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={closeAuthModal}
            initialMode={authModalMode}
            initialRole={authModalRole}
            onAuthSuccess={(user) => {
              if (localStorage.getItem('woodenzon_reopen_cart') === 'true') {
                localStorage.removeItem('woodenzon_reopen_cart');
                setIsCartOpen(true);
              }
            }}
          />

          <Footer />
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
