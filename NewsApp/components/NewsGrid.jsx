'use client';

import { NewsCard } from './NewsCard';
import { SkeletonCard } from './SkeletonCard';
import { EmptyState } from './EmptyState';
import { motion } from 'framer-motion';

export function NewsGrid({ articles, loading, isFavorite, onToggleFavorite, onOpenDetail }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return <EmptyState />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {articles.map((article, index) => (
        <NewsCard
          key={article.url}
          article={article}
          isFavorite={isFavorite(article.url)}
          onToggleFavorite={onToggleFavorite}
          onOpenDetail={onOpenDetail}
          index={index}
        />
      ))}
    </motion.div>
  );
}
