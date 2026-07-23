import React from 'react';

interface LoadingSkeletonProps {
  variant?: 'table' | 'cards' | 'details' | 'stats';
  rows?: number;
  className?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  variant = 'table',
  rows = 4,
  className = ''
}) => {
  const shimmerItem = "animate-shimmer rounded-lg bg-zinc-900";

  if (variant === 'table') {
    return (
      <div className={`space-y-3.5 w-full ${className}`}>
        {/* Table header */}
        <div className="flex gap-4 pb-2 border-b border-white/5">
          <div className={`${shimmerItem} h-4.5 w-1/4`} />
          <div className={`${shimmerItem} h-4.5 w-1/6`} />
          <div className={`${shimmerItem} h-4.5 w-1/6`} />
          <div className={`${shimmerItem} h-4.5 w-1/6`} />
          <div className={`${shimmerItem} h-4.5 w-1/12 ml-auto`} />
        </div>
        {/* Table rows */}
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex gap-4 py-2 border-b border-white/5/5 items-center">
            <div className={`${shimmerItem} h-4 w-1/3`} />
            <div className={`${shimmerItem} h-4 w-1/6`} />
            <div className={`${shimmerItem} h-4 w-1/12`} />
            <div className={`${shimmerItem} h-4 w-1/6`} />
            <div className={`${shimmerItem} h-4 w-1/8`} />
            <div className={`${shimmerItem} h-6 w-6 rounded-full ml-auto shrink-0`} />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'cards') {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full ${className}`}>
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="border border-white/5 bg-[#0d0d12]/30 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-center">
              <div className={`${shimmerItem} h-7 w-7 rounded-lg`} />
              <div className={`${shimmerItem} h-5 w-16`} />
            </div>
            <div className="space-y-2">
              <div className={`${shimmerItem} h-4.5 w-3/4`} />
              <div className={`${shimmerItem} h-3.5 w-1/2`} />
            </div>
            <div className="border-t border-white/5 pt-4 flex gap-2">
              <div className={`${shimmerItem} h-8 flex-1`} />
              <div className={`${shimmerItem} h-8 w-12`} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'stats') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full ${className}`}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="border border-white/5 bg-[#0d0d12]/35 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between">
              <div className={`${shimmerItem} h-4 w-1/2`} />
              <div className={`${shimmerItem} h-4 w-4 rounded-full`} />
            </div>
            <div className={`${shimmerItem} h-8 w-2/3`} />
            <div className={`${shimmerItem} h-4 w-1/3`} />
          </div>
        ))}
      </div>
    );
  }

  // Details panel skeleton
  return (
    <div className={`space-y-6 w-full ${className}`}>
      <div className="flex gap-4 items-center">
        <div className={`${shimmerItem} h-12 w-12 rounded-full shrink-0`} />
        <div className="space-y-1.5 flex-1">
          <div className={`${shimmerItem} h-5 w-1/3`} />
          <div className={`${shimmerItem} h-4 w-1/4`} />
        </div>
      </div>
      
      <div className="border border-white/5 rounded-2xl p-5 space-y-4">
        <div className={`${shimmerItem} h-4 w-1/4`} />
        <hr className="border-white/5" />
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className={`${shimmerItem} h-3.5 w-1/3`} />
            <div className={`${shimmerItem} h-4.5 w-2/3`} />
          </div>
          <div className="space-y-2">
            <div className={`${shimmerItem} h-3.5 w-1/3`} />
            <div className={`${shimmerItem} h-4.5 w-2/3`} />
          </div>
        </div>
      </div>
    </div>
  );
};
