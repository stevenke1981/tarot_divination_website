'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, LogIn, UserPlus } from 'lucide-react';

type AuthMode = 'login' | 'register';

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const isRegister = mode === 'register';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      password: String(formData.get('password') || ''),
    };

    const response = await fetch(isRegister ? '/api/auth/register' : '/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(isRegister ? payload : { email: payload.email, password: payload.password }),
    });

    const data = await response.json().catch(() => ({}));
    setPending(false);

    if (!response.ok) {
      setError(data.error || '登入流程失敗，請稍後再試。');
      return;
    }

    window.dispatchEvent(new Event('arcana-auth-changed'));
    router.push(searchParams.get('next') || '/history');
    router.refresh();
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16 sm:px-6 lg:px-8 w-full">
      <div className="space-y-8">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-mystic-gold/10 border border-mystic-gold/30 flex items-center justify-center mx-auto text-mystic-gold">
            {isRegister ? <UserPlus className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
          </div>
          <div>
            <span className="text-[10px] tracking-[0.2em] text-mystic-gold uppercase font-serif">
              Account Gateway
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif text-moon-ivory text-glow mt-2">
              {isRegister ? '建立你的鏡域帳號' : '登入塔羅鏡域'}
            </h1>
          </div>
          <p className="text-xs text-moon-ivory/60 leading-relaxed">
            {isRegister
              ? '登入後，占卜紀錄與反思日誌會依帳號分開保存。'
              : '回到你的個人占卜紀錄、日誌與後續反思脈絡。'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass-panel border border-white/5 rounded-2xl p-6 space-y-5">
          {isRegister && (
            <label className="space-y-2 block">
              <span className="text-[10px] text-mystic-gold font-serif tracking-wider">名稱</span>
              <input
                name="name"
                type="text"
                minLength={2}
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-moon-ivory placeholder-moon-ivory/30 focus:outline-none focus:border-mystic-gold/50 transition-all"
                placeholder="例如：晨星旅人"
              />
            </label>
          )}

          <label className="space-y-2 block">
            <span className="text-[10px] text-mystic-gold font-serif tracking-wider">電子信箱</span>
            <input
              name="email"
              type="email"
              required
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-moon-ivory placeholder-moon-ivory/30 focus:outline-none focus:border-mystic-gold/50 transition-all"
              placeholder="you@example.com"
            />
          </label>

          <label className="space-y-2 block">
            <span className="text-[10px] text-mystic-gold font-serif tracking-wider">密碼</span>
            <input
              name="password"
              type="password"
              minLength={isRegister ? 8 : 1}
              required
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-moon-ivory placeholder-moon-ivory/30 focus:outline-none focus:border-mystic-gold/50 transition-all"
              placeholder={isRegister ? '至少 8 個字元' : '輸入密碼'}
            />
          </label>

          {error && (
            <div className="rounded-xl border border-ruby-ember/30 bg-ruby-ember/10 px-3 py-2 text-xs text-ruby-ember">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full py-3 rounded-xl text-xs font-bold font-serif bg-mystic-gold text-midnight-indigo hover:shadow-[0_0_15px_rgba(216,169,74,0.25)] disabled:opacity-60 transition-all flex items-center justify-center gap-2"
          >
            {isRegister ? <UserPlus className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {pending ? '處理中...' : isRegister ? '建立帳號' : '登入'}
          </button>
        </form>

        <div className="text-center text-xs text-moon-ivory/60">
          {isRegister ? '已經有帳號？' : '還沒有帳號？'}{' '}
          <Link
            href={isRegister ? '/login' : '/register'}
            className="text-mystic-gold hover:underline font-serif"
          >
            {isRegister ? '前往登入' : '建立新帳號'}
          </Link>
        </div>
      </div>
    </div>
  );
}
