import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, ArrowRight, Zap, CheckCircle2, ChevronRight, Play, 
  HelpCircle, MessageSquare, ExternalLink, Activity, Sparkles, AlertOctagon, Mail, FileText
} from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'evidence' | 'timeline' | 'letter'>('evidence');

  const faqs = [
    {
      q: "How does Chargeback Defender AI collect evidence?",
      a: "By integrating directly with your store (Shopify, WooCommerce) and shipping carriers (UPS, FedEx, DHL) as well as support mailboxes (Gmail, Zendesk), our AI fetches transaction histories, proofs of delivery, signature logs, and customer support threads to build a complete case package."
    },
    {
      q: "What is the average win rate improvement?",
      a: "Our merchants experience an average win rate of 78.4%, compared to the industry baseline of 22%. AI ensures evidence matches the exact bank reason codes, removing filing syntax errors."
    },
    {
      q: "Does this require manual filing in Stripe or PayPal?",
      a: "No. If you connect our Stripe or PayPal integrations, Defender AI can automatically sync evidence packages and submit disputes directly through the gatekeeper API, saving hours of manual uploads."
    },
    {
      q: "Can I review the evidence before it is submitted?",
      a: "Absolutely. You can choose between Fully Automated submission (recommended for Scale users) or Manual Approval where each PDF package is queued in Draft mode for your review."
    }
  ];

  return (
    <div className="bg-[#030303] text-gray-100 overflow-x-hidden min-h-screen selection:bg-purple-500/20 selection:text-purple-300">
      
      {/* Sleek Floating Header */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-[#030303]/60 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 md:px-12 z-50">
        <div className="flex items-center gap-2.5">
          <div className="h-8.5 w-8.5 rounded-xl bg-purple-600/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.15)]">
            <ShieldCheck className="h-4.5 w-4.5" />
          </div>
          <span className="text-sm font-extrabold tracking-tight bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
            Chargeback Defender
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-gray-400">
          <a href="#problem" className="hover:text-gray-200 transition-colors">Problem</a>
          <a href="#product" className="hover:text-gray-200 transition-colors">Product</a>
          <a href="#pricing" className="hover:text-gray-200 transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-gray-200 transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
            Log In
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/signup')}>
            Start Free Trial
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto text-center relative">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/25 rounded-full text-[10px] font-bold text-purple-300 uppercase tracking-wider mb-6"
        >
          <Sparkles className="h-3 w-3" />
          Powered by GPT-4o Evidence Synthesis
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-[1.1] mb-6"
        >
          Dispute Stripe & PayPal <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Chargebacks Automatically</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-8 font-medium"
        >
          Automatically collect delivery proofs, custom signatures, email threads, and terms of service. Build and file winning dispute packages in minutes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button variant="primary" size="lg" onClick={() => navigate('/signup')} rightIcon={<ArrowRight className="h-4.5 w-4.5" />}>
            Start Free Trial
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/login')}>
            Book Demo
          </Button>
          <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-gray-200 transition-colors ml-2 cursor-pointer">
            <Play className="h-4 w-4 fill-current text-purple-400" /> Watch 2-Min Demo
          </button>
        </motion.div>
      </section>

      {/* Problem & Solution Cards */}
      <section id="problem" className="py-20 px-6 max-w-6xl mx-auto border-t border-white/5 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-4">
              Disputes are rigged. We even the playing field.
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
              Payment processors allow buyers to file disputes with a single click. For merchants, gathering evidence means digging through shipping carrier portals, CRM mail logs, and Shopify checkouts. It takes hours per dispute.
            </p>
            <div className="space-y-3.5">
              <div className="flex gap-3">
                <AlertOctagon className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-300 font-semibold leading-normal">
                  <span className="text-rose-400">70% lost dispute average</span> because vital evidence is left out.
                </p>
              </div>
              <div className="flex gap-3">
                <AlertOctagon className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-300 font-semibold leading-normal">
                  <span className="text-rose-400">1.5% fraud limit thresholds</span> risk Shopify account suspension.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-5 hover:border-purple-500/25 transition-all">
              <div className="h-9 w-9 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 mb-4">
                <Zap className="h-4.5 w-4.5" />
              </div>
              <h4 className="text-xs font-bold text-gray-200 mb-2">Carrier API Sync</h4>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Connect FedEx, UPS, DHL. Pull signature verification, GPS coords, parcel weight records automatically.
              </p>
            </div>

            <div className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-5 hover:border-purple-500/25 transition-all">
              <div className="h-9 w-9 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 mb-4">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <h4 className="text-xs font-bold text-gray-200 mb-2">Email parsing</h4>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Scan communications where customers verified they received products, signed terms, or requested swaps.
              </p>
            </div>

            <div className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-5 hover:border-purple-500/25 transition-all">
              <div className="h-9 w-9 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 mb-4">
                <FileText className="h-4.5 w-4.5" />
              </div>
              <h4 className="text-xs font-bold text-gray-200 mb-2">PDF Package Builder</h4>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Generate highly formatted PDFs with tracking timelines, invoice attachments, and carrier logs.
              </p>
            </div>

            <div className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-5 hover:border-purple-500/25 transition-all">
              <div className="h-9 w-9 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 mb-4">
                <ShieldCheck className="h-4.5 w-4.5" />
              </div>
              <h4 className="text-xs font-bold text-gray-200 mb-2">Autopilot Mode</h4>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Configure auto-submit options that file dispute forms directly into Stripe, BrainTree or PayPal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Product Preview */}
      <section id="product" className="py-20 px-6 max-w-5xl mx-auto border-t border-white/5 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
          Behind the magic: Evidence Engine
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm font-semibold max-w-xl mx-auto mb-12">
          Click the controls below to preview how the AI extracts data and prepares the package.
        </p>

        {/* Dashboard Mockup Frame */}
        <div className="border border-white/10 bg-[#07070a] rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden text-left max-w-4xl mx-auto">
          {/* Header bar */}
          <div className="bg-[#0b0b0f] px-5 py-3 border-b border-white/5 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="h-3 w-3 rounded-full bg-rose-500/50" />
              <div className="h-3 w-3 rounded-full bg-amber-500/50" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/50" />
            </div>
            <span className="text-[10px] font-bold text-gray-500 tracking-wider">AI WORKSPACE — CASE #CB-9024</span>
            <div className="w-16" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/5 min-h-[300px]">
            {/* Sidebar actions inside mockup */}
            <div className="p-4 space-y-2.5 bg-[#09090c]/50">
              <button
                onClick={() => setActiveTab('evidence')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'evidence' ? 'bg-purple-600/10 text-purple-300 border border-purple-500/15' : 'text-gray-500 border border-transparent'
                }`}
              >
                <Sparkles className="h-4 w-4" /> Evidence Checklist
              </button>
              <button
                onClick={() => setActiveTab('timeline')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'timeline' ? 'bg-purple-600/10 text-purple-300 border border-purple-500/15' : 'text-gray-500 border border-transparent'
                }`}
              >
                <Activity className="h-4 w-4" /> Shipping & Carrier Logs
              </button>
              <button
                onClick={() => setActiveTab('letter')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'letter' ? 'bg-purple-600/10 text-purple-300 border border-purple-500/15' : 'text-gray-500 border border-transparent'
                }`}
              >
                <FileText className="h-4 w-4" /> AI Generated Letter
              </button>
            </div>

            {/* Display panel inside mockup */}
            <div className="col-span-2 p-5 bg-[#07070a]">
              {activeTab === 'evidence' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-300">Confidence Match Score</span>
                    <span className="text-sm font-extrabold text-emerald-400">96%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-4">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" style={{ width: '96%' }} />
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex gap-2.5 text-xs text-gray-400">
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Shopify metadata matches billing address zip code.</span>
                    </div>
                    <div className="flex gap-2.5 text-xs text-gray-400">
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>UPS Tracking delivered. Signature verified matching customer initials (MA).</span>
                    </div>
                    <div className="flex gap-2.5 text-xs text-gray-400">
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Customer checked out with 3D-Secure credit validation.</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'timeline' && (
                <div className="space-y-3.5 text-xs text-gray-400 animate-in fade-in duration-200">
                  <div className="border-l border-white/10 pl-4 space-y-3">
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-purple-500" />
                      <p className="text-gray-300 font-bold">July 2 — Order Created</p>
                      <p className="text-[10px] text-gray-500">Order #1842 placed by Marcus Aurelius from NY</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-purple-500" />
                      <p className="text-gray-300 font-bold">July 3 — Shipped via UPS</p>
                      <p className="text-[10px] text-gray-500">Tracking number 1Z999AA10123456784 registered</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <p className="text-emerald-400 font-bold">July 5 — Marked Delivered</p>
                      <p className="text-[10px] text-gray-500">Delivered to NY, 12 Rome Way. Signature: M. Aurelius</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'letter' && (
                <div className="space-y-2 animate-in fade-in duration-200">
                  <div className="bg-white/3 border border-white/5 rounded-xl p-3.5 text-[10px] text-gray-400 font-mono leading-relaxed">
                    <p className="text-purple-400 font-bold mb-2">TO: STRIPE DISPUTE ACQUIRING DEPT</p>
                    <p>We are disputing the unauthorized charge on order #1842. The customer, Marcus Aurelius, made the purchase on July 2, 2026. The package was shipped via UPS tracking number 1Z999AA10123456784 and successfully delivered on July 5, 2026, with an adult signature matching the customer location...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 max-w-6xl mx-auto border-t border-white/5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-12">
          Backed by Shopify operators
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-6">
            <div className="flex gap-1 text-purple-400 text-sm mb-4">★★★★★</div>
            <p className="text-xs text-gray-400 font-medium leading-relaxed mb-4">
              "We were losing $5k/mo to fraudulent chargebacks. Since connecting Chargeback Defender, our win rate jumped to 82% and we recover that cash on autopilot."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-purple-500/10 flex items-center justify-center font-bold text-xs text-purple-300">
                TH
              </div>
              <div>
                <p className="text-xs font-bold text-gray-200">Thomas H.</p>
                <p className="text-[10px] text-gray-500 font-semibold">Founder, Leather Goods Co.</p>
              </div>
            </div>
          </div>

          <div className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-6">
            <div className="flex gap-1 text-purple-400 text-sm mb-4">★★★★★</div>
            <p className="text-xs text-gray-400 font-medium leading-relaxed mb-4">
              "Disputes are a nightmare when selling high ticket items. Having our UPS signatures and customer emails automatically compiled is a complete game changer."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-purple-500/10 flex items-center justify-center font-bold text-xs text-purple-300">
                SC
              </div>
              <div>
                <p className="text-xs font-bold text-gray-200">Sarah C.</p>
                <p className="text-[10px] text-gray-500 font-semibold">VP Operations, Vortex Tech</p>
              </div>
            </div>
          </div>

          <div className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-6">
            <div className="flex gap-1 text-purple-400 text-sm mb-4">★★★★★</div>
            <p className="text-xs text-gray-400 font-medium leading-relaxed mb-4">
              "Simple to integrate, and the automated letters look incredibly professional. The bank rules in our favor in less than half the time now."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-purple-500/10 flex items-center justify-center font-bold text-xs text-purple-300">
                DP
              </div>
              <div>
                <p className="text-xs font-bold text-gray-200">Daniel P.</p>
                <p className="text-[10px] text-gray-500 font-semibold">E-Commerce Director, Tiara Ltd</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 max-w-5xl mx-auto border-t border-white/5 text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
          Predictable flat-rate pricing
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm font-semibold max-w-md mx-auto mb-16">
          Start recovering revenue instantly. Try any plan free for 14 days.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto text-left">
          {/* Growth */}
          <div className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-6 flex flex-col hover:border-purple-500/10 transition-all">
            <span className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Growth</span>
            <h3 className="text-base font-bold text-white mb-4">For new brands</h3>
            <div className="flex items-baseline gap-1.5 mb-6">
              <span className="text-3xl font-extrabold text-white">$89</span>
              <span className="text-xs text-gray-500 font-bold">/mo</span>
            </div>
            
            <ul className="space-y-3 text-xs font-semibold text-gray-400 mb-8 flex-1">
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> 10 disputes / month</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Shopify Integration</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Carrier API Sync</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Email Evidence Parsing</li>
            </ul>

            <Button variant="outline" className="w-full" onClick={() => navigate('/signup')}>
              Start Trial
            </Button>
          </div>

          {/* Scale */}
          <div className="border border-purple-500/20 bg-gradient-to-b from-purple-950/10 to-indigo-950/10 rounded-2xl p-6 flex flex-col relative shadow-xl shadow-purple-900/5">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Most Popular
            </div>
            
            <span className="text-[10px] font-extrabold text-purple-400 uppercase tracking-widest block mb-1 mt-1">Scale</span>
            <h3 className="text-base font-bold text-white mb-4">For scale operations</h3>
            <div className="flex items-baseline gap-1.5 mb-6">
              <span className="text-3xl font-extrabold text-white">$149</span>
              <span className="text-xs text-gray-500 font-bold">/mo</span>
            </div>
            
            <ul className="space-y-3 text-xs font-semibold text-gray-300 mb-8 flex-1">
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> 50 disputes / month</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Autopilot auto-submit</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Priority API support</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Custom branding overlays</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Up to 5 seat members</li>
            </ul>

            <Button variant="primary" className="w-full" onClick={() => navigate('/signup')}>
              Start Trial
            </Button>
          </div>

          {/* Enterprise */}
          <div className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-6 flex flex-col hover:border-purple-500/10 transition-all">
            <span className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Enterprise</span>
            <h3 className="text-base font-bold text-white mb-4">High volume</h3>
            <div className="flex items-baseline gap-1.5 mb-6">
              <span className="text-3xl font-extrabold text-white">$499</span>
              <span className="text-xs text-gray-500 font-bold">/mo</span>
            </div>
            
            <ul className="space-y-3 text-xs font-semibold text-gray-400 mb-8 flex-1">
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Unlimited disputes</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Custom legal review</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Multi-store connections</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4.5 w-4.5 text-purple-400 shrink-0" /> Dedicated account manager</li>
            </ul>

            <Button variant="outline" className="w-full" onClick={() => navigate('/signup')}>
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 max-w-3xl mx-auto border-t border-white/5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="border border-white/5 bg-[#0d0d12]/20 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-xs font-bold text-gray-200 hover:text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <HelpCircle className={`h-4.5 w-4.5 text-gray-500 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-purple-400' : ''}`} />
                </button>
                
                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-gray-400 leading-relaxed font-semibold border-t border-white/3 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto border-t border-white/5 relative">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
          <div className="w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[80px]" />
        </div>
        
        <h2 className="text-3xl font-extrabold text-white mb-4">
          Take back your lost profits
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm font-semibold max-w-md mx-auto mb-8">
          Integrate Stripe and Shopify in less than 5 minutes. Set up Autopilot, and let our AI handle dispute filing while you focus on scaling.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="primary" size="lg" onClick={() => navigate('/signup')} rightIcon={<ArrowRight className="h-4.5 w-4.5" />}>
            Start Free 14-Day Trial
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/login')}>
            Book Demo Account
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#020204] py-12 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-purple-600/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <span className="text-xs font-bold text-gray-200">Chargeback Defender AI</span>
          </div>

          <div className="flex flex-wrap gap-8 text-[11px] font-semibold text-gray-500">
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400">Terms of Service</a>
            <a href="#" className="hover:text-gray-400">Status logs</a>
            <a href="#" className="hover:text-gray-400">Documentation</a>
          </div>

          <p className="text-[11px] text-gray-600 font-semibold">
            &copy; 2026 Chargeback Defender AI, Inc. All rights reserved.
          </p>
        </div>
      </footer>
      
    </div>
  );
};
export default LandingPage;
