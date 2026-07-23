import React from 'react';
import { Badge } from './Badge';

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  icon?: React.ReactNode;
  status?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'purple';
}

interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({ events, className = '' }) => {
  return (
    <div className={`relative border-l border-white/5 pl-6 ml-3 space-y-8 ${className}`}>
      {events.map((e, idx) => (
        <div key={e.id} className="relative">
          {/* Node Icon/Dot */}
          <div className="absolute -left-[35px] top-1.5 flex items-center justify-center">
            {e.icon ? (
              <div className="h-6 w-6 rounded-full bg-[#121217] border border-white/10 flex items-center justify-center text-gray-300">
                {e.icon}
              </div>
            ) : (
              <div className="h-4.5 w-4.5 rounded-full bg-[#121217] border-2 border-purple-500" />
            )}
          </div>

          {/* Event Content */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm font-bold text-gray-200">{e.title}</h4>
              {e.status && (
                <Badge variant={e.status} size="sm">
                  {e.status.toUpperCase()}
                </Badge>
              )}
              <span className="text-[10px] text-gray-500 font-semibold ml-auto">
                {new Date(e.date).toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-medium leading-relaxed">
              {e.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
