import { DollarSign, ShoppingBag, AlertTriangle, PackageX, TrendingUp, TrendingDown, Edit2, Pencil, Check, X } from 'lucide-react';
import { useState } from 'react';
import { orders, products } from '../../mockData';
import type { Order } from '../../mockData';

interface DashboardProps {
  isAdmin: boolean;
}

interface EditableProduct {
  id: number;
  name: string;
  stock: number;
  category: string;
  image: string;
}

export function Dashboard({ isAdmin }: DashboardProps) {
  const [orderFilter, setOrderFilter] = useState<'all' | 'Pending' | 'Delivered' | 'Shipped'>('all');
  const [ordersList, setOrdersList] = useState<Order[]>(orders);
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<'Pending' | 'Shipped' | 'Delivered'>('Pending');
  
  // Products state for editing
  const [productsList, setProductsList] = useState<EditableProduct[]>(
    products.map(p => ({ id: p.id, name: p.name, stock: p.stock, category: p.category, image: p.image }))
  );
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [editProductStock, setEditProductStock] = useState<number>(0);

  // Stats editing state
  const [editingStatIndex, setEditingStatIndex] = useState<number | null>(null);
  const [editStatValue, setEditStatValue] = useState<string>('');
  
  const totalSales = ordersList.reduce((sum, order) => sum + order.totalPrice, 0);
  const totalOrders = ordersList.length;
  const lowStockProducts = productsList.filter(p => p.stock > 0 && p.stock < 10);
  const outOfStockProducts = productsList.filter(p => p.stock === 0);

  // Filter orders based on selected status
  const filteredOrders = orderFilter === 'all' 
    ? ordersList 
    : ordersList.filter(order => order.status === orderFilter);
  
  const recentOrders = filteredOrders.slice(0, 5);

  const handleStatusChange = (orderId: string) => {
    setOrdersList(ordersList.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    setEditingOrderId(null);
  };

  const handleProductStockChange = (productId: number) => {
    setProductsList(productsList.map(product =>
      product.id === productId ? { ...product, stock: editProductStock } : product
    ));
    setEditingProductId(null);
  };

  const stats = [
    {
      label: 'Total Sales',
      value: editingStatIndex === 0 ? editStatValue : `$${totalSales.toFixed(2)}`,
      icon: DollarSign,
      change: '+12.5%',
      isPositive: true,
      bgColor: 'bg-green-500/10',
      iconColor: 'text-green-500'
    },
    {
      label: 'Total Orders',
      value: editingStatIndex === 1 ? editStatValue : totalOrders.toString(),
      icon: ShoppingBag,
      change: '+8.2%',
      isPositive: true,
      bgColor: 'bg-blue-500/10',
      iconColor: 'text-blue-500'
    },
    {
      label: 'Low Stock Alerts',
      value: editingStatIndex === 2 ? editStatValue : lowStockProducts.length.toString(),
      icon: AlertTriangle,
      change: '-3 from last week',
      isPositive: false,
      bgColor: 'bg-orange-500/10',
      iconColor: 'text-orange-500'
    },
    {
      label: 'Out of Stock',
      value: editingStatIndex === 3 ? editStatValue : outOfStockProducts.length.toString(),
      icon: PackageX,
      change: '+1 from last week',
      isPositive: false,
      bgColor: 'bg-red-500/10',
      iconColor: 'text-red-500'
    }
  ];

  return (
    <div className="p-3 sm:p-4 md:p-4 overflow-auto h-screen bg-background dark:bg-[#0f1419]">
      <div className="mb-3 sm:mb-4">
        <h1 className="text-xl sm:text-2xl gradient-text mb-1">Dashboard</h1>
        <p className="text-xs sm:text-sm text-muted-foreground">Welcome back! Here's your store overview.</p>
      </div>

      {/* Stats Grid - Compact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const isEditing = editingStatIndex === index;
          return (
            <div key={stat.label} className="bento-card relative group hover:scale-105 transition-transform p-4">
              {isAdmin && !isEditing && (
                <button
                  onClick={() => {
                    setEditingStatIndex(index);
                    setEditStatValue(stat.value);
                  }}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-secondary hover:bg-primary hover:text-white text-muted-foreground opacity-0 group-hover:opacity-100 transition-all btn-hover-scale shadow-lg"
                  title="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              )}
              
              <div className="flex items-start justify-between mb-3">
                <div className={`${stat.bgColor} p-2.5 rounded-xl shadow-lg`}>
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${
                  stat.isPositive ? 'text-green-500' : 'text-red-500'
                }`}>
                  {stat.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  {stat.change}
                </div>
              </div>
              
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editStatValue}
                    onChange={(e) => setEditStatValue(e.target.value)}
                    className="w-full px-2 py-1.5 text-base bg-input text-foreground rounded-lg border border-border focus:outline-none focus:border-primary"
                  />
                  <button
                    onClick={() => setEditingStatIndex(null)}
                    className="p-1.5 rounded-lg bg-green-500 hover:bg-green-600 text-white shadow-lg"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setEditingStatIndex(null);
                      setEditStatValue('');
                    }}
                    className="p-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white shadow-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <h3 className="text-2xl text-gray-900 dark:text-white font-bold mb-1">{stat.value}</h3>
              )}
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Grid Layout for Orders and Stock Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Orders - Compact */}
        <div className="bento-card overflow-hidden">
          <div className="p-4 border-b border-border/50">
            <h2 className="text-lg gradient-text mb-3">Recent Orders</h2>
            
            {/* Order Filter Buttons - Compact */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all btn-hover-scale ${
                  orderFilter === 'all' 
                    ? 'gradient-primary text-white shadow-lg' 
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
                onClick={() => setOrderFilter('all')}
              >
                All
              </button>
              <button
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all btn-hover-scale ${
                  orderFilter === 'Pending' 
                    ? 'bg-orange-500 text-white shadow-lg' 
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
                onClick={() => setOrderFilter('Pending')}
              >
                Pending
              </button>
              <button
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all btn-hover-scale ${
                  orderFilter === 'Delivered' 
                    ? 'bg-green-500 text-white shadow-lg' 
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
                onClick={() => setOrderFilter('Delivered')}
              >
                Delivered
              </button>
              <button
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all btn-hover-scale ${
                  orderFilter === 'Shipped' 
                    ? 'bg-blue-500 text-white shadow-lg' 
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
                onClick={() => setOrderFilter('Shipped')}
              >
                Shipped
              </button>
            </div>
          </div>
          <div className="overflow-x-auto max-h-[320px] overflow-y-auto">
            <table className="w-full">
              <thead className="bg-secondary/50 sticky top-0">
                <tr>
                  <th className="px-3 py-2 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Order</th>
                  <th className="px-3 py-2 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Customer</th>
                  <th className="px-3 py-2 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Total</th>
                  <th className="px-3 py-2 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Status</th>
                  {isAdmin && <th className="px-3 py-2 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-3 py-2 text-xs text-foreground font-medium">{order.id}</td>
                    <td className="px-3 py-2 text-xs text-foreground">{order.customer}</td>
                    <td className="px-3 py-2 text-xs text-foreground font-semibold">${order.totalPrice.toFixed(2)}</td>
                    <td className="px-3 py-2">
                      {editingOrderId === order.id ? (
                        <div className="flex items-center gap-1">
                          <select
                            className="px-2 py-1 text-xs rounded-lg bg-input text-foreground border border-border focus:outline-none focus:border-primary"
                            value={newStatus}
                            onChange={(e) => setNewStatus(e.target.value as 'Pending' | 'Shipped' | 'Delivered')}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                          <button
                            className="px-2 py-1 text-xs rounded-lg bg-green-500 hover:bg-green-600 text-white transition-all shadow-lg"
                            onClick={() => handleStatusChange(order.id)}
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                            order.status === 'Delivered'
                              ? 'bg-green-500/10 text-green-500'
                              : order.status === 'Shipped'
                              ? 'bg-blue-500/10 text-blue-500'
                              : order.status === 'Processing'
                              ? 'bg-yellow-500/10 text-yellow-500'
                              : order.status === 'Pending'
                              ? 'bg-orange-500/10 text-orange-500'
                              : 'bg-red-500/10 text-red-500'
                          }`}
                        >
                          {order.status}
                        </span>
                      )}
                    </td>
                    {isAdmin && (
                      <td className="px-3 py-2">
                        {order.status !== 'Delivered' && editingOrderId !== order.id && (
                          <button
                            onClick={() => {
                              setEditingOrderId(order.id);
                              setNewStatus(order.status);
                            }}
                            className="p-1.5 hover:bg-secondary rounded-lg text-muted-foreground hover:text-primary transition-all"
                            title="Change Status"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stock Alerts Column */}
        <div className="space-y-4">
          {/* Low Stock */}
          <div className="bento-card overflow-hidden">
            <div className="p-3 border-b border-border/50 bg-orange-500/10">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                <h2 className="text-sm text-foreground font-semibold">Low Stock</h2>
              </div>
            </div>
            <div className="p-3 space-y-2 max-h-[140px] overflow-y-auto">
              {lowStockProducts.length === 0 ? (
                <p className="text-muted-foreground text-center py-4 text-xs">No low stock products</p>
              ) : (
                lowStockProducts.slice(0, 3).map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-2 bg-secondary/50 rounded-lg group hover:bg-secondary transition-colors">
                    <div className="flex items-center gap-2">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="text-xs text-foreground font-medium truncate max-w-[150px]">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.category}</p>
                      </div>
                    </div>
                    {editingProductId === product.id ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={editProductStock}
                          onChange={(e) => setEditProductStock(parseInt(e.target.value) || 0)}
                          className="w-16 px-2 py-1 text-xs bg-input text-foreground rounded-lg border border-border focus:outline-none focus:border-primary"
                        />
                        <button
                          onClick={() => handleProductStockChange(product.id)}
                          className="p-1 rounded-lg bg-green-500 hover:bg-green-600 text-white shadow-lg"
                        >
                          <Check className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => setEditingProductId(null)}
                          className="p-1 rounded-lg bg-red-500 hover:bg-red-600 text-white shadow-lg"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <span className="text-orange-500 px-2 py-1 bg-orange-500/10 rounded-full text-xs font-medium">
                          {product.stock}
                        </span>
                        {isAdmin && (
                          <button
                            onClick={() => {
                              setEditingProductId(product.id);
                              setEditProductStock(product.stock);
                            }}
                            className="p-1 rounded-lg bg-secondary hover:bg-primary hover:text-white text-muted-foreground opacity-0 group-hover:opacity-100 transition-all shadow-lg"
                            title="Edit Stock"
                          >
                            <Pencil className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Out of Stock */}
          <div className="bento-card overflow-hidden">
            <div className="p-3 border-b border-border/50 bg-red-500/10">
              <div className="flex items-center gap-2">
                <PackageX className="w-4 h-4 text-red-500" />
                <h2 className="text-sm text-foreground font-semibold">Out of Stock</h2>
              </div>
            </div>
            <div className="p-3 space-y-2 max-h-[140px] overflow-y-auto">
              {outOfStockProducts.length === 0 ? (
                <p className="text-muted-foreground text-center py-4 text-xs">No out of stock products</p>
              ) : (
                outOfStockProducts.slice(0, 3).map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-2 bg-secondary/50 rounded-lg group hover:bg-secondary transition-colors">
                    <div className="flex items-center gap-2">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover opacity-60" />
                      <div>
                        <p className="text-xs text-foreground font-medium truncate max-w-[150px]">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-red-500 px-2 py-1 bg-red-500/10 rounded-full text-xs font-medium">
                        Out
                      </span>
                      {isAdmin && (
                        <button
                          onClick={() => {
                            setEditingProductId(product.id);
                            setEditProductStock(product.stock);
                          }}
                          className="p-1 rounded-lg bg-secondary hover:bg-primary hover:text-white text-muted-foreground opacity-0 group-hover:opacity-100 transition-all shadow-lg"
                          title="Update Stock"
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}