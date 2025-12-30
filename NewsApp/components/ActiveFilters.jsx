'use client';

import { X } from 'lucide-react';
import { CATEGORIES, LANGUAGES } from '@/lib/types';

export function ActiveFilters({ filters, searchQuery, onClearFilter, onClearAll }) {
  const activeFilters = [];

  // Check for active search query
  if (searchQuery && searchQuery.trim()) {
    activeFilters.push({
      label: `Search: "${searchQuery}"`,
      key: 'search',
    });
  }

  // Check for category filter
  if (filters.category && filters.category !== 'general') {
    const categoryLabel = CATEGORIES.find(c => c.value === filters.category)?.label;
    activeFilters.push({
      label: `Category: ${categoryLabel}`,
      key: 'category',
    });
  }

  // Check for language filter
  if (filters.language && filters.language !== 'en') {
    const languageLabel = LANGUAGES.find(l => l.value === filters.language)?.label;
    activeFilters.push({
      label: `Language: ${languageLabel}`,
      key: 'language',
    });
  }

  // Check for date range
  if (filters.from) {
    activeFilters.push({
      label: `From: ${new Date(filters.from).toLocaleDateString()}`,
      key: 'from',
    });
  }

  if (filters.to) {
    activeFilters.push({
      label: `To: ${new Date(filters.to).toLocaleDateString()}`,
      key: 'to',
    });
  }

  // Check for sort option
  if (filters.sortBy && filters.sortBy !== 'publishedAt') {
    const sortLabel = filters.sortBy === 'relevancy' ? 'Relevance' : filters.sortBy === 'popularity' ? 'Popularity' : 'Latest';
    activeFilters.push({
      label: `Sort: ${sortLabel}`,
      key: 'sortBy',
    });
  }

  if (activeFilters.length === 0) return null;

  return (
    <div className="mb-6 p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-purple-900 dark:text-purple-300">
          Active Filters ({activeFilters.length})
        </h4>
        <button
          onClick={onClearAll}
          className="text-xs text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-200 font-medium transition-colors"
        >
          Clear All
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {activeFilters.map((filter) => (
          <div
            key={filter.key}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 border border-purple-300 dark:border-purple-700 rounded-full text-sm text-gray-900 dark:text-white"
          >
            <span>{filter.label}</span>
            <button
              onClick={() => onClearFilter(filter.key)}
              className="p-0.5 hover:bg-purple-100 dark:hover:bg-purple-800 rounded-full transition-colors"
              aria-label={`Remove ${filter.label} filter`}
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
