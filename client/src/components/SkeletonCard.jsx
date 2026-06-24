import React from 'react';

export function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm animate-pulse">
      <div className="h-48 bg-gray-200 dark:bg-gray-800 w-full" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-center">
          <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
          <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-10" />
        </div>
        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/2" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
          <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/4" />
        </div>
        <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-3/4 pt-1" />
      </div>
    </div>
  );
}

export function SkeletonDetails() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse space-y-8">
      {/* Banner Skeleton */}
      <div className="h-64 md:h-96 bg-gray-200 dark:bg-gray-800 rounded-3xl w-full" />
      
      {/* Info Skeleton */}
      <div className="space-y-4">
        <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
        <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-1/4" />
        <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-1/2" />
      </div>
      
      {/* Menu & Details split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded w-full" />
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex gap-4 p-4 border border-gray-100 dark:border-gray-800 rounded-2xl">
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-800 rounded-xl flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-16" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-48 bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
      </div>
    </div>
  );
}
