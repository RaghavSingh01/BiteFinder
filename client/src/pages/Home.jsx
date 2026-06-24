import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRestaurants, getCategories } from '../services/api';
import useLocalStorage from '../hooks/useLocalStorage';
import RestaurantCard from '../components/RestaurantCard';
import { SkeletonCard } from '../components/SkeletonCard';
import { HiSearch, HiLocationMarker, HiChevronRight, HiChevronLeft, HiStar } from 'react-icons/hi';
import { motion } from 'framer-motion';

export function Home() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoriesRef = React.useRef(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = React.useRef(null);

  const handleScroll = () => {
    setIsScrolling(true);
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 800);
  };

  const scrollCategories = (direction) => {
    if (categoriesRef.current) {
      const scrollAmount = 240;
      categoriesRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('New Delhi');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const locations = [
    { value: 'New Delhi', label: 'New Delhi, Delhi' },
    { value: 'Mumbai', label: 'Mumbai, Maharashtra' },
    { value: 'Bangalore', label: 'Bangalore, Karnataka' }
  ];

  // Recently Viewed Restaurants (max 5)
  const [recentlyViewed] = useLocalStorage('recently_viewed', []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [restaurantsData, categoriesData] = await Promise.all([
          getRestaurants(),
          getCategories()
        ]);
        setRestaurants(restaurantsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/restaurants');
    }
  };

  const handleCategoryClick = (categoryName) => {
    navigate(`/restaurants?category=${encodeURIComponent(categoryName)}`);
  };

  // Top Rated Featured Restaurants (rating >= 4.4)
  const featuredRestaurants = restaurants
    .filter((r) => r.rating >= 4.4)
    .slice(0, 3);

  // Search dropdown results
  const filteredDropdownResults = searchQuery.trim()
    ? restaurants
        .filter(
          (r) =>
            r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.cuisine.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
        )
        .slice(0, 5)
    : [];

  return (
    <div className="flex-1 flex flex-col bg-transparent">
      {/* Hero Section */}
      <section className="relative h-[680px] md:h-[75vh] flex items-center justify-center text-white overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#e23744]/20 via-[#e23744]/5 to-transparent z-20 pointer-events-none" />
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80"
          alt="Delicious food background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-20 max-w-4xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight mb-4 font-extrabold">
              Bite<span className="text-brand-500 ml-0.5">Finder</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 font-medium">
              Discover the best food & drinks in your city
            </p>
          </motion.div>

          {/* Search Inputs */}
          <motion.form
            onSubmit={handleSearchSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex flex-col md:flex-row bg-white dark:bg-gray-900 rounded-2xl p-2 shadow-2xl max-w-5xl mx-auto gap-2 md:gap-0 w-full"
          >
            {/* Location Simulation */}
            <div className="relative flex items-center pr-6 pl-4 py-2 text-gray-500 dark:text-gray-400 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800 md:w-[32%] md:min-w-[240px] flex-shrink-0">
              <HiLocationMarker className="text-brand-500 w-5 h-5 mr-2 flex-shrink-0" />

              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-full flex items-center justify-between bg-transparent focus:outline-none text-gray-800 dark:text-white font-semibold text-sm cursor-pointer select-none text-left"
              >
                <span className="truncate mr-1">{locations.find(loc => loc.value === location)?.label || location}</span>
                <svg className={`w-4 h-4 ml-2 transition-transform duration-200 shrink-0 text-gray-400 dark:text-gray-500 ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setDropdownOpen(false)} />
                  <div className="absolute left-0 top-full mt-2 w-full min-w-[200px] bg-white dark:bg-zinc-950 border border-gray-150 dark:border-zinc-850 rounded-xl shadow-xl z-40 overflow-hidden py-1">
                    {locations.map((loc) => (
                      <button
                        key={loc.value}
                        type="button"
                        onClick={() => {
                          setLocation(loc.value);
                          setDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition duration-150 ${location === loc.value
                            ? 'bg-gray-50 dark:bg-zinc-900 text-brand-500'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50/80 dark:hover:bg-zinc-900/40'
                          }`}
                      >
                        {loc.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Search query input */}
            <div className="flex items-center px-4 py-2 text-gray-400 flex-1 min-w-[300px] md:min-w-[420px]">
              <HiSearch className="w-5 h-5 mr-2" />
              <input
                type="text"
                placeholder="Search for restaurants, cuisines or dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-gray-800 dark:text-white text-sm"
                aria-label="Search restaurants or cuisines"
              />
            </div>

            <button
              type="submit"
              className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl transition duration-200 shadow-md shadow-brand-500/20"
            >
              Search
            </button>

            {/* Search Dropdown Results */}
            {searchQuery.trim() && (
              <div className="absolute left-1/2 -translate-x-1/2 w-[95%] md:w-full md:max-w-md mt-2 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl shadow-xl z-50 overflow-hidden text-left py-1">
                {filteredDropdownResults.length > 0 ? (
                  filteredDropdownResults.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => navigate(`/restaurants/${r.id}`)}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition duration-150 border-b border-gray-50 dark:border-zinc-900 last:border-b-0"
                    >
                      <img
                        src={r.image}
                        alt={r.name}
                        className="w-8 h-8 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-900 dark:text-white text-xs md:text-sm truncate">{r.name}</h4>
                      </div>
                      <div className="flex items-center gap-0.5 bg-green-500/10 dark:bg-green-400/5 px-2 py-0.5 rounded-lg font-bold text-[10px] md:text-xs text-green-600 dark:text-green-400 flex-shrink-0 border border-green-500/10">
                        <span>{r.rating}</span>
                        <HiStar className="w-3 h-3 fill-current" />
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-3 text-xs text-gray-500 dark:text-gray-400 text-center font-medium">
                    No matching restaurants found
                  </div>
                )}
              </div>
            )}
          </motion.form>
        </div>
      </section>

      {/* Wrapper for below-hero content with subtle dark-mode glow */}
      <div className="relative w-full overflow-hidden flex-1 flex flex-col">
        {/* Subtle dark-mode red highlight glows behind all sections */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none opacity-0 dark:opacity-100 bg-[radial-gradient(circle_at_top,_rgba(226,55,68,0.18),_transparent_65%)] z-0" />
        <div className="absolute top-[35%] left-1/4 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none opacity-0 dark:opacity-100 bg-[radial-gradient(circle,_rgba(226,55,68,0.12),_transparent_70%)] z-0" />
        <div className="absolute bottom-10 right-1/4 translate-x-1/2 w-[700px] h-[700px] pointer-events-none opacity-0 dark:opacity-100 bg-[radial-gradient(circle,_rgba(226,55,68,0.14),_transparent_70%)] z-0" />

        {/* Popular Categories */}
        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              Inspiration for your first order
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Browse restaurants by popular cuisines</p>
          </div>
        </div>

        <div className="relative group/carousel">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => scrollCategories('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 p-3 rounded-full bg-white dark:bg-zinc-900 text-gray-700 dark:text-gray-300 shadow-xl border border-gray-100 dark:border-gray-800 hover:scale-110 hover:bg-brand-500 hover:text-white dark:hover:bg-brand-500 dark:hover:text-white transition duration-300 focus:outline-none hidden md:flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 pointer-events-none group-hover/carousel:pointer-events-auto"
            aria-label="Scroll left"
          >
            <HiChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={categoriesRef}
            onScroll={handleScroll}
            className={`flex gap-4 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory -mx-4 px-4 md:-mx-0 md:px-0 transition-all duration-300 ${isScrolling ? 'scrollbar-sleek' : 'scrollbar-none'
              }`}
          >
            {loading ? (
              Array(6).fill(null).map((_, i) => (
                <div key={i} className="animate-pulse bg-transparent p-2 flex flex-col items-center space-y-3 w-24 md:w-28 flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gray-200 dark:bg-zinc-800" />
                  <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-12" />
                </div>
              ))
            ) : (
              categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.name)}
                  className="group bg-transparent p-2 flex flex-col items-center text-center transition duration-300 focus:outline-none w-24 md:w-28 flex-shrink-0 snap-center"
                >
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden mb-2.5 md:mb-3 border-2 border-transparent group-hover:border-brand-500 transition duration-350 shadow-md group-hover:shadow-lg">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-bold text-xs md:text-sm text-gray-800 dark:text-white group-hover:text-brand-500 transition-colors line-clamp-1">
                    {category.name}
                  </span>
                </button>
              ))
            )}
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => scrollCategories('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 p-3 rounded-full bg-white dark:bg-zinc-900 text-gray-700 dark:text-gray-300 shadow-xl border border-gray-100 dark:border-gray-800 hover:scale-110 hover:bg-brand-500 hover:text-white dark:hover:bg-brand-500 dark:hover:text-white transition duration-300 focus:outline-none hidden md:flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 pointer-events-none group-hover/carousel:pointer-events-auto"
            aria-label="Scroll right"
          >
            <HiChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Recently Viewed Restaurants */}
      {recentlyViewed.length > 0 && (
        <section className="bg-transparent border-y border-gray-100 dark:border-gray-800 py-12 md:py-16 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">
              Recently Viewed
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">Quickly jump back to your recent discovery history</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
              {recentlyViewed.map((restaurant) => (
                <div key={restaurant.id} className="relative group">
                  <RestaurantCard restaurant={restaurant} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              Trending Restaurants
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Highly-rated foodie spots in town</p>
          </div>
          <button
            onClick={() => navigate('/restaurants')}
            className="flex items-center gap-1 text-sm font-bold text-brand-500 hover:text-brand-600 transition"
          >
            See all restaurants
            <HiChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading ? (
            Array(3).fill(null).map((_, i) => <SkeletonCard key={i} />)
          ) : (
            featuredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))
          )}
        </div>
      </section>
      </div>
    </div>
  );
}

export default Home;
