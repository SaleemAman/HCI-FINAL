import { useState } from 'react';
import { FolderTree, Plus, Edit2, Trash2, Package } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  productCount: number;
  icon: string;
  description: string;
}

export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: 'Power Tools', productCount: 6, icon: '⚡', description: 'Electric and battery-powered tools' },
    { id: 2, name: 'Garden Tools', productCount: 4, icon: '🌱', description: 'Lawn care and gardening equipment' },
    { id: 3, name: 'Electricals', productCount: 2, icon: '🔌', description: 'Electrical equipment and tools' },
    { id: 4, name: 'Home Improvement', productCount: 2, icon: '🏠', description: 'Home renovation essentials' },
    { id: 5, name: 'Paint & Décor', productCount: 2, icon: '🎨', description: 'Painting supplies and decorative items' },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({ name: '', icon: '', description: '' });

  const handleAddCategory = () => {
    if (!formData.name || !formData.icon) return;
    
    const newCategory: Category = {
      id: categories.length + 1,
      name: formData.name,
      productCount: 0,
      icon: formData.icon,
      description: formData.description
    };
    
    setCategories([...categories, newCategory]);
    setFormData({ name: '', icon: '', description: '' });
    setIsAddModalOpen(false);
  };

  const handleUpdateCategory = () => {
    if (!editingCategory || !formData.name) return;
    
    setCategories(categories.map(cat => 
      cat.id === editingCategory.id 
        ? { ...cat, name: formData.name, icon: formData.icon, description: formData.description }
        : cat
    ));
    
    setEditingCategory(null);
    setFormData({ name: '', icon: '', description: '' });
  };

  const handleDeleteCategory = (id: number) => {
    if (confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter(cat => cat.id !== id));
    }
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      icon: category.icon,
      description: category.description
    });
  };

  return (
    <div className="p-4 overflow-auto h-screen bg-background dark:bg-[#0f1419]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl gradient-text mb-1">Categories</h1>
          <p className="text-sm text-muted-foreground">Manage your product categories</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 gradient-primary text-white px-5 py-2.5 rounded-2xl transition-all btn-hover-lift shadow-lg font-medium text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      {/* Categories Grid - Compact */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[calc(100vh-150px)] overflow-y-auto">
        {categories.map((category) => (
          <div key={category.id} className="bento-card group hover:scale-[1.02] transition-all p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{category.icon}</div>
                <div>
                  <h3 className="text-base text-foreground font-semibold group-hover:gradient-text transition-all">{category.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{category.description}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-3 border-t border-border/50">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Package className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">{category.productCount} Products</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(category)}
                  className="p-1.5 bg-blue-500/10 hover:bg-blue-500 hover:text-white text-blue-500 rounded-lg transition-all btn-hover-scale shadow-lg"
                  title="Edit Category"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDeleteCategory(category.id)}
                  className="p-1.5 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-500 rounded-lg transition-all btn-hover-scale shadow-lg"
                  title="Delete Category"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {(isAddModalOpen || editingCategory) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => {
            setIsAddModalOpen(false);
            setEditingCategory(null);
            setFormData({ name: '', icon: '', description: '' });
          }} />
          
          <div className="relative bg-[#1a1a1a] rounded-2xl p-8 max-w-md w-full border border-gray-800">
            <h2 className="text-2xl text-white mb-6">
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Category Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Power Tools"
                  className="w-full bg-[#0F0F0F] border border-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-red-600"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Icon (Emoji)</label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="e.g., ⚡"
                  className="w-full bg-[#0F0F0F] border border-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-red-600"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the category"
                  rows={3}
                  className="w-full bg-[#0F0F0F] border border-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-red-600 resize-none"
                />
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingCategory(null);
                  setFormData({ name: '', icon: '', description: '' });
                }}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={editingCategory ? handleUpdateCategory : handleAddCategory}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all"
              >
                {editingCategory ? 'Update' : 'Add'} Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}