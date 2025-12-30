'use client';

import { motion } from 'framer-motion';
import { Calendar, Globe, ArrowUpDown } from 'lucide-react';
import { CATEGORIES, SORT_OPTIONS, LANGUAGES } from '@/lib/types';

export function Filters({ filters, onFilterChange }) {
  return (
    <div className="space-y-4">
      {/* Category Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => (
          <button
            key={category.value}
            onClick={() => onFilterChange({ category: category.value })}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filters.category === category.value
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white'
            }`}
          >
            {category.label}
          </button>
        ))}
      </motion.div>

      {/* Advanced Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg"
      >
          {/* Sort By */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-medium">
              <ArrowUpDown className="h-4 w-4" />
              <span>Sort By</span>
            </label>
            <select
              value={filters.sortBy || 'publishedAt'}
              onChange={(e) => onFilterChange({ sortBy: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Language */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-medium">
              <Globe className="h-4 w-4" />
              <span>Language</span>
            </label>
            <select
              value={filters.language || 'en'}
              onChange={(e) => onFilterChange({ language: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          {/* Date From */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-medium">
              <Calendar className="h-4 w-4" />
              <span>From Date</span>
            </label>
            <input
              type="date"
              value={filters.from || ''}
              onChange={(e) => onFilterChange({ from: e.target.value })}
              max={filters.to || new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          {/* Date To */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-medium">
              <Calendar className="h-4 w-4" />
              <span>To Date</span>
            </label>
            <input
              type="date"
              value={filters.to || ''}
              onChange={(e) => onFilterChange({ to: e.target.value })}
              min={filters.from || ''}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
        </motion.div>
    </div>
  );
}
