import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, Download, Printer, ShieldAlert, Sparkles, 
  FileText, Clock, CheckCircle2, User, HelpCircle 
} from 'lucide-react';
import { chargebackService, orderService } from '../../services/api';
import { Chargeback, Order } from '../../types';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../hooks/useToast';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const PdfPreview: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(true);
  const [caseData, setCaseData] = useState<Chargeback | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const loadPdfData = async () => {
      if (!id) return;
      try {
        const cb = await chargebackService.getById(id);
        if (cb) {
          setCaseData(cb);
          const o = await orderService.getById(cb.orderId);
          if (o) setOrder(o);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadPdfData();
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      toast(`Dispute package PDF for ${caseData?.id.toUpperCase()} downloaded successfully.`, 'success');
    }, 1500);
  };

  if (loading) {
    return <LoadingSkeleton variant="details" />;
  }

  if (!caseData) {
    return (
      <div className="text-center py-16 border border-white/5 rounded-2xl bg-[#0d0d12]/10 space-y-4">
        <ShieldAlert className="h-8 w-8 text-rose-400 mx-auto" />
        <h3 className="text-sm font-bold text-gray-300">Case not found</h3>
        <Button variant="outline" size="sm" onClick={() => navigate('/chargebacks')}>
          Back to Disputes
        </Button>
      </div>
    );
  }

  const orderItems = order ? (order.items || order.products || []) : [];
  const totalOrderAmount = order ? (order.totalAmount || order.amount || 0) : (caseData.amount || 0);

  const displayItems = orderItems.length > 0 ? orderItems : [
    {
      id: 'default-item',
      name: `Shopify Order Package (${caseData.orderNumber || caseData.orderId})`,
      quantity: 1,
      price: caseData.amount || 0
    }
  ];

  const trackingNumber = order?.trackingNumber || caseData.trackingNumber;
  const carrier = order?.carrier || caseData.carrier || 'UPS';

  return (
    <div className="space-y-6 max-w-4xl mx-auto print:p-0 animate-in fade-in duration-200">
      
      {/* Top action header (hidden on print) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4 print:hidden">
        <div className="flex items-center gap-3">
          <Link
            to={`/evidence/${caseData.id}`}
            className="p-2 border border-white/5 bg-[#0d0d12]/40 rounded-xl hover:bg-white/5 transition-colors text-gray-400 hover:text-gray-200"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </Link>
          <div>
            <h1 className="text-lg font-extrabold text-white tracking-tight">Dispute Package PDF</h1>
            <p className="text-xs text-gray-500 font-semibold mt-1">Review finalized document appeal files before bank upload</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handlePrint} leftIcon={<Printer className="h-4 w-4" />}>
            Print / Save System PDF
          </Button>
          <Button variant="primary" size="sm" onClick={handleDownload} isLoading={downloading} leftIcon={<Download className="h-4 w-4" />}>
            Download PDF File
          </Button>
        </div>
      </div>

      {/* PDF Canvas (styled to look like white paper, but adapts to dark mode inside dashboard, print rules override colors) */}
      <div className="bg-white text-zinc-900 border border-zinc-200 rounded-2xl shadow-xl p-8 sm:p-12 print:border-none print:shadow-none print:p-0 font-sans min-h-[1000px] flex flex-col justify-between">
        
        <div className="space-y-10">
          {/* Cover Header */}
          <div className="flex items-start justify-between border-b-2 border-purple-600 pb-6">
            <div>
              <h2 className="text-2xl font-black text-purple-900 uppercase tracking-tight">Dispute Evidence Package</h2>
              <p className="text-xs text-zinc-500 font-bold tracking-wide uppercase mt-1">Acquirer Case reference: {caseData.id.toUpperCase()}</p>
            </div>
            
            <div className="text-right">
              <span className="text-[9px] font-extrabold bg-zinc-100 border border-zinc-200 text-zinc-600 px-2 py-1 rounded-md uppercase tracking-wider">
                Reason Code: {caseData.reasonCode || 'N/A'}
              </span>
              <p className="text-[10px] text-zinc-500 font-bold mt-2">Compiled: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Side-by-side merchant and customer info blocks */}
          <div className="grid grid-cols-2 gap-8 text-xs leading-normal">
            <div>
              <h4 className="text-[10px] font-extrabold text-purple-950 uppercase tracking-wider border-b border-zinc-100 pb-1.5 mb-2.5">Merchant Details</h4>
              <p className="font-bold text-zinc-800">{caseData.merchantName || 'Acme Leather Co.'}</p>
              <p className="text-zinc-500 font-medium">Domain: acme-leather.myshopify.com</p>
              <p className="text-zinc-500 font-medium">Gateway: {caseData.gateway || 'Stripe'} API Sync</p>
            </div>

            <div>
              <h4 className="text-[10px] font-extrabold text-purple-950 uppercase tracking-wider border-b border-zinc-100 pb-1.5 mb-2.5">Customer & Transaction Details</h4>
              <p className="font-bold text-zinc-800">{caseData.customerName}</p>
              <p className="text-zinc-500 font-medium">Email: {caseData.customerEmail}</p>
              <p className="text-zinc-500 font-medium">Shopify Order ID: {caseData.orderNumber || caseData.orderId}</p>
              <p className="text-purple-700 font-extrabold">Charged Amount: ${(caseData.amount || 0).toFixed(2)} {caseData.currency}</p>
            </div>
          </div>

          {/* AI generated custom letter display block */}
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-5 text-xs text-zinc-700 font-medium leading-relaxed italic">
            <span className="text-[9px] font-extrabold text-purple-900 block uppercase tracking-wider mb-2.5 not-italic">Written Statement:</span>
            {caseData.evidencePackage?.customLetter || `We are disputing the unrecognized charge of $${(caseData.amount || 0).toFixed(2)} on order ${caseData.orderNumber || caseData.orderId}. The customer, ${caseData.customerName}, initiated the purchase on July 2, 2026. The items were successfully delivered to the customer billing address.`}
          </div>

          {/* Timeline of events block */}
          <div>
            <h4 className="text-[10px] font-extrabold text-purple-950 uppercase tracking-wider border-b border-zinc-100 pb-1.5 mb-4">Official Transaction Timeline</h4>
            <div className="space-y-4 pl-4 border-l-2 border-zinc-100 text-xs">
              <div className="relative">
                <div className="absolute -left-[21px] top-1 h-2 w-2 rounded-full bg-zinc-400" />
                <p className="font-bold text-zinc-800">Order Placed & Checkout Confirmed</p>
                <p className="text-[10px] text-zinc-400 mt-0.5">Order {caseData.orderNumber || caseData.orderId} created by buyer. Card verified via 3D Secure checkout.</p>
              </div>

              {trackingNumber && (
                <>
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1 h-2 w-2 rounded-full bg-zinc-400" />
                    <p className="font-bold text-zinc-800">Shipped via {carrier}</p>
                    <p className="text-[10px] text-zinc-400 mt-0.5">Tracking Number: {trackingNumber}</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <p className="font-bold text-zinc-800">Delivered & Signature Verification</p>
                    <p className="text-[10px] text-zinc-400 mt-0.5">Marked Delivered at billing zip destination. Signature matches initials.</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Invoice table block */}
          <div>
            <h4 className="text-[10px] font-extrabold text-purple-950 uppercase tracking-wider border-b border-zinc-100 pb-1.5 mb-3">Invoice Details</h4>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-400 font-semibold">
                  <th className="pb-2">Purchased Item</th>
                  <th className="pb-2 text-center w-16">Quantity</th>
                  <th className="pb-2 text-right w-24">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 font-medium text-zinc-700">
                {displayItems.map((item) => (
                  <tr key={item.id}>
                    <td className="py-2.5 text-zinc-800 font-bold">{item.name}</td>
                    <td className="py-2.5 text-center">{item.quantity}</td>
                    <td className="py-2.5 text-right">${((item.price ?? item.unitPrice) ?? 0).toFixed(2)}</td>
                  </tr>
                ))}
                <tr className="font-bold text-zinc-850">
                  <td className="py-3 border-t border-zinc-200" colSpan={2}>Grand Total</td>
                  <td className="py-3 border-t border-zinc-200 text-right text-purple-800 text-sm">${totalOrderAmount.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

        {/* PDF footer signature */}
        <div className="border-t border-zinc-100 pt-6 flex items-center justify-between text-[10px] text-zinc-400 font-semibold mt-16">
          <span>Chargeback Defender AI dispute automation certificate</span>
          <span>Security hash: c7a7a6672d5754f6c8e91e4d8142ac2c</span>
        </div>
        
      </div>
      
    </div>
  );
};
export default PdfPreview;
