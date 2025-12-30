'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { NewsCard } from './NewsCard';
import { EmptyState } from './EmptyState';

export function FavoritesModal({ isOpen, onClose, favorites, onToggleFavorite, isFavorite, onOpenDetail }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="absolute right-0 top-0 h-full w-full md:w-3/4 lg:w-2/3 bg-white dark:bg-gray-900 shadow-2xl overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Saved Articles</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {favorites.length} {favorites.length === 1 ? 'article' : 'articles'} saved
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Close favorites"
              >
                <X className="h-6 w-6 text-gray-900 dark:text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {favorites.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="text-6xl mb-4">📰</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No saved articles yet</h3>
                <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
                  Start saving articles by clicking the heart icon on any news card.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {favorites.map((article, index) => (
                  <NewsCard
                    key={article.url}
                    article={article}
                    isFavorite={true}
                    onToggleFavorite={() => onToggleFavorite(article)}
                    onOpenDetail={onOpenDetail}
                    index={index}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
