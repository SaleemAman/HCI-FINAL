import { useState, useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ProductCard } from './ProductCard';
import { products } from '../mockData';
import { Star, ShoppingCart, Heart, Share2, Package, Truck, Shield, ArrowLeft } from 'lucide-react';
import { WishlistItem } from '../App';

interface ProductPageProps {
  productId: number;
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
}

export function ProductPage({ 
  productId, 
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
  onMenuClick
}: ProductPageProps) {
  const product = products.find(p => p.id === productId);
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== productId).slice(0, 4);

  // Auto-scroll to top when product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productId]);

  if (!product) {
    return <div>Product not found</div>;
  }

  const handleAddToCart = () => {
    if (product.stock > 0) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      });
      alert(`Added ${product.name} to cart!`);
    }
  };

  const handleWishlistToggle = () => {
    addToWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: product.stock
    });
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onCartClick={onCartClick}
        onLoginClick={onLoginClick}
        onWishlistClick={onWishlistClick}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onMenuClick={onMenuClick}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-all btn-hover-scale group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        {/* Product Details - Modern Bento Card */}
        <div className="bento-card mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              {product.isOnSale && (
                <div className="absolute top-6 right-6 gradient-secondary text-white px-6 py-3 rounded-2xl shadow-xl animate-pulse-glow">
                  SALE
                </div>
              )}
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="uppercase tracking-wide">{product.category}</span>
                <span>•</span>
                <span>SKU: {product.id.toString().padStart(6, '0')}</span>
              </div>

              <h1 className="text-4xl gradient-text">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="text-foreground">{product.rating}</span>
                </div>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-5xl text-gray-900 dark:text-white font-bold">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 px-3 py-1 rounded-full text-sm font-medium">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.stock === 0 ? (
                  <div className="flex items-center gap-2 text-destructive">
                    <Package className="w-5 h-5" />
                    <span className="text-foreground">Out of Stock</span>
                  </div>
                ) : product.stock < 10 ? (
                  <div className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-orange-500" />
                    <span className="text-foreground">Only {product.stock} left in stock - order soon!</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-green-500" />
                    <span className="text-foreground">In Stock ({product.stock} available)</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-3 transition-all btn-modern ${
                    product.stock === 0
                      ? 'bg-muted text-muted-foreground cursor-not-allowed'
                      : 'gradient-primary text-white hover:shadow-xl btn-hover-lift'
                  }`}
                  disabled={product.stock === 0}
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
                </button>
                <button
                  className={`px-6 py-4 border-2 rounded-2xl hover:border-primary hover:text-primary transition-all btn-hover-scale ${
                    inWishlist ? 'border-red-500 text-red-500 bg-red-50' : 'border-border'
                  }`}
                  onClick={handleWishlistToggle}
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-red-500' : ''}`} />
                </button>
                <button className="px-6 py-4 border-2 border-border rounded-2xl hover:border-primary hover:text-primary transition-all btn-hover-scale">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 p-6 bg-secondary/50 rounded-2xl">
                <div className="text-center">
                  <div className="gradient-accent rounded-xl w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <Truck className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs text-muted-foreground">Free Shipping</p>
                </div>
                <div className="text-center">
                  <div className="gradient-success rounded-xl w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs text-muted-foreground">2 Year Warranty</p>
                </div>
                <div className="text-center">
                  <div className="gradient-primary rounded-xl w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs text-muted-foreground">Easy Returns</p>
                </div>
              </div>
            </div>
          </div>

          {/* Specifications */}
          {product.specifications && (
            <div className="border-t border-border/50 pt-8 mt-8">
              <h2 className="text-3xl gradient-text mb-6">Specifications</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-4 px-6 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
                    <span className="text-muted-foreground">{key}</span>
                    <span className="text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl gradient-text mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  onProductClick={(id) => onNavigate('product', id)}
                  addToCart={addToCart}
                  addToWishlist={addToWishlist}
                  isInWishlist={isInWishlist}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}