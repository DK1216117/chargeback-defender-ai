import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShieldAlert, ShoppingBag, Users, BarChart3, Settings, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';
import { MOCK_CHARGEBACKS, MOCK_ORDERS, MOCK_CUSTOMERS } from '../../constants/mockData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Handle escape, arrows, and enter keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          handleSelect(filteredItems[selectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, query]);

  // Pages options
  const basePages = [
    { type: 'page', label: 'Go to Dashboard', path: '/dashboard', icon: BarChart3, category: 'Navigation' },
    { type: 'page', label: 'View Chargeback Disputes', path: '/chargebacks', icon: ShieldAlert, category: 'Navigation' },
    { type: 'page', label: 'Open AI Evidence Builder', path: '/evidence', icon: Sparkles, category: 'Navigation' },
    { type: 'page', label: 'View Shopify Orders', path: '/orders', icon: ShoppingBag, category: 'Navigation' },
    { type: 'page', label: 'View Customer LTV profiles', path: '/customers', icon: Users, category: 'Navigation' },
    { type: 'page', label: 'Configure Integration connections', path: '/integrations', icon: Settings, category: 'Navigation' },
    { type: 'page', label: 'View Settings & Audit Logs', path: '/settings', icon: Settings, category: 'Navigation' },
    { type: 'page', label: 'Help Center Docs', path: '/help', icon: HelpCircle, category: 'Navigation' }
  ];

  // Dynamically filter results based on input
  const getFilteredItems = () => {
    if (!query) {
      return basePages;
    }

    const lowerQuery = query.toLowerCase();
    const results: any[] = [];

    // Filter static pages first
    const matchingPages = basePages.filter(p => p.label.toLowerCase().includes(lowerQuery));
    results.push(...matchingPages);

    // Filter mock disputes
    const matchingDisputes = MOCK_CHARGEBACKS.filter(
      cb => cb.customerName.toLowerCase().includes(lowerQuery) || cb.id.toLowerCase().includes(lowerQuery) || (cb.orderNumber && cb.orderNumber.includes(lowerQuery))
    ).map(cb => ({
      type: 'dispute',
      label: `Dispute ${cb.id.toUpperCase()} — ${cb.customerName} (${cb.amount} ${cb.currency})`,
      path: `/chargebacks/${cb.id}`,
      icon: ShieldAlert,
      category: 'Disputes'
    }));
    results.push(...matchingDisputes);

    // Filter mock orders
    const matchingOrders = MOCK_ORDERS.filter(
      o => o.customerName.toLowerCase().includes(lowerQuery) || ((o.orderNumber || o.orderId) && (o.orderNumber || o.orderId)!.includes(lowerQuery))
    ).map(o => ({
      type: 'order',
      label: `Order ${o.orderNumber || o.orderId} — ${o.customerName} (${o.amount || o.totalAmount} ${o.currency})`,
      path: '/orders',
      icon: ShoppingBag,
      category: 'Orders'
    }));
    results.push(...matchingOrders);

    // Filter customers
    const matchingCustomers = MOCK_CUSTOMERS.filter(
      c => c.name.toLowerCase().includes(lowerQuery) || c.email.toLowerCase().includes(lowerQuery)
    ).map(c => ({
      type: 'customer',
      label: `Customer ${c.name} — LTV: $${c.ltv}`,
      path: '/customers',
      icon: Users,
      category: 'Customers'
    }));
    results.push(...matchingCustomers);

    return results.slice(0, 8); // Cap items to keep UI tight
  };

  const filteredItems = getFilteredItems();

  const handleSelect = (item: any) => {
    navigate(item.path);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-xs" />

      {/* Palette Container */}
      <div className="relative w-full max-w-xl bg-[#0d0d12]/95 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10">
        {/* Search Input bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/5">
          <Search className="h-5 w-5 text-gray-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command, case ID, or customer name..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="flex-1 bg-transparent text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none"
          />
          <kbd className="shrink-0 text-[10px] bg-white/5 px-2 py-0.5 border border-white/5 rounded text-gray-500 font-mono font-semibold">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-[350px] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="text-center py-8 text-xs font-semibold text-gray-500">
              No results found for "{query}"
            </div>
          ) : (
            <div className="space-y-1">
              {filteredItems.map((item, index) => {
                const Icon = item.icon;
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={`${item.type}-${index}`}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors duration-150 cursor-pointer ${
                      isSelected ? 'bg-purple-600/15 border border-purple-500/10' : 'border border-transparent'
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-purple-500/10 text-purple-400' : 'bg-white/5 text-gray-500'}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-bold truncate ${isSelected ? 'text-purple-300' : 'text-gray-300'}`}>
                        {item.label}
                      </p>
                    </div>

                    <span className="text-[10px] text-gray-600 font-bold bg-white/3 px-2 py-0.5 border border-white/3 rounded shrink-0">
                      {item.category}
                    </span>

                    {isSelected && <ArrowRight className="h-3.5 w-3.5 text-purple-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 bg-[#09090d] border-t border-white/5 flex items-center justify-between text-[10px] text-gray-600 font-bold">
          <div className="flex gap-4">
            <span>↑↓ to navigate</span>
            <span>↵ to select</span>
          </div>
          <span>Chargeback Defender AI</span>
        </div>
      </div>
    </div>
  );
};
