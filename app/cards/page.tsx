'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, BookOpen, Sparkles } from 'lucide-react';
import { tarotCards } from '@/lib/tarot/cards';
import { ArcanaType, SuitType, ElementType } from '@/lib/tarot/types';

export default function CardsDatabasePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArcana, setSelectedArcana] = useState<ArcanaType | 'all'>('all');
  const [selectedSuit, setSelectedSuit] = useState<SuitType | 'all'>('all');
  const [selectedElement, setSelectedElement] = useState<ElementType | 'all'>('all');
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  // Filter logic
  const filteredCards = tarotCards.filter(card => {
    const matchesSearch = 
      card.titleZh.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (card.id.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesArcana = selectedArcana === 'all' ? true : card.arcana === selectedArcana;
    
    const matchesSuit = selectedSuit === 'all' ? true : card.suit === selectedSuit;
    
    const matchesElement = selectedElement === 'all' ? true : card.element === selectedElement;

    return matchesSearch && matchesArcana && matchesSuit && matchesElement;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8 flex-grow flex flex-col">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-serif text-mystic-gold text-glow mb-2">
          西洋塔羅牌義資料庫
        </h1>
        <p className="text-xs text-moon-ivory/60">
          查閱 78 張標準偉特塔羅牌卡，探索其蘊含的符號象徵、元素對應以及正逆位核心牌義。
        </p>
      </div>

      {/* Filter and Search Bar Panel */}
      <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search box */}
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-moon-ivory/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋牌名（例如：愚者、Fool、wands...）"
              className="w-full bg-black/30 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-sm text-moon-ivory placeholder-moon-ivory/30 focus:outline-none focus:border-mystic-gold/50 transition-all font-serif"
            />
          </div>

          {/* Arcana Selector */}
          <div className="flex bg-black/40 rounded-xl p-1 border border-white/5 self-start md:self-auto">
            <button
              onClick={() => { setSelectedArcana('all'); setSelectedSuit('all'); setSelectedElement('all'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-serif transition-all ${
                selectedArcana === 'all' ? 'bg-mystic-gold text-midnight-indigo font-bold' : 'text-moon-ivory/60'
              }`}
            >
              全部牌卡
            </button>
            <button
              onClick={() => { setSelectedArcana('major'); setSelectedSuit('all'); setSelectedElement('all'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-serif transition-all ${
                selectedArcana === 'major' ? 'bg-mystic-gold text-midnight-indigo font-bold' : 'text-moon-ivory/60'
              }`}
            >
              大阿爾克那
            </button>
            <button
              onClick={() => { setSelectedArcana('minor'); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-serif transition-all ${
                selectedArcana === 'minor' ? 'bg-mystic-gold text-midnight-indigo font-bold' : 'text-moon-ivory/60'
              }`}
            >
              小阿爾克那
            </button>
          </div>
        </div>

        {/* Advanced Filters (Only for Minor Arcana or All) */}
        {selectedArcana !== 'major' && (
          <div className="flex flex-wrap gap-4 items-center text-xs pt-2 border-t border-white/5">
            {/* Suit Filter */}
            <div className="flex items-center gap-2">
              <span className="text-moon-ivory/40">花色篩選：</span>
              <select
                value={selectedSuit}
                onChange={(e) => setSelectedSuit(e.target.value as SuitType | 'all')}
                className="bg-black/30 border border-white/10 rounded-lg py-1 px-2.5 text-xs text-moon-ivory font-serif focus:outline-none focus:border-mystic-gold/50"
              >
                <option value="all">全部花色</option>
                <option value="wands">權杖 (Wands)</option>
                <option value="cups">聖杯 (Cups)</option>
                <option value="swords">寶劍 (Swords)</option>
                <option value="pentacles">錢幣 (Pentacles)</option>
              </select>
            </div>

            {/* Element Filter */}
            <div className="flex items-center gap-2">
              <span className="text-moon-ivory/40">元素篩選：</span>
              <select
                value={selectedElement}
                onChange={(e) => setSelectedElement(e.target.value as ElementType | 'all')}
                className="bg-black/30 border border-white/10 rounded-lg py-1 px-2.5 text-xs text-moon-ivory font-serif focus:outline-none focus:border-mystic-gold/50"
              >
                <option value="all">全部元素</option>
                <option value="fire">火元素</option>
                <option value="water">水元素</option>
                <option value="air">風元素</option>
                <option value="earth">土元素</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Cards Grid */}
      {filteredCards.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filteredCards.map((card) => (
            <motion.div
              key={card.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-panel border border-white/5 hover:border-mystic-gold/25 rounded-2xl p-3 flex flex-col justify-between cursor-pointer transition-all hover:shadow-[0_10px_20px_rgba(53,32,90,0.1)] group"
            >
              <Link href={`/cards/${card.id}`} className="block space-y-3">
                {/* Simulated Card Image Thumbnail */}
                <div className="aspect-[2/3] w-full rounded-xl bg-gradient-to-br from-deep-violet/40 to-black/40 border border-white/5 flex flex-col items-center justify-center relative group-hover:border-mystic-gold/40 transition-colors overflow-hidden">
                  {imageErrors[card.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-3">
                      <div className="absolute top-2 left-2 text-[8px] font-serif text-mystic-gold/50">
                        {card.arcana === 'major' ? `IX` : card.suit?.charAt(0).toUpperCase()}
                      </div>
                      
                      <div className="w-12 h-12 rounded-full border border-mystic-gold/10 flex items-center justify-center bg-deep-violet/30 group-hover:border-mystic-gold/30 transition-all">
                        <Sparkles className="w-5 h-5 text-mystic-gold/30 group-hover:text-mystic-gold/60 transition-all" />
                      </div>
                      
                      <span className="text-[10px] text-moon-ivory/30 font-serif absolute bottom-2">
                        {card.titleEn}
                      </span>
                    </div>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={card.imageUrl}
                      alt={card.titleZh}
                      className="w-full h-full object-cover rounded-xl"
                      onError={() => setImageErrors(prev => ({ ...prev, [card.id]: true }))}
                    />
                  )}
                </div>

                {/* Card Title Info */}
                <div className="text-center space-y-1">
                  <h3 className="text-xs font-bold text-moon-ivory font-serif group-hover:text-mystic-gold transition-colors">
                    {card.titleZh}
                  </h3>
                  <div className="flex items-center justify-center gap-1.5 text-[9px] text-moon-ivory/40">
                    <span className="capitalize">
                      {card.arcana === 'major' ? '大牌' : '小牌'}
                    </span>
                    {card.element && (
                      <>
                        <span>•</span>
                        <span>
                          {card.element === 'fire' ? '火' : card.element === 'water' ? '水' : card.element === 'air' ? '風' : '土'}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-panel border border-white/5 rounded-3xl space-y-3">
          <BookOpen className="w-12 h-12 text-moon-ivory/20 mx-auto" />
          <p className="text-sm text-moon-ivory/50">沒有符合篩選條件的牌卡。</p>
        </div>
      )}
    </div>
  );
}
