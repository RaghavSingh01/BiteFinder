import React, { useState, useRef, useEffect } from 'react';
import { HiChevronDown } from 'react-icons/hi2';

export default function SortDropdown({ value, onChange, options, className = "inline-block w-44", buttonClassName = "py-1.5 px-3.5 text-xs font-bold text-gray-800 dark:text-gray-200" }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close the dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  return (
    <div className={`relative text-left ${className}`} ref={containerRef}>
      <div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`inline-flex items-center gap-1.5 justify-between w-full bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-gray-200 dark:border-zinc-800 rounded-xl transition-all duration-200 hover:bg-white dark:hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 shadow-sm cursor-pointer ${buttonClassName}`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span>{selectedOption?.label}</span>
          <HiChevronDown className={`w-3.5 h-3.5 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 z-20 mt-2 w-full origin-top-right rounded-xl bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg border border-gray-100 dark:border-zinc-900 shadow-xl focus:outline-none overflow-y-auto max-h-60 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="py-1" role="listbox">
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs font-bold transition-colors duration-150 flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-brand-500 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-900'
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  {option.label}
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
