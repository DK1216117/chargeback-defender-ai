import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, ShieldCheck, Sparkles, Clock, FileText, 
  MessageSquare, User, Package, Calendar, AlertTriangle, Send, Check 
} from 'lucide-react';
import { chargebackService, customerService, orderService } from '../../services/api';
import { Chargeback, Customer, Order } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../hooks/useToast';
import { Timeline, TimelineEvent } from '../../components/ui/Timeline';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const CaseDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(true);
  const [caseData, setCaseData] = useState<Chargeback | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  
  const [noteText, setNoteText] = useState('');
  const [submittingNote, setSubmittingNote] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const loadCaseDetails = async () => {
    if (!id) return;
    try {
      const cb = await chargebackService.getById(id);
      if (cb) {
        setCaseData(cb);
        
        // Fetch corresponding order and customer
        const o = await orderService.getById(cb.orderId);
        if (o) setOrder(o);

        const customersList = await customerService.getAll();
        const c = customersList.find(cust => cust.name.toLowerCase() === cb.customerName.toLowerCase());
        if (c) setCustomer(c);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    loadCaseDetails();
  }, [id]);

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !noteText.trim()) return;
    setSubmittingNote(true);
    try {
      const updated = await chargebackService.addNote(id, noteText);
      setCaseData(updated);
      setNoteText('');
      toast('Note recorded successfully.', 'success');
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingNote(false);
    }
  };

  const handleSubmitDispute = async () => {
    if (!id) return;
    setActionLoading(true);
    try {
      const updated = await chargebackService.updateStatus(id, 'processing');
      setCaseData(updated);
      toast('Dispute evidence package successfully submitted to acquirer.', 'success');
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton variant="details" />
      </div>
    );
  }

  if (!caseData) {
    return (
      <div className="text-center py-16 border border-white/5 rounded-2xl bg-[#0d0d12]/10 space-y-4">
        <AlertTriangle className="h-8 w-8 text-rose-400 mx-auto" />
        <h3 className="text-sm font-bold text-gray-300">Case not found</h3>
        <p className="text-xs text-gray-500 font-semibold max-w-xs mx-auto">This dispute case ID does not exist or has been deleted.</p>
        <Button variant="outline" size="sm" onClick={() => navigate('/chargebacks')}>
          Back to Disputes
        </Button>
      </div>
    );
  }

  // Create timeline events list dynamically
  const timelineEvents: TimelineEvent[] = [
    {
      id: 'e1',
      title: 'Order Created',
      description: `Shopify Order ${caseData.orderNumber} placed for $${caseData.amount.toFixed(2)}. IP address verified.`,
      date: caseData.createdAt,
      icon: <Package className="h-3.5 w-3.5" />,
      status: 'neutral'
    }
  ];

  if (order?.trackingNumber) {
    timelineEvents.push({
      id: 'e2',
      title: `Shipped via ${order.carrier}`,
      description: `Package registered under tracking code ${order.trackingNumber}. Carrier transit initiated.`,
      date: new Date(new Date(caseData.createdAt).getTime() + 24 * 60 * 60 * 1000).toISOString(),
      icon: <Clock className="h-3.5 w-3.5" />,
      status: 'info'
    });

    if (order.fulfillmentStatus === 'delivered' || order.fulfillmentStatus === 'fulfilled') {
      timelineEvents.push({
        id: 'e3',
        title: 'Delivered Successfully',
        description: `Delivered to billing zip code. Signature captured by carrier matching customer's location.`,
        date: new Date(new Date(caseData.createdAt).getTime() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        icon: <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />,
        status: 'success'
      });
    }
  }

  timelineEvents.push({
    id: 'e4',
    title: `Dispute Filed: ${caseData.reason}`,
    description: `Customer bank opened dispute claims citing code ${caseData.reasonCode} (${caseData.gateway}). Amount withheld: $${caseData.amount.toFixed(2)}.`,
    date: new Date(new Date(caseData.createdAt).getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    icon: <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />,
    status: 'danger'
  });

  if ((caseData.evidenceProgress || 0) > 0) {
    timelineEvents.push({
      id: 'e5',
      title: 'AI Dispute Evidence Generated',
      description: `AI synthesized evidence checklist. Evidence progress complete (${caseData.evidenceProgress}%). Dispute letter drafted.`,
      date: new Date(new Date(caseData.createdAt).getTime() + 10 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
      icon: <Sparkles className="h-3.5 w-3.5 text-purple-400" />,
      status: 'purple'
    });
  }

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
      
      {/* Back button */}
      <div>
        <Link
          to="/chargebacks"
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-gray-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Disputes
        </Link>
      </div>

      {/* Case Header Details bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-white/5 bg-[#0d0d12]/30 p-5 rounded-2xl">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-extrabold text-white tracking-tight">Case {caseData.id.toUpperCase()}</h1>
          <Badge variant={getStatusColor(caseData.status)}>{caseData.status.replace('_', ' ')}</Badge>
          <Badge variant={getPriorityColor(caseData.priority)}>{caseData.priority} Priority</Badge>
          <span className="text-xs text-gray-500 font-bold">Order {caseData.orderNumber}</span>
        </div>

        <div className="flex flex-col items-end shrink-0">
          <span className="text-[10px] font-bold text-gray-500 uppercase">Dispute Amount</span>
          <span className="text-2xl font-extrabold text-white">${caseData.amount.toFixed(2)}</span>
        </div>
      </div>

      {/* Main Grid: Left layout (details, invoice, timeline) and Right layout (AI recommendation, Notes) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column info items */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Customer Metadata Card */}
          {customer && (
            <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
              <h3 className="text-xs font-bold text-gray-200 mb-4 flex items-center gap-2">
                <User className="h-4.5 w-4.5 text-gray-500" /> Customer Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-gray-500 font-bold block mb-1">Full Name</span>
                  <span className="text-gray-200 font-bold">{customer.name}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-bold block mb-1">Email Address</span>
                  <span className="text-gray-200 font-bold">{customer.email}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-bold block mb-1">Billing Location</span>
                  <span className="text-gray-200 font-bold">{customer.location}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-bold block mb-1">Customer LTV</span>
                  <span className="text-purple-400 font-extrabold">${((customer.ltv ?? customer.lifetimeValue) ?? 0).toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-bold block mb-1">Refund Ratio</span>
                  <span className="text-gray-200 font-semibold">{(((customer.refundRatio ?? 0)) * 100).toFixed(0)}%</span>
                </div>
                <div>
                  <span className="text-gray-500 font-bold block mb-1">LTV Risk Profile</span>
                  <span className={`font-bold ${customer.riskScore > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {customer.riskScore > 50 ? 'High Risk' : 'Low Risk'} ({customer.riskScore}%)
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Invoice item description */}
          {order && (
            <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold text-gray-200 flex items-center gap-2">
                  <Package className="h-4.5 w-4.5 text-gray-500" /> Shopify Order Items
                </h3>
                <span className="text-[10px] font-bold text-gray-500 bg-white/5 px-2 py-0.5 border border-white/5 rounded">
                  Fulfillment: {order.fulfillmentStatus.toUpperCase()}
                </span>
              </div>
              
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/5 text-gray-500 font-semibold">
                      <th className="pb-2.5">Product Item</th>
                      <th className="pb-2.5 text-center w-16">Qty</th>
                      <th className="pb-2.5 text-right w-24">Price</th>
                      <th className="pb-2.5 text-right w-24">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/3">
                    {(order.items || order.products || []).map((item) => {
                      const itemPrice = (item.price ?? item.unitPrice) ?? 0;
                      return (
                        <tr key={item.id}>
                          <td className="py-3 font-bold text-gray-300">
                            {item.name}
                          </td>
                          <td className="py-3 text-center text-gray-400 font-semibold">
                            {item.quantity}
                          </td>
                          <td className="py-3 text-right text-gray-400 font-semibold">
                            ${itemPrice.toFixed(2)}
                          </td>
                          <td className="py-3 text-right text-gray-300 font-bold">
                            ${(item.quantity * itemPrice).toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between items-center text-xs border-t border-white/5 pt-3 text-gray-400 font-semibold">
                <span>Shipping tracking number: <span className="text-gray-200 font-bold select-all">{order.trackingNumber || 'N/A'}</span> ({order.carrier || 'UPS'})</span>
                <span className="text-gray-200 font-extrabold text-sm">Total Invoice: ${((order.amount ?? order.totalAmount) ?? 0).toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Timeline events */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
            <h3 className="text-xs font-bold text-gray-200 mb-6 flex items-center gap-2">
              <Calendar className="h-4.5 w-4.5 text-gray-500" /> Dispute Transaction Timeline
            </h3>
            <Timeline events={timelineEvents} />
          </div>

        </div>

        {/* Right column items (AI Workspace info, notes lists) */}
        <div className="space-y-6">
          
          {/* AI dispute recommendations card */}
          <div className="border border-purple-500/25 bg-gradient-to-b from-purple-950/15 to-indigo-950/15 rounded-2xl p-5 shadow-lg shadow-purple-900/5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-purple-400" />
                <h3 className="text-xs font-bold text-gray-200">AI Dispute Recommendation</h3>
              </div>
              <span className="text-xs font-extrabold text-emerald-400">
                {caseData.confidenceScore}% Win Confidence
              </span>
            </div>
            
            <p className="text-xs text-gray-300 leading-relaxed font-semibold mb-4">
              {caseData.aiRecommendation}
            </p>
            
            <p className="text-[11px] text-purple-300 bg-purple-900/10 border border-purple-800/20 p-3 rounded-xl leading-normal font-medium mb-5">
              {caseData.aiSummary}
            </p>
            
            <Button
              variant="primary"
              className="w-full text-xs font-extrabold py-2"
              onClick={() => navigate(`/evidence/${caseData.id}`)}
              leftIcon={<Sparkles className="h-4 w-4" />}
            >
              Optimize Evidence Pack
            </Button>
          </div>

          {/* Dispute letter preview link card */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
            <h3 className="text-xs font-bold text-gray-200 mb-3.5 flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-gray-500" /> Evidence Letter Draft
            </h3>
            <p className="text-[11px] text-gray-500 font-semibold leading-relaxed mb-4">
              Review and preview the structured PDF dispute package including tracking documents and checkout invoices.
            </p>
            <Button
              variant="outline"
              className="w-full text-xs"
              onClick={() => navigate(`/evidence/${caseData.id}/preview`)}
              leftIcon={<FileText className="h-4 w-4 text-purple-400" />}
            >
              Preview Dispute PDF
            </Button>
          </div>

          {/* Notes list block */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
            <h3 className="text-xs font-bold text-gray-200 mb-4 flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-gray-500" /> Internal Notes
            </h3>
            
            {/* Note form */}
            <form onSubmit={handleAddNote} className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Type a team note..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                className="flex-1 bg-[#07070a] border border-white/5 focus:border-purple-500/30 rounded-xl px-3 py-1.5 text-xs text-gray-200 placeholder:text-gray-600 focus:outline-none"
              />
              <Button
                type="submit"
                variant="secondary"
                size="sm"
                isLoading={submittingNote}
                className="shrink-0"
              >
                <Send className="h-3.5 w-3.5" />
              </Button>
            </form>

            {/* Note logs list */}
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {(!caseData.merchantNotes || caseData.merchantNotes.length === 0) ? (
                <p className="text-[11px] text-gray-500 text-center py-4 font-semibold">No notes logged yet. Add one above.</p>
              ) : (
                (caseData.merchantNotes || []).map((note, idx) => (
                  <div key={idx} className="p-3 bg-white/2 border border-white/3 rounded-xl text-[11px] font-semibold text-gray-300 leading-normal">
                    {note}
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Quick Action submit block at bottom */}
      {caseData.status !== 'won' && caseData.status !== 'lost' && (
        <div className="border-t border-white/5 pt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-gray-500">Submission checklist completion:</span>
            <span className="text-xs font-extrabold text-purple-400">{caseData.evidenceProgress}%</span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => navigate(`/evidence/${caseData.id}`)}
            >
              Modify Evidence
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmitDispute}
              isLoading={actionLoading}
              leftIcon={<Check className="h-4.5 w-4.5" />}
            >
              Submit Dispute to Acquiring Bank
            </Button>
          </div>
        </div>
      )}
      
    </div>
  );
};
export default CaseDetails;
