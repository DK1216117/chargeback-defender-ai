import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Bell, LogOut, User, CreditCard, ChevronDown, Check, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ThemeToggle } from '../ui/ThemeToggle';

interface TopbarProps {
  onSearchClick: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onSearchClick }) => {
  const { 
    workspaces, 
    activeWorkspace, 
    setActiveWorkspace, 
    currentUser, 
    setCurrentUser,
    notifications
  } = useApp();
  
  const navigate = useNavigate();
  const [showWorkspaceMenu, setShowWorkspaceMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/');
  };

  const handleWorkspaceChange = (w: any) => {
    setActiveWorkspace(w);
    setShowWorkspaceMenu(false);
  };

  const activeUnreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="h-16 border-b border-white/5 bg-[#050508]/80 backdrop-blur-md flex items-center justify-between px-6 z-30 sticky top-0">
      {/* Workspace Switcher */}
      <div className="relative">
        <button
          onClick={() => {
            setShowWorkspaceMenu(!showWorkspaceMenu);
            setShowProfileMenu(false);
            setShowNotificationPanel(false);
          }}
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 text-xs font-bold text-gray-200 transition-all cursor-pointer"
        >
          <div className={`h-4.5 w-4.5 rounded ${activeWorkspace.logoColor} shrink-0`} />
          <span className="truncate max-w-[120px]">{activeWorkspace.name}</span>
          <ChevronDown className="h-3.5 w-3.5 text-gray-500" />
        </button>

        {showWorkspaceMenu && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowWorkspaceMenu(false)} />
            <div className="absolute top-10 left-0 w-52 bg-[#0d0d12]/95 border border-white/10 rounded-xl shadow-xl p-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <p className="text-[10px] font-bold text-gray-500 px-3.5 py-2 uppercase tracking-wide">Switch Workspace</p>
              {workspaces.map((w) => {
                const isSelected = w.id === activeWorkspace.id;
                return (
                  <button
                    key={w.id}
                    onClick={() => handleWorkspaceChange(w)}
                    className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-left text-xs font-semibold text-gray-300 hover:text-gray-100 hover:bg-white/5 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <div className={`h-4.5 w-4.5 rounded ${w.logoColor} shrink-0`} />
                      <span className="truncate">{w.name}</span>
                    </div>
                    {isSelected && <Check className="h-3.5 w-3.5 text-purple-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Center Command Search Trigger */}
      <div className="flex-1 max-w-md mx-6 hidden sm:block">
        <button
          onClick={onSearchClick}
          className="w-full flex items-center gap-3.5 px-4 py-2 bg-[#09090c] border border-white/5 hover:border-purple-500/20 rounded-xl text-left text-xs text-gray-500 hover:text-gray-400 transition-all cursor-pointer"
        >
          <Search className="h-4.5 w-4.5" />
          <span>Search workspaces, disputes, orders...</span>
          <span className="ml-auto text-[10px] font-bold bg-white/5 border border-white/5 text-gray-500 px-2 py-0.5 rounded font-mono">
            ⌘K
          </span>
        </button>
      </div>

      {/* Right side interactions */}
      <div className="flex items-center gap-3">
        <ThemeToggle />

        {/* Notifications Panel Trigger */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotificationPanel(!showNotificationPanel);
              setShowProfileMenu(false);
              setShowWorkspaceMenu(false);
            }}
            className="p-2 text-gray-400 hover:text-gray-200 hover:bg-white/5 rounded-xl border border-transparent hover:border-white/5 transition-all duration-200 relative cursor-pointer"
          >
            <Bell className="h-4.5 w-4.5" />
            {activeUnreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-purple-500 rounded-full ring-2 ring-[#050508]" />
            )}
          </button>

          {showNotificationPanel && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotificationPanel(false)} />
              <div className="absolute top-10 right-0 w-80 bg-[#0d0d12]/95 border border-white/10 rounded-xl shadow-xl p-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
                  <span className="text-xs font-bold text-gray-200">Recent Notifications</span>
                  <Link
                    to="/notifications"
                    onClick={() => setShowNotificationPanel(false)}
                    className="text-[10px] font-bold text-purple-400 hover:underline"
                  >
                    View All
                  </Link>
                </div>
                
                <div className="max-h-[250px] overflow-y-auto p-1 divide-y divide-white/3">
                  {notifications.slice(0, 3).map((n) => (
                    <Link
                      key={n.id}
                      to={n.link || '/notifications'}
                      onClick={() => setShowNotificationPanel(false)}
                      className="block p-3 rounded-lg hover:bg-white/3 text-left transition-colors"
                    >
                      <p className={`text-xs font-bold ${n.isRead ? 'text-gray-400' : 'text-purple-300'}`}>{n.title}</p>
                      <p className="text-[11px] text-gray-500 font-medium line-clamp-2 mt-0.5">{n.message}</p>
                      <span className="text-[9px] text-gray-600 font-bold block mt-1">
                        {new Date(n.date || n.createdAt || '').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User profile Menu dropdown */}
        <div className="relative pl-1">
          {currentUser && (
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowWorkspaceMenu(false);
                setShowNotificationPanel(false);
              }}
              className="flex items-center gap-2 text-left cursor-pointer"
            >
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-md border border-white/10 shrink-0">
                {currentUser.avatar}
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-gray-500 hidden sm:block" />
            </button>
          )}

          {showProfileMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
              <div className="absolute top-10 right-0 w-52 bg-[#0d0d12]/95 border border-white/10 rounded-xl shadow-xl p-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {/* Profile info header */}
                <div className="px-3.5 py-2.5 border-b border-white/5 mb-1 text-left">
                  <p className="text-xs font-bold text-gray-200">{currentUser?.name}</p>
                  <p className="text-[10px] text-gray-500 truncate mt-0.5">{currentUser?.email}</p>
                </div>
                
                <Link
                  to="/settings"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-gray-400 hover:text-gray-200 hover:bg-white/5 cursor-pointer text-left"
                >
                  <User className="h-4 w-4" />
                  <span>Profile Settings</span>
                </Link>
                <Link
                  to="/billing"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-gray-400 hover:text-gray-200 hover:bg-white/5 cursor-pointer text-left"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Billing & Plans</span>
                </Link>
                <div className="border-t border-white/5 my-1" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 cursor-pointer text-left"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Log out</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};