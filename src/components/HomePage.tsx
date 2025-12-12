import { Header } from './Header';
import { Footer } from './Footer';
import { ProductCard } from './ProductCard';
import { products, categories } from '../mockData';
import { Drill, Axe, Flower2, Leaf, Droplets, Wrench, ArrowRight, Sparkles, Zap, Shield, Truck, Headphones } from 'lucide-react';
import { WishlistItem } from '../App';

interface HomePageProps {
  onNavigate: (page: string, productId?: number) => void;
  onCartClick: () => void;
  onLoginClick: () => void;
  onWishlistClick: () => void;
  cartCount: number;
  wishlistCount: number;
  addToCart: (product: { id: number; name: string; price: number; image: string }) => void;
  addToWishlist: (product: WishlistItem) => void;
  isInWishlist: (id: number) => boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onMenuClick: () => void;
  showTopBanner?: boolean;
  onHideTopBanner?: () => void;
  onLogoutClick?: () => void;
  isLoggedIn?: boolean;
  userEmail?: string;
}

const iconMap: { [key: string]: any } = {
  Drill,
  Axe,
  Flower2,
  Leaf,
  Droplets,
  Wrench
};

export function HomePage({ 
  onNavigate, 
  onCartClick, 
  onLoginClick, 
  onWishlistClick,
  cartCount,
  wishlistCount,
  addToCart,
  addToWishlist,
  isInWishlist,
  searchQuery,
  setSearchQuery,
  onMenuClick,
  showTopBanner = true,
  onHideTopBanner,
  onLogoutClick,
  isLoggedIn = false,
  userEmail = ''
}: HomePageProps) {
  // Filter products based on search query
  const filteredProducts = searchQuery 
    ? products.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  const featuredProducts = filteredProducts.filter(p => p.isOnSale).slice(0, 8);
  const displayProducts = searchQuery ? filteredProducts : featuredProducts;

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onCartClick={onCartClick}
        onLoginClick={onLoginClick}
        onWishlistClick={onWishlistClick}
        onLogoutClick={onLogoutClick}
        onProfileClick={() => onNavigate('profile')}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onMenuClick={onMenuClick}
        showTopBanner={showTopBanner}
        onHideTopBanner={onHideTopBanner}
        isLoggedIn={isLoggedIn}
        userEmail={userEmail}
      />

      {/* Modern Hero Section with Gradient Mesh */}
      <div className="relative overflow-hidden gradient-mesh animate-gradient text-white">
        {/* Floating orbs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-xs backdrop-blur-xl border border-white/20 text-white">
                <Sparkles className="w-3 h-3" />
                <span className="text-white">Limited Time Offer</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight">
                Premium Tools<br />
                <span className="text-white/90">Made Simple</span>
              </h1>
              <p className="text-xl text-white/90 max-w-xl">
                Discover professional-grade hardware and tools with modern design. Build your dream project today.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="glass backdrop-blur-xl bg-white/20 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/30 transition-all btn-hover-lift border-2 border-white shadow-lg">
                  <span className="flex items-center gap-2">
                    Explore Products
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </button>
                <button className="glass backdrop-blur-xl border-2 border-white text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all btn-hover-lift shadow-lg">
                  Learn More
                </button>
              </div>
            </div>
            
            {/* Bento Grid Product Preview */}
            <div className="hidden lg:grid grid-cols-2 gap-4 animate-fade-in">
              <div className="glass backdrop-blur-xl rounded-3xl p-2 border border-white/20">
                <img
                  src="https://images.unsplash.com/photo-1743610350670-db2f1cc54620?w=400"
                  alt="Premium Drill"
                  className="rounded-2xl w-full h-64 object-cover"
                />
              </div>
              <div className="glass backdrop-blur-xl rounded-3xl p-2 border border-white/20 mt-8">
                <img
                  src="https://images.unsplash.com/photo-1642005581880-3536a680febf?w=400"
                  alt="Professional Chainsaw"
                  className="rounded-2xl w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories - Bento Grid Style */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="categories">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl text-foreground mb-4">Explore Categories</h2>
          <p className="text-muted-foreground text-lg">Find exactly what you need</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <div
                key={category.name}
                className="bento-card group cursor-pointer hover:scale-105 transition-transform duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="gradient-primary rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-center text-sm text-foreground">{category.name}</h3>
              </div>
            );
          })}
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="featured-products">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl text-foreground mb-3">
              {searchQuery ? `Search Results for "${searchQuery}"` : 'Featured Products'}
            </h2>
            <p className="text-muted-foreground text-lg">
              {searchQuery 
                ? `Found ${displayProducts.length} product${displayProducts.length !== 1 ? 's' : ''}` 
                : 'Handpicked favorites'}
            </p>
          </div>
          {!searchQuery && (
            <button className="hidden sm:flex items-center gap-2 gradient-primary text-white px-6 py-3 rounded-2xl hover:shadow-xl transition-all btn-hover-lift">
              View All
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((product, index) => (
              <div 
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard 
                  product={product}
                  onProductClick={(id) => onNavigate('product', id)}
                  addToCart={addToCart}
                  addToWishlist={addToWishlist}
                  isInWishlist={isInWishlist}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="bento-card p-12 text-center">
            <p className="text-muted-foreground text-lg">No products found matching "{searchQuery}"</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-4 gradient-primary text-white px-6 py-2.5 rounded-xl hover:shadow-xl transition-all btn-hover-lift"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

      {/* Why Choose Us - Modern Cards */}
      <div className="bg-secondary/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl gradient-text mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground text-lg">Your satisfaction is our priority</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bento-card text-center group hover:scale-105 transition-all">
              <div className="gradient-accent rounded-2xl w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Truck className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl mb-3">Free Shipping</h3>
              <p className="text-muted-foreground">On orders over $100</p>
            </div>
            
            <div className="bento-card text-center group hover:scale-105 transition-all">
              <div className="gradient-success rounded-2xl w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl mb-3">Secure Payment</h3>
              <p className="text-muted-foreground">100% secure transactions</p>
            </div>
            
            <div className="bento-card text-center group hover:scale-105 transition-all">
              <div className="gradient-primary rounded-2xl w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl mb-3">Quality Guarantee</h3>
              <p className="text-muted-foreground">Premium products only</p>
            </div>
            
            <div className="bento-card text-center group hover:scale-105 transition-all">
              <div className="gradient-warm rounded-2xl w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Headphones className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl mb-3">24/7 Support</h3>
              <p className="text-muted-foreground">Expert assistance anytime</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}