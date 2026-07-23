import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Sparkles, ArrowLeft, CheckCircle2, AlertTriangle, FileText, 
  RefreshCw, Check, Save, Download, Eye, ExternalLink, Loader2 
} from 'lucide-react';
import { chargebackService } from '../../services/api';
import { Chargeback } from '../../types';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/Input';
import { FileUploader } from '../../components/ui/FileUploader';
import { useToast } from '../../hooks/useToast';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const AIEvidenceWorkspace: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(true);
  const [cases, setCases] = useState<Chargeback[]>([]);
  const [caseData, setCaseData] = useState<Chargeback | null>(null);
  
  // Workspace Form States
  const [invoiceMatched, setInvoiceMatched] = useState(false);
  const [trackingActive, setTrackingActive] = useState(false);
  const [customerReplied, setCustomerReplied] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [customLetter, setCustomLetter] = useState('');
  const [refundPolicy, setRefundPolicy] = useState('All orders are subject to our 14-day return window. Items must be returned unworn and in original condition.');
  
  // Attachments
  const [emailFileName, setEmailFileName] = useState('');
  const [deliveryFileName, setDeliveryFileName] = useState('');

  // Action status loader states
  const [saving, setSaving] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadWorkspaceData = async () => {
      try {
        const list = await chargebackService.getAll();
        setCases(list);
        
        // If an ID is provided, load it; else default to the first active case
        const activeId = id || list[0]?.id;
        if (activeId) {
          const cb = await chargebackService.getById(activeId);
          if (cb) {
            setCaseData(cb);
            setInvoiceMatched(cb.evidencePackage?.checklist?.invoiceMatched || false);
            setTrackingActive(cb.evidencePackage?.checklist?.trackingActive || false);
            setCustomerReplied(cb.evidencePackage?.checklist?.customerReplied || false);
            setTermsAccepted(cb.evidencePackage?.checklist?.termsAccepted || false);
            setCustomLetter(cb.evidencePackage?.customLetter || '');
            if (cb.evidencePackage?.customerEmailThreadUrl) setEmailFileName(cb.evidencePackage.customerEmailThreadUrl);
            if (cb.evidencePackage?.deliveryConfirmationUrl) setDeliveryFileName(cb.evidencePackage.deliveryConfirmationUrl);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadWorkspaceData();
  }, [id]);

  // Handle case switcher
  const handleCaseChange = (caseId: string) => {
    navigate(`/evidence/${caseId}`);
  };

  const handleRegenerateLetter = () => {
    if (!caseData) return;
    setRegenerating(true);
    setTimeout(() => {
      setRegenerating(false);
      const generated = `We are disputing the ${caseData.reason.toLowerCase()} transaction on order ${caseData.orderNumber || caseData.orderId} for customer ${caseData.customerName}.
The order details align with payment credentials. Shipping tracking logs show the items were delivered to zip code matching credit billing credentials. Additionally, customer communications indicate complete delivery confirmation. All policies were fully acknowledged at purchase checkout.`;
      setCustomLetter(generated);
      toast('AI regenerated a new dispute letter draft.', 'success');
    }, 1200);
  };

  const handleSaveDraft = async () => {
    if (!caseData) return;
    setSaving(true);
    try {
      const updated = await chargebackService.saveEvidence(caseData.id, {
        customLetter,
        customerEmailThreadUrl: emailFileName,
        deliveryConfirmationUrl: deliveryFileName,
        checklist: {
          invoiceMatched,
          trackingActive,
          customerReplied,
          termsAccepted
        }
      });
      setCaseData(updated);
      toast('Dispute evidence draft saved successfully.', 'success');
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleFileDispute = async () => {
    if (!caseData) return;
    setSubmitting(true);
    try {
      // First save progress
      await chargebackService.saveEvidence(caseData.id, {
        customLetter,
        customerEmailThreadUrl: emailFileName,
        deliveryConfirmationUrl: deliveryFileName,
        checklist: {
          invoiceMatched,
          trackingActive,
          customerReplied,
          termsAccepted
        }
      });
      // Submit
      const updated = await chargebackService.updateStatus(caseData.id, 'processing');
      setCaseData(updated);
      toast('AI package successfully compiled and filed with processor.', 'success');
      navigate(`/chargebacks/${caseData.id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSkeleton variant="details" />;
  }

  if (!caseData) {
    return (
      <div className="text-center py-16 border border-white/5 rounded-2xl bg-[#0d0d12]/10 space-y-4">
        <AlertTriangle className="h-8 w-8 text-rose-400 mx-auto" />
        <h3 className="text-sm font-bold text-gray-300">No active cases to dispute</h3>
        <p className="text-xs text-gray-500 font-semibold max-w-xs mx-auto">Please add a dispute case or import Shopify transaction details.</p>
      </div>
    );
  }

  // Calculate dynamic confidence score preview based on options
  const calculatePreviewConfidence = () => {
    let checksCount = 0;
    if (invoiceMatched) checksCount++;
    if (trackingActive) checksCount++;
    if (customerReplied) checksCount++;
    if (termsAccepted) checksCount++;
    
    let base = 50 + (checksCount * 10);
    if (emailFileName) base += 5;
    if (deliveryFileName) base += 5;
    return Math.min(base, 98);
  };

  const currentConfidence = calculatePreviewConfidence();

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/chargebacks"
            className="p-2 border border-white/5 bg-[#0d0d12]/40 rounded-xl hover:bg-white/5 transition-colors text-gray-400 hover:text-gray-200"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </Link>
          <div>
            <h1 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-400" /> AI Evidence Workspace
            </h1>
            <p className="text-xs text-gray-500 font-semibold mt-1">Compile evidence attachments and draft bank dispute sheets</p>
          </div>
        </div>
        
        {/* Case Selector Dropdown */}
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-bold text-gray-500 uppercase shrink-0">Switch Case</span>
          <select
            value={caseData.id}
            onChange={(e) => handleCaseChange(e.target.value)}
            className="bg-[#0d0d12]/80 border border-white/5 hover:border-white/10 rounded-xl px-3.5 py-2 text-xs font-bold text-gray-300 focus:outline-none cursor-pointer"
          >
            {cases.map((cb) => (
              <option key={cb.id} value={cb.id}>
                Case {cb.id.toUpperCase()} (${(cb.amount || 0).toFixed(0)} - {cb.customerName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid Workspace layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column Workspace options (checklists and uploader) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Progress Tracker bar */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
            <div className="flex justify-between items-center text-xs mb-3 font-semibold">
              <span className="text-gray-300">Evidence Completeness Score</span>
              <span className="text-purple-400 font-bold">{caseData.evidenceProgress || 0}% Complete</span>
            </div>
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-300"
                style={{ width: `${caseData.evidenceProgress || 0}%` }}
              />
            </div>
          </div>

          {/* Checklist Form Card */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-gray-200">Dispute Checklist</h3>
            
            <div className="space-y-3.5">
              {/* Check 1 */}
              <button
                onClick={() => setInvoiceMatched(!invoiceMatched)}
                className="w-full flex items-start gap-3 p-3.5 rounded-xl border border-white/3 bg-white/1 hover:bg-white/2 hover:border-white/5 transition-all text-left cursor-pointer"
              >
                <div className={`mt-0.5 h-4 w-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                  invoiceMatched ? 'bg-purple-600 border-purple-500 text-white' : 'border-white/10 bg-transparent'
                }`}>
                  {invoiceMatched && <Check className="h-3 w-3" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-200">Shopify Invoice data matches processor logs</p>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5 leading-normal">
                    AI scanned the checkout invoice billing location zip code and matched it with the transaction credit credentials.
                  </p>
                </div>
              </button>

              {/* Check 2 */}
              <button
                onClick={() => setTrackingActive(!trackingActive)}
                className="w-full flex items-start gap-3 p-3.5 rounded-xl border border-white/3 bg-white/1 hover:bg-white/2 hover:border-white/5 transition-all text-left cursor-pointer"
              >
                <div className={`mt-0.5 h-4 w-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                  trackingActive ? 'bg-purple-600 border-purple-500 text-white' : 'border-white/10 bg-transparent'
                }`}>
                  {trackingActive && <Check className="h-3 w-3" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-200">UPS/FedEx Delivered confirmation retrieved</p>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5 leading-normal">
                    Verify carrier logs show delivery scan in the customer city and capture signature receipt matches.
                  </p>
                </div>
              </button>

              {/* Check 3 */}
              <button
                onClick={() => setCustomerReplied(!customerReplied)}
                className="w-full flex items-start gap-3 p-3.5 rounded-xl border border-white/3 bg-white/1 hover:bg-white/2 hover:border-white/5 transition-all text-left cursor-pointer"
              >
                <div className={`mt-0.5 h-4 w-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                  customerReplied ? 'bg-purple-600 border-purple-500 text-white' : 'border-white/10 bg-transparent'
                }`}>
                  {customerReplied && <Check className="h-3 w-3" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-200">Customer communication verifies satisfaction</p>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5 leading-normal">
                    Includes support inbox scans or chats where customer acknowledges receipt or likes products.
                  </p>
                </div>
              </button>

              {/* Check 4 */}
              <button
                onClick={() => setTermsAccepted(!termsAccepted)}
                className="w-full flex items-start gap-3 p-3.5 rounded-xl border border-white/3 bg-white/1 hover:bg-white/2 hover:border-white/5 transition-all text-left cursor-pointer"
              >
                <div className={`mt-0.5 h-4 w-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                  termsAccepted ? 'bg-purple-600 border-purple-500 text-white' : 'border-white/10 bg-transparent'
                }`}>
                  {termsAccepted && <Check className="h-3 w-3" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-200">Refund and charge checkout terms accepted</p>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5 leading-normal">
                    Customer checked the mandatory return policies checkbox agreement before checkout completion.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Evidence Attachments Uploader section */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 space-y-5">
            <h3 className="text-xs font-bold text-gray-200">Evidence Uploads</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FileUploader
                label="Carrier proof of delivery (PDF/PNG)"
                onFileSelect={(fn) => setDeliveryFileName(fn)}
                acceptedTypes=".pdf,.png,.jpg"
              />
              <FileUploader
                label="Customer email correspondence threads (PDF)"
                onFileSelect={(fn) => setEmailFileName(fn)}
                acceptedTypes=".pdf"
              />
            </div>

            <Textarea
              label="Standard Store Refund policy terms"
              value={refundPolicy}
              onChange={(e) => setRefundPolicy(e.target.value)}
              placeholder="Paste refund rules..."
            />
          </div>

        </div>

        {/* Right Column (dispute letter draft and win score) */}
        <div className="space-y-6">
          
          {/* Win Confidence Rating Card */}
          <div className="border border-purple-500/25 bg-gradient-to-b from-purple-950/15 to-indigo-950/15 rounded-2xl p-5 text-center">
            <span className="text-[10px] font-extrabold text-purple-400 uppercase tracking-widest block mb-1">Win Probability</span>
            <div className="flex items-baseline justify-center gap-1 my-3">
              <span className="text-4xl font-extrabold text-white">{currentConfidence}%</span>
              <span className="text-xs text-emerald-400 font-bold flex items-center">
                <CheckCircle2 className="h-3.5 w-3.5 mr-0.5 inline" /> Strong case
              </span>
            </div>
            
            <p className="text-[11px] text-gray-400 leading-relaxed font-semibold mt-1">
              Adding verified UPS delivery receipts and email verification threads boosts success rate to its maximum.
            </p>
          </div>

          {/* Dispute letter editing editor */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5 flex flex-col min-h-[300px]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-gray-200 flex items-center gap-2">
                <FileText className="h-4.5 w-4.5 text-gray-500" /> Dispute Appeal Letter
              </h3>
              <button
                onClick={handleRegenerateLetter}
                disabled={regenerating}
                className="text-[10px] font-extrabold text-purple-400 hover:text-purple-300 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {regenerating ? (
                  <Loader2 className="h-3 w-3 animate-spin text-purple-400" />
                ) : (
                  <RefreshCw className="h-3 w-3" />
                )}
                Regenerate AI
              </button>
            </div>

            <textarea
              className="flex-1 bg-[#07070a] border border-white/5 hover:border-white/10 focus:border-purple-500/30 rounded-xl p-3.5 text-xs text-gray-300 font-semibold font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-purple-500/10 min-h-[180px] resize-y"
              value={customLetter}
              onChange={(e) => setCustomLetter(e.target.value)}
              placeholder="Your custom appeal letter goes here..."
            />
          </div>

        </div>

      </div>

      {/* Footer action keys */}
      <div className="border-t border-white/5 pt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => navigate(`/evidence/${caseData.id}/preview`)}
            leftIcon={<Eye className="h-4 w-4" />}
          >
            Preview Dispute PDF
          </Button>
        </div>

        <div className="flex gap-3">
          <Button
            variant="secondary"
            onClick={handleSaveDraft}
            isLoading={saving}
            leftIcon={<Save className="h-4 w-4" />}
          >
            Save Progress Draft
          </Button>
          <Button
            variant="primary"
            onClick={handleFileDispute}
            isLoading={submitting}
            leftIcon={<Check className="h-4 w-4" />}
          >
            Submit & File Dispute
          </Button>
        </div>
      </div>
      
    </div>
  );
};
export default AIEvidenceWorkspace;
