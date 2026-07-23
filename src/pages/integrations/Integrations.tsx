import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, CreditCard, DollarSign, Mail, 
  Truck, Package, BookOpen, MessageSquare, Zap, Code, ShieldCheck, HelpCircle 
} from 'lucide-react';
import { integrationService } from '../../services/api';
import { Integration } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../hooks/useToast';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const Integrations: React.FC = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const loadIntegrations = async () => {
    try {
      const data = await integrationService.getAll();
      setIntegrations(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIntegrations();
  }, []);

  const handleToggle = async (id: string, currentStatus: string) => {
    const shouldConnect = currentStatus === 'disconnected';
    setTogglingId(id);
    try {
      const updated = await integrationService.toggle(id, shouldConnect);
      // Update UI list
      setIntegrations(prev => prev.map(item => item.id === id ? updated : item));
      toast(
        `${updated.name} integration ${shouldConnect ? 'connected successfully' : 'disconnected'}.`,
        shouldConnect ? 'success' : 'info'
      );
    } catch (err) {
      toast(`Failed to modify ${id} integration connection.`, 'error');
    } finally {
      setTogglingId(null);
    }
  };

  // Maps Lucide icon strings to components dynamically
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingBag': return <ShoppingBag className="h-6 w-6" />;
      case 'CreditCard': return <CreditCard className="h-6 w-6" />;
      case 'DollarSign': return <DollarSign className="h-6 w-6" />;
      case 'Mail': return <Mail className="h-6 w-6" />;
      case 'Truck': return <Truck className="h-6 w-6" />;
      case 'Package': return <Package className="h-6 w-6" />;
      case 'BookOpen': return <BookOpen className="h-6 w-6" />;
      case 'MessageSquare': return <MessageSquare className="h-6 w-6" />;
      case 'Zap': return <Zap className="h-6 w-6" />;
      case 'Code': return <Code className="h-6 w-6" />;
      default: return <HelpCircle className="h-6 w-6" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Title */}
      <div>
        <h1 className="text-xl font-extrabold text-white tracking-tight">Integrations Hub</h1>
        <p className="text-xs text-gray-500 font-semibold mt-1">Connect your shop, payment gateways, shipping providers and team notify centers</p>
      </div>

      {/* Grid of integrations cards */}
      {loading ? (
        <LoadingSkeleton variant="cards" rows={6} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {integrations.map((item) => {
            const isConnected = item.status === 'connected';
            const isWorking = togglingId === item.id;
            return (
              <div 
                key={item.id} 
                className={`border border-white/5 bg-[#0d0d12]/40 rounded-2xl p-5 flex flex-col justify-between hover:border-white/10 transition-all ${
                  isConnected ? 'shadow-lg shadow-purple-900/2' : ''
                }`}
              >
                <div>
                  {/* Card Header logo */}
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-2.5 rounded-xl border flex items-center justify-center shrink-0 ${
                      isConnected 
                        ? 'bg-purple-600/10 border-purple-500/30 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.1)]' 
                        : 'bg-white/3 border-white/5 text-gray-500'
                    }`}>
                      {getIcon(item.logo)}
                    </div>

                    <Badge variant={isConnected ? 'success' : 'neutral'}>
                      {item.status.toUpperCase()}
                    </Badge>
                  </div>

                  {/* Body info */}
                  <h3 className="text-xs font-bold text-gray-200 mb-1.5">{item.name}</h3>
                  <p className="text-[11px] text-gray-500 font-semibold leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Footer Buttons */}
                <div className="border-t border-white/5 pt-4 flex gap-2">
                  <Button
                    variant={isConnected ? 'outline' : 'primary'}
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => handleToggle(item.id, item.status)}
                    isLoading={isWorking}
                  >
                    {isConnected ? 'Disconnect' : 'Connect Account'}
                  </Button>
                  
                  {isConnected && (
                    <Button variant="secondary" size="sm" className="px-2.5">
                      ⚙
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
export default Integrations;
