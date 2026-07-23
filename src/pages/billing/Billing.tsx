import React, { useState, useEffect } from 'react';
import { CreditCard, Check, ShieldCheck, Download, Users, Zap, Loader2 } from 'lucide-react';
import { billingService } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../hooks/useToast';
import { useApp } from '../../context/AppContext';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const Billing: React.FC = () => {
  const { activeWorkspace } = useApp();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [upgradingPlan, setUpgradingPlan] = useState<string | null>(null);

  useEffect(() => {
    const loadBillingData = async () => {
      try {
        const data = await billingService.getInvoices();
        setInvoices(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadBillingData();
  }, []);

  const handleUpgrade = (planName: string) => {
    setUpgradingPlan(planName);
    setTimeout(() => {
      setUpgradingPlan(null);
      toast(`Successfully updated workspace to the ${planName}!`, 'success');
    }, 1500);
  };

  const handleDownloadInvoice = (invId: string) => {
    toast(`Invoice receipt ${invId.toUpperCase()} downloaded successfully.`, 'success');
  };

  const currentPlan = activeWorkspace.plan || 'Scale Plan';

  const planOptions = [
    {
      name: 'Growth Plan',
      price: 89,
      disputes: '10 disputes / mo',
      features: ['Shopify Integration', 'Carrier API sync', 'Email thread scan', '1 Team member seat']
    },
    {
      name: 'Scale Plan',
      price: 149,
      disputes: '50 disputes / mo',
      features: ['Autopilot Submission', 'Up to 5 team seats', 'Custom legal wording', 'Priority API sync']
    },
    {
      name: 'Enterprise Plan',
      price: 499,
      disputes: 'Unlimited disputes',
      features: ['Dedicated Account Mgr', 'Custom logic scripts', 'Multi-store sync', 'SLA bank callbacks']
    }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-200">
      
      {/* Title */}
      <div>
        <h1 className="text-xl font-extrabold text-white tracking-tight">Billing & Plans</h1>
        <p className="text-xs text-gray-500 font-semibold mt-1">Review subscription plans, workspace usage limits, and past receipts invoices</p>
      </div>

      {/* Subscription Plans Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {planOptions.map((plan) => {
          const isCurrent = currentPlan.toLowerCase() === plan.name.toLowerCase();
          const isUpgrading = upgradingPlan === plan.name;
          return (
            <div 
              key={plan.name}
              className={`border rounded-2xl p-5 flex flex-col justify-between hover:border-white/10 transition-all ${
                isCurrent 
                  ? 'border-purple-500/30 bg-purple-950/5 shadow-lg shadow-purple-900/5' 
                  : 'border-white/5 bg-[#0d0d12]/40'
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-gray-200">{plan.name}</span>
                  {isCurrent && (
                    <Badge variant="purple">Active Tier</Badge>
                  )}
                </div>

                <div className="flex items-baseline gap-1 mb-5">
                  <span className="text-2xl font-extrabold text-white">${plan.price}</span>
                  <span className="text-[10px] text-gray-500 font-bold">/mo</span>
                </div>

                <ul className="space-y-2.5 text-[11px] font-semibold text-gray-400 mb-6">
                  <li className="flex gap-2 text-purple-300 font-bold"><Zap className="h-3.5 w-3.5 text-purple-400 shrink-0" /> {plan.disputes}</li>
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex gap-2">
                      <Check className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={isCurrent ? 'outline' : 'primary'}
                size="sm"
                className="w-full text-xs"
                disabled={isCurrent || !!upgradingPlan}
                onClick={() => handleUpgrade(plan.name)}
                isLoading={isUpgrading}
              >
                {isCurrent ? 'Current Plan' : 'Upgrade Plan'}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Lower grid (Usage tracking & Credit cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Usage status */}
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-bold text-gray-200">Workspace Usage Metrics</h3>
          
          <div className="space-y-4 text-xs font-semibold">
            {/* Disputes limit */}
            <div>
              <div className="flex justify-between text-gray-400 mb-1.5">
                <span>Monthly disputes compiled</span>
                <span className="text-gray-200">7 / 50 cases</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: '14%' }} />
              </div>
            </div>

            {/* Team seats limit */}
            <div>
              <div className="flex justify-between text-gray-400 mb-1.5">
                <span>Active team member seats</span>
                <span className="text-gray-200">3 / 5 seats</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: '60%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Card info */}
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-gray-200 mb-4">Payment Method</h3>
            <div className="flex items-center gap-4 p-3 border border-white/3 bg-white/2 rounded-xl">
              <div className="h-9 w-12 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-gray-400 text-xs font-extrabold shrink-0">
                VISA
              </div>
              <div>
                <p className="text-xs font-bold text-gray-200">Visa ending in &bull;&bull;&bull;&bull; 4242</p>
                <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Expires 12 / 2028</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 mt-4 border-t border-white/5 pt-3">
            <span>Next invoice date: August 1, 2026</span>
            <button className="text-purple-400 hover:text-purple-300 font-bold cursor-pointer" onClick={() => toast('Update card interface details.', 'info')}>
              Update Details
            </button>
          </div>
        </div>

      </div>

      {/* Invoice Receipts logs history */}
      <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
        <h3 className="text-xs font-bold text-gray-200 mb-4">Receipt Invoices History</h3>
        
        {loading ? (
          <LoadingSkeleton variant="table" rows={3} />
        ) : (
          <div className="overflow-x-auto text-xs font-semibold text-gray-400">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 pb-2.5">
                  <th className="pb-2.5">Invoice ID</th>
                  <th className="pb-2.5">Date</th>
                  <th className="pb-2.5">Plan tier</th>
                  <th className="pb-2.5">Amount</th>
                  <th className="pb-2.5 text-right">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/3 text-gray-300">
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td className="py-3 font-bold text-gray-200">{inv.id.toUpperCase()}</td>
                    <td className="py-3 text-gray-400">{new Date(inv.date).toLocaleDateString()}</td>
                    <td className="py-3 text-gray-400">{inv.plan}</td>
                    <td className="py-3 font-bold text-gray-200">${inv.amount.toFixed(2)}</td>
                    <td className="py-3 text-right">
                      <button 
                        onClick={() => handleDownloadInvoice(inv.id)}
                        className="text-purple-400 hover:text-purple-300 font-bold flex items-center justify-end gap-1.5 ml-auto cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" /> PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
export default Billing;
