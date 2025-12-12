import { LayoutDashboard, Package, FolderTree, Boxes, ShoppingBag, Users, Tag, LogOut, Moon, Sun, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface AdminSidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ currentPage, onNavigate, isOpen = true, onClose }: AdminSidebarProps) {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check localStorage or system preference
    const saved = localStorage.getItem('admin-dark-mode');
    if (saved !== null) return saved === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Apply dark mode class to document
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // Save preference
    localStorage.setItem('admin-dark-mode', String(isDarkMode));
  }, [isDarkMode]);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'categories', label: 'Categories', icon: FolderTree },
    { id: 'inventory', label: 'Inventory / Restock', icon: Boxes },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'promo', label: 'Promo Codes', icon: Tag },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    // Close sidebar on mobile after navigation
    if (onClose && window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop for Mobile */}
      {isOpen && onClose && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden animate-fade-in"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar - Responsive */}
      <div className={`
        fixed md:sticky top-0 left-0 h-screen z-50
        w-[85vw] sm:w-72 md:w-60
        bg-card border-r border-border shadow-2xl
        flex flex-col
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        ${!isOpen && 'md:w-0 md:border-0 md:shadow-none'}
      `}>
        {/* Logo - Compact */}
        <div className="p-4 border-b border-border/50 gradient-mesh text-white">
          <div className="flex items-center gap-2">
            <div className="gradient-primary p-2.5 rounded-xl shadow-lg">
              <span className="text-xl">🔨</span>
            </div>
            <div>
              <h1 className="text-base font-semibold">Hardware Store</h1>
              <p className="text-xs text-white/80">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Dark Mode Toggle - Compact */}
        <div className="p-3 border-b border-border/50">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-secondary/50 hover:bg-secondary transition-all btn-hover-scale"
          >
            <div className="flex items-center gap-2">
              {isDarkMode ? (
                <Moon className="w-4 h-4 text-primary" />
              ) : (
                <Sun className="w-4 h-4 text-primary" />
              )}
              <span className="text-xs font-medium text-foreground">
                {isDarkMode ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>
            <div className={`w-10 h-5 rounded-full transition-all ${
              isDarkMode ? 'bg-primary' : 'bg-gray-300'
            }`}>
              <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${
                isDarkMode ? 'translate-x-5' : 'translate-x-0.5'
              } mt-0.5`} />
            </div>
          </button>
        </div>

        {/* Menu - Compact */}
        <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all btn-hover-scale ${
                  isActive
                    ? 'gradient-primary text-white shadow-lg'
                    : 'text-foreground hover:bg-secondary/50 hover:text-primary'
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout - Compact */}
        <div className="p-3 border-t border-border/50 bg-secondary/30">
          <button
            onClick={() => onNavigate('home')}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-foreground hover:bg-secondary hover:text-destructive transition-all btn-hover-scale"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-xs font-medium">Exit Admin</span>
          </button>
        </div>

        {/* Close Button */}
        {onClose && (
          <div className="p-3 border-t border-border/50 bg-secondary/30">
            <button
              onClick={onClose}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-foreground hover:bg-secondary hover:text-destructive transition-all btn-hover-scale"
            >
              <X className="w-4 h-4" />
              <span className="text-xs font-medium">Close</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
}