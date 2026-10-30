import React from 'react';

export function CardSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm animate-pulse w-full">
      <div className="bg-slate-200 dark:bg-slate-700 h-48 w-full rounded-lg mb-4" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3 mb-2.5" />
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2 mb-4" />
      <div className="flex justify-between items-center mt-4">
        <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/4" />
        <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 4 }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm animate-pulse w-full">
      <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-3 mb-4">
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/6" />
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4" />
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/6" />
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/5" />
      </div>
      {[...Array(rows)].map((_, i) => (
        <div key={i} className="flex justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-none">
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/12" />
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/6" />
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/6" />
        </div>
      ))}
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm animate-pulse w-full max-w-2xl">
      <div className="flex items-center gap-4 mb-6">
        <div className="bg-slate-200 dark:bg-slate-700 h-16 w-16 rounded-full" />
        <div className="flex-1">
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-2" />
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/4" />
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/6 mb-2" />
          <div className="h-10 bg-slate-100 dark:bg-slate-700 rounded w-full" />
        </div>
        <div>
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/6 mb-2" />
          <div className="h-10 bg-slate-100 dark:bg-slate-700 rounded w-full" />
        </div>
        <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mt-6" />
      </div>
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm animate-pulse w-full">
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4 mb-4" />
      <div className="flex items-end gap-3 h-48 border-b border-l border-slate-200 dark:border-slate-700 pl-4 pb-4">
        <div className="bg-slate-200 dark:bg-slate-700 h-2/3 w-full rounded-t" />
        <div className="bg-slate-200 dark:bg-slate-700 h-4/5 w-full rounded-t" />
        <div className="bg-slate-200 dark:bg-slate-700 h-1/2 w-full rounded-t" />
        <div className="bg-slate-200 dark:bg-slate-700 h-3/4 w-full rounded-t" />
        <div className="bg-slate-200 dark:bg-slate-700 h-5/6 w-full rounded-t" />
      </div>
    </div>
  );
}
