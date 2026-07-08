'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, Moon, LogIn, LogOut, ShieldCheck, UserRound } from 'lucide-react';
import type { PublicUser } from '@/lib/auth/types';

export default function Header() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return (localStorage.getItem('arcana_mirror_theme') as 'dark' | 'light' | null) || 'dark';
  });
  const [user, setUser] = useState<PublicUser | null>(null);

  // Sync theme on change
  useEffect(() => {
    localStorage.setItem('arcana_mirror_theme', theme);
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  useEffect(() => {
    const loadUser = async () => {
      const response = await fetch('/api/auth/me', { cache: 'no-store' }).catch(() => null);
      if (!response?.ok) {
        setUser(null);
        return;
      }
      const data = await response.json().catch(() => ({ user: null }));
      setUser(data.user || null);
    };

    loadUser();
    window.addEventListener('arcana-auth-changed', loadUser);
    return () => window.removeEventListener('arcana-auth-changed', loadUser);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('arcana_mirror_theme', nextTheme);
    document.documentElement.classList.toggle('light', nextTheme === 'light');
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    window.dispatchEvent(new Event('arcana-auth-changed'));
    if (window.location.pathname.startsWith('/admin')) {
      window.location.href = '/';
    }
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

          {user?.role === 'admin' && (
            <Link
              href="/admin"
              className="p-2 rounded-lg hover:bg-white/5 text-mystic-gold hover:text-glow transition-all"
              title="後台管理"
            >
              <ShieldCheck className="w-4 h-4" />
            </Link>
          )}

          {user ? (
            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-white/10">
              <span className="max-w-28 truncate text-[11px] text-moon-ivory/60 flex items-center gap-1">
                <UserRound className="w-3.5 h-3.5 text-mystic-gold" />
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg hover:bg-white/5 text-moon-ivory/60 hover:text-ruby-ember transition-all"
                title="登出"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="p-2 rounded-lg hover:bg-white/5 text-mystic-gold hover:text-glow transition-all"
              title="登入"
            >
              <LogIn className="w-4 h-4" />
            </Link>
          )}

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
