import React from 'react';
import { HiOutlineSearch } from 'react-icons/hi';

export function EmptyState({
  title = "No results found",
  description = "Try adjusting your search query or filters to find what you are looking for.",
  actionLabel,
  onAction,
  icon: Icon = HiOutlineSearch
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center max-w-md mx-auto">
      <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-full flex items-center justify-center mb-6">
        <Icon className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="bg-brand-500 hover:bg-brand-600 text-white font-medium py-2.5 px-5 rounded-xl transition duration-200 shadow-md shadow-brand-500/15 hover:shadow-brand-500/25"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
