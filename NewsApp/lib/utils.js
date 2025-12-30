import { format, formatDistanceToNow, parseISO } from 'date-fns';

/**
 * Merge Tailwind CSS classes
 */
export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

/**
 * Format date to relative time (e.g., "2 hours ago")
 */
export function formatRelativeDate(dateString) {
  try {
    const date = parseISO(dateString);
    return formatDistanceToNow(date, { addSuffix: true });
  } catch {
    return 'Unknown date';
  }
}

/**
 * Format date to readable format
 */
export function formatDate(dateString, formatString = 'MMM d, yyyy') {
  try {
    const date = parseISO(dateString);
    return format(date, formatString);
  } catch {
    return 'Unknown date';
  }
}

/**
 * Truncate text to specified length
 */
export function truncateText(text, maxLength = 150) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

/**
 * Get fallback image URL
 */
export function getFallbackImage() {
  return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect width="400" height="300" fill="%23ddd"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23999"%3ENo Image%3C/text%3E%3C/svg%3E';
}

/**
 * Debounce function for search input
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Generate shareable URL with query params
 */
export function generateShareUrl(filters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value && value !== '' && key !== 'page') {
      params.set(key, value);
    }
  });
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

/**
 * Local storage helpers for favorites
 */
export const favorites = {
  get: () => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem('newsflow_favorites');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  },
  set: (articles) => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('newsflow_favorites', JSON.stringify(articles));
    } catch (error) {
      console.error('Failed to save favorites:', error);
    }
  },
  add: (article) => {
    const current = favorites.get();
    const updated = [article, ...current.filter(a => a.url !== article.url)];
    favorites.set(updated.slice(0, 50)); // Limit to 50 favorites
  },
  remove: (url) => {
    const current = favorites.get();
    favorites.set(current.filter(a => a.url !== url));
  },
  has: (url) => {
    const current = favorites.get();
    return current.some(a => a.url === url);
  },
};

/**
 * Validate API key
 */
export function hasValidApiKey() {
  return !!process.env.NEXT_PUBLIC_NEWS_API_KEY;
}
