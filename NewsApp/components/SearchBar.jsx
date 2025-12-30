'use client';

import { useState, useEffect, useCallback } from 'react';
import { debounce } from '@/lib/utils';

export function SearchBar({ initialValue = '', onSearch }) {
  const [value, setValue] = useState(initialValue);

  const debouncedSearch = useCallback(
    debounce((searchValue) => {
      onSearch(searchValue);
    }, 500),
    [onSearch]
  );

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    debouncedSearch(newValue);
  };

  const handleClear = () => {
    setValue('');
    onSearch('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full relative">
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Search breaking news, trending topics, or sources..."
        className="w-full px-6 py-3.5 bg-white dark:bg-gray-800/50 border border-gray-300 dark:border-gray-700 rounded-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition pr-28"
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-28 top-1/2 -translate-y-1/2 p-1 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
        >
          ✕
        </button>
      )}
      <button 
        type="submit"
        className="absolute right-1.5 top-1/2 -translate-y-1/2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-700 hover:to-pink-700 transition text-white font-medium text-sm shadow-lg"
      >
        Search
      </button>
    </form>
  );
}

