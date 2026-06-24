import React, { Suspense, lazy, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import { AnimatePresence, motion } from 'framer-motion';

// Lazy load pages for optimized performance
const Home = lazy(() => import('./pages/Home'));
const Listing = lazy(() => import('./pages/Listing'));
const Details = lazy(() => import('./pages/Details'));
const Favorites = lazy(() => import('./pages/Favorites'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Loader placeholder
function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[50vh] bg-gray-50 dark:bg-black">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-500 rounded-full animate-spin" />
        <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">Loading BiteFinder...</span>
      </div>
    </div>
  );
}

export function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1500); // 1.5 second splash
    return () => clearTimeout(timer);
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <FavoritesProvider>
          <Router>
            <AnimatePresence mode="wait">
              {showSplash ? (
                <motion.div
                  key="splash"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="fixed inset-0 bg-brand-500 z-50 flex flex-col items-center justify-center select-none"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 120, damping: 14 }}
                    layoutId="main-logo-branding"
                    className="text-4xl md:text-6xl font-serif tracking-tight text-white flex items-center justify-center font-extrabold"
                  >
                    Bite<span className="font-bold tracking-tight text-white ml-0.5">Finder</span>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="app"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col min-h-screen"
                >
                  <Navbar />
                  <main className="flex-1 flex flex-col">
                    <Suspense fallback={<PageLoader />}>
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/restaurants" element={<Listing />} />
                        <Route path="/restaurants/:id" element={<Details />} />
                        <Route path="/favorites" element={<Favorites />} />
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </Suspense>
                  </main>
                  <Footer />
                </motion.div>
              )}
            </AnimatePresence>
          </Router>
        </FavoritesProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
