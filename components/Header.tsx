'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, Moon } from 'lucide-react';

export default function Header() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Sync theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('arcana_mirror_theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    } else {
      // Default is dark
      document.documentElement.classList.remove('light');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('arcana_mirror_theme', nextTheme);
    document.documentElement.classList.toggle('light', nextTheme === 'light');
  };

  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-white/5 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-wider text-glow font-serif text-mystic-gold">
            ARCANA MIRROR
          </span>
          <span className="hidden sm:inline text-xs opacity-40 border-l border-current pl-2">
            塔羅鏡域
          </span>
        </Link>
        
        <nav className="flex items-center space-x-1 sm:space-x-4">
          <Link
            href="/reading/start"
            className="px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium hover:text-mystic-gold hover:bg-white/5 transition-all"
          >
            開始占卜
          </Link>
          <Link
            href="/cards"
            className="px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium hover:text-mystic-gold hover:bg-white/5 transition-all"
          >
            牌義資料庫
          </Link>
          <Link
            href="/history"
            className="px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium hover:text-mystic-gold hover:bg-white/5 transition-all"
          >
            占卜紀錄
          </Link>
          <Link
            href="/learn"
            className="px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium hover:text-mystic-gold hover:bg-white/5 transition-all"
          >
            學習指南
          </Link>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-white/5 text-mystic-gold hover:text-glow transition-all"
            title={theme === 'dark' ? '切換至光明模式' : '切換至暗黑模式'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
