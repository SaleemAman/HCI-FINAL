import { X, Home, Package, Wrench, ShoppingBag, Settings, LogIn, LogOut, User as UserIcon, Moon, Sun, Search } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
  onLoginClick: () => void;
  onLogoutClick?: () => void;
  isAdmin?: boolean;
  isLoggedIn?: boolean;
  userEmail?: string;
  onScrollToSection?: (section: string) => void;
}

export function Sidebar({ 
  isOpen, 
  onClose, 
  onNavigate, 
  onLoginClick, 
  onLogoutClick,
  isAdmin = false,
  isLoggedIn = false,
  userEmail = '',
  onScrollToSection
}: SidebarProps) {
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

  if (!isOpen) return null;

  const handleNavigation = (page: string) => {
    onNavigate(page);
    onClose();
  };

  const handleLogout = () => {
    if (onLogoutClick) {
      onLogoutClick();
    }
    onClose();
  };

  const menuItems = [
    { icon: Home, label: 'Home', page: 'home' },
    { icon: Package, label: 'All Products', page: 'all-products' },
    { icon: Wrench, label: 'Rent a Tool', page: 'rent' },
    { icon: ShoppingBag, label: 'Deals & Sales', page: 'deals' },
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />
      
      {/* Sidebar - Modern Bento Style - Responsive Width */}
      <div className="fixed left-0 top-0 h-full w-[85vw] sm:w-80 max-w-sm bg-card border-r border-border shadow-2xl z-50 animate-slide-in-left flex flex-col overflow-hidden">
        {/* Header - Gradient */}
        <div className="gradient-mesh animate-gradient text-white p-4 sm:p-6 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="glass backdrop-blur-xl bg-white/20 p-2 sm:p-3 rounded-xl sm:rounded-2xl border border-white/30 flex-shrink-0">
              <span className="text-xl sm:text-2xl">🔨</span>
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl truncate">Menu</h2>
              <p className="text-xs text-white/80 hidden sm:block">Navigate Our Store</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 sm:p-2.5 hover:bg-white/20 rounded-xl transition-all btn-hover-scale flex-shrink-0"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* User Info - Show if logged in */}
        {isLoggedIn && (
          <div className="p-4 sm:p-5 bg-secondary/30 border-b border-border/50 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="gradient-primary w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                <UserIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground">Logged in as</p>
                <p className="text-xs sm:text-sm truncate gradient-text">{userEmail}</p>
              </div>
            </div>
          </div>
        )}

        {/* Menu Items - Scrollable */}
        <nav className="flex-1 p-4 sm:p-5 space-y-2 overflow-y-auto overscroll-contain">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                onClick={() => handleNavigation(item.page)}
                className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl hover:bg-secondary/50 text-foreground hover:text-primary transition-all group btn-hover-scale active:scale-95"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Icon className="w-5 h-5 group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="text-sm sm:text-base">{item.label}</span>
              </button>
            );
          })}

          <div className="my-3 sm:my-4 border-t border-border/50" />

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl hover:bg-secondary/50 text-foreground transition-all group btn-hover-scale active:scale-95"
          >
            {isDarkMode ? (
              <>
                <Sun className="w-5 h-5 group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="text-sm sm:text-base">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-5 h-5 group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="text-sm sm:text-base">Dark Mode</span>
              </>
            )}
          </button>

          <div className="my-3 sm:my-4 border-t border-border/50" />

          {/* Login/Logout Button */}
          {!isLoggedIn ? (
            <button
              onClick={() => {
                onLoginClick();
                onClose();
              }}
              className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl gradient-primary text-white hover:shadow-xl transition-all group btn-hover-lift btn-modern active:scale-95"
            >
              <LogIn className="w-5 h-5 group-hover:scale-110 transition-transform flex-shrink-0" />
              <span className="text-sm sm:text-base">Login / Register</span>
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-muted hover:bg-muted/80 text-foreground hover:shadow-lg transition-all group btn-hover-scale active:scale-95"
            >
              <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform flex-shrink-0" />
              <span className="text-sm sm:text-base">Sign Out</span>
            </button>
          )}

          {/* Admin Access - Only show if user is admin */}
          {isAdmin && (
            <button
              onClick={() => {
                handleNavigation('admin');
              }}
              className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl gradient-secondary text-white hover:shadow-xl transition-all group btn-hover-lift btn-modern active:scale-95"
            >
              <Settings className="w-5 h-5 group-hover:scale-110 transition-transform flex-shrink-0" />
              <span className="text-sm sm:text-base">Admin Panel</span>
            </button>
          )}
        </nav>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-border/50 bg-secondary/30 flex-shrink-0">
          <div className="text-center space-y-1.5 sm:space-y-2 bento-card p-3 sm:p-4">
            <p className="text-xs text-muted-foreground">Customer Support</p>
            <p className="text-sm gradient-text">1-800-TOOLS-24</p>
            <p className="text-xs text-muted-foreground">Mon-Sat: 8AM - 8PM</p>
          </div>
        </div>
      </div>
    </>
  );
}