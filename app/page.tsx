'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Compass, Sparkles, Heart, HelpCircle, ArrowRight, BookOpen, History } from 'lucide-react';
import { spreadsData } from '@/lib/tarot/spreads';
import AdSlot from '@/components/AdSlot';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-deep-violet/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-mystic-gold/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto z-10 flex flex-col items-center">
        {/* Floating Tarot Card in Center */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotateY: [0, 15, 0, -15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-40 h-60 sm:w-48 sm:h-72 rounded-2xl p-0.5 mb-8 card-flip-container cursor-pointer shadow-[0_0_50px_rgba(218,169,74,0.15)] bg-gradient-to-br from-mystic-gold/40 via-deep-violet to-mystic-gold/10"
        >
          {/* Card Back Design */}
          <div className="w-full h-full rounded-2xl bg-midnight-indigo flex flex-col items-center justify-center relative overflow-hidden p-4 border border-mystic-gold/30">
            {/* Ornate corner borders */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-mystic-gold/40 rounded-tl-sm" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-mystic-gold/40 rounded-tr-sm" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-mystic-gold/40 rounded-bl-sm" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-mystic-gold/40 rounded-br-sm" />
            
            {/* Center Moon / Star Symbolism */}
            <div className="w-24 h-24 rounded-full border border-mystic-gold/25 flex items-center justify-center relative">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-mystic-gold/20 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-mystic-gold text-glow" />
              </div>
              {/* Moons */}
              <div className="absolute -top-1 w-2 h-2 rounded-full bg-mystic-gold/60" />
              <div className="absolute -bottom-1 w-2 h-2 rounded-full bg-mystic-gold/60" />
              <div className="absolute -left-1 w-2 h-2 rounded-full bg-mystic-gold/60" />
              <div className="absolute -right-1 w-2 h-2 rounded-full bg-mystic-gold/60" />
            </div>
            
            <span className="text-[10px] tracking-[0.2em] font-serif text-mystic-gold/60 mt-4 text-glow">
              ARCANA MIRROR
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-serif tracking-wide text-glow bg-clip-text text-transparent bg-gradient-to-b from-white via-moon-ivory to-mystic-gold/80 mb-6 px-2 hero-title-gradient">
          讓牌面成為你思緒的鏡子
        </h1>

        {/* Sub-headline / Slogan */}
        <p className="text-base sm:text-lg text-moon-ivory/80 max-w-2xl mx-auto leading-relaxed mb-8 px-4 font-serif">
          「 抽一張牌，不是為了被命運決定，
          <br className="sm:hidden" />
          而是為了更清楚地看見自己。」
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full px-4 sm:w-auto">
          <Link
            href="/reading/start"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-base font-medium bg-gradient-to-r from-mystic-gold via-mystic-gold to-[#cfa043] text-midnight-indigo hover:shadow-[0_0_25px_rgba(216,169,74,0.4)] transition-all font-serif hover:scale-105 active:scale-95 text-center"
          >
            開啟占卜之旅
          </Link>
          <Link
            href="/reading/start?spread=daily_one_card"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-base font-medium glass-panel border border-white/10 hover:border-mystic-gold/40 hover:bg-white/5 transition-all text-center hover:scale-105 active:scale-95"
          >
            每日一抽指引
          </Link>
        </div>
      </section>

      {/* Spreads Section */}
      <section className="w-full max-w-7xl mx-auto px-4 mb-20 z-10">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-serif text-mystic-gold text-glow mb-2">
            選擇您的反思牌陣
          </h2>
          <p className="text-sm text-moon-ivory/60">
            針對不同的問題深度，我們提供多種經典西洋塔羅牌陣
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {spreadsData.map((spread, idx) => (
            <motion.div
              key={spread.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="glass-panel rounded-2xl p-6 border border-white/5 hover:border-mystic-gold/25 transition-all flex flex-col h-full hover:shadow-[0_10px_30px_rgba(53,32,90,0.15)]"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-2 py-0.5 rounded text-[10px] font-medium border border-mystic-gold/20 text-mystic-gold bg-mystic-gold/5">
                  {spread.difficulty === 'beginner'
                    ? '初學首選'
                    : spread.difficulty === 'intermediate'
                    ? '進階探索'
                    : '深度剖析'}
                </span>
                <span className="text-xs text-moon-ivory/40 font-serif">
                  {spread.cardCount} 張牌
                </span>
              </div>
              <h3 className="text-lg font-bold text-moon-ivory font-serif mb-2">
                {spread.nameZh}
              </h3>
              <p className="text-xs text-moon-ivory/60 leading-relaxed flex-grow mb-6">
                {spread.description}
              </p>
              <Link
                href={`/reading/start?spread=${spread.id}`}
                className="text-xs font-serif text-mystic-gold hover:text-glow flex items-center gap-1 group mt-auto"
              >
                以此占卜
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sponsored Content */}
      <div className="w-full max-w-5xl mx-auto px-4 my-4">
        <AdSlot slotId="home-spreads-bottom" size="banner" />
      </div>

      {/* Philosophy Section */}
      <section className="w-full max-w-5xl mx-auto px-4 py-12 glass-panel rounded-3xl border border-white/5 relative z-10 mb-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-mystic-gold/5 rounded-full blur-[80px] pointer-events-none" />
        
        <h2 className="text-xl sm:text-2xl font-serif text-mystic-gold text-glow text-center mb-8">
          鏡域的核心理念 — 溫和且安全的塔羅反思
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-deep-violet/30 flex items-center justify-center mb-4 border border-white/10 text-mystic-gold">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold font-serif mb-2">塔羅是內在鏡像</h3>
            <p className="text-xs text-moon-ivory/60 leading-relaxed">
              牌面上的符號與圖像不是絕對的判決，而是用來照亮你潛意識盲點的象徵語言。我們幫助你從被動聽答案，轉向主動尋找人生方向。
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-deep-violet/30 flex items-center justify-center mb-4 border border-white/10 text-mystic-gold">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold font-serif mb-2">有邊界的 AI 輔助</h3>
            <p className="text-xs text-moon-ivory/60 leading-relaxed">
              AI 解牌不編造神祕命運。我們的系統會整合牌義與問題，輸出溫和、條理清晰且行動導向的啟發，助您將感知落實於现实。
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-deep-violet/30 flex items-center justify-center mb-4 border border-white/10 text-mystic-gold">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold font-serif mb-2">安全與倫理防護</h3>
            <p className="text-xs text-moon-ivory/60 leading-relaxed">
              針對醫療診斷、法律訴訟、股票買賣、生死預測等高風險問題，我們提供提問改寫建議與倫理提醒，守護您的心理防線。
            </p>
          </div>
        </div>
      </section>

      {/* Database/Learn Quick Links */}
      <section className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-3xl mx-auto z-10 px-4">
        <Link
          href="/cards"
          className="w-full sm:w-1/2 glass-panel hover:bg-white/5 border border-white/5 hover:border-mystic-gold/25 p-5 rounded-2xl flex items-center justify-between transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-white/5 text-mystic-gold">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-bold font-serif">牌義資料庫</h4>
              <p className="text-[11px] text-moon-ivory/50">查詢 78 張西洋塔羅正逆位牌義</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-moon-ivory/40" />
        </Link>

        <Link
          href="/history"
          className="w-full sm:w-1/2 glass-panel hover:bg-white/5 border border-white/5 hover:border-mystic-gold/25 p-5 rounded-2xl flex items-center justify-between transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-white/5 text-mystic-gold">
              <History className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-bold font-serif">占卜紀錄</h4>
              <p className="text-[11px] text-moon-ivory/50">追蹤自己過去的抽牌日誌與啟示</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-moon-ivory/40" />
        </Link>
      </section>
    </div>
  );
}
