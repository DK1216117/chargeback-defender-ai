import React, { useState, useEffect } from 'react';
import { Search, User, Mail, MapPin, Eye, ShieldAlert, Award, FileText } from 'lucide-react';
import { customerService } from '../../services/api';
import { Customer } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Drawer } from '../../components/ui/Drawer';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const CustomersList: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState('');
  
  // Drawer inspector
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const data = await customerService.getAll();
        setCustomers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadCustomers();
  }, []);

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Title */}
      <div>
        <h1 className="text-xl font-extrabold text-white tracking-tight">Customer Profiles</h1>
        <p className="text-xs text-gray-500 font-semibold mt-1">Review merchant lifetime values, dispute ratios, and profile risk histories</p>
      </div>

      {/* Search Header */}
      <div className="flex bg-[#0d0d12]/30 border border-white/5 p-4 rounded-xl">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search customers by name, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#07070a] border border-white/5 focus:border-purple-500/30 rounded-xl pl-10 pr-4 py-2 text-xs text-gray-200 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/10 transition-all"
          />
        </div>
      </div>

      {/* Main Customers List */}
      {loading ? (
        <LoadingSkeleton variant="table" rows={5} />
      ) : filteredCustomers.length === 0 ? (
        <div className="text-center py-16 border border-white/5 rounded-2xl bg-[#0d0d12]/10 space-y-3">
          <User className="h-8 w-8 text-gray-500 mx-auto" />
          <h3 className="text-sm font-bold text-gray-300">No customers found</h3>
          <p className="text-xs text-gray-500 font-semibold max-w-xs mx-auto">Verify that your Shopify account orders sync is running properly.</p>
        </div>
      ) : (
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 font-semibold bg-white/1">
                  <th className="py-3 px-4">Customer Name</th>
                  <th className="py-3 px-3">Location</th>
                  <th className="py-3 px-3">Lifetime Value (LTV)</th>
                  <th className="py-3 px-3">Orders Count</th>
                  <th className="py-3 px-3">Disputes Filed</th>
                  <th className="py-3 px-3">Refund Rate</th>
                  <th className="py-3 px-3">Risk Rating</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/3 font-semibold text-gray-300">
                {filteredCustomers.map((c) => (
                  <tr key={c.id} className="group hover:bg-white/1">
                    <td className="py-3.5 px-4 font-bold text-gray-200">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold shrink-0">
                          {c.avatar || c.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-gray-200">{c.name}</p>
                          <span className="text-[10px] text-gray-500 block font-medium mt-0.5">{c.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="text-gray-400 font-semibold">{c.location}</span>
                    </td>
                    <td className="py-3.5 px-3 font-extrabold text-gray-200">
                      ${((c.ltv ?? c.lifetimeValue) ?? 0).toFixed(2)}
                    </td>
                    <td className="py-3.5 px-3 text-gray-400">
                      {c.ordersCount ?? c.totalOrders ?? 0}
                    </td>
                    <td className="py-3.5 px-3 text-gray-400">
                      {(() => {
                        const cbCount = c.chargebacksCount ?? c.chargebackCount ?? 0;
                        return (
                          <span className={cbCount > 0 ? 'text-rose-400 font-bold' : ''}>
                            {cbCount} case{cbCount > 1 ? 's' : ''}
                          </span>
                        );
                      })()}
                    </td>
                    <td className="py-3.5 px-3 text-gray-400">
                      {((c.refundRatio ?? 0) * 100).toFixed(0)}%
                    </td>
                    <td className="py-3.5 px-3">
                      <Badge variant={c.riskScore > 50 ? 'danger' : 'success'}>
                        {c.riskScore > 50 ? 'High' : 'Low'} ({c.riskScore}%)
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedCustomer(c)}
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

      {/* Customer Profile Inspect Drawer */}
      <Drawer
        isOpen={!!selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        title={selectedCustomer ? `Profile — ${selectedCustomer.name}` : ''}
      >
        {selectedCustomer && (
          <div className="space-y-6">
            
            {/* Header info */}
            <div className="flex items-center gap-4 bg-[#121217] p-4 border border-white/5 rounded-xl">
              <div className="h-12 w-12 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center font-bold text-base text-purple-300 shrink-0">
                {selectedCustomer.avatar || selectedCustomer.name.split(' ').map((n: string) => n[0]).join('')}
              </div>
              
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold text-white truncate">{selectedCustomer.name}</p>
                <span className="text-[10px] text-gray-500 font-semibold block mt-0.5">{selectedCustomer.email}</span>
                <span className="text-[10px] text-gray-500 font-bold block mt-1 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 inline" /> {selectedCustomer.location}
                </span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 border border-white/3 bg-[#0d0d12]/60 rounded-xl">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Lifetime value</span>
                <p className="text-sm font-extrabold text-purple-400 mt-1">${((selectedCustomer.ltv ?? selectedCustomer.lifetimeValue) ?? 0).toFixed(2)}</p>
              </div>

              <div className="p-3.5 border border-white/3 bg-[#0d0d12]/60 rounded-xl">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Customer Risk</span>
                <p className={`text-sm font-extrabold mt-1 ${selectedCustomer.riskScore > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {selectedCustomer.riskScore}% Risk
                </p>
              </div>

              <div className="p-3.5 border border-white/3 bg-[#0d0d12]/60 rounded-xl">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Total Orders</span>
                <p className="text-sm font-extrabold text-gray-200 mt-1">{selectedCustomer.ordersCount ?? selectedCustomer.totalOrders ?? 0} purchases</p>
              </div>

              <div className="p-3.5 border border-white/3 bg-[#0d0d12]/60 rounded-xl">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Refund Ratio</span>
                <p className="text-sm font-extrabold text-gray-200 mt-1">{((selectedCustomer.refundRatio ?? 0) * 100).toFixed(0)}% rate</p>
              </div>
            </div>

            {/* Chronological Activity Feed */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-200 border-b border-white/5 pb-2">Customer Activity Logs</h4>
              <div className="space-y-4 pl-3.5 border-l border-white/5 text-xs">
                {(selectedCustomer.activities || []).map((act) => (
                  <div key={act.id} className="relative">
                    <div className="absolute -left-[19px] top-1.5 h-2 w-2 rounded-full bg-purple-500" />
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-gray-200">{act.description || act.message}</p>
                      <span className="text-[9px] text-gray-500 font-bold shrink-0">
                        {new Date(act.date || act.timestamp || '').toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </Drawer>
      
    </div>
  );
};
export default CustomersList;
