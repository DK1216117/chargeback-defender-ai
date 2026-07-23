import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionText,
  onAction,
  className = ''
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-white/5 bg-[#0d0d12]/20 rounded-2xl ${className}`}>
      <div className="h-12 w-12 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-center justify-center text-purple-400 mb-4">
        <Icon className="h-6 w-6" />
      </div>
      
      <h3 className="text-sm font-bold text-gray-200 mb-1">{title}</h3>
      <p className="text-xs text-gray-500 font-medium max-w-sm leading-normal mb-5">
        {description}
      </p>
      
      {actionText && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
};