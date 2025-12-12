import { useState, useEffect } from 'react';
import { HomePage } from './components/HomePage';
import { ProductPage } from './components/ProductPage';
import { RentToolPage } from './components/RentToolPage';
import { ProfilePage } from './components/ProfilePage';
import { AdminLayout } from './components/admin/AdminLayout';
import { LoginModal } from './components/LoginModal';
import { CartModal } from './components/CartModal';
import { WishlistModal } from './components/WishlistModal';
import { Sidebar } from './components/Sidebar';
import { PinModal } from './components/PinModal';
import { DealsPage } from './components/DealsPage';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface WishlistItem {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
}

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'product' | 'admin' | 'rent' | 'profile' | 'all-products' | 'deals'>('home');
  const [currentProductId, setCurrentProductId] = useState<number>(1);
  const [adminPage, setAdminPage] = useState<string>('dashboard');
  
  // Modal states
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [isWishlistModalOpen, setIsWishlistModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);

  // Auth states
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [showTopBanner, setShowTopBanner] = useState(true);

  // Cart and Wishlist states
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const ADMIN_EMAIL = 'saleemaman552@gmail.com';

  const handleLoginSuccess = (email: string) => {
    setLoggedInUser(email);
    setIsLoginModalOpen(false);
  };

  const handleNavigation = (page: string, productId?: number) => {
    if (page === 'admin') {
      // Check if user is logged in as admin
      if (loggedInUser?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        alert('Access Denied: Only admin can access this panel. Please login with admin credentials.');
        setIsLoginModalOpen(true);
        return;
      }
      // Show PIN modal for admin access
      setIsPinModalOpen(true);
      return;
    }

    if (page === 'home') {
      setCurrentView('home');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else if (page === 'product' && productId) {
      setCurrentProductId(productId);
      setCurrentView('product');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else if (page === 'rent') {
      setCurrentView('rent');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else if (page === 'all-products') {
      // Navigate to home and scroll to featured products section
      setCurrentView('home');
      setTimeout(() => {
        const element = document.getElementById('featured-products');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else if (page === 'deals') {
      setCurrentView('deals');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else if (page === 'profile') {
      setCurrentView('profile');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else if (currentView === 'admin') {
      // Admin internal navigation
      setAdminPage(page);
    }
  };

  const handlePinSuccess = () => {
    setIsPinModalOpen(false);
    setCurrentView('admin');
    setAdminPage('dashboard');
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setCurrentView('home');
  };

  const addToCart = (product: { id: number; name: string; price: number; image: string }) => {
    setCartItems(items => {
      const existingItem = items.find(item => item.id === product.id);
      if (existingItem) {
        return items.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: number, change: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const addToWishlist = (product: WishlistItem) => {
    setWishlistItems(items => {
      const exists = items.find(item => item.id === product.id);
      if (exists) {
        return items.filter(item => item.id !== product.id);
      }
      return [...items, product];
    });
  };

  const removeFromWishlist = (id: number) => {
    setWishlistItems(items => items.filter(item => item.id !== id));
  };

  const isInWishlist = (id: number) => {
    return wishlistItems.some(item => item.id === id);
  };

  if (currentView === 'admin') {
    return <AdminLayout currentPage={adminPage} onNavigate={handleNavigation} userEmail={loggedInUser || ''} adminEmail={ADMIN_EMAIL} />;
  }

  if (currentView === 'rent') {
    return (
      <>
        <RentToolPage
          onNavigate={handleNavigation}
          onCartClick={() => setIsCartModalOpen(true)}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onWishlistClick={() => setIsWishlistModalOpen(true)}
          cartCount={cartItems.length}
          wishlistCount={wishlistItems.length}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onNavigate={handleNavigation}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onLogoutClick={handleLogout}
          isAdmin={loggedInUser?.toLowerCase() === ADMIN_EMAIL.toLowerCase()}
          isLoggedIn={!!loggedInUser}
          userEmail={loggedInUser || ''}
        />
        <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={handleLoginSuccess} />
        <CartModal 
          isOpen={isCartModalOpen} 
          onClose={() => setIsCartModalOpen(false)}
          cartItems={cartItems}
          updateQuantity={updateCartQuantity}
          removeItem={removeFromCart}
        />
        <WishlistModal 
          isOpen={isWishlistModalOpen} 
          onClose={() => setIsWishlistModalOpen(false)}
          wishlistItems={wishlistItems}
          removeItem={removeFromWishlist}
          addToCart={addToCart}
        />
        <PinModal isOpen={isPinModalOpen} onClose={() => setIsPinModalOpen(false)} onPinSuccess={handlePinSuccess} />
      </>
    );
  }

  if (currentView === 'product') {
    return (
      <>
        <ProductPage 
          productId={currentProductId} 
          onNavigate={handleNavigation}
          onCartClick={() => setIsCartModalOpen(true)}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onWishlistClick={() => setIsWishlistModalOpen(true)}
          cartCount={cartItems.length}
          wishlistCount={wishlistItems.length}
          addToCart={addToCart}
          addToWishlist={addToWishlist}
          isInWishlist={isInWishlist}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onNavigate={handleNavigation}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onLogoutClick={handleLogout}
          isAdmin={loggedInUser?.toLowerCase() === ADMIN_EMAIL.toLowerCase()}
          isLoggedIn={!!loggedInUser}
          userEmail={loggedInUser || ''}
        />
        <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={handleLoginSuccess} />
        <CartModal 
          isOpen={isCartModalOpen} 
          onClose={() => setIsCartModalOpen(false)}
          cartItems={cartItems}
          updateQuantity={updateCartQuantity}
          removeItem={removeFromCart}
        />
        <WishlistModal 
          isOpen={isWishlistModalOpen} 
          onClose={() => setIsWishlistModalOpen(false)}
          wishlistItems={wishlistItems}
          removeItem={removeFromWishlist}
          addToCart={addToCart}
        />
        <PinModal isOpen={isPinModalOpen} onClose={() => setIsPinModalOpen(false)} onPinSuccess={handlePinSuccess} />
      </>
    );
  }

  if (currentView === 'profile') {
    return (
      <>
        <ProfilePage
          onNavigate={handleNavigation}
          onCartClick={() => setIsCartModalOpen(true)}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onWishlistClick={() => setIsWishlistModalOpen(true)}
          onLogoutClick={handleLogout}
          cartCount={cartItems.length}
          wishlistCount={wishlistItems.length}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)}
          userEmail={loggedInUser || ''}
          isLoggedIn={!!loggedInUser}
        />
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onNavigate={handleNavigation}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onLogoutClick={handleLogout}
          isAdmin={loggedInUser?.toLowerCase() === ADMIN_EMAIL.toLowerCase()}
          isLoggedIn={!!loggedInUser}
          userEmail={loggedInUser || ''}
        />
        <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={handleLoginSuccess} />
        <CartModal 
          isOpen={isCartModalOpen} 
          onClose={() => setIsCartModalOpen(false)}
          cartItems={cartItems}
          updateQuantity={updateCartQuantity}
          removeItem={removeFromCart}
        />
        <WishlistModal 
          isOpen={isWishlistModalOpen} 
          onClose={() => setIsWishlistModalOpen(false)}
          wishlistItems={wishlistItems}
          removeItem={removeFromWishlist}
          addToCart={addToCart}
        />
        <PinModal isOpen={isPinModalOpen} onClose={() => setIsPinModalOpen(false)} onPinSuccess={handlePinSuccess} />
      </>
    );
  }

  if (currentView === 'deals') {
    return (
      <>
        <DealsPage
          onNavigate={handleNavigation}
          onCartClick={() => setIsCartModalOpen(true)}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onWishlistClick={() => setIsWishlistModalOpen(true)}
          onLogoutClick={handleLogout}
          cartCount={cartItems.length}
          wishlistCount={wishlistItems.length}
          addToCart={addToCart}
          addToWishlist={addToWishlist}
          isInWishlist={isInWishlist}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)}
          userEmail={loggedInUser || ''}
          isLoggedIn={!!loggedInUser}
        />
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onNavigate={handleNavigation}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onLogoutClick={handleLogout}
          isAdmin={loggedInUser?.toLowerCase() === ADMIN_EMAIL.toLowerCase()}
          isLoggedIn={!!loggedInUser}
          userEmail={loggedInUser || ''}
        />
        <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={handleLoginSuccess} />
        <CartModal 
          isOpen={isCartModalOpen} 
          onClose={() => setIsCartModalOpen(false)}
          cartItems={cartItems}
          updateQuantity={updateCartQuantity}
          removeItem={removeFromCart}
        />
        <WishlistModal 
          isOpen={isWishlistModalOpen} 
          onClose={() => setIsWishlistModalOpen(false)}
          wishlistItems={wishlistItems}
          removeItem={removeFromWishlist}
          addToCart={addToCart}
        />
        <PinModal isOpen={isPinModalOpen} onClose={() => setIsPinModalOpen(false)} onPinSuccess={handlePinSuccess} />
      </>
    );
  }

  return (
    <>
      <HomePage 
        onNavigate={handleNavigation}
        onCartClick={() => setIsCartModalOpen(true)}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onWishlistClick={() => setIsWishlistModalOpen(true)}
        onLogoutClick={handleLogout}
        cartCount={cartItems.length}
        wishlistCount={wishlistItems.length}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
        isInWishlist={isInWishlist}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onMenuClick={() => setIsSidebarOpen(true)}
        showTopBanner={showTopBanner}
        onHideTopBanner={() => setShowTopBanner(false)}
        isLoggedIn={!!loggedInUser}
        userEmail={loggedInUser || ''}
      />
      
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNavigate={handleNavigation}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogoutClick={handleLogout}
        isAdmin={loggedInUser?.toLowerCase() === ADMIN_EMAIL.toLowerCase()}
        isLoggedIn={!!loggedInUser}
        userEmail={loggedInUser || ''}
      />
      
      {/* Modals */}
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={handleLoginSuccess} />
      <CartModal 
        isOpen={isCartModalOpen} 
        onClose={() => setIsCartModalOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateCartQuantity}
        removeItem={removeFromCart}
      />
      <WishlistModal 
        isOpen={isWishlistModalOpen} 
        onClose={() => setIsWishlistModalOpen(false)}
        wishlistItems={wishlistItems}
        removeItem={removeFromWishlist}
        addToCart={addToCart}
      />
      
      {/* PIN Modal */}
      <PinModal isOpen={isPinModalOpen} onClose={() => setIsPinModalOpen(false)} onPinSuccess={handlePinSuccess} />
      
      {/* Admin Access Button - Only show for admin users */}
      {loggedInUser?.toLowerCase() === ADMIN_EMAIL.toLowerCase() && (
        <button
          onClick={() => handleNavigation('admin')}
          className="fixed bottom-8 right-8 gradient-primary text-white p-4 rounded-2xl shadow-2xl transition-all hover:scale-110 z-50 btn-hover-lift animate-pulse-glow"
          title="Admin Panel"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      )}
    </>
  );
}