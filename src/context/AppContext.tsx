import React, { createContext, useContext, useState, useEffect } from 'react';
import { Workspace, User, Notification } from '../types';
import { notificationService } from '../services/api';

interface AppContextType {
  workspaces: Workspace[];
  activeWorkspace: Workspace;
  setActiveWorkspace: (w: Workspace) => void;
  currentUser: User | null;
  setCurrentUser: (u: User | null) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  notifications: Notification[];
  unreadCount: number;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workspaces] = useState<Workspace[]>([
    { id: 'acme', name: 'Acme Leather Co.', domain: 'acme-leather.myshopify.com', plan: 'Scale Plan', logoColor: 'bg-purple-600' },
    { id: 'wayne', name: 'Wayne Diagnostics', domain: 'wayne-med.myshopify.com', plan: 'Enterprise Plan', logoColor: 'bg-zinc-700' }
  ]);
  const [activeWorkspace, setActiveWorkspaceState] = useState<Workspace>(workspaces[0]);
  const [currentUser, setCurrentUser] = useState<User | null>({
    id: 'u-1',
    name: 'Alexander Hamilton',
    email: 'alex@defender.ai',
    avatar: 'AH',
    role: 'owner'
  });
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    // Initial notifications pull
    refreshNotifications();
  }, []);

  useEffect(() => {
    // Sync theme with HTML class for Tailwind dark selector
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setActiveWorkspace = (w: Workspace) => {
    setActiveWorkspaceState(w);
  };

  const refreshNotifications = async () => {
    const list = await notificationService.getAll();
    setNotifications(list);
  };

  const markNotificationRead = async (id: string) => {
    const updated = await notificationService.markAsRead(id);
    setNotifications(updated);
  };

  const markAllNotificationsRead = async () => {
    const updated = await notificationService.markAllAsRead();
    setNotifications(updated);
  };

  return (
    <AppContext.Provider
      value={{
        workspaces,
        activeWorkspace,
        setActiveWorkspace,
        currentUser,
        setCurrentUser,
        theme,
        toggleTheme,
        notifications,
        unreadCount,
        markNotificationRead,
        markAllNotificationsRead,
        refreshNotifications
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
