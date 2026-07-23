import React, { useState } from 'react';
import { 
  BookOpen, Video, HelpCircle, FileText, Send, 
  MapPin, CheckCircle, ShieldQuestion, Construction, ExternalLink 
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Input';
import { useToast } from '../../hooks/useToast';

export const HelpCenter: React.FC = () => {
  const { toast } = useToast(); // Correct hook usage
  const [loading, setLoading] = useState(false);
  
  // Ticket fields
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('bug');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) {
      toast('Please fill out all support ticket fields.', 'warning');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubject('');
      setMessage('');
      toast('Support ticket successfully logged. Our SLA response time is 2 hours.', 'success');
    }, 1200);
  };

  const docs = [
    { title: 'Connecting Shopify Store Sync API keys', readTime: '3 min read' },
    { title: 'Optimizing dispute appeal letters for Stripe Radar rules', readTime: '5 min read' },
    { title: 'Syncing UPS & FedEx adult signature proofs automatically', readTime: '4 min read' },
    { title: 'Chargeback reason codes cheat-sheet (UA02 vs F01)', readTime: '8 min read' }
  ];

  const videos = [
    { title: 'Workspace Onboarding Walkthrough', duration: '4:15 min' },
    { title: 'Filing your first custom Stripe dispute appeal', duration: '2:30 min' },
    { title: 'How to automate evidence with Autopilot rules', duration: '3:05 min' }
  ];

  const roadmapItems = [
    { name: 'WooCommerce API dispute integration sync', status: 'completed' },
    { name: 'DHL Express international signature parsing algorithms', status: 'completed' },
    { name: 'AI auto-fax dispute filing for traditional processors', status: 'in-progress' },
    { name: 'Predictive fraud radar checkouts widget blocker', status: 'planned' }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-200">
      
      {/* Title */}
      <div>
        <h1 className="text-xl font-extrabold text-white tracking-tight">Help & Support</h1>
        <p className="text-xs text-gray-500 font-semibold mt-1">Search document guides, inspect video walkthroughs, or log support tickets</p>
      </div>

      {/* Grid: Docs & Videos (left) and Support ticket form (right) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Column (Guides and video guides lists) */}
        <div className="space-y-6">
          {/* Docs */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
            <h3 className="text-xs font-bold text-gray-200 mb-4 flex items-center gap-2">
              <BookOpen className="h-4.5 w-4.5 text-purple-400" /> Knowledge Base Guides
            </h3>
            
            <div className="space-y-2.5">
              {docs.map((doc, idx) => (
                <a
                  key={idx}
                  href="#"
                  onClick={(e) => { e.preventDefault(); toast(`Navigating to ${doc.title} doc page.`, 'info'); }}
                  className="flex items-center justify-between p-3 bg-white/2 border border-white/3 hover:bg-white/3 hover:border-white/5 rounded-xl text-xs font-bold text-gray-300 hover:text-gray-100 transition-colors"
                >
                  <span className="truncate pr-4">{doc.title}</span>
                  <span className="text-[9px] font-bold text-gray-550 shrink-0 uppercase">{doc.readTime}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Videos */}
          <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
            <h3 className="text-xs font-bold text-gray-200 mb-4 flex items-center gap-2">
              <Video className="h-4.5 w-4.5 text-purple-400" /> Quick Video Guides
            </h3>
            
            <div className="space-y-2.5">
              {videos.map((vid, idx) => (
                <a
                  key={idx}
                  href="#"
                  onClick={(e) => { e.preventDefault(); toast(`Playing tutorial video: ${vid.title}.`, 'info'); }}
                  className="flex items-center justify-between p-3 bg-white/2 border border-white/3 hover:bg-white/3 hover:border-white/5 rounded-xl text-xs font-bold text-gray-300 hover:text-gray-100 transition-colors"
                >
                  <span className="truncate pr-4 flex items-center gap-2">
                    <Video className="h-3.5 w-3.5 text-purple-500 shrink-0" /> {vid.title}
                  </span>
                  <span className="text-[9px] font-bold text-gray-550 shrink-0 uppercase">{vid.duration}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Support ticket log form) */}
        <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
          <h3 className="text-xs font-bold text-gray-200 mb-4 flex items-center gap-2">
            <HelpCircle className="h-4.5 w-4.5 text-purple-400" /> Contact Support Team
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Subject / Topic"
              type="text"
              placeholder="e.g. Stripe sync timing"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />

            <Select
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={[
                { value: 'billing', label: 'Billing / Subscription' },
                { value: 'bug', label: 'Bug Report / Error' },
                { value: 'general', label: 'General Question' }
              ]}
            />

            <Textarea
              label="Details / Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Please describe your question or issue in detail..."
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full text-xs"
              isLoading={loading}
              rightIcon={<Send className="h-4 w-4" />}
            >
              Submit Support ticket
            </Button>
          </form>
        </div>

      </div>

      {/* Feature Roadmap checklist */}
      <div className="border border-white/5 bg-[#0d0d12]/45 rounded-2xl p-5">
        <h3 className="text-xs font-bold text-gray-200 mb-4 flex items-center gap-2">
          <Construction className="h-4.5 w-4.5 text-purple-400" /> Feature Release Roadmap
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {roadmapItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3 bg-white/2 border border-white/3 rounded-xl text-xs font-semibold text-gray-300">
              <span className={`shrink-0 h-4.5 w-4.5 rounded-full border flex items-center justify-center ${
                item.status === 'completed' 
                  ? 'bg-purple-600/10 border-purple-500/30 text-purple-400' 
                  : 'bg-zinc-950/20 border-white/5 text-gray-500'
              }`}>
                {item.status === 'completed' ? '✓' : idx + 1}
              </span>
              
              <div className="flex-1 min-w-0">
                <p className="truncate">{item.name}</p>
                <span className={`text-[8px] font-extrabold uppercase mt-0.5 block ${
                  item.status === 'completed' ? 'text-purple-400' : item.status === 'in-progress' ? 'text-amber-400' : 'text-gray-500'
                }`}>
                  {item.status.replace('-', ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
export default HelpCenter;
