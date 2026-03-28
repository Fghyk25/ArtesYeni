import React from 'react';

interface LoadingSkeletonProps {
  className?: string;
  children?: React.ReactNode;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ className = '', children }) => {
  return (
    <div className={`animate-pulse ${className}`}>
      <div className="bg-slate-200 rounded-lg h-4 w-3/4 mb-2"></div>
      <div className="bg-slate-200 rounded-lg h-4 w-1/2 mb-2"></div>
      <div className="bg-slate-200 rounded-lg h-4 w-2/3"></div>
      {children}
    </div>
  );
};

export const CardSkeleton: React.FC = () => (
  <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
    <div className="animate-pulse">
      <div className="bg-slate-200 rounded-lg h-6 w-1/3 mb-3"></div>
      <div className="space-y-2">
        <div className="bg-slate-200 rounded-lg h-4 w-full"></div>
        <div className="bg-slate-200 rounded-lg h-4 w-5/6"></div>
        <div className="bg-slate-200 rounded-lg h-4 w-4/6"></div>
      </div>
    </div>
  </div>
);

export const FormSkeleton: React.FC = () => (
  <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
    <div className="animate-pulse space-y-4">
      <div className="bg-slate-200 rounded-lg h-6 w-1/3"></div>
      <div className="space-y-3">
        <div className="bg-slate-200 rounded-lg h-10 w-full"></div>
        <div className="bg-slate-200 rounded-lg h-10 w-full"></div>
        <div className="bg-slate-200 rounded-lg h-24 w-full"></div>
        <div className="bg-slate-200 rounded-lg h-10 w-1/3"></div>
      </div>
    </div>
  </div>
);

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
    <div className="animate-pulse">
      <div className="bg-slate-200 h-12 w-full"></div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="border-t border-slate-100 p-4">
          <div className="space-y-2">
            <div className="bg-slate-200 rounded-lg h-4 w-full"></div>
            <div className="bg-slate-200 rounded-lg h-4 w-5/6"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);