'use client';

import { useState, useEffect } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { AdvancedSearchForm } from '@/components/AdvancedSearchForm';
import { ActiveFilters } from '@/components/ActiveFilters';
import { Filters } from '@/components/Filters';
import { NewsGrid } from '@/components/NewsGrid';
import { TrendingNews } from '@/components/TrendingNews';
import { Pagination } from '@/components/Pagination';
import { ArticleDetailModal } from '@/components/ArticleDetailModal';
import { FavoritesModal } from '@/components/FavoritesModal';
import axios from 'axios';

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: 'general',
    country: 'us',
    language: 'en',
    sortBy: 'publishedAt',
    from: '',
    to: '',
  });
  const [favorites, setFavorites] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    fetchNews();
    // Scroll to top when page or filters change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page, filters, searchQuery]);

  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }

    const handleShowFavorites = () => {
      setShowFavorites(true);
    };

    window.addEventListener('showFavorites', handleShowFavorites);
    return () => window.removeEventListener('showFavorites', handleShowFavorites);
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    try {
      // Build params object - NewsAPI doesn't support both country and language
      const params = {
        page,
        category: filters.category,
        sortBy: filters.sortBy,
      };

      // If language is not English, use language filter (no country)
      // Otherwise, use country filter (for English news from specific country)
      if (filters.language && filters.language !== 'en') {
        params.language = filters.language;
      } else {
        params.language = 'en';
        params.country = filters.country;
      }

      // Add optional params only if they have values
      if (searchQuery && searchQuery.trim()) {
        params.q = searchQuery.trim();
      }
      if (filters.from) {
        params.from = filters.from;
      }
      if (filters.to) {
        params.to = filters.to;
      }

      console.log('Fetching news with params:', params);
      const response = await axios.get('/api/news', { params });
      setArticles(response.data.articles || []);
      setTotalResults(response.data.totalResults || 0);
    } catch (error) {
      console.error('Failed to fetch news:', error);
      setArticles([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPage(1);
  };

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
    setPage(1);
  };

  const handleAdvancedSearch = (searchFilters) => {
    setSearchQuery(searchFilters.q || '');
    setFilters({
      ...filters,
      category: searchFilters.category || 'general',
      language: searchFilters.language || 'en',
      sortBy: searchFilters.sortBy || 'publishedAt',
      from: searchFilters.from || '',
      to: searchFilters.to || '',
    });
    setPage(1);
  };

  const handleClearFilter = (filterKey) => {
    if (filterKey === 'search') {
      setSearchQuery('');
    } else if (filterKey === 'category') {
      setFilters({ ...filters, category: 'general' });
    } else if (filterKey === 'language') {
      setFilters({ ...filters, language: 'en' });
    } else if (filterKey === 'from' || filterKey === 'to') {
      setFilters({ ...filters, [filterKey]: '' });
    } else if (filterKey === 'sortBy') {
      setFilters({ ...filters, sortBy: 'publishedAt' });
    }
    setPage(1);
  };

  const handleClearAllFilters = () => {
    setSearchQuery('');
    setFilters({
      category: 'general',
      country: 'us',
      language: 'en',
      sortBy: 'publishedAt',
      from: '',
      to: '',
    });
    setPage(1);
  };

  const toggleFavorite = (article) => {
    const newFavorites = favorites.some((fav) => fav.url === article.url)
      ? favorites.filter((fav) => fav.url !== article.url)
      : [...favorites, article];

    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const isFavorite = (url) => favorites.some((fav) => fav.url === url);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black text-gray-900 dark:text-white transition-colors duration-300">
      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-purple-100 dark:bg-purple-600/20 border border-purple-300 dark:border-purple-500/30 rounded-full text-purple-700 dark:text-purple-300 text-sm font-medium">
            <span>📰</span>
            <span>Real-time News from Around the World</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Stay Informed,<br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
              Stay Ahead
            </span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Discover breaking news from <span className="text-purple-600 dark:text-purple-400 font-semibold">80,000+</span> sources worldwide.<br />
            Search, filter, and save your favorite stories instantly.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
            <div className="p-5 bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg dark:shadow-none hover:shadow-xl dark:hover:border-gray-600 transition-all">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent mb-1">
                80K+
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">News Sources</div>
            </div>

            <div className="p-5 bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg dark:shadow-none hover:shadow-xl dark:hover:border-gray-600 transition-all">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent mb-1">
                1M+
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Daily Updates</div>
            </div>

            <div className="p-5 bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg dark:shadow-none hover:shadow-xl dark:hover:border-gray-600 transition-all">
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 bg-clip-text text-transparent mb-1">
                14+
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">Languages</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <Filters filters={filters} onFilterChange={handleFilterChange} />
        </div>

        {/* Active Filters Display */}
        <ActiveFilters
          filters={filters}
          searchQuery={searchQuery}
          onClearFilter={handleClearFilter}
          onClearAll={handleClearAllFilters}
        />

        {/* News Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <NewsGrid
              articles={articles}
              loading={loading}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
              onOpenDetail={setSelectedArticle}
            />
            {!loading && articles.length > 0 && (
              <div className="mt-8">
                <Pagination
                  currentPage={page}
                  totalResults={totalResults}
                  pageSize={20}
                  onPageChange={setPage}
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <TrendingNews />
          </div>
        </div>
      </div>

      <ArticleDetailModal
        article={selectedArticle}
        isOpen={!!selectedArticle}
        onClose={() => setSelectedArticle(null)}
        isFavorite={selectedArticle ? isFavorite(selectedArticle.url) : false}
        onToggleFavorite={() => selectedArticle && toggleFavorite(selectedArticle)}
      />

      <FavoritesModal
        isOpen={showFavorites}
        onClose={() => setShowFavorites(false)}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        onOpenDetail={setSelectedArticle}
      />
    </div>
  );
}