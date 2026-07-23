import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, Check, AlertTriangle, ShieldCheck, Mail, 
  Trash2, Sparkles, AlertOctagon, HelpCircle 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../hooks/useToast';

export const Notifications: React.FC = () => {
  const { 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead 
  } = useApp();
  
  const { toast } = useToast(); // Correct hook usage
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const handleMarkAll = async () => {
    await markAllNotificationsRead();
    toast('All notifications marked as read.', 'success');
  };

  const handleMarkSingle = async (id: string) => {
    await markNotificationRead(id);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'new_chargeback':
        return <ShieldCheck className="h-4.5 w-4.5 text-purple-400" />;
      case 'evidence_ready':
        return <Sparkles className="h-4.5 w-4.5 text-emerald-400" />;
      case 'deadline_warning':
        return <AlertTriangle className="h-4.5 w-4.5 text-rose-400" />;
      case 'team_mention':
        return <Mail className="h-4.5 w-4.5 text-blue-400" />;
      default:
        return <AlertOctagon className="h-4.5 w-4.5 text-amber-500" />;
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.isRead;
    return true;
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Notifications</h1>
          <p className="text-xs text-gray-500 font-semibold mt-1">Manage workspace dispute warnings, platform sync updates, and mentions</p>
        </div>
        
        {notifications.some(n => !n.isRead) && (
          <Button variant="outline" size="sm" onClick={handleMarkAll} leftIcon={<Check className="h-4 w-4" />}>
            Mark all as read
          </Button>
        )}
      </div>

      {/* Filter tabs header */}
      <div className="flex border-b border-white/5 gap-6">
        <button
          onClick={() => setFilter('all')}
          className={`pb-3 text-xs font-bold transition-all relative cursor-pointer ${
            filter === 'all' ? 'text-purple-400' : 'text-gray-500 hover:text-gray-350'
          }`}
        >
          All Notifications ({notifications.length})
          {filter === 'all' && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500" />}
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`pb-3 text-xs font-bold transition-all relative cursor-pointer ${
            filter === 'unread' ? 'text-purple-400' : 'text-gray-500 hover:text-gray-350'
          }`}
        >
          Unread ({notifications.filter(n => !n.isRead).length})
          {filter === 'unread' && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500" />}
        </button>
      </div>

      {/* Feed list */}
      {filteredNotifications.length === 0 ? (
        <div className="text-center py-16 border border-white/5 rounded-2xl bg-[#0d0d12]/10 space-y-3.5">
          <Bell className="h-8 w-8 text-gray-600 mx-auto" />
          <h3 className="text-sm font-bold text-gray-300">Clean inbox</h3>
          <p className="text-xs text-gray-500 font-semibold max-w-xs mx-auto">No notifications currently matches this filter checklist.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                handleMarkSingle(n.id);
                if (n.link) navigate(n.link);
              }}
              className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                n.isRead 
                  ? 'border-white/5 bg-[#0d0d12]/20 hover:bg-[#0d0d12]/30' 
                  : 'border-purple-500/20 bg-purple-950/5 hover:bg-purple-950/10'
              }`}
            >
              {/* Icon */}
              <div className={`p-2 rounded-xl bg-white/3 border border-white/5 shrink-0 mt-0.5`}>
                {getIcon(n.type)}
              </div>

              {/* Body */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className={`text-xs font-bold ${n.isRead ? 'text-gray-300' : 'text-purple-200'}`}>
                    {n.title}
                  </p>
                  {!n.isRead && (
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                  )}
                  <span className="text-[10px] text-gray-600 font-semibold ml-auto">
                    {new Date(n.date || n.createdAt || '').toLocaleString()}
                  </span>
                </div>
                
                <p className="text-xs text-gray-500 font-semibold mt-1.5 leading-relaxed">
                  {n.message}
                </p>
              </div>

              {/* Actions */}
              {!n.isRead && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMarkSingle(n.id);
                    toast('Notification marked as read.', 'success');
                  }}
                  className="p-1 text-gray-500 hover:text-gray-300 hover:bg-white/5 rounded-lg shrink-0 cursor-pointer"
                  title="Mark as read"
                >
                  <Check className="h-4.5 w-4.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
export default Notifications;
