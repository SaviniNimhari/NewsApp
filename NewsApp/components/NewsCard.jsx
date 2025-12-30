'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, ExternalLink, Calendar, User, TrendingUp, Clock, Bookmark, Share2, BookOpen } from 'lucide-react';
import { formatRelativeDate, truncateText, getFallbackImage } from '@/lib/utils';
import Image from 'next/image';
import { useState } from 'react';

export function NewsCard({ article, isFavorite, onToggleFavorite, onOpenDetail, index = 0 }) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleShare = async (e) => {
    e.stopPropagation();
    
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
    // Using a simple alert since we don't have toast in this component
    alert('Link copied to clipboard!');
  };

  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.1,
        duration: 0.5,
        ease: [0.23, 1, 0.32, 1],
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpenDetail(article)}
      className="group relative cursor-pointer"
    >
      {/* Glow Effect on Hover */}
      <motion.div
        className="absolute -inset-1 bg-gradient-to-r from-primary via-purple-500 to-blue-500 rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
        animate={{
          rotate: isHovered ? 360 : 0,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-200 dark:border-white/10 group-hover:border-purple-500 dark:group-hover:border-white/30 transition-all duration-500 shadow-xl">
        {/* Image Section */}
        <div className="relative h-64 overflow-hidden">
          {/* Image */}
          <motion.div
            className="relative h-full"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Image
              src={imageError ? getFallbackImage() : (article.urlToImage || getFallbackImage())}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              onError={() => setImageError(true)}
            />
          </motion.div>

          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Top Actions Bar */}
          <div className="absolute top-4 left-4 right-4 flex items-start justify-between z-10">
            {/* Category Badge */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="bg-purple-600 dark:bg-purple-700 px-4 py-2 rounded-full backdrop-blur-xl shadow-lg"
            >
              <div className="flex items-center space-x-2">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <TrendingUp className="h-4 w-4 text-white" />
                </motion.div>
                <span className="text-xs font-black text-white uppercase tracking-wider">
                  Breaking
                </span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              {/* Favorite Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.preventDefault();
                  onToggleFavorite(article);
                }}
                className="p-3 bg-white/90 dark:bg-gray-900/90 rounded-full backdrop-blur-xl hover:bg-white dark:hover:bg-gray-800 transition-all group/fav shadow-lg"
              >
                <Heart
                  className={`h-5 w-5 transition-all duration-300 ${
                    isFavorite
                      ? 'fill-rose-500 text-rose-500 scale-110'
                      : 'text-gray-700 dark:text-white group-hover/fav:text-rose-400'
                  }`}
                />
              </motion.button>

              {/* Share Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleShare}
                className="p-3 bg-white/90 dark:bg-gray-900/90 rounded-full backdrop-blur-xl hover:bg-white dark:hover:bg-gray-800 transition-all opacity-0 group-hover:opacity-100 shadow-lg"
              >
                <Share2 className="h-5 w-5 text-gray-700 dark:text-white" />
              </motion.button>
            </div>
          </div>

          {/* Bottom Info Bar */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className="bg-white/95 dark:bg-gray-900/90 px-4 py-2 rounded-xl backdrop-blur-xl shadow-lg"
            >
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                <span className="text-xs font-bold text-gray-900 dark:text-white truncate max-w-[150px]">
                  {article.source.name}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.4 }}
              className="bg-white/95 dark:bg-gray-900/90 px-4 py-2 rounded-xl backdrop-blur-xl shadow-lg"
            >
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                <span className="text-xs font-semibold text-gray-900 dark:text-white">
                  {formatRelativeDate(article.publishedAt)}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Holographic Shine Effect */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
              backgroundSize: '200% 200%',
            }}
            animate={{
              backgroundPosition: isHovered ? ['0% 0%', '100% 100%'] : '0% 0%',
            }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-4" style={{ transform: 'translateZ(20px)' }}>
          {/* Title */}
          <motion.h3
            className="text-xl font-black line-clamp-2 text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-all duration-500 cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            {article.title}
          </motion.h3>

          {/* Description */}
          <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3 leading-relaxed">
            {truncateText(article.description, 140)}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {['Tech', 'News', 'Trending'].map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.5 + i * 0.1 }}
                className="px-3 py-1 text-xs font-bold bg-gray-100 dark:bg-gray-800 rounded-full border border-gray-300 dark:border-white/10 text-gray-700 dark:text-white/70 hover:text-purple-600 dark:hover:text-white hover:border-purple-500 dark:hover:border-purple-500/50 transition-all cursor-pointer"
              >
                #{tag}
              </motion.span>
            ))}
          </div>

          {/* Read More Button */}
          <div className="flex gap-3">
            <motion.button
              onClick={() => onOpenDetail(article)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex-1 inline-flex items-center justify-center space-x-2 group/btn overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur-lg opacity-50 group-hover/btn:opacity-75 transition-opacity" />
              <div className="relative flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg w-full justify-center">
                <BookOpen className="h-4 w-4 text-white" />
                <span className="text-sm font-black text-white">View Details</span>
              </div>
            </motion.button>

            <motion.a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all flex items-center justify-center"
              title="Read on source website"
            >
              <ExternalLink className="h-5 w-5 text-gray-700 dark:text-white" />
            </motion.a>
          </div>
        </div>

        {/* Animated Border */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
          <motion.rect
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="24"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="50%" stopColor="hsl(217, 91%, 60%)" />
              <stop offset="100%" stopColor="hsl(var(--primary))" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </motion.article>
  );
}
