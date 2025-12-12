import { useState } from 'react';
import { products as initialProducts } from '../../mockData';
import { Plus, Edit, Trash2, Upload, X } from 'lucide-react';

export function ProductManagement() {
  const [products, setProducts] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Power Tools',
    stock: '',
    description: '',
    image: ''
  });

  const categories = ['Power Tools', 'Garden Tools', 'Electricals', 'Home Improvement', 'Paint & Décor', 'Hand Tools'];

  const handleOpenModal = (productId?: number) => {
    if (productId) {
      const product = products.find(p => p.id === productId);
      if (product) {
        setEditingProduct(productId);
        setFormData({
          name: product.name,
          price: product.price.toString(),
          category: product.category,
          stock: product.stock.toString(),
          description: product.description,
          image: product.image
        });
      }
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        price: '',
        category: 'Power Tools',
        stock: '',
        description: '',
        image: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      // Update existing product
      setProducts(products.map(p =>
        p.id === editingProduct
          ? {
              ...p,
              name: formData.name,
              price: parseFloat(formData.price),
              category: formData.category,
              stock: parseInt(formData.stock),
              description: formData.description,
              image: formData.image || p.image
            }
          : p
      ));
      alert('Product updated successfully!');
    } else {
      // Add new product
      const newProduct = {
        id: Math.max(...products.map(p => p.id)) + 1,
        name: formData.name,
        price: parseFloat(formData.price),
        category: formData.category,
        stock: parseInt(formData.stock),
        description: formData.description,
        image: formData.image || 'https://images.unsplash.com/photo-1602052793312-b99c2a9ee797?w=400',
        rating: 4.5,
        reviews: 0
      };
      setProducts([...products, newProduct]);
      alert('Product added successfully!');
    }
    handleCloseModal();
  };

  const handleDelete = (productId: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== productId));
      alert('Product deleted successfully!');
    }
  };

  return (
    <div className="p-4 overflow-auto h-screen bg-background dark:bg-[#0f1419]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl gradient-text mb-1">Product Management</h1>
          <p className="text-sm text-muted-foreground">Add, edit, or remove products from your store</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 gradient-primary text-white px-5 py-2.5 rounded-2xl transition-all btn-hover-lift shadow-lg font-medium text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Products Table - Compact */}
      <div className="bento-card overflow-hidden">
        <div className="overflow-x-auto max-h-[calc(100vh-180px)]">
          <table className="w-full">
            <thead className="bg-secondary/50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Product</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Category</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Price</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Stock</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Status</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Actions</th>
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
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <p className="text-sm text-foreground font-medium">{product.name}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{product.category}</td>
                  <td className="px-4 py-3 text-sm text-foreground font-semibold">${product.price}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{product.stock}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                        product.stock === 0
                          ? 'bg-red-500/10 text-red-500'
                          : product.stock < 10
                          ? 'bg-orange-500/10 text-orange-500'
                          : 'bg-green-500/10 text-green-500'
                      }`}
                    >
                      {product.stock === 0 ? 'Out of Stock' : product.stock < 10 ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenModal(product.id)}
                        className="p-2 bg-blue-500/10 hover:bg-blue-500 hover:text-white text-blue-500 rounded-xl transition-all btn-hover-scale shadow-lg"
                        title="Edit Product"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-500 rounded-xl transition-all btn-hover-scale shadow-lg"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-card border border-border rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl animate-slide-up">
            <div className="p-6 border-b border-border/50 flex items-center justify-between gradient-mesh text-white">
              <h2 className="text-2xl font-semibold">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-white/20 rounded-xl transition-all btn-hover-scale"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-120px)]">
              {/* Product Name */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2 font-medium">Product Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Enter product name"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2 font-medium">Category</label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Price and Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 font-medium">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2 font-medium">Stock</label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2 font-medium">Description</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  rows={4}
                  placeholder="Enter product description"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2 font-medium">Image URL</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="flex-1 px-4 py-3 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="https://example.com/image.jpg"
                  />
                  <button
                    type="button"
                    className="px-4 py-3 bg-secondary hover:bg-secondary/80 text-foreground rounded-xl transition-all flex items-center gap-2 font-medium"
                  >
                    <Upload className="w-4 h-4" />
                    Upload
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 gradient-primary text-white px-6 py-3.5 rounded-2xl transition-all btn-hover-lift shadow-lg font-medium"
                >
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-6 py-3.5 bg-secondary hover:bg-secondary/80 text-foreground rounded-2xl transition-all font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}