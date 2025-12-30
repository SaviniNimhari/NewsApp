'use client';

import { useState } from 'react';
import { Search, Calendar, Globe, Filter, X } from 'lucide-react';
import { CATEGORIES, LANGUAGES } from '@/lib/types';

export function AdvancedSearchForm({ onSearch, initialFilters = {} }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchData, setSearchData] = useState({
    keyword: initialFilters.q || '',
    category: initialFilters.category || 'general',
    language: initialFilters.language || 'en',
    dateFrom: initialFilters.from || '',
    dateTo: initialFilters.to || '',
    sortBy: initialFilters.sortBy || 'publishedAt',
  });

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const filters = {
      q: searchData.keyword,
      category: searchData.category,
      language: searchData.language,
      sortBy: searchData.sortBy,
    };

    if (searchData.dateFrom) {
      filters.from = searchData.dateFrom;
    }
    if (searchData.dateTo) {
      filters.to = searchData.dateTo;
    }

    onSearch(filters);
    setIsOpen(false);
  };

  const handleReset = () => {
    const resetData = {
      keyword: '',
      category: 'general',
      language: 'en',
      dateFrom: '',
      dateTo: '',
      sortBy: 'publishedAt',
    };
    setSearchData(resetData);
    onSearch({ category: 'general', language: 'en', sortBy: 'publishedAt' });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="w-full">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors mb-4"
      >
        <Filter className="h-4 w-4" />
        <span>{isOpen ? 'Hide' : 'Show'} Advanced Search</span>
      </button>

      {/* Advanced Search Form */}
      {isOpen && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-lg space-y-6 mb-8">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Search className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              Advanced Search
            </h3>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Keyword Search */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
              <Search className="h-4 w-4 inline mr-2" />
              Keyword
            </label>
            <input
              type="text"
              value={searchData.keyword}
              onChange={(e) => handleInputChange('keyword', e.target.value)}
              placeholder="Search for news articles..."
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Enter keywords like "technology", "sports", or "climate change"
            </p>
          </div>

          {/* Grid Layout for Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Category */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Category
              </label>
              <select
                value={searchData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Language */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                <Globe className="h-4 w-4 inline mr-2" />
                Language
              </label>
              <select
                value={searchData.language}
                onChange={(e) => handleInputChange('language', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Sort By
              </label>
              <select
                value={searchData.sortBy}
                onChange={(e) => handleInputChange('sortBy', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
              >
                <option value="publishedAt">Latest First</option>
                <option value="relevancy">Most Relevant</option>
                <option value="popularity">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                <Calendar className="h-4 w-4 inline mr-2" />
                From Date
              </label>
              <input
                type="date"
                value={searchData.dateFrom}
                onChange={(e) => handleInputChange('dateFrom', e.target.value)}
                max={searchData.dateTo || today}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                <Calendar className="h-4 w-4 inline mr-2" />
                To Date
              </label>
              <input
                type="date"
                value={searchData.dateTo}
                onChange={(e) => handleInputChange('dateTo', e.target.value)}
                min={searchData.dateFrom}
                max={today}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              Reset Filters
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-6 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                Search News
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
