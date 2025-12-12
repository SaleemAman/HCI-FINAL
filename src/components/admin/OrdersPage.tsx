import { useState } from 'react';
import { orders as initialOrders, Order } from '../../mockData';
import { Search, Filter, Download } from 'lucide-react';

export function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [searchQuery, setSearchQuery] = useState('');

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    alert(`Order ${orderId} status updated to ${newStatus}`);
  };

  const filteredOrders = orders.filter(order =>
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.products.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'Shipped':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Processing':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'Pending':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'Cancelled':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const statusOptions: Order['status'][] = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  return (
    <div className="p-4 overflow-auto h-screen bg-background dark:bg-[#0f1419]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl gradient-text mb-1">Orders Management</h1>
          <p className="text-sm text-muted-foreground">View and manage all customer orders</p>
        </div>
        <button className="flex items-center gap-2 bg-secondary hover:bg-secondary/80 text-foreground px-5 py-2.5 rounded-2xl transition-all btn-hover-scale shadow-lg text-sm font-medium">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Stats - Compact */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
        <div className="bento-card p-3">
          <p className="text-muted-foreground text-xs mb-1">Total Orders</p>
          <p className="text-xl text-foreground font-bold">{orders.length}</p>
        </div>
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-3">
          <p className="text-orange-500/80 text-xs mb-1">Pending</p>
          <p className="text-xl text-orange-500 font-bold">{orders.filter(o => o.status === 'Pending').length}</p>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-3">
          <p className="text-yellow-500/80 text-xs mb-1">Processing</p>
          <p className="text-xl text-yellow-500 font-bold">{orders.filter(o => o.status === 'Processing').length}</p>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-3">
          <p className="text-blue-500/80 text-xs mb-1">Shipped</p>
          <p className="text-xl text-blue-500 font-bold">{orders.filter(o => o.status === 'Shipped').length}</p>
        </div>
        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-3">
          <p className="text-green-500/80 text-xs mb-1">Delivered</p>
          <p className="text-xl text-green-500 font-bold">{orders.filter(o => o.status === 'Delivered').length}</p>
        </div>
      </div>

      {/* Search Bar - Compact */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by order ID, customer, or products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-input border border-border rounded-2xl text-foreground text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      {/* Orders Table - Compact */}
      <div className="bento-card overflow-hidden">
        <div className="overflow-x-auto max-h-[calc(100vh-320px)]">
          <table className="w-full">
            <thead className="bg-secondary/50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Order ID</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Customer</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Products</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Total</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Date</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Status</th>
                <th className="px-4 py-3 text-left text-xs text-muted-foreground uppercase tracking-wider font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3 text-xs text-foreground font-medium">{order.id}</td>
                  <td className="px-4 py-3 text-xs text-foreground">{order.customer}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground max-w-xs truncate">{order.products}</td>
                  <td className="px-4 py-3 text-xs text-foreground font-semibold">${order.totalPrice.toFixed(2)}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{order.date}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                      className="px-2 py-1 text-xs bg-input border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-all"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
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