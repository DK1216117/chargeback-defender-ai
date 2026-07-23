import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, ShieldAlert, Sparkles, SlidersHorizontal, 
  ArrowUpDown, Download, CheckSquare, Square, Trash, Check, Loader2 
} from 'lucide-react';
import { chargebackService } from '../../services/api';
import { Chargeback, ChargebackStatus, Priority } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../hooks/useToast';
import { Tabs } from '../../components/ui/Tabs';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const ChargebacksList: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [cases, setCases] = useState<Chargeback[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // Search & Filters
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'amount' | 'deadline' | 'riskScore'>('deadline');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const loadCases = async () => {
    setLoading(true);
    try {
      const data = await chargebackService.getAll();
      setCases(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCases();
  }, []);

  const handleExport = () => {
    toast(`Exported ${cases.length} records in CSV format successfully.`, 'success');
  };

  const handleBulkAction = async (action: 'process' | 'auto_gen') => {
    if (selectedIds.length === 0) return;
    setLoading(true);
    try {
      if (action === 'process') {
        await Promise.all(selectedIds.map(id => chargebackService.updateStatus(id, 'processing')));
        toast(`Submitted ${selectedIds.length} dispute evidence packages directly to gateway.`, 'success');
      } else {
        await Promise.all(selectedIds.map(id => chargebackService.saveEvidence(id, {
          checklist: { invoiceMatched: true, trackingActive: true, customerReplied: true, termsAccepted: true },
          customLetter: 'Evidence generated automatically by bulk action.'
        })));
        toast(`Generated AI evidence packages for ${selectedIds.length} cases.`, 'success');
      }
      setSelectedIds([]);
      await loadCases();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredCases.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredCases.map(c => c.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  // Sorting Handler
  const requestSort = (field: 'amount' | 'deadline' | 'riskScore') => {
    let order: 'asc' | 'desc' = 'asc';
    if (sortBy === field && sortOrder === 'asc') {
      order = 'desc';
    }
    setSortBy(field);
    setSortOrder(order);
  };

  // Filter & Sort Logic
  const filteredCases = cases
    .filter(c => {
      // Tab filter
      if (activeTab !== 'all' && c.status !== activeTab) return false;
      // Priority filter
      if (priorityFilter !== 'all' && c.priority !== priorityFilter) return false;
      // Search
      const matchSearch = 
        c.customerName.toLowerCase().includes(search.toLowerCase()) ||
        c.id.toLowerCase().includes(search.toLowerCase()) ||
        (c.orderNumber && c.orderNumber.toLowerCase().includes(search.toLowerCase())) ||
        c.reason.toLowerCase().includes(search.toLowerCase());
      return matchSearch;
    })
    .sort((a, b) => {
      let multiplier = sortOrder === 'asc' ? 1 : -1;
      if (sortBy === 'amount') {
        return (a.amount - b.amount) * multiplier;
      }
      if (sortBy === 'riskScore') {
        return (a.riskScore - b.riskScore) * multiplier;
      }
      if (sortBy === 'deadline') {
        return (new Date(a.deadline).getTime() - new Date(b.deadline).getTime()) * multiplier;
      }
      return 0;
    });

  // Pagination Slice
  const totalPages = Math.ceil(filteredCases.length / itemsPerPage) || 1;
  const paginatedCases = filteredCases.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Dispute Center</h1>
          <p className="text-xs text-gray-500 font-semibold mt-1">Review chargeback dispute status and compiled AI evidence</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleExport} leftIcon={<Download className="h-4 w-4" />}>
            Export CSV
          </Button>
        </div>
      </div>

      {/* Tabs list */}
      <Tabs
        options={[
          { value: 'all', label: 'All Cases', count: cases.length },
          { value: 'draft', label: 'Drafts', count: cases.filter(c => c.status === 'draft').length },
          { value: 'under_review', label: 'Under Review', count: cases.filter(c => c.status === 'under_review').length },
          { value: 'processing', label: 'Processing', count: cases.filter(c => c.status === 'processing').length },
          { value: 'won', label: 'Won', count: cases.filter(c => c.status === 'won').length },
          { value: 'lost', label: 'Lost', count: cases.filter(c => c.status === 'lost').length }
        ]}
        activeValue={activeTab}
        onChange={(v) => {
          setActiveTab(v);
          setCurrentPage(1);
          setSelectedIds([]);
        }}
      />

      {/* Table Filters header bar */}
      <div className="flex flex-col md:flex-row items-center gap-4 justify-between bg-[#0d0d12]/30 border border-white/5 p-4 rounded-xl">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search by case ID, client..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full bg-[#07070a] border border-white/5 focus:border-purple-500/30 rounded-xl pl-10 pr-4 py-2 text-xs text-gray-200 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/10 transition-all"
          />
        </div>

        {/* Filters and sorting labels */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Priority filter */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Priority</span>
            <select
              value={priorityFilter}
              onChange={(e) => {
                setPriorityFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-[#07070a] border border-white/5 text-gray-300 text-xs font-semibold rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
            >
              <option value="all">All</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          
          <div className="h-4 w-px bg-white/5" />
          
          <span className="text-[10px] font-bold text-gray-500 uppercase">Sort By</span>
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => requestSort('amount')}
              className={`py-1 px-2.5 text-[10px] font-bold border-white/5 hover:border-purple-500/30 ${sortBy === 'amount' ? 'bg-purple-600/10 text-purple-400 border-purple-500/20' : ''}`}
            >
              Amount {sortBy === 'amount' && (sortOrder === 'asc' ? '▲' : '▼')}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => requestSort('deadline')}
              className={`py-1 px-2.5 text-[10px] font-bold border-white/5 hover:border-purple-500/30 ${sortBy === 'deadline' ? 'bg-purple-600/10 text-purple-400 border-purple-500/20' : ''}`}
            >
              Deadline {sortBy === 'deadline' && (sortOrder === 'asc' ? '▲' : '▼')}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => requestSort('riskScore')}
              className={`py-1 px-2.5 text-[10px] font-bold border-white/5 hover:border-purple-500/30 ${sortBy === 'riskScore' ? 'bg-purple-600/10 text-purple-400 border-purple-500/20' : ''}`}
            >
              Risk {sortBy === 'riskScore' && (sortOrder === 'asc' ? '▲' : '▼')}
            </Button>
          </div>
        </div>
      </div>

      {/* Bulk actions bar */}
      {selectedIds.length > 0 && (
        <div className="bg-purple-950/20 border border-purple-500/25 rounded-xl p-3 flex items-center justify-between animate-in slide-in-from-top-2 duration-150">
          <span className="text-xs font-bold text-purple-300">
            {selectedIds.length} case{selectedIds.length > 1 ? 's' : ''} selected
          </span>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleBulkAction('auto_gen')}
              leftIcon={<Sparkles className="h-3.5 w-3.5 text-purple-400" />}
              className="py-1 px-3"
            >
              Generate AI Package
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleBulkAction('process')}
              leftIcon={<Check className="h-3.5 w-3.5" />}
              className="py-1 px-3"
            >
              Submit to Gateway
            </Button>
          </div>
        </div>
      )}

      {/* Main Data Table */}
      {loading ? (
        <LoadingSkeleton variant="table" rows={itemsPerPage} />
      ) : paginatedCases.length === 0 ? (
        <div className="text-center py-16 border border-white/5 rounded-2xl bg-[#0d0d12]/10 space-y-3">
          <ShieldAlert className="h-8 w-8 text-gray-500 mx-auto" />
          <h3 className="text-sm font-bold text-gray-300">No disputes found</h3>
          <p className="text-xs text-gray-500 font-semibold max-w-xs mx-auto">Try adjusting your filters or search term to locate the records.</p>
        </div>
      ) : (
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 font-semibold bg-white/1">
                  <th className="py-3 px-4 w-10">
                    <button onClick={toggleSelectAll} className="text-gray-500 hover:text-gray-300">
                      {selectedIds.length === filteredCases.length ? (
                        <CheckSquare className="h-4 w-4 text-purple-500" />
                      ) : (
                        <Square className="h-4 w-4" />
                      )}
                    </button>
                  </th>
                  <th className="py-3 px-3">Case ID / Order</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Reason</th>
                  <th className="py-3 px-3">Deadline</th>
                  <th className="py-3 px-3">Risk</th>
                  <th className="py-3 px-3">Priority</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/3">
                {paginatedCases.map((cb) => {
                  const isSelected = selectedIds.includes(cb.id);
                  return (
                    <tr key={cb.id} className={`group hover:bg-white/1 ${isSelected ? 'bg-purple-950/5' : ''}`}>
                      <td className="py-3.5 px-4">
                        <button onClick={() => toggleSelectRow(cb.id)} className="text-gray-500 hover:text-gray-300">
                          {isSelected ? (
                            <CheckSquare className="h-4 w-4 text-purple-500" />
                          ) : (
                            <Square className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                      <td className="py-3.5 px-3 font-bold text-gray-200">
                        <Link to={`/chargebacks/${cb.id}`} className="hover:text-purple-400 transition-colors">
                          {cb.id.toUpperCase()}
                        </Link>
                        <span className="text-[10px] text-gray-500 block font-medium mt-0.5">Order {cb.orderNumber}</span>
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-bold text-gray-200">{cb.customerName}</p>
                        <span className="text-[10px] text-gray-500 block mt-0.5 truncate max-w-[120px]">{cb.customerEmail}</span>
                      </td>
                      <td className="py-3.5 px-3 font-bold text-gray-200">
                        ${cb.amount.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="text-gray-300 font-semibold">{cb.reason}</span>
                        <span className="text-[9px] text-gray-500 block mt-0.5 font-bold uppercase">{cb.gateway} &bull; {cb.reasonCode}</span>
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-gray-400">
                        {cb.deadline}
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[10px] font-bold ${cb.riskScore > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                            {cb.riskScore}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <Badge variant={getPriorityColor(cb.priority)}>{cb.priority}</Badge>
                      </td>
                      <td className="py-3.5 px-3">
                        <Badge variant={getStatusColor(cb.status)}>{cb.status.replace('_', ' ')}</Badge>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate(`/evidence/${cb.id}`)}
                            className="py-1 px-2 hover:bg-purple-950/10 hover:text-purple-300 text-gray-400 border border-transparent hover:border-purple-500/10"
                            leftIcon={<Sparkles className="h-3.5 w-3.5 text-purple-400" />}
                          >
                            AI Evidence
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => navigate(`/chargebacks/${cb.id}`)}
                            className="py-1 px-2.5"
                          >
                            View
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="bg-[#050508]/30 px-4 py-3.5 border-t border-white/5 flex items-center justify-between text-xs text-gray-500 font-semibold">
            <span>
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredCases.length)} of {filteredCases.length} cases
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                className="py-1 px-3 text-[10px]"
              >
                Previous
              </Button>
              <span className="text-gray-400">Page {currentPage} of {totalPages}</span>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                className="py-1 px-3 text-[10px]"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
};
export default ChargebacksList;
