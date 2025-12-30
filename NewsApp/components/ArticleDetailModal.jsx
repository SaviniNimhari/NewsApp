'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Heart, Share2, Calendar, User } from 'lucide-react';
import Image from 'next/image';
import { formatRelativeDate, getFallbackImage } from '@/lib/utils';


export function ArticleDetailModal({ article, isOpen, onClose, isFavorite, onToggleFavorite }) {
  const [imageError, setImageError] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.description,
          url: article.url,
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          copyToClipboard();
        }
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(article.url);
    alert('Link copied to clipboard!');
  };

  if (!isOpen || !article) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="absolute inset-4 md:inset-8 lg:inset-16 bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Header with Image */}
          <div className="relative h-72 flex-shrink-0">
            <Image
              src={imageError ? getFallbackImage() : (article.urlToImage || getFallbackImage())}
              alt={article.title}
              fill
              className="object-cover"
              onError={() => setImageError(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-3 bg-white/90 dark:bg-gray-900/90 rounded-full backdrop-blur-xl hover:bg-white dark:hover:bg-gray-800 transition-all z-10"
            >
              <X className="h-6 w-6 text-gray-900 dark:text-white" />
            </button>

            {/* Action Buttons */}
            <div className="absolute top-4 left-4 flex space-x-2 z-10">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite();
                }}
                className="p-3 bg-white/90 dark:bg-gray-900/90 rounded-full backdrop-blur-xl hover:bg-white dark:hover:bg-gray-800 transition-all"
              >
                <Heart
                  className={`h-6 w-6 transition-all ${
                    isFavorite
                      ? 'fill-rose-500 text-rose-500'
                      : 'text-gray-900 dark:text-white'
                  }`}
                />
              </button>

              <button
                onClick={handleShare}
                className="p-3 bg-white/90 dark:bg-gray-900/90 rounded-full backdrop-blur-xl hover:bg-white dark:hover:bg-gray-800 transition-all"
              >
                <Share2 className="h-6 w-6 text-gray-900 dark:text-white" />
              </button>
            </div>

            {/* Source Info */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {article.source?.name && (
                  <div className="flex items-center space-x-2 px-4 py-2 bg-white/95 dark:bg-gray-900/95 rounded-full backdrop-blur-xl">
                    <User className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {article.source.name}
                    </span>
                  </div>
                )}
                
                {article.publishedAt && (
                  <div className="flex items-center space-x-2 px-4 py-2 bg-white/95 dark:bg-gray-900/95 rounded-full backdrop-blur-xl">
                    <Calendar className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {formatRelativeDate(article.publishedAt)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-8">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-black mb-6 text-gray-900 dark:text-white leading-tight">
              {article.title}
            </h1>

            {/* Author */}
            {article.author && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                By <span className="font-semibold text-purple-600 dark:text-purple-400">{article.author}</span>
              </p>
            )}

            {/* Description */}
            {article.description && (
              <div className="mb-6 p-6 bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-600 rounded-lg">
                <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
                  {article.description}
                </p>
              </div>
            )}

            {/* Content */}
            {article.content && (
              <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {article.content.replace(/\[\+\d+ chars\]/, '')}
                </p>
              </div>
            )}

            {/* Read Full Article Button */}
            <div className="mt-8 flex justify-center">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl shadow-lg hover:shadow-xl transition-all text-white font-bold text-lg"
              >
                <span>Read Full Article on Source</span>
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
