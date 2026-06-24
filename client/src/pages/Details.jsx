import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRestaurantById } from '../services/api';
import useLocalStorage from '../hooks/useLocalStorage';
import { useFavorites } from '../context/FavoritesContext';
import { SkeletonDetails } from '../components/SkeletonCard';
import { HiStar, HiHeart, HiOutlineClock, HiOutlineChevronLeft, HiPhone, HiMapPin } from 'react-icons/hi2';
import { motion } from 'framer-motion';

import ReviewsSection from '../components/ReviewsSection';

export function Details() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Bestsellers');

  // Recently Viewed hook
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage('recently_viewed', []);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await getRestaurantById(id);
        setRestaurant(data);
      } catch (error) {
        console.error('Error loading restaurant details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  // Log to Recently Viewed once restaurant is loaded
  useEffect(() => {
    if (restaurant) {
      setRecentlyViewed((prev) => {
        // Remove existing duplicate
        const filtered = prev.filter((r) => r.id !== restaurant.id);
        // Put the current restaurant at the top (index 0) and limit to max 5
        return [restaurant, ...filtered].slice(0, 5);
      });
    }
  }, [restaurant]);

  if (loading) {
    return <SkeletonDetails />;
  }

  if (!restaurant) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-transparent">
        <h2 className="text-2xl font-bold mb-4 dark:text-white">Restaurant not found</h2>
        <Link to="/restaurants" className="text-brand-500 font-semibold hover:underline">
          Back to Listings
        </Link>
      </div>
    );
  }

  const { name, rating, cuisine, address, timings, image, priceForTwo, deliveryTime, menu, outlets } = restaurant;

  const getDishRating = (dishName) => {
    let hash = 0;
    for (let i = 0; i < dishName.length; i++) {
      hash = dishName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const r = 4.0 + (Math.abs(hash) % 10) / 10;
    return r >= 5.0 ? 4.9 : parseFloat(r.toFixed(1));
  };

  const allDishes = menu ? Object.values(menu).flat() : [];

  const bestsellerDishes = allDishes
    .filter(dish => getDishRating(dish.name) >= 4.5)
    .slice(0, 4);

  const menuCategories = menu ? (bestsellerDishes.length > 0 ? ['Bestsellers', ...Object.keys(menu)] : Object.keys(menu)) : [];

  return (
    <div className="flex-1 bg-transparent transition-colors duration-200">
      {/* Back Button & Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          to="/restaurants"
          className="inline-flex items-center gap-1 text-sm font-bold text-gray-500 hover:text-brand-500 transition mb-6"
        >
          <HiOutlineChevronLeft className="w-4 h-4" />
          Back to all restaurants
        </Link>

        {/* Hero Banner Card */}
        <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden shadow-lg">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-8" />

          <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:justify-between md:items-end gap-4 text-white z-10">
            <div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight">{name}</h1>
              <p className="text-gray-300 text-sm md:text-base mt-2 font-medium">
                {cuisine.join(', ')}
              </p>
              {outlets && outlets.length > 0 && (
                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] md:text-xs uppercase tracking-wider text-gray-300 font-extrabold">Outlets:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {outlets.map((outlet) => {
                      const isCurrent = outlet.id === parseInt(id);
                      return (
                        <Link
                          key={outlet.id}
                          to={`/restaurants/${outlet.id}`}
                          className={`text-[10px] md:text-xs px-3 py-1 rounded-full font-bold transition-all duration-200 ${isCurrent
                              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
                              : 'bg-white/10 backdrop-blur-md text-gray-200 hover:bg-white/20 hover:text-white'
                            }`}
                        >
                          {outlet.location}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5 bg-green-600 px-3.5 py-1.5 rounded-xl font-bold text-sm">
                <span>{rating}</span>
                <HiStar className="w-4 h-4 fill-current" />
              </div>
              <div className="bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl font-semibold text-sm">
                ₹{priceForTwo} for two
              </div>
              <div className="bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl font-semibold text-sm flex items-center gap-1">
                <HiOutlineClock className="w-4 h-4" />
                {deliveryTime} mins
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Menu Items & Reviews */}
        <div className="lg:col-span-2 space-y-8">
          {/* Menu Category Navigation Tabs */}
          <div className="flex gap-8 overflow-x-auto border-b border-gray-200 dark:border-zinc-800 px-1 mb-2 scrollbar-none">
            {menuCategories.map((category) => {
              const isActive = activeTab === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`pb-4 text-base font-bold transition-all duration-200 flex-shrink-0 focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 outline-none relative ${isActive
                      ? 'text-brand-500'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                    }`}
                >
                  {category}
                  {isActive && (
                    <motion.div
                      layoutId="activeMenuTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Menu Items Grid */}
          <div className="space-y-4">
            {(activeTab === 'Bestsellers' ? bestsellerDishes : menu[activeTab] || [])?.map((item, idx) => (
              <motion.div
                key={item.name + idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 p-5 rounded-2xl flex gap-4 md:gap-6 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Menu Item Image */}
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden bg-gray-100 dark:bg-zinc-900 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Menu Item Content */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5 w-full">
                      {/* Veg indicator badge */}
                      <span
                        className={`w-4 h-4 border flex items-center justify-center rounded-sm ${item.isVeg
                            ? 'border-green-600 text-green-600'
                            : 'border-red-600 text-red-600'
                          }`}
                        title={item.isVeg ? 'Veg' : 'Non-Veg'}
                      >
                        <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                      </span>
                      <h3 className="font-bold text-gray-900 dark:text-white text-base md:text-lg truncate max-w-[70%]">
                        {item.name}
                      </h3>
                      {/* Rating Label */}
                      <div className="ml-auto flex items-center gap-0.5 bg-amber-500/10 dark:bg-amber-400/5 px-2 py-0.5 rounded-lg font-bold text-xs text-amber-600 dark:text-amber-400 flex-shrink-0 shadow-sm border border-amber-500/10">
                        <span>{getDishRating(item.name)}</span>
                        <HiStar className="w-3.5 h-3.5 fill-current" />
                      </div>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="text-brand-500 font-extrabold text-base md:text-lg mt-2">
                    ₹{item.price}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Reviews Section */}
          <div className="pt-6 border-t border-gray-200 dark:border-zinc-800">
            <ReviewsSection restaurantId={id} menu={menu} />
          </div>
        </div>

        {/* Right Column: Sidebar Info & Map placeholder */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 p-6 rounded-2xl shadow-sm space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-zinc-900">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">Restaurant Info</h3>
              <button
                onClick={() => toggleFavorite(restaurant)}
                aria-label={isFavorite(restaurant.id) ? "Remove from favorites" : "Add to favorites"}
                className={`p-2.5 rounded-full border transition ${isFavorite(restaurant.id)
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/20 text-brand-500'
                    : 'border-gray-200 dark:border-zinc-800 text-gray-400 hover:text-brand-500'
                  }`}
              >
                <HiHeart className={`w-5 h-5 ${isFavorite(restaurant.id) ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Address */}
            <div className="flex gap-3">
              <HiMapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-1">Address</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{address}</p>
              </div>
            </div>

            {/* Timings */}
            <div className="flex gap-3">
              <HiOutlineClock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-1">Timings</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{timings}</p>
              </div>
            </div>

            {/* Contact */}
            <div className="flex gap-3">
              <HiPhone className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-1">Phone Number</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">+91 98765 43210</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;
