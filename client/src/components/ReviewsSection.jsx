import React, { useState, useEffect } from 'react';
import ReviewsBreakdown from './ReviewsBreakdown';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';
import ImageZoomModal from './ImageZoomModal';
import SortDropdown from './SortDropdown';

const INITIAL_MOCK_REVIEWS = [
  {
    id: 'mock-1',
    userName: 'Rohan Sharma',
    rating: 5,
    date: '2026-06-20',
    comment: 'Absolutely loved the food! The delivery was super fast, and the ingredients were extremely fresh. Highly recommend the main course dishes here.',
    images: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80'
    ]
  },
  {
    id: 'mock-2',
    userName: 'Aisha Patel',
    rating: 4,
    date: '2026-06-18',
    comment: 'Great taste and generous portions. The packing was clean and leak-proof. The desserts are to die for!',
    images: []
  },
  {
    id: 'mock-3',
    userName: 'Kabir Mehta',
    rating: 5,
    date: '2026-06-15',
    comment: 'Awesome dining experience. Order arrived piping hot. Will order again soon.',
    images: [
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80'
    ]
  }
];

export function ReviewsSection({ restaurantId, menu }) {
  const [reviews, setReviews] = useState(() => {
    const stored = localStorage.getItem(`reviews_${restaurantId}`);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse reviews', e);
      }
    }
    return INITIAL_MOCK_REVIEWS;
  });

  const [reviewSortBy, setReviewSortBy] = useState('newest');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [zoomImage, setZoomImage] = useState(null);

  // Sync reviews to localStorage
  useEffect(() => {
    localStorage.setItem(`reviews_${restaurantId}`, JSON.stringify(reviews));
  }, [reviews, restaurantId]);

  // Sort reviews
  const sortedReviews = React.useMemo(() => {
    const items = [...reviews];
    if (reviewSortBy === 'newest') {
      items.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (reviewSortBy === 'highest') {
      items.sort((a, b) => b.rating - a.rating);
    } else if (reviewSortBy === 'lowest') {
      items.sort((a, b) => a.rating - b.rating);
    }
    return items;
  }, [reviews, reviewSortBy]);

  // Averages & Breakdown calculations
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : 0;

  const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    const rounded = Math.round(r.rating);
    if (starCounts[rounded] !== undefined) {
      starCounts[rounded]++;
    }
  });

  const starPercentages = {};
  [5, 4, 3, 2, 1].forEach((star) => {
    starPercentages[star] = totalReviews > 0
      ? Math.round((starCounts[star] / totalReviews) * 100)
      : 0;
  });

  const handleAddReview = (newReview) => {
    setReviews(prev => [newReview, ...prev]);
    setShowReviewForm(false);
  };

  return (
    <div className="space-y-8 pt-8 border-t border-gray-150 dark:border-zinc-900 mt-10">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-tight">Customer Reviews</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Real feedback from verified foodies</p>
        </div>
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-4 py-2.5 rounded-xl transition duration-200 shadow-md shadow-brand-500/10 focus:outline-none text-sm"
        >
          {showReviewForm ? 'Cancel Review' : 'Write a Review'}
        </button>
      </div>

      {/* Breakdown Breakdown widget */}
      <ReviewsBreakdown
        totalReviews={totalReviews}
        averageRating={averageRating}
        starCounts={starCounts}
        starPercentages={starPercentages}
      />

      {/* Write a Review collapsible Form */}
      {showReviewForm && (
        <ReviewForm onSubmitReview={handleAddReview} menu={menu} />
      )}

      {/* Sorting bar & List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center bg-gray-50 dark:bg-zinc-900/30 p-3 px-4 rounded-2xl border border-gray-100/50 dark:border-zinc-900/20">
          <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            Showing {totalReviews} reviews
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider">Sort:</span>
            <SortDropdown
              value={reviewSortBy}
              onChange={setReviewSortBy}
              options={[
                { value: 'newest', label: 'Newest First' },
                { value: 'highest', label: 'Highest Rating' },
                { value: 'lowest', label: 'Lowest Rating' }
              ]}
            />
          </div>
        </div>

        {/* List of Reviews */}
        <ReviewList reviews={sortedReviews} onImageClick={setZoomImage} />
      </div>

      {/* Photo Zoom Dialog */}
      <ImageZoomModal imageUrl={zoomImage} onClose={() => setZoomImage(null)} />
    </div>
  );
}

export default ReviewsSection;
