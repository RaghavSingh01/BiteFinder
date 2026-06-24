import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-transparent border-t border-gray-200 dark:border-gray-800 transition-colors duration-200 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Info */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <span className="text-2xl font-serif tracking-tight text-gray-900 dark:text-white flex items-center font-extrabold">
              Bite<span className="font-sans font-bold tracking-tight text-brand-500 ml-0.5">Finder</span>
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Find and discover the best places to eat, drink, and indulge. Your ultimate food companion.
            </p>
          </div>

          {/* About */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-4">About</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/about" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-500 transition">
                  Who We Are
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-500 transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-500 transition">
                  Work With Us
                </Link>
              </li>
            </ul>
          </div>

          {/* For Restaurants */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-4">For Restaurants</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/partner" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-500 transition">
                  Partner With Us
                </Link>
              </li>
              <li>
                <Link to="/apps" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-500 transition">
                  Apps For You
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-4">Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/privacy" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-500 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-500 transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} BiteFinder Ltd. All rights reserved.</p>
          <div className="mt-4 sm:mt-0 flex space-x-6">
            <span className="hover:text-brand-500 cursor-pointer">Facebook</span>
            <span className="hover:text-brand-500 cursor-pointer">Twitter</span>
            <span className="hover:text-brand-500 cursor-pointer">Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
