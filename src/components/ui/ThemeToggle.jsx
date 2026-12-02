import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const handleToggle = () => {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    window.clearTimeout(window.__themeTransitionTimer);
    window.__themeTransitionTimer = window.setTimeout(() => {
      root.classList.remove('theme-transition');
    }, 1650);
    setIsDark(prev => !prev);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleToggle}
      className="relative p-2 rounded-full border border-ink-700/20 dark:border-snow-200/20 text-ink-900 dark:text-snow-100 hover:bg-sakura/10 transition-colors duration-300 cursor-pointer flex items-center justify-center w-9 h-9 overflow-hidden"
      aria-label="Toggle theme"
    >
      <Sun 
        size={18} 
        data-theme-icon
        className={`transition-all duration-300 transform ${
          isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0 absolute pointer-events-none'
        }`} 
      />
      <Moon 
        size={18} 
        data-theme-icon
        className={`transition-all duration-300 transform ${
          !isDark ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0 absolute pointer-events-none'
        }`} 
      />
    </motion.button>
  );
}
