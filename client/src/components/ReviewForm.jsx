import React, { useState } from 'react';
import { HiStar, HiPlus, HiX } from 'react-icons/hi';
import SortDropdown from './SortDropdown';

const compressImage = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 1200;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Compress as JPEG with 0.7 quality
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
        resolve(compressedBase64);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
};

export function ReviewForm({ onSubmitReview, menu }) {
  const [formName, setFormName] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formHoverRating, setFormHoverRating] = useState(0);
  const [formComment, setFormComment] = useState('');
  const [formImages, setFormImages] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [formError, setFormError] = useState('');
  const [selectedDish, setSelectedDish] = useState('');

  const allDishes = menu ? Object.values(menu).flat() : [];

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    setIsUploading(true);
    setFormError('');
    try {
      const compressedList = [];
      for (const file of files) {
        if (!file.type.startsWith('image/')) {
          setFormError('Please select image files only.');
          continue;
        }
        const compressed = await compressImage(file);
        compressedList.push(compressed);
      }
      setFormImages(prev => [...prev, ...compressedList]);
    } catch (err) {
      console.error(err);
      setFormError('Failed to resize and process images.');
    } finally {
      setIsUploading(false);
    }
  };

  const removeAttachedImage = (idxToRemove) => {
    setFormImages(prev => prev.filter((_, idx) => idx !== idxToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!formComment.trim()) {
      setFormError('Please write a review comment.');
      return;
    }

    const reviewData = {
      id: 'rev-' + Date.now(),
      userName: formName,
      rating: formRating,
      date: new Date().toISOString().split('T')[0],
      comment: formComment,
      images: formImages,
      taggedDish: selectedDish || null
    };

    onSubmitReview(reviewData);

    // Reset fields
    setFormName('');
    setFormRating(5);
    setFormComment('');
    setFormImages([]);
    setFormError('');
    setSelectedDish('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 p-6 rounded-3xl shadow-sm space-y-5">
      <h4 className="font-bold text-lg text-gray-900 dark:text-white">Write a Review</h4>
      
      {formError && (
        <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-3.5 rounded-xl text-sm font-semibold border border-red-100 dark:border-red-950/30">
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name input */}
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Your Name</label>
          <input
            type="text"
            required
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder="Enter your name"
            className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-850 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-white transition"
          />
        </div>

        {/* Rating Selector */}
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block">Rating</label>
          <div className="flex items-center gap-1.5 py-2.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = formHoverRating ? star <= formHoverRating : star <= formRating;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormRating(star)}
                  onMouseEnter={() => setFormHoverRating(star)}
                  onMouseLeave={() => setFormHoverRating(0)}
                  className={`p-0.5 rounded-full transition-transform duration-100 hover:scale-115 focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-500`}
                >
                  <HiStar
                    className={`w-7 h-7 ${
                      active ? 'text-amber-400 fill-current' : 'text-gray-200 dark:text-zinc-800'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Review text */}
      <div className="space-y-1.5">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Your Feedback</label>
        <textarea
          required
          rows="4"
          value={formComment}
          onChange={(e) => setFormComment(e.target.value)}
          placeholder="Share details of your experience here..."
          className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-850 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 dark:text-white transition resize-none"
        />
      </div>

      {/* Tagged Dish Select */}
      {allDishes.length > 0 && (
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block">Dish Ordered (Optional)</label>
          <SortDropdown
            value={selectedDish}
            onChange={setSelectedDish}
            options={[
              { value: "", label: "Select a dish from the menu..." },
              ...allDishes.map((dish) => ({ value: dish.name, label: dish.name }))
            ]}
            className="w-full"
            buttonClassName="py-3 px-4 text-sm font-semibold bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-850 text-gray-800 dark:text-white"
          />
        </div>
      )}

      {/* Photo Uploader */}
      <div className="space-y-3">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block">Add Photos</label>
        <div className="flex flex-wrap gap-3 items-center">
          {/* Upload Box button */}
          <label className="w-20 h-20 border-2 border-dashed border-gray-200 dark:border-zinc-800 hover:border-brand-500 dark:hover:border-brand-500 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition text-gray-400 hover:text-brand-500 bg-gray-50 dark:bg-zinc-900/30">
            <HiPlus className="w-5 h-5" />
            <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">Add</span>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {/* Previews */}
          {formImages.map((img, idx) => (
            <div key={idx} className="relative w-20 h-20 rounded-2xl overflow-hidden group shadow-sm border border-gray-100 dark:border-zinc-800">
              <img src={img} alt="Attachment preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeAttachedImage(idx)}
                className="absolute top-1 right-1 p-1 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors focus:outline-none"
              >
                <HiX className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          {isUploading && (
            <div className="w-20 h-20 rounded-2xl bg-gray-50 dark:bg-zinc-900 flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-brand-500/20 border-t-brand-500 rounded-full animate-spin" />
            </div>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isUploading}
        className="w-full md:w-auto bg-brand-500 hover:bg-brand-600 disabled:bg-gray-300 dark:disabled:bg-zinc-800 text-white font-bold px-6 py-3 rounded-xl transition duration-200 shadow-md shadow-brand-500/10 focus:outline-none"
      >
        Submit Review
      </button>
    </form>
  );
}

export default ReviewForm;
