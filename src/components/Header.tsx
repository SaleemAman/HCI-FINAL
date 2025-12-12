import { Search, User, ShoppingCart, Heart, Menu, LogOut, UserCircle, Sparkles, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeaderProps {
  onCartClick?: () => void;
  onLoginClick?: () => void;
  onWishlistClick?: () => void;
  onLogoutClick?: () => void;
  onProfileClick?: () => void;
  cartCount?: number;
  wishlistCount?: number;
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  onSearch?: () => void;
  onMenuClick?: () => void;
  showTopBanner?: boolean;
  onHideTopBanner?: () => void;
  isLoggedIn?: boolean;
  userEmail?: string;
  onCategoryClick?: (category: string) => void;
}

export function Header({ 
  onCartClick, 
  onLoginClick, 
  onWishlistClick,
  onLogoutClick,
  onProfileClick, 
  cartCount = 0, 
  wishlistCount = 0,
  searchQuery = '',
  setSearchQuery,
  onSearch,
  onMenuClick,
  showTopBanner = true,
  onHideTopBanner,
  isLoggedIn = false,
  userEmail = '',
  onCategoryClick
}: HeaderProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedMode);
    if (savedMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('darkMode', String(newMode));
    
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Search happens automatically via searchQuery state
  };

  const handleSearchChange = (value: string) => {
    if (setSearchQuery) {
      setSearchQuery(value);
    }
  };

  const handleCategoryClick = (e: React.MouseEvent, categoryName: string) => {
    e.preventDefault();
    if (onHideTopBanner) {
      onHideTopBanner();
    }
    if (onCategoryClick) {
      onCategoryClick(categoryName);
    }
  };

  return (
    <div className="glass backdrop-blur-2xl border-b border-border/50 sticky top-0 z-50">
      {/* Top Bar - Modern Gradient */}
      {showTopBanner && (
        <div className="gradient-mesh animate-gradient text-white py-3 px-4 text-center text-sm overflow-hidden">
          <p className="flex items-center justify-center gap-2 animate-slide-up">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="hidden sm:inline">Limited Time Offer - Up to 50% OFF on Premium Tools</span>
            <span className="sm:hidden">⚡ Up to 50% OFF</span>
            <span className="hidden md:inline">| Free Shipping $100+</span>
            <Sparkles className="w-4 h-4 animate-pulse" />
          </p>
        </div>
      )}

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4 md:gap-6">
          {/* Menu Button & Logo */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={onMenuClick}
              className="p-2.5 hover:bg-secondary/50 dark:hover:bg-secondary/30 rounded-xl transition-all btn-hover-scale group"
            >
              <Menu className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
            </button>
            
            <a href="/" className="flex items-center gap-3 group">
              <div className="gradient-primary text-white p-3 rounded-2xl shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105">
                <span className="text-2xl">🔨</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl gradient-text">Hardware Store</h1>
                <p className="text-xs text-muted-foreground">Modern Tools & Equipment</p>
              </div>
            </a>
          </div>

          {/* Search Bar - Modern Glass Design */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search for tools, equipment..."
                className="w-full px-6 py-3.5 pr-14 rounded-2xl border-2 border-border focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all bg-secondary/50 focus:bg-card backdrop-blur-sm"
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 gradient-primary text-white p-3 rounded-xl hover:shadow-lg transition-all btn-hover-scale"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Mobile Search Button */}
          <button 
            onClick={onMenuClick}
            className="md:hidden p-2.5 hover:bg-secondary/50 rounded-xl transition-all btn-hover-scale"
          >
            <Search className="w-5 h-5 text-foreground" />
          </button>

          {/* Icons - Modern Design */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Login or User Profile */}
            {!isLoggedIn ? (
              <button 
                onClick={onLoginClick}
                className="flex flex-col items-center gap-1 text-foreground hover:text-primary transition-all p-2.5 rounded-xl hover:bg-secondary/80 dark:hover:bg-secondary btn-hover-scale"
              >
                <User className="w-6 h-6" />
                <span className="text-xs hidden sm:block">Login</span>
              </button>
            ) : (
              <div className="relative group">
                <button className="flex flex-col items-center gap-1 text-foreground hover:text-primary transition-all p-2.5 rounded-xl hover:bg-secondary/80 dark:hover:bg-secondary btn-hover-scale">
                  <UserCircle className="w-6 h-6" />
                  <span className="text-xs hidden sm:block">Account</span>
                </button>
                {/* Dropdown - Modern Style */}
                <div className="absolute right-0 top-full mt-2 w-64 bento-card opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 animate-slide-up">
                  <div className="p-4 border-b border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Logged in as</p>
                    <p className="text-sm truncate text-foreground">{userEmail}</p>
                  </div>
                  <div className="py-2">
                    <button
                      onClick={onProfileClick}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary text-foreground hover:text-primary transition-all"
                    >
                      <UserCircle className="w-5 h-5" />
                      <span className="text-sm">My Profile</span>
                    </button>
                    <button
                      onClick={onLogoutClick}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-destructive/10 text-foreground hover:text-destructive transition-all"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="text-sm">Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {/* Wishlist */}
            <button 
              onClick={onWishlistClick}
              className="flex flex-col items-center gap-1 text-foreground hover:text-primary transition-all p-2.5 rounded-xl hover:bg-secondary/80 dark:hover:bg-secondary btn-hover-scale relative"
            >
              <Heart className="w-6 h-6" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 gradient-secondary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-lg">
                  {wishlistCount}
                </span>
              )}
              <span className="text-xs hidden sm:block">Wishlist</span>
            </button>
            
            {/* Cart */}
            <button 
              onClick={onCartClick}
              className="flex flex-col items-center gap-1 text-foreground hover:text-primary transition-all p-2.5 rounded-xl hover:bg-secondary/80 dark:hover:bg-secondary btn-hover-scale relative"
            >
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 gradient-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse shadow-lg">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-xs hidden sm:block">Cart</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 hover:bg-secondary/80 dark:hover:bg-secondary rounded-xl transition-all btn-hover-scale group"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <Sun className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
              ) : (
                <Moon className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}