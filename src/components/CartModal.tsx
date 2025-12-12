import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  updateQuantity: (id: number, change: number) => void;
  removeItem: (id: number) => void;
}

export function CartModal({ isOpen, onClose, cartItems, updateQuantity, removeItem }: CartModalProps) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-end md:items-center justify-end z-50 animate-fade-in">
      <div className="bg-background border border-border w-full md:w-[450px] h-full md:h-auto md:max-h-[85vh] rounded-3xl md:rounded-3xl shadow-2xl flex flex-col animate-slide-up overflow-hidden">
        {/* Header - Modern Gradient */}
        <div className="p-5 border-b border-border/50 flex items-center justify-between gradient-mesh text-white">
          <div className="flex items-center gap-3">
            <div className="gradient-primary p-2.5 rounded-2xl shadow-lg">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl">Shopping Cart</h2>
              <p className="text-xs text-white/80">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-xl transition-all btn-hover-scale"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="gradient-primary w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-white" />
              </div>
              <p className="text-muted-foreground">Your cart is empty</p>
              <p className="text-xs text-muted-foreground mt-1">Add some products to get started!</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="bento-card flex gap-3 p-3 group hover:scale-[1.01] transition-transform">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm text-foreground mb-1 line-clamp-1">{item.name}</h3>
                  <p className="text-lg text-gray-900 dark:text-white font-semibold mb-2">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-secondary border border-border rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 hover:bg-primary hover:text-white transition-all"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-xs font-medium text-foreground min-w-[1.5rem] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1.5 hover:bg-primary hover:text-white transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-border/50 bg-secondary/30 space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-foreground">
                <span>Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-foreground">
                <span>Shipping</span>
                <span className="font-semibold">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              {subtotal > 100 && (
                <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                  🎉 You've qualified for free shipping!
                </p>
              )}
              <div className="flex justify-between text-lg pt-2 border-t border-border/50">
                <span className="text-foreground font-semibold">Total</span>
                <span className="text-gray-900 dark:text-white font-bold">${total.toFixed(2)}</span>
              </div>
            </div>
            <button className="w-full gradient-primary text-white py-3 rounded-2xl transition-all btn-hover-lift shadow-lg text-sm font-medium">
              Proceed to Checkout
            </button>
            <button
              onClick={onClose}
              className="w-full bg-secondary hover:bg-secondary/80 text-foreground py-2.5 rounded-2xl transition-all text-sm font-medium"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}