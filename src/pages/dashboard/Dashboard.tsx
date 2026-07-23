import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, ShieldCheck, Clock, CheckCircle2, TrendingUp, 
  ArrowUpRight, Sparkles, Activity, FileText, ArrowRight, Zap 
} from 'lucide-react';
import { analyticsService, chargebackService } from '../../services/api';
import { Chargeback } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { AreaChartCard } from '../../components/charts/AreaChartCard';
import { DonutChartCard } from '../../components/charts/DonutChartCard';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [recentCases, setRecentCases] = useState<Chargeback[]>([]);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const statsData = await analyticsService.getSummary();
        const casesData = await chargebackService.getAll();
        setStats(statsData);
        // Only show open / active cases in recent list
        setRecentCases(casesData.filter(c => c.status !== 'won' && c.status !== 'lost').slice(0, 3));
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  if (loading || !stats) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h1 className="text-xl font-extrabold text-white tracking-tight">Dashboard</h1>
            <p className="text-xs text-gray-500 font-semibold mt-1">Analyzing store dispute analytics...</p>
          </div>
        </div>
        <LoadingSkeleton variant="stats" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <LoadingSkeleton variant="table" rows={3} />
          </div>
          <div>
            <LoadingSkeleton variant="details" />
          </div>
        </div>
      </div>
    );
  }

  // Calculate upcoming deadlines (sort cases by deadline ascending)
  const upcomingDeadlines = [...recentCases]
    .filter(c => c.status === 'under_review' || c.status === 'draft')
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

  const getPriorityColor = (p: string) => {
    if (p === 'high') return 'danger';
    if (p === 'medium') return 'warning';
    return 'neutral';
  };

  const getStatusColor = (s: string) => {
    if (s === 'won') return 'success';
    if (s === 'lost') return 'danger';
    if (s === 'processing') return 'warning';
    if (s === 'under_review') return 'purple';
    return 'neutral';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Dispute Dashboard</h1>
          <p className="text-xs text-gray-500 font-semibold mt-1">Real-time dispute tracking and evidence automation</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Button variant="outline" size="sm" onClick={() => navigate('/evidence')} leftIcon={<Sparkles className="h-4 w-4 text-purple-400" />}>
            AI Workspace
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/chargebacks')} leftIcon={<ShieldAlert className="h-4 w-4" />}>
            View Active Disputes
          </Button>
        </div>
      </div>

      {/* KPI Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1 */}
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 hover:border-white/10 transition-all">
          <div className="flex justify-between items-center text-gray-500 mb-3">
            <span className="text-[10px] font-bold uppercase tracking-wider">Revenue Protected</span>
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
          </div>
          <h3 className="text-2xl font-extrabold text-white">${stats.revenueProtected.toLocaleString()}</h3>
          <p className="text-[11px] text-gray-500 font-semibold mt-2.5 flex items-center gap-1">
            <span className="text-emerald-400 font-bold flex items-center">
              <TrendingUp className="h-3 w-3 mr-0.5" /> +{stats.revenueProtectedChange}%
            </span>{' '}
            vs last 30 days
          </p>
        </div>

        {/* Metric 2 */}
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 hover:border-white/10 transition-all">
          <div className="flex justify-between items-center text-gray-500 mb-3">
            <span className="text-[10px] font-bold uppercase tracking-wider">Disputes Won</span>
            <CheckCircle2 className="h-4.5 w-4.5 text-purple-400" />
          </div>
          <h3 className="text-2xl font-extrabold text-white">{stats.chargebacksWon} cases</h3>
          <p className="text-[11px] text-gray-500 font-semibold mt-2.5 flex items-center gap-1">
            <span className="text-emerald-400 font-bold">+{stats.chargebacksWonChange}%</span> vs last 30 days
          </p>
        </div>

        {/* Metric 3 */}
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 hover:border-white/10 transition-all">
          <div className="flex justify-between items-center text-gray-500 mb-3">
            <span className="text-[10px] font-bold uppercase tracking-wider">Success Rate</span>
            <TrendingUp className="h-4.5 w-4.5 text-purple-400" />
          </div>
          <h3 className="text-2xl font-extrabold text-white">{stats.successRate}%</h3>
          <p className="text-[11px] text-gray-500 font-semibold mt-2.5 flex items-center gap-1">
            <span className="text-emerald-400 font-bold">+{stats.successRateChange}%</span> vs industry baseline
          </p>
        </div>

        {/* Metric 4 */}
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 hover:border-white/10 transition-all">
          <div className="flex justify-between items-center text-gray-500 mb-3">
            <span className="text-[10px] font-bold uppercase tracking-wider">Avg Response Time</span>
            <Clock className="h-4.5 w-4.5 text-amber-500" />
          </div>
          <h3 className="text-2xl font-extrabold text-white">{stats.avgResponseTime} days</h3>
          <p className="text-[11px] text-gray-500 font-semibold mt-2.5 flex items-center gap-1">
            <span className="text-emerald-400 font-bold">{stats.avgResponseTimeChange}%</span> response latency
          </p>
        </div>
      </div>

      {/* Interactive Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AreaChartCard
            title="Monthly Revenue Saved"
            value={`$${stats.monthlyStats[stats.monthlyStats.length - 1].amountSaved.toLocaleString()}`}
            change="+14.2% monthly"
            data={stats.monthlyStats}
            dataKey="amountSaved"
            xAxisKey="name"
          />
        </div>
        <div>
          <DonutChartCard
            title="Dispute Categories"
            data={stats.categoryBreakdown}
          />
        </div>
      </div>

      {/* Lower grid (Recent Cases & Right panel) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent disputes list */}
        <div className="lg:col-span-2 border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-xs font-bold text-gray-200">Active Disputes</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">High risk open claims requiring evidence</p>
            </div>
            <Link to="/chargebacks" className="text-[10px] font-extrabold text-purple-400 hover:text-purple-300 flex items-center gap-1 uppercase tracking-wider">
              See all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 font-semibold">
                  <th className="pb-3 pr-2">Case / Order</th>
                  <th className="pb-3 pr-2">Customer</th>
                  <th className="pb-3 pr-2">Amount</th>
                  <th className="pb-3 pr-2">Reason</th>
                  <th className="pb-3 pr-2">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/3">
                {recentCases.map((cb) => (
                  <tr key={cb.id} className="group hover:bg-white/1">
                    <td className="py-3.5 pr-2 font-bold text-gray-300">
                      <Link to={`/chargebacks/${cb.id}`} className="hover:text-purple-400 truncate block max-w-[90px]">
                        {cb.id.toUpperCase()}
                      </Link>
                      <span className="text-[10px] text-gray-500 block font-medium mt-0.5">Order {cb.orderNumber}</span>
                    </td>
                    <td className="py-3.5 pr-2">
                      <p className="font-bold text-gray-300 truncate max-w-[120px]">{cb.customerName}</p>
                      <span className="text-[10px] text-gray-500 block font-semibold truncate max-w-[120px]">{cb.customerEmail}</span>
                    </td>
                    <td className="py-3.5 pr-2 font-bold text-gray-300">
                      ${cb.amount.toFixed(2)}
                    </td>
                    <td className="py-3.5 pr-2">
                      <span className="text-gray-400 font-semibold">{cb.reason}</span>
                    </td>
                    <td className="py-3.5 pr-2">
                      <Badge variant={getStatusColor(cb.status)}>{cb.status.replace('_', ' ')}</Badge>
                    </td>
                    <td className="py-3.5 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(`/evidence/${cb.id}`)}
                        className="py-1 px-2 border border-white/5 opacity-80 group-hover:opacity-100 transition-opacity"
                        leftIcon={<Sparkles className="h-3.5 w-3.5 text-purple-400" />}
                      >
                        Evidence
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Deadlines & Quick actions panel */}
        <div className="space-y-6">
          {/* Deadlines card */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
            <h3 className="text-xs font-bold text-gray-200 mb-4">Upcoming Deadlines</h3>
            
            {upcomingDeadlines.length === 0 ? (
              <p className="text-[11px] text-gray-500 font-semibold py-4 text-center">No urgent deadlines. Good job!</p>
            ) : (
              <div className="space-y-3.5">
                {upcomingDeadlines.map((cb) => {
                  const deadlineDays = Math.ceil((new Date(cb.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                  return (
                    <div key={cb.id} className="flex items-center gap-3.5 p-3 rounded-xl bg-white/2 border border-white/3">
                      <div className="shrink-0 h-8 w-8 rounded-lg bg-rose-950/20 border border-rose-500/20 flex items-center justify-center text-rose-400">
                        <Clock className="h-4 w-4" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-300 truncate">Case {cb.id.toUpperCase()}</p>
                        <p className="text-[10px] text-gray-500 font-semibold mt-0.5 truncate">Deadline: {cb.deadline}</p>
                      </div>

                      <span className="text-[10px] font-extrabold text-rose-400 bg-rose-950/20 px-2 py-0.5 rounded-full shrink-0">
                        {deadlineDays}d left
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Autopilot Quick Settings */}
          <div className="border border-white/5 bg-gradient-to-b from-[#111119]/50 to-[#0c0c11]/50 rounded-2xl p-5">
            <div className="flex items-center gap-2.5 mb-3.5">
              <Zap className="h-4.5 w-4.5 text-purple-400" />
              <h3 className="text-xs font-bold text-gray-200">Autopilot Active</h3>
            </div>
            <p className="text-[11px] text-gray-400 font-semibold leading-relaxed mb-5">
              Disputes with a confidence score above 90% are automatically submitted directly to Stripe without manual drafts.
            </p>
            <div className="flex justify-between items-center border-t border-white/5 pt-4">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Protecting Acme store</span>
              <Link to="/settings" className="text-[10px] font-extrabold text-purple-400 hover:text-purple-300">
                Configure Rules
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
export default Dashboard;
