import React from 'react';
import { HiStar } from 'react-icons/hi';

export function ReviewList({ reviews, onImageClick }) {
  if (reviews.length === 0) {
    return (
      <div className="text-center py-10 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-3xl p-6">
        <p className="text-gray-400 dark:text-gray-500 font-medium text-sm">No customer reviews yet. Be the first to leave a review!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review.id} className="bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 p-5 md:p-6 rounded-3xl shadow-sm space-y-3.5">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
            <div>
              <h5 className="font-bold text-gray-900 dark:text-white text-base leading-snug">{review.userName}</h5>
              <div className="flex items-center gap-2 mt-1">
                {/* Star rating widget */}
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array(5).fill(null).map((_, i) => (
                    <HiStar
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < review.rating ? 'fill-current' : 'text-gray-200 dark:text-zinc-800'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] text-gray-400 dark:text-gray-500 font-semibold uppercase tracking-wider">{review.date}</span>
              </div>
              {review.taggedDish && (
                <div className="mt-2 inline-flex items-center gap-1.5 bg-brand-500/10 dark:bg-brand-500/5 text-brand-600 dark:text-brand-400 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-brand-500/10 shadow-sm">
                  <span>Ordered: {review.taggedDish}</span>
                </div>
              )}
            </div>
          </div>

          {/* Comment */}
          <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed break-words">
            {review.comment}
          </p>

          {/* Attachments */}
          {review.images && review.images.length > 0 && (
            <div className="flex flex-wrap gap-2.5 pt-1.5">
              {review.images.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => onImageClick(img)}
                  className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100/50 dark:border-zinc-800/50 transition cursor-zoom-in hover:scale-103"
                  aria-label="Zoom review attachment"
                >
                  <img src={img} alt={`Attachment ${index}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ReviewList;
