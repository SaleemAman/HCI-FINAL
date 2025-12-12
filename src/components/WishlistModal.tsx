import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';

interface WishlistItem {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
}

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: WishlistItem[];
  removeItem: (id: number) => void;
  addToCart: (product: { id: number; name: string; price: number; image: string }) => void;
}

export function WishlistModal({ isOpen, onClose, wishlistItems, removeItem, addToCart }: WishlistModalProps) {
  if (!isOpen) return null;

  const handleAddToCart = (item: WishlistItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image
    });
    alert(`Added ${item.name} to cart!`);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-end md:items-center justify-end z-50 animate-fade-in">
      <div className="bg-background border border-border w-full md:w-[450px] h-full md:h-auto md:max-h-[85vh] rounded-3xl md:rounded-3xl shadow-2xl flex flex-col animate-slide-up overflow-hidden">
        {/* Header - Modern Gradient */}
        <div className="p-5 border-b border-border/50 flex items-center justify-between gradient-mesh text-white">
          <div className="flex items-center gap-3">
            <div className="bg-red-500 p-2.5 rounded-2xl shadow-lg">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <h2 className="text-xl">Wishlist</h2>
              <p className="text-xs text-white/80">{wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-xl transition-all btn-hover-scale"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Wishlist Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="bg-red-500 w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Heart className="w-10 h-10 text-white fill-white" />
              </div>
              <p className="text-muted-foreground">Your wishlist is empty</p>
              <p className="text-xs text-muted-foreground mt-1">Save items you love for later!</p>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div key={item.id} className="bento-card flex gap-3 p-3 group hover:scale-[1.01] transition-transform">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm text-foreground mb-1 line-clamp-1">{item.name}</h3>
                  <p className="text-lg text-gray-900 dark:text-white font-semibold mb-1">${item.price.toFixed(2)}</p>
                  {item.stock > 0 ? (
                    <p className="text-xs text-green-600 dark:text-green-400 mb-2 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                      In Stock ({item.stock})
                    </p>
                  ) : (
                    <p className="text-xs text-red-600 dark:text-red-400 mb-2 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                      Out of Stock
                    </p>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(item)}
                      disabled={item.stock === 0}
                      className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        item.stock === 0
                          ? 'bg-muted text-muted-foreground cursor-not-allowed'
                          : 'gradient-primary text-white hover:shadow-lg btn-hover-scale'
                      }`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 hover:bg-destructive/10 text-muted-foreground hover:text-destructive rounded-lg transition-all btn-hover-scale"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border/50 bg-secondary/30">
          <button
            onClick={onClose}
            className="w-full bg-secondary hover:bg-secondary/80 text-foreground py-2.5 rounded-2xl transition-all text-sm font-medium"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}