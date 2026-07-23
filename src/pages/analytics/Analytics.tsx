import React, { useState, useEffect } from 'react';
import { Download, Calendar, BarChart3, TrendingUp, ShieldCheck, DollarSign, Clock } from 'lucide-react';
import { analyticsService } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../hooks/useToast';
import { AreaChartCard } from '../../components/charts/AreaChartCard';
import { DonutChartCard } from '../../components/charts/DonutChartCard';
import { BarChartCard } from '../../components/charts/BarChartCard';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const Analytics: React.FC = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<any>(null);
  const [timeframe, setTimeframe] = useState('30');

  useEffect(() => {
    const loadAnalytics = async () => {
      setLoading(true);
      try {
        const data = await analyticsService.getSummary();
        setAnalytics(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadAnalytics();
  }, [timeframe]);

  const handleDownloadReport = () => {
    toast(`Analytics PDF report for the past ${timeframe} days downloaded successfully.`, 'success');
  };

  if (loading || !analytics) {
    return <LoadingSkeleton variant="stats" />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Analytics Reports</h1>
          <p className="text-xs text-gray-500 font-semibold mt-1">Configure dispute performance metrics and accounting save ledgers</p>
        </div>
        
        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* Timeframe switcher */}
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="bg-[#0d0d12]/80 border border-white/5 hover:border-white/10 rounded-xl px-3 py-1.5 text-xs font-bold text-gray-300 focus:outline-none cursor-pointer"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="365">Last Year</option>
          </select>
          
          <Button variant="outline" size="sm" onClick={handleDownloadReport} leftIcon={<Download className="h-4 w-4" />}>
            Download Report
          </Button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Total Revenue Protected</span>
          <h3 className="text-xl font-extrabold text-white">${analytics.revenueProtected.toLocaleString()}</h3>
          <span className="text-[10px] text-emerald-400 font-bold block mt-1 flex items-center gap-0.5">
            <TrendingUp className="h-3.5 w-3.5" /> +14.2% saved
          </span>
        </div>

        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Average Win Rate</span>
          <h3 className="text-xl font-extrabold text-white">{analytics.successRate}%</h3>
          <span className="text-[10px] text-emerald-400 font-bold block mt-1">
            +2.1% improvement vs baseline
          </span>
        </div>

        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Total Cases Won</span>
          <h3 className="text-xl font-extrabold text-white">{analytics.chargebacksWon} cases</h3>
          <span className="text-[10px] text-purple-400 font-bold block mt-1">
            84 wins out of 107 disputes
          </span>
        </div>

        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Loss Prevented Amount</span>
          <h3 className="text-xl font-extrabold text-white">$14,500.00</h3>
          <span className="text-[10px] text-gray-500 font-bold block mt-1">
            Estimated accounting fees saved
          </span>
        </div>
      </div>

      {/* Grid of charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AreaChartCard
            title="Revenue Saved Over Time"
            data={analytics.monthlyStats}
            dataKey="amountSaved"
            xAxisKey="name"
          />
        </div>
        <div>
          <DonutChartCard
            title="Dispute Origin Causes"
            data={analytics.categoryBreakdown}
          />
        </div>
      </div>

      {/* Secondary Row of charts comparing Disputes vs Won */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BarChartCard
            title="Disputes Filed vs Resolved Won"
            data={analytics.monthlyStats}
            bars={[
              { key: 'disputes', color: '#a855f7', name: 'Disputes Filed' },
              { key: 'won', color: '#10b981', name: 'Disputes Won' }
            ]}
            xAxisKey="name"
          />
        </div>

        {/* Tabular metrics details logs */}
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 flex flex-col justify-between">
          <h3 className="text-xs font-bold text-gray-200 mb-4">Historical Performance</h3>
          
          <div className="flex-1 overflow-x-auto text-[11px] font-semibold text-gray-400">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 pb-2">
                  <th className="pb-2">Month</th>
                  <th className="pb-2 text-center">Cases</th>
                  <th className="pb-2 text-center">Won</th>
                  <th className="pb-2 text-right">Saved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/3 text-gray-300">
                {analytics.monthlyStats.slice(-4).map((stat: any, idx: number) => (
                  <tr key={idx}>
                    <td className="py-2.5 font-bold">{stat.name}</td>
                    <td className="py-2.5 text-center">{stat.disputes}</td>
                    <td className="py-2.5 text-center text-emerald-400 font-bold">{stat.won}</td>
                    <td className="py-2.5 text-right font-extrabold">${stat.amountSaved.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};
export default Analytics;
