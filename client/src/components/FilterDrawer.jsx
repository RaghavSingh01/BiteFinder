import { HiX, HiFilter, HiSearch } from 'react-icons/hi';

export function FilterDrawer({
  filters,
  setFilters,
  sortBy,
  setSortBy,
  isOpen,
  onClose,
  totalResults,
  onClearAll,
  searchVal,
  setSearchVal
}) {
  const toggleFilter = (key) => {
    setFilters(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handlePriceChange = (priceOption) => {
    setFilters(prev => ({
      ...prev,
      priceRange: prev.priceRange === priceOption ? '' : priceOption
    }));
  };

  const resetFilters = () => {
    if (onClearAll) {
      onClearAll();
    } else {
      setFilters({
        rating4Plus: false,
        pureVeg: false,
        openNow: false,
        fastDelivery: false,
        priceRange: ''
      });
      setSortBy('popularity');
    }
  };

  const drawerContent = (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 text-gray-900 dark:text-white p-6">
      <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-zinc-900">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <HiFilter className="w-5 h-5 text-brand-500" />
          Filters & Sort
        </h3>
        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400"
          aria-label="Close filters"
        >
          <HiX className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-6 space-y-8">
        {/* Sort Section */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-3">Sort By</h4>
          <div className="grid grid-cols-1 gap-2">
            {[
              { id: 'popularity', label: 'Popularity' },
              { id: 'rating', label: 'Rating: High to Low' },
              { id: 'deliveryTime', label: 'Delivery Time: Low to High' }
            ].map(option => (
              <button
                key={option.id}
                onClick={() => setSortBy(prev => prev === option.id ? '' : option.id)}
                className={`text-left px-4 py-3 rounded-xl border text-sm font-semibold transition ${
                  sortBy === option.id
                    ? 'border-transparent bg-black/5 dark:bg-white/10 backdrop-blur-md text-brand-500 dark:text-white font-extrabold shadow-sm'
                    : 'border-gray-100 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-900/50 text-gray-700 dark:text-gray-300'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Filters */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-3">Refine By</h4>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => toggleFilter('rating4Plus')}
              className={`px-4 py-2.5 rounded-full border text-sm font-semibold transition ${
                filters.rating4Plus
                  ? 'border-brand-500 bg-brand-500 text-white'
                  : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              Rating 4.0+
            </button>
            <button
              onClick={() => toggleFilter('pureVeg')}
              className={`px-4 py-2.5 rounded-full border text-sm font-semibold transition ${
                filters.pureVeg
                  ? 'border-green-600 bg-green-600 text-white'
                  : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              Pure Veg
            </button>
            <button
              onClick={() => toggleFilter('openNow')}
              className={`px-4 py-2.5 rounded-full border text-sm font-semibold transition ${
                filters.openNow
                  ? 'border-brand-500 bg-brand-500 text-white'
                  : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              Open Now
            </button>
            <button
              onClick={() => toggleFilter('fastDelivery')}
              className={`px-4 py-2.5 rounded-full border text-sm font-semibold transition ${
                filters.fastDelivery
                  ? 'border-brand-500 bg-brand-500 text-white'
                  : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              Fast Delivery (≤ 30 mins)
            </button>
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-3">Price Range</h4>
          <div className="flex gap-2">
            {[
              { id: 'low', label: '₹ (Under 400)' },
              { id: 'medium', label: '₹₹ (400 - 600)' },
              { id: 'high', label: '₹ Premium (600+)' }
            ].map(option => (
              <button
                key={option.id}
                onClick={() => handlePriceChange(option.id)}
                className={`flex-1 px-3 py-2.5 rounded-xl border text-xs font-bold text-center transition ${
                  filters.priceRange === option.id
                    ? 'border-transparent bg-black/5 dark:bg-white/10 backdrop-blur-md text-brand-500 dark:text-white font-extrabold shadow-sm'
                    : 'border-gray-200 dark:border-zinc-850 hover:bg-gray-50 dark:hover:bg-zinc-900/50 text-gray-700 dark:text-gray-300'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex gap-4 mt-auto">
        <button
          onClick={resetFilters}
          className="flex-1 py-3 text-center text-sm font-bold text-gray-500 hover:text-brand-500 transition focus:outline-none"
        >
          Reset All
        </button>
        <button
          onClick={onClose}
          className="flex-1 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl transition duration-200 focus:outline-none shadow-md shadow-brand-500/10"
        >
          Show {totalResults} Places
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Drawer Slide-in */}
      <div className={`fixed inset-0 z-50 transition-all duration-300 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
        <div className={`absolute bottom-0 inset-x-0 max-h-[85vh] rounded-t-3xl overflow-hidden transition-transform duration-300 transform ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
          {drawerContent}
        </div>
      </div>

      {/* Desktop Persistent / Modal Sidebar */}
      <div className="hidden md:block w-72 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-2xl h-fit sticky top-24 p-5 shadow-sm space-y-5">
        
        {/* Desktop Search bar integrated above filters */}
        <div className="relative">
          <HiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchVal || ''}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full bg-gray-50 dark:bg-zinc-900/50 border border-gray-150 dark:border-zinc-850 rounded-xl py-2 pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm"
            aria-label="Search restaurants"
          />
        </div>

        <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-zinc-900">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <HiFilter className="w-5 h-5 text-brand-500" />
            Filters & Sort
          </h3>
          <button
            onClick={resetFilters}
            className="text-xs font-bold text-gray-400 hover:text-brand-500 transition"
          >
            Clear All
          </button>
        </div>

        <div className="space-y-6">
          {/* Sorting */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Sort By</h4>
            <div className="flex flex-col gap-1.5">
              {[
                { id: 'popularity', label: 'Popularity' },
                { id: 'rating', label: 'Rating: High to Low' },
                { id: 'deliveryTime', label: 'Delivery Time' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setSortBy(prev => prev === opt.id ? '' : opt.id)}
                  className={`text-left text-sm px-3 py-2 rounded-lg font-semibold transition border border-transparent ${
                    sortBy === opt.id
                      ? 'bg-black/5 dark:bg-white/10 backdrop-blur-md text-brand-500 dark:text-white font-bold border-black/5 dark:border-white/5 shadow-sm'
                      : 'hover:bg-gray-50 dark:hover:bg-zinc-900 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Filters */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Filter By</h4>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold select-none group">
                <div className={`w-4.5 h-4.5 rounded flex items-center justify-center border transition-all duration-200 shrink-0 ${
                  filters.rating4Plus
                    ? 'bg-brand-500 border-brand-500 text-white'
                    : 'border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/30 backdrop-blur-sm group-hover:border-gray-400 dark:group-hover:border-zinc-500'
                }`}>
                  {filters.rating4Plus && (
                    <svg className="w-2.5 h-2.5 stroke-current stroke-[3] fill-none" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={filters.rating4Plus}
                  onChange={() => toggleFilter('rating4Plus')}
                  className="sr-only"
                />
                <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Rating 4.0+</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold select-none group">
                <div className={`w-4.5 h-4.5 rounded flex items-center justify-center border transition-all duration-200 shrink-0 ${
                  filters.pureVeg
                    ? 'bg-brand-500 border-brand-500 text-white'
                    : 'border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/30 backdrop-blur-sm group-hover:border-gray-400 dark:group-hover:border-zinc-500'
                }`}>
                  {filters.pureVeg && (
                    <svg className="w-2.5 h-2.5 stroke-current stroke-[3] fill-none" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={filters.pureVeg}
                  onChange={() => toggleFilter('pureVeg')}
                  className="sr-only"
                />
                <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Pure Veg</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold select-none group">
                <div className={`w-4.5 h-4.5 rounded flex items-center justify-center border transition-all duration-200 shrink-0 ${
                  filters.openNow
                    ? 'bg-brand-500 border-brand-500 text-white'
                    : 'border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/30 backdrop-blur-sm group-hover:border-gray-400 dark:group-hover:border-zinc-500'
                }`}>
                  {filters.openNow && (
                    <svg className="w-2.5 h-2.5 stroke-current stroke-[3] fill-none" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={filters.openNow}
                  onChange={() => toggleFilter('openNow')}
                  className="sr-only"
                />
                <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Open Now</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold select-none group">
                <div className={`w-4.5 h-4.5 rounded flex items-center justify-center border transition-all duration-200 shrink-0 ${
                  filters.fastDelivery
                    ? 'bg-brand-500 border-brand-500 text-white'
                    : 'border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900/30 backdrop-blur-sm group-hover:border-gray-400 dark:group-hover:border-zinc-500'
                }`}>
                  {filters.fastDelivery && (
                    <svg className="w-2.5 h-2.5 stroke-current stroke-[3] fill-none" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={filters.fastDelivery}
                  onChange={() => toggleFilter('fastDelivery')}
                  className="sr-only"
                />
                <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Fast Delivery</span>
              </label>
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Price Range</h4>
            <div className="flex flex-col gap-1.5">
              {[
                { id: 'low', label: 'Under ₹400' },
                { id: 'medium', label: '₹400 - ₹600' },
                { id: 'high', label: 'Over ₹600' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => handlePriceChange(opt.id)}
                  className={`text-left text-sm px-3 py-2 rounded-lg font-semibold transition border border-transparent ${
                    filters.priceRange === opt.id
                      ? 'bg-black/5 dark:bg-white/10 backdrop-blur-md text-brand-500 dark:text-white font-bold border-black/5 dark:border-white/5 shadow-sm'
                      : 'hover:bg-gray-50 dark:hover:bg-zinc-900 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default FilterDrawer;
