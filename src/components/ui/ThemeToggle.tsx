import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useApp();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 text-gray-400 hover:text-gray-200 hover:bg-white/5 rounded-xl border border-transparent hover:border-white/5 transition-all duration-200 cursor-pointer"
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {theme === 'dark' ? (
        <Sun className="h-4.5 w-4.5 transition-transform duration-300 rotate-0 scale-100" />
      ) : (
        <Moon className="h-4.5 w-4.5 transition-transform duration-300 rotate-0 scale-100" />
      )}
    </button>
  );
};
