import React, { useState, useEffect } from 'react';
import { 
  User, Settings as SettingsIcon, ShieldCheck, Key, 
  Users, BookOpen, Copy, Plus, Trash2, Check 
} from 'lucide-react';
import { settingsService } from '../../services/api';
import { AuditLog } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../hooks/useToast';
import { useApp } from '../../context/AppContext';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';

export const Settings: React.FC = () => {
  const { currentUser } = useApp();
  const { toast } = useToast(); // Correct hook usage
  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'api' | 'team' | 'audit'>('profile');
  
  // States
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [apiKey, setApiKey] = useState('cd_live_948f21bc90a823c72b4f91d84xF9');
  const [showKey, setShowKey] = useState(false);

  // Profile Form States
  const [name, setName] = useState(currentUser?.name || 'Alexander Hamilton');
  const [email, setEmail] = useState(currentUser?.email || 'alex@defender.ai');

  // Team list
  const [team, setTeam] = useState([
    { name: 'Alexander Hamilton', email: 'alex@defender.ai', role: 'Owner' },
    { name: 'Sarah Jenkins', email: 'sarah@defender.ai', role: 'Admin' },
    { name: 'James Madison', email: 'james@defender.ai', role: 'Member' }
  ]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('member');

  const loadLogs = async () => {
    setLoadingLogs(true);
    try {
      const data = await settingsService.getAuditLogs();
      setAuditLogs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingLogs(false);
    }
  };

  useEffect(() => {
    if (activeSubTab === 'audit') {
      loadLogs();
    }
  }, [activeSubTab]);

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    toast('API Key copied to clipboard.', 'success');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast('Profile details updated successfully.', 'success');
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    setTeam(prev => [...prev, { name: inviteEmail.split('@')[0], email: inviteEmail, role: inviteRole.toUpperCase() }]);
    setInviteEmail('');
    toast(`Invitation sent to ${inviteEmail}.`, 'success');
  };

  const handleClearLogs = async () => {
    await settingsService.clearAuditLogs();
    setAuditLogs([]);
    toast('Audit log feed cleared.', 'info');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-200">
      
      {/* Title */}
      <div>
        <h1 className="text-xl font-extrabold text-white tracking-tight">Workspace Settings</h1>
        <p className="text-xs text-gray-500 font-semibold mt-1">Configure profile notifications, generate developer secret keys, and manage team members</p>
      </div>

      {/* Sub navigation Tabs */}
      <div className="flex border-b border-white/5 gap-6">
        <button
          onClick={() => setActiveSubTab('profile')}
          className={`pb-3 text-xs font-bold transition-all relative cursor-pointer ${
            activeSubTab === 'profile' ? 'text-purple-400' : 'text-gray-500 hover:text-gray-355'
          }`}
        >
          Profile Details
          {activeSubTab === 'profile' && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500" />}
        </button>
        <button
          onClick={() => setActiveSubTab('api')}
          className={`pb-3 text-xs font-bold transition-all relative cursor-pointer ${
            activeSubTab === 'api' ? 'text-purple-400' : 'text-gray-500 hover:text-gray-355'
          }`}
        >
          API Secrets
          {activeSubTab === 'api' && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500" />}
        </button>
        <button
          onClick={() => setActiveSubTab('team')}
          className={`pb-3 text-xs font-bold transition-all relative cursor-pointer ${
            activeSubTab === 'team' ? 'text-purple-400' : 'text-gray-500 hover:text-gray-355'
          }`}
        >
          Team Management
          {activeSubTab === 'team' && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500" />}
        </button>
        <button
          onClick={() => setActiveSubTab('audit')}
          className={`pb-3 text-xs font-bold transition-all relative cursor-pointer ${
            activeSubTab === 'audit' ? 'text-purple-400' : 'text-gray-500 hover:text-gray-355'
          }`}
        >
          System Audit Logs
          {activeSubTab === 'audit' && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500" />}
        </button>
      </div>

      {/* Tab Panels */}
      <div className="bg-[#0d0d12]/20 border border-white/5 p-6 rounded-2xl">
        
        {/* Profile Details Panel */}
        {activeSubTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="space-y-5 max-w-md animate-in fade-in duration-150">
            <h3 className="text-xs font-bold text-gray-200">Account Credentials</h3>
            
            <div className="space-y-1.5 text-xs font-semibold text-gray-450">
              <label className="block text-gray-500">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#07070a] border border-white/5 hover:border-white/10 focus:border-purple-500/30 rounded-xl px-3.5 py-2 text-gray-300 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 text-xs font-semibold text-gray-450">
              <label className="block text-gray-500">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#07070a] border border-white/5 hover:border-white/10 focus:border-purple-500/30 rounded-xl px-3.5 py-2 text-gray-300 focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="sm">
              Save Account Changes
            </Button>
          </form>
        )}

        {/* API Secrets Panel */}
        {activeSubTab === 'api' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div>
              <h3 className="text-xs font-bold text-gray-200 mb-1.5">Developer Secrets</h3>
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Use our HTTP endpoint callbacks to sync won chargeback alerts directly into your ERP systems.
              </p>
            </div>

            <div className="flex items-center gap-3 p-3.5 bg-[#07070a] border border-white/5 rounded-xl">
              <div className="p-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg shrink-0">
                <Key className="h-4.5 w-4.5" />
              </div>
              <div className="flex-1 min-w-0 font-mono text-xs">
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider font-sans mb-1">Production Secret Key</p>
                <p className="text-gray-200 truncate select-all">{showKey ? apiKey : '••••••••••••••••••••••••••••••••••••4xF9'}</p>
              </div>

              <div className="shrink-0 flex gap-2 pl-2">
                <Button variant="secondary" size="sm" onClick={() => setShowKey(!showKey)}>
                  {showKey ? 'Hide' : 'Reveal'}
                </Button>
                <Button variant="secondary" size="sm" onClick={handleCopyKey}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Team Management Panel */}
        {activeSubTab === 'team' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            {/* Invite Form */}
            <form onSubmit={handleInvite} className="flex flex-wrap items-end gap-4 bg-[#07070a] p-4 border border-white/5 rounded-xl max-w-2xl">
              <div className="flex-1 min-w-[200px] space-y-1.5 text-xs font-semibold text-gray-400">
                <label className="block text-gray-500">Invite member email</label>
                <input
                  type="email"
                  placeholder="collaborator@company.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full bg-[#0d0d12]/80 border border-white/5 hover:border-white/10 focus:border-purple-500/30 rounded-xl px-3.5 py-1.5 text-gray-300 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 text-xs font-semibold text-gray-400">
                <label className="block text-gray-500">Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="bg-[#0d0d12]/80 border border-white/5 text-gray-300 text-xs font-semibold rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="member">Member</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <Button type="submit" variant="primary" size="sm" className="shrink-0">
                Invite collaborator
              </Button>
            </form>

            {/* List */}
            <div className="space-y-3 max-w-2xl">
              <h4 className="text-xs font-bold text-gray-200">Active Members ({team.length})</h4>
              <div className="divide-y divide-white/5 border border-white/5 rounded-xl overflow-hidden bg-[#07070a]/50 text-xs font-semibold">
                {team.map((member) => (
                  <div key={member.email} className="flex justify-between items-center p-3.5">
                    <div>
                      <p className="font-bold text-gray-200">{member.name}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{member.email}</p>
                    </div>
                    <Badge variant={member.role === 'Owner' || member.role === 'ADMIN' ? 'purple' : 'neutral'}>
                      {member.role}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* System Audit Logs Panel */}
        {activeSubTab === 'audit' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="flex justify-between items-center mb-1">
              <div>
                <h3 className="text-xs font-bold text-gray-200 mb-1">Workspace Security Logs</h3>
                <p className="text-[10px] text-gray-500 font-semibold">Tracking connected interfaces and evidence generation dates</p>
              </div>

              {auditLogs.length > 0 && (
                <Button variant="outline" size="sm" onClick={handleClearLogs} leftIcon={<Trash2 className="h-4 w-4" />}>
                  Clear logs
                </Button>
              )}
            </div>

            {loadingLogs ? (
              <LoadingSkeleton variant="table" rows={3} />
            ) : auditLogs.length === 0 ? (
              <p className="text-[11px] text-gray-500 text-center py-8 font-semibold">Security logs are completely clean.</p>
            ) : (
              <div className="overflow-x-auto text-[11px] font-semibold text-gray-400">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/5 text-gray-500 pb-2">
                      <th className="pb-2">Trigger Action</th>
                      <th className="pb-2">User Details</th>
                      <th className="pb-2">Terminal IP</th>
                      <th className="pb-2 text-right">Activity Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/3 text-gray-300">
                    {auditLogs.map((log) => (
                      <tr key={log.id}>
                        <td className="py-2.5">
                          <p className="font-bold text-gray-200">{log.action.replace('_', ' ').toUpperCase()}</p>
                          <p className="text-[10px] text-gray-500 font-semibold mt-0.5 leading-normal max-w-sm">{log.details}</p>
                        </td>
                        <td className="py-2.5 text-gray-450">{log.userName}</td>
                        <td className="py-2.5 text-gray-500">{log.ipAddress}</td>
                        <td className="py-2.5 text-right text-gray-500">
                          {new Date(log.date).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
};
export default Settings;
