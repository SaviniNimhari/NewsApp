import { motion } from 'framer-motion';
import { Search, Newspaper } from 'lucide-react';

export function EmptyState({ type = 'search' }) {
  const config = {
    search: {
      icon: Search,
      title: 'No articles found',
      description: 'Try adjusting your search terms or filters',
    },
    favorites: {
      icon: Newspaper,
      title: 'No favorites yet',
      description: 'Start adding articles to your favorites by clicking the heart icon',
    },
    error: {
      icon: Search,
      title: 'Something went wrong',
      description: 'Please try again later or adjust your filters',
    },
  };

  const { icon: Icon, title, description } = config[type] || config.search;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 px-4"
    >
      <div className="relative">
        <Icon className="h-24 w-24 text-muted-foreground/50" />
        <motion.div
          className="absolute inset-0 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
      <h3 className="mt-6 text-2xl font-bold text-foreground">{title}</h3>
      <p className="mt-2 text-muted-foreground text-center max-w-md">
        {description}
      </p>
    </motion.div>
  );
}
