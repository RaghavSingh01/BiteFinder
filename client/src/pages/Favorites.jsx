import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import RestaurantCard from '../components/RestaurantCard';
import EmptyState from '../components/EmptyState';
import { HiHeart } from 'react-icons/hi';

export function Favorites() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8 border-b border-gray-100 dark:border-gray-800 pb-4">
        <HiHeart className="w-8 h-8 text-brand-500 fill-current" />
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white">
          My Favorites
        </h1>
        {favorites.length > 0 && (
          <span className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-sm font-bold px-3 py-1 rounded-full">
            {favorites.length} places
          </span>
        )}
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          title="No favorite places yet"
          description="Click the heart icon on any restaurant card to save your favorite dining spots here for quick access."
          actionLabel="Explore Restaurants"
          onAction={() => navigate('/restaurants')}
          icon={HiHeart}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
