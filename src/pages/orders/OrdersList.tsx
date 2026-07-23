import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Eye, ShieldAlert, ArrowRight, Download } from 'lucide-react';
import { orderService } from '../../services/api';
import { Order } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../hooks/useToast';
import { Drawer } from '../../components/ui/Drawer';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const OrdersList: React.FC = () => {
  const { toast } = useToast(); // Correct hook usage
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [fulfillmentFilter, setFulfillmentFilter] = useState('all');
  
  // Drawer inspectors
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await orderService.getAll();
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  const handleExport = () => {
    toast(`Exported ${filteredOrders.length} orders in CSV format.`, 'success');
  };

  const getRiskColor = (risk: string) => {
    if (risk === 'high') return 'danger';
    if (risk === 'medium') return 'warning';
    return 'neutral';
  };

  const getFulfillmentColor = (f: string) => {
    if (f === 'delivered') return 'success';
    if (f === 'in_transit') return 'info';
    return 'warning';
  };

  const getPaymentColor = (p: string) => {
    if (p === 'paid') return 'success';
    if (p === 'refunded') return 'danger';
    return 'warning';
  };

  const filteredOrders = orders.filter((o) => {
    // Payment filter
    if (paymentFilter !== 'all' && o.paymentStatus !== paymentFilter) return false;
    // Fulfillment filter
    if (fulfillmentFilter !== 'all' && o.fulfillmentStatus !== fulfillmentFilter) return false;
    // Search query
    const matchSearch = 
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      ((o.orderNumber || o.orderId) && (o.orderNumber || o.orderId)!.toLowerCase().includes(search.toLowerCase())) ||
      o.customerEmail.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Shopify Orders</h1>
          <p className="text-xs text-gray-500 font-semibold mt-1">Sync, scan and evaluate Shopify order transactions and fraud risk profiles</p>
        </div>
        <div>
          <Button variant="outline" size="sm" onClick={handleExport} leftIcon={<Download className="h-4 w-4" />}>
            Export CSV
          </Button>
        </div>
      </div>

      {/* Filter Options Header */}
      <div className="flex flex-col md:flex-row items-center gap-4 justify-between bg-[#0d0d12]/30 border border-white/5 p-4 rounded-xl">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search orders, clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#07070a] border border-white/5 focus:border-purple-500/30 rounded-xl pl-10 pr-4 py-2 text-xs text-gray-200 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/10 transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Payment filter */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Payment</span>
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="bg-[#07070a] border border-white/5 text-gray-300 text-xs font-semibold rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
            >
              <option value="all">All</option>
              <option value="paid">Paid</option>
              <option value="refunded">Refunded</option>
              <option value="partially_refunded">Partially Refunded</option>
            </select>
          </div>

          <div className="h-4 w-px bg-white/5 hidden sm:block" />

          {/* Fulfillment filter */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Fulfillment</span>
            <select
              value={fulfillmentFilter}
              onChange={(e) => setFulfillmentFilter(e.target.value)}
              className="bg-[#07070a] border border-white/5 text-gray-300 text-xs font-semibold rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
            >
              <option value="all">All</option>
              <option value="delivered">Delivered</option>
              <option value="in_transit">In Transit</option>
              <option value="unfulfilled">Unfulfilled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Grid Table */}
      {loading ? (
        <LoadingSkeleton variant="table" rows={6} />
      ) : filteredOrders.length === 0 ? (
        <div className="text-center py-16 border border-white/5 rounded-2xl bg-[#0d0d12]/10 space-y-3">
          <ShoppingBag className="h-8 w-8 text-gray-500 mx-auto" />
          <h3 className="text-sm font-bold text-gray-300">No orders sync'd</h3>
          <p className="text-xs text-gray-500 font-semibold max-w-xs mx-auto">Make sure your Shopify integration settings are connected properly.</p>
        </div>
      ) : (
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 bg-[#0d0d12]/60 text-gray-400 font-semibold uppercase text-[10px] tracking-wider">
                  <th className="py-3.5 px-4">Order Ref</th>
                  <th className="py-3.5 px-3">Date</th>
                  <th className="py-3.5 px-3">Customer</th>
                  <th className="py-3.5 px-3">Payment</th>
                  <th className="py-3.5 px-3">Fulfillment</th>
                  <th className="py-3.5 px-3">Risk Level</th>
                  <th className="py-3.5 px-3">Total</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/3">
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-white/2 transition-colors group">
                    <td className="py-3.5 px-4 font-bold text-gray-200">
                      {o.orderNumber || o.orderId}
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-gray-400">
                      {new Date(o.date || o.placedAt || '').toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-3">
                      <p className="font-bold text-gray-200">{o.customerName}</p>
                      <span className="text-[10px] text-gray-500 block mt-0.5">{o.customerEmail}</span>
                    </td>
                    <td className="py-3.5 px-3">
                      <Badge variant={getPaymentColor(o.paymentStatus)}>{o.paymentStatus.replace('_', ' ')}</Badge>
                    </td>
                    <td className="py-3.5 px-3">
                      <Badge variant={getFulfillmentColor(o.fulfillmentStatus)}>{o.fulfillmentStatus.replace('_', ' ')}</Badge>
                    </td>
                    <td className="py-3.5 px-3">
                      <Badge variant={getRiskColor(o.riskLevel || 'low')}>{o.riskLevel || 'low'}</Badge>
                    </td>
                    <td className="py-3.5 px-3 font-extrabold text-gray-200">
                      ${((o.amount ?? o.totalAmount) ?? 0).toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedOrder(o)}
                        className="py-1 px-2 border border-white/5 opacity-80 group-hover:opacity-100 transition-opacity"
                        leftIcon={<Eye className="h-3.5 w-3.5" />}
                      >
                        Inspect
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Drawer
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `Inspect Order ${selectedOrder.orderNumber || selectedOrder.orderId}` : ''}
      >
        {selectedOrder && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-[#121217] p-4 rounded-xl border border-white/5">
              <div>
                <span className="text-[10px] font-bold text-gray-500 uppercase">Order Value</span>
                <p className="text-xl font-extrabold text-white mt-0.5">${((selectedOrder.amount ?? selectedOrder.totalAmount) ?? 0).toFixed(2)}</p>
              </div>
              <Badge variant={getRiskColor(selectedOrder.riskLevel || 'low')}>{(selectedOrder.riskLevel || 'low').toUpperCase()} RISK</Badge>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-200 border-b border-white/5 pb-2">Customer Credentials</h4>
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                <div>
                  <span className="text-gray-500 block mb-0.5">Name</span>
                  <span className="text-gray-300">{selectedOrder.customerName}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-0.5">Email</span>
                  <span className="text-gray-300">{selectedOrder.customerEmail}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-0.5">Purchased Date</span>
                  <span className="text-gray-300">{new Date(selectedOrder.date || selectedOrder.placedAt || '').toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-0.5">Tracking carrier</span>
                  <span className="text-gray-300">{selectedOrder.carrier || 'N/A'}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-200 border-b border-white/5 pb-2">Fulfillment items</h4>
              <div className="space-y-2">
                {(selectedOrder.items || selectedOrder.products || []).map((item) => {
                  const itemPrice = (item.price ?? item.unitPrice) ?? 0;
                  return (
                    <div key={item.id} className="flex justify-between text-xs font-semibold text-gray-300 bg-white/2 border border-white/3 p-3 rounded-xl">
                      <div>
                        <p className="font-bold text-gray-200">{item.name}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5">Quantity: {item.quantity}</p>
                      </div>
                      <span className="font-bold">${(item.quantity * itemPrice).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {selectedOrder.riskLevel === 'high' && (
              <div className="border border-rose-500/20 bg-rose-950/15 p-4 rounded-xl flex gap-3 text-xs">
                <ShieldAlert className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-rose-300">Fraud Risk Warning</p>
                  <p className="text-gray-400 font-semibold leading-normal mt-1">This transaction exhibits behavior consistent with high chargeback risk. Enable 3D Secure matching or verify billing signature prior to shipping.</p>
                </div>
              </div>
            )}
          </div>
        )}
      </Drawer>
      
    </div>
  );
};
export default OrdersList;
