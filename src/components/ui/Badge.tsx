import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'purple';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  className = ''
}) => {
  const baseStyles = 'inline-flex items-center font-semibold rounded-full border';
  
  const variants = {
    success: 'bg-emerald-950/30 text-emerald-400 border-emerald-500/25',
    warning: 'bg-amber-950/30 text-amber-400 border-amber-500/25',
    danger: 'bg-rose-950/30 text-rose-400 border-rose-500/25',
    info: 'bg-blue-950/30 text-blue-400 border-blue-500/25',
    purple: 'bg-purple-950/30 text-purple-400 border-purple-500/25',
    neutral: 'bg-zinc-800/40 text-zinc-400 border-zinc-700/30'
  };

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1'
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};