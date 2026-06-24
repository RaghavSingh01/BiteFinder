import React from 'react';
import { HiStar } from 'react-icons/hi';

export function ReviewsBreakdown({ totalReviews, averageRating, starPercentages, starCounts }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 p-6 rounded-3xl shadow-sm">
      {/* Average rating card */}
      <div className="md:col-span-4 flex flex-col items-center justify-center text-center p-4 bg-gray-50/50 dark:bg-zinc-900/30 rounded-2xl border border-gray-100/50 dark:border-zinc-900/30">
        <span className="text-5xl font-black text-gray-900 dark:text-white tracking-tight">{averageRating}</span>
        <div className="flex items-center gap-0.5 mt-2 text-amber-400">
          {Array(5).fill(null).map((_, i) => {
            const starVal = i + 1;
            const fillVal = Math.round(averageRating);
            return (
              <HiStar
                key={i}
                className={`w-6 h-6 ${
                  starVal <= fillVal ? 'fill-current' : 'text-gray-200 dark:text-zinc-800'
                }`}
              />
            );
          })}
        </div>
        <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 mt-2 uppercase tracking-wider">
          {totalReviews} Customer {totalReviews === 1 ? 'Review' : 'Reviews'}
        </span>
      </div>

      {/* Progress bars list */}
      <div className="md:col-span-8 flex flex-col justify-center space-y-2.5">
        {[5, 4, 3, 2, 1].map((star) => {
          const pct = starPercentages[star] || 0;
          const count = starCounts[star] || 0;
          return (
            <div key={star} className="flex items-center gap-3 text-sm font-semibold text-gray-600 dark:text-gray-400">
              <span className="w-12 text-right shrink-0 flex items-center justify-end gap-0.5">
                <span>{star}</span>
                <HiStar className="w-3.5 h-3.5 fill-current text-amber-400" />
              </span>
              
              {/* Progress bar container */}
              <div className="flex-1 h-2.5 bg-gray-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-500 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <span className="w-10 text-right shrink-0 text-gray-400 dark:text-gray-500 text-xs font-bold">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ReviewsBreakdown;
