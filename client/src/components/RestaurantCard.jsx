import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { HiStar, HiHeart } from 'react-icons/hi';
import { HiOutlineClock } from 'react-icons/hi2';

export function RestaurantCard({ restaurant }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { id, name, rating, cuisine, deliveryTime, priceForTwo, location, image, isVegOnly, outlets } = restaurant;

  const favorite = isFavorite(id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(restaurant);
  };

  return (
    <div className="group relative bg-white/80 dark:bg-zinc-950/30 backdrop-blur-md dark:backdrop-blur-lg rounded-2xl overflow-hidden border border-gray-100/50 dark:border-zinc-900/60 shadow-sm hover:shadow-[0_20px_35px_-15px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_20px_35px_-15px_rgba(239,79,95,0.04)] hover:border-brand-500/20 dark:hover:border-brand-500/20 hover:-translate-y-1 transition-all duration-350 ease-out flex flex-col h-full focus-within:ring-2 focus-within:ring-brand-500">
      {/* Favorite Button */}
      <button
        onClick={handleFavoriteClick}
        aria-label={favorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
        className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm text-gray-500 hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-500 transition-all duration-200 active:scale-90 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        <HiHeart className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${favorite ? 'text-brand-500 fill-current' : ''}`} />
      </button>

      {/* Card Image */}
      <Link to={`/restaurants/${id}`} className="block overflow-hidden relative aspect-[16/10] focus:outline-none">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-350" />
        {isVegOnly && (
          <span className="absolute bottom-3 left-3 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow z-10">
            Veg
          </span>
        )}
      </Link>

      {/* Card Details */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1 min-w-0">
            <Link to={`/restaurants/${id}`} className="hover:text-brand-500 focus:outline-none block">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-1 group-hover:text-brand-500 transition-colors">
                {name}
              </h3>
            </Link>
          </div>
          <div className="flex items-center gap-1 bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-lg text-xs font-bold shrink-0 ml-2">
            <span>{rating}</span>
            <HiStar className="w-3.5 h-3.5 fill-current" />
          </div>
        </div>

        <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-1 mb-3">
          {cuisine.join(', ')}
        </p>

        <div className="flex justify-between items-center text-sm font-medium text-gray-700 dark:text-gray-300 pt-3 border-t border-gray-100 dark:border-zinc-900 mt-auto">
          <div className="flex items-center gap-1">
            <HiOutlineClock className="w-4 h-4 text-gray-400 group-hover:text-brand-500 group-hover:rotate-12 transition-all duration-300" />
            <span>{deliveryTime} mins</span>
          </div>
          <span>₹{priceForTwo} for two</span>
        </div>

        <p className="text-gray-400 dark:text-gray-500 text-xs mt-3 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 text-gray-400 group-hover:text-brand-500 group-hover:-translate-y-0.5 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="line-clamp-1 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-300">{location}</span>
        </p>
      </div>
    </div>
  );
}

export default RestaurantCard;
