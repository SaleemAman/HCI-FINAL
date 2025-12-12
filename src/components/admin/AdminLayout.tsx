import { AdminSidebar } from './AdminSidebar';
import { Dashboard } from './Dashboard';
import { InventoryRestock } from './InventoryRestock';
import { ProductManagement } from './ProductManagement';
import { OrdersPage } from './OrdersPage';
import { CategoriesPage } from './CategoriesPage';
import { PromoCodesPage } from './PromoCodesPage';
import { Menu } from 'lucide-react';
import { useState } from 'react';

interface AdminLayoutProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  userEmail: string;
  adminEmail: string;
}

export function AdminLayout({ currentPage, onNavigate, userEmail, adminEmail }: AdminLayoutProps) {
  const isAdmin = userEmail.toLowerCase() === adminEmail.toLowerCase();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard isAdmin={isAdmin} />;
      case 'products':
        return <ProductManagement />;
      case 'inventory':
        return <InventoryRestock />;
      case 'orders':
        return <OrdersPage />;
      case 'categories':
        return <CategoriesPage />;
      case 'customers':
        return (
          <div className="p-8">
            <h1 className="text-3xl text-white mb-2">Customers</h1>
            <p className="text-gray-400">Customer management coming soon...</p>
          </div>
        );
      case 'promo':
        return <PromoCodesPage />;
      default:
        return <Dashboard isAdmin={isAdmin} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background dark:bg-[#0f1419] relative">
      <AdminSidebar 
        currentPage={currentPage} 
        onNavigate={onNavigate} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 overflow-x-hidden">
        {/* Mobile Header with Menu Button */}
        <div className="md:hidden sticky top-0 z-30 bg-card border-b border-border shadow-lg">
          <div className="flex items-center justify-between p-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2.5 hover:bg-secondary/50 rounded-xl transition-all btn-hover-scale"
            >
              <Menu className="w-6 h-6 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              <div className="gradient-primary p-2 rounded-lg">
                <span className="text-lg">🔨</span>
              </div>
              <div>
                <h1 className="text-sm font-semibold gradient-text">Admin Panel</h1>
              </div>
            </div>
            <div className="w-10"></div> {/* Spacer for centering */}
          </div>
        </div>
        
        {renderPage()}
      </div>
    </div>
  );
}