import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { HiOutlineSun, HiOutlineMoon, HiMenu, HiX, HiHeart, HiHome, HiSearch } from 'react-icons/hi';
import { motion } from 'framer-motion';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 rounded-lg px-2 py-1">
            <motion.span
              layoutId="main-logo-branding"
              className="text-2xl font-serif tracking-tight text-gray-950 dark:text-white flex items-center font-extrabold"
            >
              Bite<span className="font-bold tracking-tight text-brand-500 ml-0.5">Finder</span>
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-sm font-semibold transition duration-200 ${
                  isActive
                    ? 'text-brand-500'
                    : 'text-gray-600 dark:text-gray-300 hover:text-brand-500 dark:hover:text-brand-500'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/restaurants"
              className={({ isActive }) =>
                `text-sm font-semibold transition duration-200 ${
                  isActive
                    ? 'text-brand-500'
                    : 'text-gray-600 dark:text-gray-300 hover:text-brand-500 dark:hover:text-brand-500'
                }`
              }
            >
              Search
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `text-sm font-semibold transition duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'text-brand-500'
                    : 'text-gray-600 dark:text-gray-300 hover:text-brand-500 dark:hover:text-brand-500'
                }`
              }
            >
              <HiHeart className={`w-4.5 h-4.5 ${favorites.length > 0 ? 'text-brand-500 fill-current' : ''}`} />
              Favorites
              {favorites.length > 0 && (
                <span className="bg-brand-500 text-white text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                  {favorites.length}
                </span>
              )}
            </NavLink>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              {theme === 'dark' ? <HiOutlineSun className="w-5 h-5" /> : <HiOutlineMoon className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Right side (hamburger + theme) */}
          <div className="flex items-center space-x-3 md:hidden">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              {theme === 'dark' ? <HiOutlineSun className="w-5 h-5" /> : <HiOutlineMoon className="w-5 h-5" />}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-black transition-colors duration-200">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl text-base font-semibold ${
                  isActive
                    ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`
              }
            >
              <HiHome className="w-5 h-5" />
              Home
            </NavLink>
            <NavLink
              to="/restaurants"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl text-base font-semibold ${
                  isActive
                    ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`
              }
            >
              <HiSearch className="w-5 h-5" />
              Search
            </NavLink>
            <NavLink
              to="/favorites"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl text-base font-semibold ${
                  isActive
                    ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`
              }
            >
              <HiHeart className="w-5 h-5 text-brand-500 fill-current" />
              Favorites
              {favorites.length > 0 && (
                <span className="bg-brand-500 text-white text-xs font-bold rounded-full px-2 py-0.5 ml-auto">
                  {favorites.length}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
