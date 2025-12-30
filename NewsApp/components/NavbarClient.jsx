'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Moon, Sun, Heart } from 'lucide-react';

export function NavbarClient() {
  const [favCount, setFavCount] = useState(0);
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Check localStorage for theme preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    setIsDark(prefersDark);
    document.documentElement.classList.toggle('dark', prefersDark);
    
    // Update favorites count
    const updateFavCount = () => {
      const saved = localStorage.getItem('favorites');
      if (saved) {
        try {
          setFavCount(JSON.parse(saved).length);
        } catch (e) {
          setFavCount(0);
        }
      }
    };
    
    updateFavCount();
    const interval = setInterval(updateFavCount, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleFavoritesClick = () => {
    window.dispatchEvent(new CustomEvent('showFavorites'));
  };

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle('dark', newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <nav className="fixed top-0 w-full bg-gray-900/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 dark:border-gray-700 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <div className="h-10 w-40 bg-gray-800 animate-pulse rounded" />
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 z-50 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <Image 
              src="/assets/logo.png" 
              alt="NewsFlow" 
              width={380} 
              height={200}
              priority
              className="h-10 w-auto"
            />
          </Link>
          
          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Saved Button */}
            <button 
              onClick={handleFavoritesClick}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-700 hover:to-pink-600 rounded-full transition-all duration-200 text-white text-sm font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
              aria-label="View saved articles"
            >
              <Heart className="w-4 h-4" fill={favCount > 0 ? "currentColor" : "none"} />
              <span className="hidden sm:inline">Saved</span>
              {favCount > 0 && (
                <span className="bg-white/30 px-2 py-0.5 rounded-full text-xs font-bold min-w-[20px] text-center">
                  {favCount}
                </span>
              )}
            </button>
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-200 group"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-yellow-500 group-hover:rotate-180 transition-transform duration-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:rotate-12 transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
