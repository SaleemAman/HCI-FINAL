import { Header } from './Header';
import { Footer } from './Footer';
import { ProductCard } from './ProductCard';
import { products } from '../mockData';
import { Tag, Gift, Truck, Package, ArrowRight, Sparkles } from 'lucide-react';
import { WishlistItem } from '../App';

interface DealsPageProps {
  onNavigate: (page: string, productId?: number) => void;
  onCartClick: () => void;
  onLoginClick: () => void;
  onWishlistClick: () => void;
  onLogoutClick?: () => void;
  cartCount: number;
  wishlistCount: number;
  addToCart: (product: { id: number; name: string; price: number; image: string }) => void;
  addToWishlist: (product: WishlistItem) => void;
  isInWishlist: (id: number) => boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onMenuClick: () => void;
  isLoggedIn?: boolean;
  userEmail?: string;
}

export function DealsPage({
  onNavigate,
  onCartClick,
  onLoginClick,
  onWishlistClick,
  onLogoutClick,
  cartCount,
  wishlistCount,
  addToCart,
  addToWishlist,
  isInWishlist,
  searchQuery,
  setSearchQuery,
  onMenuClick,
  isLoggedIn = false,
  userEmail = ''
}: DealsPageProps) {
  // Get products on sale for flash deals
  const flashDealProducts = products.filter(p => p.isOnSale).slice(0, 4);
  
  // Products eligible for Buy 3 Get 1 Free (hand tools category)
  const buy3Get1Products = products.filter(p => p.category === 'Hand Tools').slice(0, 8);
  
  // Products with free shipping (orders over $100)
  const freeShippingProducts = products.filter(p => p.price >= 100).slice(0, 8);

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
        showTopBanner={true}
        isLoggedIn={isLoggedIn}
        userEmail={userEmail}
      />

      {/* Hero Banner */}
      <div className="relative overflow-hidden gradient-mesh animate-gradient text-white">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="text-center space-y-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 text-sm backdrop-blur-xl border border-white/20">
              <Sparkles className="w-5 h-5" />
              <span>Amazing Deals & Offers</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight">
              Deals & Sales
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Save big on premium tools and equipment with our exclusive offers
            </p>
          </div>
        </div>
      </div>

      {/* Deal Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Buy 3 Get 1 Free */}
          <div className="gradient-accent text-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all btn-hover-lift relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl w-16 h-16 flex items-center justify-center mb-6">
                <Gift className="w-8 h-8" />
              </div>
              <h3 className="text-2xl mb-3">Buy 3 Get 1 Free</h3>
              <p className="text-white/90 mb-4">On all hand tools collection</p>
              <div className="inline-flex items-center gap-2 text-sm bg-white/20 px-4 py-2 rounded-xl">
                <Tag className="w-4 h-4" />
                <span>Limited Time</span>
              </div>
            </div>
          </div>

          {/* Free Shipping */}
          <div className="gradient-success text-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all btn-hover-lift relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl w-16 h-16 flex items-center justify-center mb-6">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl mb-3">Free Shipping</h3>
              <p className="text-white/90 mb-4">On orders over $100</p>
              <div className="inline-flex items-center gap-2 text-sm bg-white/20 px-4 py-2 rounded-xl">
                <Package className="w-4 h-4" />
                <span>Always Available</span>
              </div>
            </div>
          </div>

          {/* Flash Deals */}
          <div className="gradient-warm text-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all btn-hover-lift relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl w-16 h-16 flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl mb-3">Flash Deals</h3>
              <p className="text-white/90 mb-4">Up to 50% off selected items</p>
              <div className="inline-flex items-center gap-2 text-sm bg-white/20 px-4 py-2 rounded-xl">
                <Tag className="w-4 h-4" />
                <span>Today Only</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Buy 3 Get 1 Free Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="buy3get1">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl text-foreground mb-3">Buy 3 Get 1 Free</h2>
            <p className="text-muted-foreground text-lg">Hand Tools Collection</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 gradient-accent text-white px-6 py-3 rounded-2xl">
            <Gift className="w-5 h-5" />
            <span>Limited Offer</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {buy3Get1Products.map((product, index) => (
            <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="relative">
                <div className="absolute -top-3 -right-3 z-10 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-xl text-xs shadow-lg">
                  Buy 3 Get 1
                </div>
                <ProductCard
                  product={product}
                  onProductClick={(id) => onNavigate('product', id)}
                  addToCart={addToCart}
                  addToWishlist={addToWishlist}
                  isInWishlist={isInWishlist}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Free Shipping Section */}
      <div className="bg-secondary/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="free-shipping">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl text-foreground mb-3">Free Shipping Products</h2>
              <p className="text-muted-foreground text-lg">Orders over $100 ship free</p>
            </div>
            <div className="hidden sm:flex items-center gap-2 gradient-success text-white px-6 py-3 rounded-2xl">
              <Truck className="w-5 h-5" />
              <span>Free Delivery</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {freeShippingProducts.map((product, index) => (
              <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative">
                  <div className="absolute -top-3 -right-3 z-10 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-3 py-1 rounded-xl text-xs shadow-lg flex items-center gap-1">
                    <Truck className="w-3 h-3" />
                    Free Ship
                  </div>
                  <ProductCard
                    product={product}
                    onProductClick={(id) => onNavigate('product', id)}
                    addToCart={addToCart}
                    addToWishlist={addToWishlist}
                    isInWishlist={isInWishlist}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Flash Deals Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="flash-deals">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl text-foreground mb-3">Flash Deals</h2>
            <p className="text-muted-foreground text-lg">Up to 50% off - Today only!</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 gradient-warm text-white px-6 py-3 rounded-2xl">
            <Sparkles className="w-5 h-5" />
            <span>Hot Deals</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashDealProducts.map((product, index) => (
            <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="relative">
                <div className="absolute -top-3 -right-3 z-10 bg-gradient-to-r from-orange-600 to-red-600 text-white px-3 py-1 rounded-xl text-xs shadow-lg flex items-center gap-1 animate-pulse">
                  <Sparkles className="w-3 h-3" />
                  {product.isOnSale ? `${Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)}% OFF` : 'Sale'}
                </div>
                <ProductCard
                  product={product}
                  onProductClick={(id) => onNavigate('product', id)}
                  addToCart={addToCart}
                  addToWishlist={addToWishlist}
                  isInWishlist={isInWishlist}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="gradient-mesh animate-gradient rounded-3xl p-12 text-center text-white shadow-2xl">
          <h3 className="text-3xl mb-4">Don't Miss Out!</h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and get exclusive early access to new deals and promotions
          </p>
          <button className="glass backdrop-blur-xl bg-white/20 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/30 transition-all btn-hover-lift border-2 border-white shadow-lg">
            <span className="flex items-center gap-2">
              Subscribe Now
              <ArrowRight className="w-5 h-5" />
            </span>
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
