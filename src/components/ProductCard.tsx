import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../mockData';
import { WishlistItem } from '../App';

interface ProductCardProps {
  product: Product;
  onProductClick?: (id: number) => void;
  addToCart?: (product: { id: number; name: string; price: number; image: string }) => void;
  addToWishlist?: (product: WishlistItem) => void;
  isInWishlist?: (id: number) => boolean;
}

export function ProductCard({ product, onProductClick, addToCart, addToWishlist, isInWishlist }: ProductCardProps) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock > 0 && addToCart) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      });
    }
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (addToWishlist) {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock
      });
    }
  };

  const inWishlist = isInWishlist ? isInWishlist(product.id) : false;

  return (
    <div 
      className="bento-card group cursor-pointer relative hover:scale-[1.02] transition-all duration-500"
      onClick={() => onProductClick?.(product.id)}
    >
      {/* Wishlist Button */}
      <button
        onClick={handleWishlistToggle}
        className={`absolute top-4 left-4 z-10 backdrop-blur-xl p-2.5 rounded-full hover:scale-110 transition-all border shadow-lg ${ 
          inWishlist 
            ? 'bg-red-500 border-red-500' 
            : 'bg-white/90 dark:bg-gray-800/90 border-white/50 dark:border-gray-700'
        }`}
      >
        <Heart 
          className={`w-5 h-5 transition-all ${ 
            inWishlist ? 'fill-white text-white scale-110' : 'text-gray-700 dark:text-gray-200 hover:text-red-500'
          }`} 
        />
      </button>

      {/* Image Container */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl aspect-square mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {product.isOnSale && (
          <div className="absolute top-4 right-4 bg-pink-500 text-white font-bold px-4 py-2 rounded-full text-sm shadow-xl animate-pulse-glow">
            SALE
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute bottom-4 left-4 bg-gray-900 text-white font-semibold px-4 py-2 rounded-full text-xs shadow-lg">
            Out of Stock
          </div>
        )}
        {product.stock > 0 && product.stock < 10 && (
          <div className="absolute bottom-4 left-4 bg-orange-500 text-white font-semibold px-4 py-2 rounded-full text-xs shadow-lg">
            Low Stock
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-3">
        {/* Category */}
        <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.category}</p>

        {/* Name */}
        <h3 className="text-foreground line-clamp-2 min-h-[3rem] group-hover:gradient-text transition-all">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{product.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-2xl text-gray-900 dark:text-white font-semibold">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button 
          className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 transition-all btn-modern ${
            product.stock === 0
              ? 'bg-muted text-muted-foreground cursor-not-allowed'
              : 'gradient-primary text-white hover:shadow-xl btn-hover-lift'
          }`}
          disabled={product.stock === 0}
          onClick={handleAddToCart}
        >
          <ShoppingCart className="w-5 h-5" />
          <span>
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </span>
        </button>
      </div>
    </div>
  );
}