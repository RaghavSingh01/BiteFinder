import React from 'react';
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-transparent px-4 text-center py-20">
      <h1 className="text-9xl font-black text-brand-500/20 dark:text-brand-500/10 select-none">404</h1>
      <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-4 mb-2">Page Not Found</h2>
      <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="bg-brand-500 hover:bg-brand-600 text-white font-bold py-3.5 px-6 rounded-xl transition duration-200 shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30"
      >
        Go back home
      </Link>
    </div>
  );
}

export default NotFound;
