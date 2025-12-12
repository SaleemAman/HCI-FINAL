import { useState } from 'react';
import { Tag, Plus, Edit2, Trash2, Copy, CheckCircle } from 'lucide-react';

interface PromoCode {
  id: number;
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  minPurchase: number;
  expiryDate: string;
  usageCount: number;
  maxUsage: number;
  isActive: boolean;
}

export function PromoCodesPage() {
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([
    {
      id: 1,
      code: 'WINTER50',
      discount: 50,
      type: 'percentage',
      minPurchase: 100,
      expiryDate: '2025-12-31',
      usageCount: 45,
      maxUsage: 100,
      isActive: true
    },
    {
      id: 2,
      code: 'NEWYEAR25',
      discount: 25,
      type: 'percentage',
      minPurchase: 50,
      expiryDate: '2025-01-31',
      usageCount: 78,
      maxUsage: 200,
      isActive: true
    },
    {
      id: 3,
      code: 'SAVE10',
      discount: 10,
      type: 'fixed',
      minPurchase: 30,
      expiryDate: '2025-06-30',
      usageCount: 134,
      maxUsage: 500,
      isActive: true
    },
    {
      id: 4,
      code: 'FLASH20',
      discount: 20,
      type: 'percentage',
      minPurchase: 75,
      expiryDate: '2025-03-15',
      usageCount: 23,
      maxUsage: 50,
      isActive: true
    },
    {
      id: 5,
      code: 'WELCOME15',
      discount: 15,
      type: 'percentage',
      minPurchase: 40,
      expiryDate: '2025-12-31',
      usageCount: 89,
      maxUsage: 1000,
      isActive: true
    },
    {
      id: 6,
      code: 'EXPIRED50',
      discount: 50,
      type: 'percentage',
      minPurchase: 100,
      expiryDate: '2024-12-01',
      usageCount: 100,
      maxUsage: 100,
      isActive: false
    }
  ]);

  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    discount: 0,
    type: 'percentage' as 'percentage' | 'fixed',
    minPurchase: 0,
    expiryDate: '',
    maxUsage: 100
  });

  const copyToClipboard = (code: string) => {
    // Fallback method for clipboard copy
    const textarea = document.createElement('textarea');
    textarea.value = code;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
      document.execCommand('copy');
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const toggleActive = (id: number) => {
    setPromoCodes(promoCodes.map(promo =>
      promo.id === id ? { ...promo, isActive: !promo.isActive } : promo
    ));
  };

  const deletePromoCode = (id: number) => {
    if (confirm('Are you sure you want to delete this promo code?')) {
      setPromoCodes(promoCodes.filter(promo => promo.id !== id));
    }
  };

  const handleCreatePromo = () => {
    const newPromo: PromoCode = {
      id: promoCodes.length + 1,
      code: formData.code,
      discount: formData.discount,
      type: formData.type,
      minPurchase: formData.minPurchase,
      expiryDate: formData.expiryDate,
      usageCount: 0,
      maxUsage: formData.maxUsage,
      isActive: true
    };
    setPromoCodes([...promoCodes, newPromo]);
    setIsCreateModalOpen(false);
    setFormData({
      code: '',
      discount: 0,
      type: 'percentage' as 'percentage' | 'fixed',
      minPurchase: 0,
      expiryDate: '',
      maxUsage: 100
    });
  };

  return (
    <div className="p-4 overflow-auto h-screen bg-background dark:bg-[#0f1419]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl gradient-text mb-1">Promo Codes</h1>
          <p className="text-sm text-muted-foreground">Create and manage promotional discount codes</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 gradient-primary text-white px-5 py-2.5 rounded-2xl transition-all btn-hover-lift shadow-lg font-medium text-sm"
        >
          <Plus className="w-4 h-4" />
          Create Code
        </button>
      </div>

      {/* Promo Codes Grid - Compact */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[calc(100vh-150px)] overflow-y-auto">
        {promoCodes.map((promo) => (
          <div key={promo.id} className="bento-card p-4 group hover:scale-[1.02] transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-2 rounded-xl">
                  <Tag className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="text-base text-foreground font-bold">{promo.code}</h3>
                  <p className="text-xs text-muted-foreground">
                    {promo.type === 'percentage' ? `${promo.discount}% off` : `$${promo.discount} off`}
                  </p>
                </div>
              </div>
              <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                promo.isActive 
                  ? 'bg-green-500/10 text-green-500' 
                  : 'bg-gray-500/10 text-gray-500'
              }`}>
                {promo.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Min Purchase:</span>
                <span className="text-foreground font-medium">${promo.minPurchase}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Usage:</span>
                <span className="text-foreground font-medium">{promo.usageCount}/{promo.maxUsage}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Expires:</span>
                <span className="text-foreground font-medium">{promo.expiryDate}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-border/50">
              <button
                onClick={() => copyToClipboard(promo.code)}
                className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  copiedCode === promo.code
                    ? 'bg-green-500 text-white'
                    : 'bg-secondary hover:bg-secondary/80 text-foreground'
                }`}
              >
                {copiedCode === promo.code ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
              <button
                onClick={() => toggleActive(promo.id)}
                className="px-3 py-2 bg-blue-500/10 hover:bg-blue-500 hover:text-white text-blue-500 rounded-xl transition-all btn-hover-scale shadow-lg"
                title="Toggle Status"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => deletePromoCode(promo.id)}
                className="px-3 py-2 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-500 rounded-xl transition-all btn-hover-scale shadow-lg"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Promo Code Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-card border border-border rounded-3xl w-full max-w-xl max-h-[90vh] overflow-hidden shadow-2xl animate-slide-up">
            <div className="p-5 border-b border-border/50 gradient-mesh text-white">
              <h2 className="text-xl font-semibold">Create Promo Code</h2>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); handleCreatePromo(); }} className="p-5 space-y-4 overflow-y-auto max-h-[calc(90vh-140px)]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5 font-medium">Code</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 bg-input border border-border rounded-xl text-foreground text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    placeholder="SUMMER2024"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5 font-medium">Type</label>
                  <select
                    className="w-full px-3 py-2 bg-input border border-border rounded-xl text-foreground text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'percentage' | 'fixed' })}
                  >
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5 font-medium">
                    Discount {formData.type === 'percentage' ? '(%)' : '($)'}
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step={formData.type === 'percentage' ? '1' : '0.01'}
                    max={formData.type === 'percentage' ? '100' : undefined}
                    className="w-full px-3 py-2 bg-input border border-border rounded-xl text-foreground text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.discount || ''}
                    onChange={(e) => setFormData({ ...formData, discount: parseFloat(e.target.value) || 0 })}
                    placeholder={formData.type === 'percentage' ? '10' : '5.00'}
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5 font-medium">Min Purchase ($)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 bg-input border border-border rounded-xl text-foreground text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.minPurchase || ''}
                    onChange={(e) => setFormData({ ...formData, minPurchase: parseFloat(e.target.value) || 0 })}
                    placeholder="50.00"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5 font-medium">Expiry Date</label>
                  <input
                    type="date"
                    required
                    className="w-full px-3 py-2 bg-input border border-border rounded-xl text-foreground text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1.5 font-medium">Max Usage</label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full px-3 py-2 bg-input border border-border rounded-xl text-foreground text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.maxUsage || ''}
                    onChange={(e) => setFormData({ ...formData, maxUsage: parseInt(e.target.value) || 100 })}
                    placeholder="100"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 gradient-primary text-white px-5 py-2.5 rounded-2xl transition-all btn-hover-lift shadow-lg font-medium text-sm"
                >
                  Create Promo Code
                </button>
                <button
                  type="button"
                  className="px-5 py-2.5 bg-secondary hover:bg-secondary/80 text-foreground rounded-2xl transition-all font-medium text-sm"
                  onClick={() => setIsCreateModalOpen(false)}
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