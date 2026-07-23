import React from 'react';

export interface TabOption {
  value: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

interface TabsProps {
  options: TabOption[];
  activeValue: string;
  onChange: (value: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  options,
  activeValue,
  onChange,
  className = ''
}) => {
  return (
    <div className={`flex border-b border-white/5 gap-6 ${className}`}>
      {options.map((opt) => {
        const isActive = opt.value === activeValue;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`flex items-center gap-2 pb-3.5 text-sm font-semibold transition-all relative cursor-pointer ${
              isActive
                ? 'text-purple-400'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {opt.icon && <span className="shrink-0">{opt.icon}</span>}
            {opt.label}
            {opt.count !== undefined && (
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-purple-500/10 text-purple-400'
                    : 'bg-zinc-800 text-zinc-500'
                }`}
              >
                {opt.count}
              </span>
            )}
            {isActive && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500" />
            )}
          </button>
        );
      })}
    </div>
  );
};
