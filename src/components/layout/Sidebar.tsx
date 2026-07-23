import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  BarChart3, ShieldAlert, Sparkles, ShoppingBag, Users, 
  TrendingUp, Boxes, Bell, CreditCard, Settings, 
  HelpCircle, ChevronLeft, ChevronRight, Menu, X, ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar: React.FC = () => {
  const { unreadCount } = useApp();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: BarChart3 },
    { label: 'Chargebacks', path: '/chargebacks', icon: ShieldAlert, badge: 3 },
    { label: 'Evidence AI', path: '/evidence', icon: Sparkles },
    { label: 'Orders', path: '/orders', icon: ShoppingBag },
    { label: 'Customers', path: '/customers', icon: Users },
    { label: 'Analytics', path: '/analytics', icon: TrendingUp },
    { label: 'Integrations', path: '/integrations', icon: Boxes },
    { 
      label: 'Notifications', 
      path: '/notifications', 
      icon: Bell, 
      badge: unreadCount > 0 ? unreadCount : undefined 
    },
    { label: 'Billing', path: '/billing', icon: CreditCard },
    { label: 'Settings', path: '/settings', icon: Settings },
    { label: 'Help Center', path: '/help', icon: HelpCircle }
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#050508] border-r border-white/5 py-5 px-3">
      {/* Brand logo */}
      <div className={`flex items-center gap-3.5 px-3 mb-8 ${isCollapsed ? 'justify-center' : ''}`}>
        <div className="h-9 w-9 rounded-xl bg-purple-600/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
          <ShieldCheck className="h-5 w-5" />
        </div>
        {!isCollapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-extrabold tracking-tight bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
              Defender AI
            </span>
            <span className="text-[9px] text-purple-400 font-bold tracking-widest uppercase mt-0.5">
              Chargebacks
            </span>
          </div>
        )}
      </div>

      {/* Navigation menu items */}
      <nav className="flex-1 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(item.path);
          return (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive: linkActive }) => `
                flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all group relative cursor-pointer
                ${(linkActive || isActive) 
                  ? 'bg-purple-600/10 text-purple-300 border border-purple-500/10 shadow-[0_0_20px_rgba(168,85,247,0.03)]' 
                  : 'text-gray-400 hover:text-gray-200 border border-transparent hover:bg-white/3'
                }
              `}
            >
              <Icon className={`h-4.5 w-4.5 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                isActive ? 'text-purple-400' : 'text-gray-500 group-hover:text-gray-300'
              }`} />
              
              {!isCollapsed && (
                <span className="flex-1 truncate">{item.label}</span>
              )}

              {item.badge !== undefined && !isCollapsed && (
                <span className="bg-purple-500/15 text-purple-300 border border-purple-500/10 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}

              {/* Tooltip on collapse */}
              {isCollapsed && (
                <div className="absolute left-14 scale-0 group-hover:scale-100 transition-all duration-150 bg-[#121217] text-gray-200 text-[10px] font-bold py-1 px-2 border border-white/5 rounded-md shadow-lg pointer-events-none whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Toggle button */}
      <div className="pt-4 border-t border-white/5">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center p-2 rounded-xl text-gray-500 hover:text-gray-200 hover:bg-white/3 transition-colors cursor-pointer"
        >
          {isCollapsed ? <ChevronRight className="h-4.5 w-4.5" /> : <ChevronLeft className="h-4.5 w-4.5" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Burger Bar */}
      <div className="lg:hidden fixed top-4 left-4 z-40">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2.5 rounded-xl glass-panel border border-white/5 text-gray-400 hover:text-gray-200 shadow-md cursor-pointer"
        >
          {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Sidebar container */}
      <aside className={`hidden lg:block h-screen shrink-0 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-60'}`}>
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar overlay */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div onClick={() => setIsMobileOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-xs" />
          <aside className="relative w-64 h-full z-10">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
export default Sidebar;