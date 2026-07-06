'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, BookOpen, Compass, RotateCw } from 'lucide-react';
import { tarotCards } from '@/lib/tarot/cards';
import { TarotCard } from '@/lib/tarot/types';

export default function CardDetailPage({ params }: { params: Promise<{ cardSlug: string }> }) {
  const { cardSlug } = use(params);
  const [card, setCard] = useState<TarotCard | null>(null);
  const [orientation, setOrientation] = useState<'upright' | 'reversed'>('upright');
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const foundCard = tarotCards.find(c => c.id === cardSlug);
    if (foundCard) {
      setCard(foundCard);
    }
  }, [cardSlug]);

  if (!card) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4 flex-grow flex flex-col justify-center">
        <h2 className="text-xl font-serif text-ruby-ember">找不到此牌義資料。</h2>
        <Link
          href="/cards"
          className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-serif text-moon-ivory hover:border-mystic-gold transition-all inline-block"
        >
          返回牌義列表
        </Link>
      </div>
    );
  }

  const isUpright = orientation === 'upright';
  const currentKeywords = isUpright ? card.keywordsUpright : card.keywordsReversed;
  const currentMeaning = isUpright ? card.meaningUpright : card.meaningReversed;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8 flex-grow flex flex-col justify-center">
      {/* Back button */}
      <div>
        <Link
          href="/cards"
          className="inline-flex items-center gap-2 text-xs font-serif text-moon-ivory/60 hover:text-mystic-gold transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> 返回牌義資料庫
        </Link>
      </div>

      {/* Main card panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Card visual showcase */}
        <div className="flex flex-col items-center space-y-6">
          <motion.div
            animate={{ rotate: orientation === 'reversed' ? 180 : 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="w-48 h-72 sm:w-56 sm:h-84 rounded-2xl p-0.5 shadow-[0_15px_45px_rgba(0,0,0,0.5)] border border-mystic-gold bg-gradient-to-br from-mystic-gold via-deep-violet to-mystic-gold/20 cursor-pointer overflow-hidden"
            onClick={() => setOrientation(prev => prev === 'upright' ? 'reversed' : 'upright')}
            title="點擊旋轉查看逆位姿態"
          >
            <div className="w-full h-full rounded-2xl bg-midnight-indigo relative overflow-hidden">
              {imageErrors[card.id] ? (
                <div className="w-full h-full flex flex-col justify-between p-4">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d8a94a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                  
                  <div className="flex items-center justify-between border-b border-mystic-gold/10 pb-2">
                    <span className="text-[10px] font-serif text-mystic-gold/70">
                      {card.arcana === 'major' ? `NO. ${card.number}` : card.suit?.toUpperCase()}
                    </span>
                    <Sparkles className="w-4.5 h-4.5 text-mystic-gold/30" />
                  </div>

                  {/* Graphic Placeholder representation */}
                  <div className="flex-grow flex items-center justify-center relative my-4">
                    <div className="w-20 h-20 rounded-full border border-mystic-gold/15 flex items-center justify-center bg-deep-violet/40">
                      <BookOpen className="w-8 h-8 text-mystic-gold/30" />
                    </div>
                  </div>

                  <div className="border-t border-mystic-gold/10 pt-2 text-center">
                    <h2 className="text-sm font-bold font-serif text-moon-ivory tracking-widest text-glow">
                      {card.titleZh}
                    </h2>
                    <span className="text-[9px] text-moon-ivory/30 tracking-wider font-serif">
                      {card.titleEn}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.imageUrl}
                    alt={card.titleZh}
                    className="w-full h-full object-cover rounded-2xl"
                    onError={() => setImageErrors(prev => ({ ...prev, [card.id]: true }))}
                  />
                  {/* Overlay Title */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 text-center">
                    <h2 className="text-sm font-bold font-serif text-mystic-gold tracking-widest text-glow">
                      {card.titleZh}
                    </h2>
                    <span className="text-[9px] text-moon-ivory/80 tracking-wider font-serif">
                      {card.titleEn}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Toggle orientation button */}
          <button
            onClick={() => setOrientation(prev => prev === 'upright' ? 'reversed' : 'upright')}
            className="px-4 py-2 rounded-full text-xs font-serif glass-panel border border-white/5 hover:border-mystic-gold/40 hover:bg-white/5 transition-all flex items-center gap-1.5"
          >
            <RotateCw className="w-3.5 h-3.5" />
            切換至 {isUpright ? '逆位 (Reversed)' : '正位 (Upright)'}
          </button>
        </div>

        {/* Detailed interpretation block */}
        <div className="md:col-span-2 space-y-6">
          {/* Card header meta */}
          <div className="border-b border-white/5 pb-4">
            <span className="text-[10px] tracking-widest font-serif text-mystic-gold uppercase">
              {card.arcana === 'major' ? '大阿爾克那 Major Arcana' : '小阿爾克那 Minor Arcana'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-glow text-moon-ivory mt-1">
              {card.titleZh} / {card.titleEn}
            </h1>
            
            <div className="flex flex-wrap gap-4 items-center text-xs text-moon-ivory/50 mt-3">
              {card.element && (
                <span className="flex items-center gap-1">
                  元素：
                  <strong className="text-mystic-gold font-normal">
                    {card.element === 'fire' ? '火元素' : card.element === 'water' ? '水元素' : card.element === 'air' ? '風元素' : '土元素'}
                  </strong>
                </span>
              )}
              {card.astrology && (
                <span className="flex items-center gap-1">
                  占星對應：
                  <strong className="text-mystic-gold font-normal">{card.astrology}</strong>
                </span>
              )}
            </div>
          </div>

          {/* Meaning box */}
          <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
            <h3 className="text-sm font-bold font-serif text-mystic-gold flex items-center gap-1.5">
              <Compass className="w-4 h-4" /> {isUpright ? '正位核心牌義' : '逆位核心牌義'}
            </h3>
            
            {/* Keywords */}
            <div className="flex flex-wrap gap-2 py-1">
              {currentKeywords.map(kw => (
                <span key={kw} className="px-2 py-1 rounded-lg bg-deep-violet/20 border border-mystic-gold/15 text-xs text-mystic-gold font-serif">
                  {kw}
                </span>
              ))}
            </div>

            <p className="text-xs sm:text-sm text-moon-ivory/80 leading-relaxed font-serif pt-2">
              {currentMeaning}
            </p>
          </div>

          {/* Symbolism list details */}
          <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
            <h3 className="text-sm font-bold font-serif text-mystic-gold">牌面圖像與象徵符號</h3>
            <ul className="space-y-2 text-xs leading-relaxed text-moon-ivory/70 list-disc list-inside">
              {card.symbolism.map((sym, idx) => (
                <li key={idx} className="font-serif">
                  {sym}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
