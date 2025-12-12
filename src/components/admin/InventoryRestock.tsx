import { useState } from 'react';
import { products as initialProducts } from '../../mockData';
import { AlertTriangle, PackageX, CheckCircle, Plus } from 'lucide-react';

export function InventoryRestock() {
  const [products, setProducts] = useState(initialProducts);
  const [stockInputs, setStockInputs] = useState<{ [key: number]: string }>({});

  const handleStockChange = (productId: number, value: string) => {
    setStockInputs({ ...stockInputs, [productId]: value });
  };

  const handleUpdateStock = (productId: number) => {
    const addStock = parseInt(stockInputs[productId] || '0');
    if (addStock > 0) {
      setProducts(products.map(p =>
        p.id === productId ? { ...p, stock: p.stock + addStock } : p
      ));
      setStockInputs({ ...stockInputs, [productId]: '' });
      alert(`Added ${addStock} units to stock!`);
    }
  };

  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock < 10);
  const outOfStockProducts = products.filter(p => p.stock === 0);
  const inStockProducts = products.filter(p => p.stock >= 10);

  return (
    <div className="p-4 overflow-auto h-screen bg-background dark:bg-[#0f1419]">
      <div className="mb-4">
        <h1 className="text-2xl gradient-text mb-1">Inventory & Restock</h1>
        <p className="text-sm text-muted-foreground">Manage your product inventory and restock items</p>
      </div>

      {/* Summary Cards - Compact */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <PackageX className="w-5 h-5 text-red-500" />
            <h3 className="text-sm text-foreground font-semibold">Out of Stock</h3>
          </div>
          <p className="text-2xl text-red-500 font-bold">{outOfStockProducts.length}</p>
        </div>
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            <h3 className="text-sm text-foreground font-semibold">Low Stock</h3>
          </div>
          <p className="text-2xl text-orange-500 font-bold">{lowStockProducts.length}</p>
        </div>
        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <h3 className="text-sm text-foreground font-semibold">In Stock</h3>
          </div>
          <p className="text-2xl text-green-500 font-bold">{inStockProducts.length}</p>
        </div>
      </div>

      {/* Inventory Table - Compact */}
      <div className="bento-card overflow-hidden">
        <div className="overflow-x-auto max-h-[calc(100vh-260px)]">
          <table className="w-full">
            <thead className="bg-secondary/50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Product</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Category</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Current Stock</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Status</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Add Stock</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <span className="text-sm text-foreground font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{product.category}</td>
                  <td className="px-4 py-3 text-sm text-foreground font-semibold">{product.stock}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                      product.stock === 0
                        ? 'bg-red-500/10 text-red-500'
                        : product.stock < 10
                        ? 'bg-orange-500/10 text-orange-500'
                        : 'bg-green-500/10 text-green-500'
                    }`}>
                      {product.stock === 0 ? 'Out of Stock' : product.stock < 10 ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min="0"
                      value={stockInputs[product.id] || ''}
                      onChange={(e) => handleStockChange(product.id, e.target.value)}
                      placeholder="0"
                      className="w-20 px-2 py-1.5 text-sm bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-all"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleUpdateStock(product.id)}
                      disabled={!stockInputs[product.id] || parseInt(stockInputs[product.id]) <= 0}
                      className="flex items-center gap-1.5 px-3 py-1.5 gradient-primary disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs rounded-lg transition-all font-medium shadow-lg btn-hover-scale"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}