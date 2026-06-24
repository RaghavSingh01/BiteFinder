import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getRestaurants } from '../services/api';
import useDebounce from '../hooks/useDebounce';
import RestaurantCard from '../components/RestaurantCard';
import { SkeletonCard } from '../components/SkeletonCard';
import FilterDrawer from '../components/FilterDrawer';
import EmptyState from '../components/EmptyState';
import { HiSearch } from 'react-icons/hi';
import { HiAdjustmentsHorizontal } from 'react-icons/hi2';

export function Listing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search input state
  const [searchVal, setSearchVal] = useState(searchParams.get('search') || '');
  const debouncedSearch = useDebounce(searchVal, 300);

  // Filter Drawer State (for mobile drawer trigger)
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter States
  const [filters, setFilters] = useState({
    rating4Plus: searchParams.get('rating4Plus') === 'true',
    pureVeg: searchParams.get('pureVeg') === 'true',
    openNow: searchParams.get('openNow') === 'true',
    fastDelivery: searchParams.get('fastDelivery') === 'true',
    priceRange: searchParams.get('priceRange') || '' // 'low' | 'medium' | 'high' | ''
  });

  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || '');

  // Load category param if navigated from home page category bubble
  const categoryParam = searchParams.get('category') || '';

  // Synchronize search params with URL
  useEffect(() => {
    const params = {};
    if (debouncedSearch) params.search = debouncedSearch;
    if (categoryParam) params.category = categoryParam;
    if (filters.rating4Plus) params.rating4Plus = 'true';
    if (filters.pureVeg) params.pureVeg = 'true';
    if (filters.openNow) params.openNow = 'true';
    if (filters.fastDelivery) params.fastDelivery = 'true';
    if (filters.priceRange) params.priceRange = filters.priceRange;
    if (sortBy) params.sortBy = sortBy;

    setSearchParams(params);
  }, [debouncedSearch, categoryParam, filters, sortBy]);

  // Fetch all restaurants from server
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        const data = await getRestaurants();
        setRestaurants(data);
      } catch (error) {
        console.error('Error loading restaurants:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  // Filter and Sort Restaurants client-side
  const filteredAndSortedRestaurants = React.useMemo(() => {
    let result = [...restaurants];

    // 1. Search Query (name or cuisines matches)
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(query) ||
          r.cuisine.some((c) => c.toLowerCase().includes(query))
      );
    }

    // 2. Category Parameter (from Home page quick links)
    if (categoryParam) {
      const cat = categoryParam.toLowerCase();
      result = result.filter((r) =>
        r.cuisine.some((c) => c.toLowerCase().includes(cat))
      );
    }

    // 3. Quick Filter: Rating 4.0+
    if (filters.rating4Plus) {
      result = result.filter((r) => r.rating >= 4.0);
    }

    // 4. Quick Filter: Pure Veg
    if (filters.pureVeg) {
      result = result.filter((r) => r.isVegOnly === true);
    }

    // 5. Quick Filter: Open Now
    if (filters.openNow) {
      result = result.filter((r) => r.isOpenNow === true);
    }

    // 6. Quick Filter: Fast Delivery
    if (filters.fastDelivery) {
      result = result.filter((r) => r.deliveryTime <= 30);
    }

    // 7. Price Range Filter
    if (filters.priceRange) {
      if (filters.priceRange === 'low') {
        result = result.filter((r) => r.priceForTwo < 400);
      } else if (filters.priceRange === 'medium') {
        result = result.filter((r) => r.priceForTwo >= 400 && r.priceForTwo <= 600);
      } else if (filters.priceRange === 'high') {
        result = result.filter((r) => r.priceForTwo > 600);
      }
    }

    // 8. Sorting
    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'deliveryTime') {
      result.sort((a, b) => a.deliveryTime - b.deliveryTime);
    } // 'popularity' keeps default response ordering

    return result;
  }, [restaurants, debouncedSearch, categoryParam, filters, sortBy]);

  const clearCategoryFilter = () => {
    const updatedParams = new URLSearchParams(searchParams);
    updatedParams.delete('category');
    setSearchParams(updatedParams);
  };

  const handleClearAll = () => {
    setSearchVal('');
    setFilters({
      rating4Plus: false,
      pureVeg: false,
      openNow: false,
      fastDelivery: false,
      priceRange: ''
    });
    setSortBy('');
    setSearchParams({});
  };

  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      {/* Mobile Search and Filter Button (Hidden on Desktop) */}
      <div className="flex gap-4 mb-8 md:hidden">
        <div className="relative flex-1">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for restaurants, cuisines or dishes..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm"
            aria-label="Search restaurants"
          />
        </div>
        <button
          onClick={() => setIsFilterOpen(true)}
          className="md:hidden flex items-center justify-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-4 py-3.5 rounded-2xl font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm"
        >
          <HiAdjustmentsHorizontal className="w-5 h-5 text-gray-500" />
          Filters & Sort
        </button>
      </div>

      {/* Category indicator if active */}
      {categoryParam && (
        <div className="flex items-center gap-2 mb-6 bg-brand-50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400 px-4 py-2.5 rounded-xl w-fit text-sm font-semibold">
          <span>Cuisine: {categoryParam}</span>
          <button
            onClick={clearCategoryFilter}
            className="p-0.5 rounded-full hover:bg-brand-100 dark:hover:bg-brand-900"
            aria-label="Clear cuisine filter"
          >
            &times;
          </button>
        </div>
      )}

      {/* Main Grid content */}
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Sticky Filters Sidebar/Drawer */}
        <FilterDrawer
          filters={filters}
          setFilters={setFilters}
          sortBy={sortBy}
          setSortBy={setSortBy}
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          totalResults={filteredAndSortedRestaurants.length}
          onClearAll={handleClearAll}
          searchVal={searchVal}
          setSearchVal={setSearchVal}
        />

        {/* Restaurant Cards Container */}
        <div className="flex-1 w-full">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(6).fill(null).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filteredAndSortedRestaurants.length === 0 ? (
            <EmptyState
              title="No restaurants matched your filters"
              description="Try adjusting your search keywords, rating tags, price ranges or vegetarian settings to find matches."
              actionLabel="Clear All Filters"
              onAction={handleClearAll}
            />
          ) : (
            <>
              <div className="mb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Showing {filteredAndSortedRestaurants.length} places
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Listing;
