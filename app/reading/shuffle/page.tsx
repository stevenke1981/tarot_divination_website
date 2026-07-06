'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Layers, ArrowRight, RefreshCw, Zap } from 'lucide-react';
import { spreadsData } from '@/lib/tarot/spreads';
import { createDeck, shuffleDeck, assignOrientation } from '@/lib/tarot/utils';
import { TarotCard, DrawnCard, ReadingRecord } from '@/lib/tarot/types';
import { saveLocalReading } from '@/lib/storage';

function ShuffleContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL Params
  const question = decodeURIComponent(searchParams.get('question') || '');
  const spreadId = searchParams.get('spreadId') || 'three_card_situation';
  const useReversals = searchParams.get('useReversals') !== 'false';
  const drawMode = searchParams.get('drawMode') || 'manual';

  // Config definitions
  const spread = spreadsData.find(s => s.id === spreadId) || spreadsData[0];
  const requiredCount = spread.cardCount;

  // Flow stages: 'idle' | 'shuffling' | 'drawing' | 'complete'
  const [stage, setStage] = useState<'idle' | 'shuffling' | 'drawing' | 'complete'>('idle');
  const [deck, setDeck] = useState<TarotCard[]>([]);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [hoveredCardIdx, setHoveredCardIdx] = useState<number | null>(null);

  // Initialize deck on mount
  useEffect(() => {
    setDeck(createDeck());
  }, []);

  // Shuffle Action
  const handleShuffle = () => {
    setStage('shuffling');
    
    // Animate shuffling under the hood
    let shuffleCount = 0;
    const interval = setInterval(() => {
      setDeck(prev => shuffleDeck(prev));
      shuffleCount++;
      if (shuffleCount >= 5) {
        clearInterval(interval);
        setStage('drawing');
        
        // Auto draw if selected
        if (drawMode === 'auto') {
          handleAutoDraw();
        }
      }
    }, 250);
  };

  // Perform auto draw of all remaining positions
  const handleAutoDraw = (currentDrawn = drawnCards) => {
    const nextDrawn = [...currentDrawn];
    const startIndex = nextDrawn.length;
    
    // Select unique cards from the remaining deck
    const availableCards = deck.filter(c => !nextDrawn.some(d => d.cardId === c.id));
    
    for (let i = startIndex; i < requiredCount; i++) {
      const card = availableCards[i - startIndex];
      if (card) {
        nextDrawn.push({
          cardId: card.id,
          positionIndex: i,
          orientation: assignOrientation(useReversals),
          drawnAt: new Date().toISOString(),
        });
      }
    }

    setDrawnCards(nextDrawn);
    setStage('complete');
    
    // Automatically save and redirect for Auto Draw mode
    if (drawMode === 'auto') {
      saveAndRedirect(nextDrawn);
    }
  };

  // Select a card manually
  const handleSelectCard = (card: TarotCard, index: number) => {
    if (drawnCards.length >= requiredCount) return;
    if (drawnCards.some(d => d.cardId === card.id)) return; // already drawn

    const positionIndex = drawnCards.length;
    const newDrawn: DrawnCard = {
      cardId: card.id,
      positionIndex,
      orientation: assignOrientation(useReversals),
      drawnAt: new Date().toISOString(),
    };

    const nextDrawn = [...drawnCards, newDrawn];
    setDrawnCards(nextDrawn);

    // If fully drawn, set complete
    if (nextDrawn.length === requiredCount) {
      setStage('complete');
    }
  };

  // Save the drawn record and redirect to results
  const saveAndRedirect = (finalDrawn = drawnCards) => {
    const readingId = `rdg_${Math.random().toString(36).substring(2, 9)}`;
    const record: ReadingRecord = {
      id: readingId,
      question,
      spreadId,
      useReversals,
      drawnCards: finalDrawn,
      createdAt: new Date().toISOString(),
    };

    saveLocalReading(record);
    router.push(`/reading/result/${readingId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex-grow flex flex-col items-center justify-center relative">
      {/* Intention Summary Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-[10px] tracking-[0.2em] font-serif text-mystic-gold uppercase text-glow">
          {spread.nameZh} 占卜流程
        </span>
        <h1 className="text-xl sm:text-2xl font-serif text-moon-ivory mt-2 line-clamp-1">
          「 {question} 」
        </h1>
      </div>

      {/* STAGE 1: Idle (Ready to Shuffle) */}
      {stage === 'idle' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-8 py-12"
        >
          {/* Deck pile visual */}
          <div className="relative w-36 h-56 mx-auto">
            {[0, 1, 2, 3, 4].map(idx => (
              <div
                key={idx}
                style={{
                  top: `${idx * -4}px`,
                  left: `${idx * 2}px`,
                  zIndex: 5 - idx,
                }}
                className="absolute w-36 h-56 rounded-xl bg-midnight-indigo border border-mystic-gold/20 flex items-center justify-center p-3 shadow-lg"
              >
                {idx === 0 && (
                  <div className="w-full h-full rounded-lg border border-mystic-gold/15 flex flex-col items-center justify-center p-2">
                    <Sparkles className="w-6 h-6 text-mystic-gold/40" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-serif text-mystic-gold text-glow">
              準備好開始儀式了嗎？
            </h2>
            <p className="text-xs text-moon-ivory/60 max-w-md mx-auto leading-relaxed">
              請閉上眼深呼吸，心中默想您的提問，隨後點擊按鈕，由牌面代您向內心提問。
            </p>
          </div>

          <button
            onClick={handleShuffle}
            className="px-8 py-3.5 rounded-full text-sm font-bold tracking-widest bg-gradient-to-r from-mystic-gold via-mystic-gold to-[#cfa043] text-midnight-indigo hover:shadow-[0_0_20px_rgba(216,169,74,0.3)] transition-all font-serif hover:scale-105 active:scale-95"
          >
            點此洗牌
          </button>
        </motion.div>
      )}

      {/* STAGE 2: Shuffling Animation */}
      {stage === 'shuffling' && (
        <div className="text-center py-20 space-y-8">
          <div className="relative w-72 h-60 mx-auto flex items-center justify-center">
            {/* Shuffling cards scatter effect */}
            {[-30, -15, 0, 15, 30].map((rot, idx) => (
              <motion.div
                key={idx}
                animate={{
                  x: [0, (idx - 2) * 50, 0],
                  rotate: [rot, rot + 360, rot],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute w-28 h-44 rounded-xl bg-gradient-to-br from-deep-violet to-midnight-indigo border border-mystic-gold/30 shadow-2xl p-2"
                style={{ zIndex: idx }}
              >
                <div className="w-full h-full border border-mystic-gold/10 rounded-lg flex items-center justify-center">
                  <Layers className="w-4 h-4 text-mystic-gold/30" />
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-xs text-mystic-gold text-glow font-serif tracking-[0.2em] animate-pulse">
            洗牌中，引導能量對接...
          </p>
        </div>
      )}

      {/* STAGE 3: Drawing Stage (Deck expansion) */}
      {(stage === 'drawing' || stage === 'complete') && (
        <div className="w-full flex flex-col items-center space-y-8">
          {/* Deck Horizontal Carousel */}
          {stage === 'drawing' && (
            <div className="w-full max-w-6xl space-y-4">
              <div className="flex items-center justify-between px-4">
                <span className="text-xs text-moon-ivory/60 font-serif">
                  請憑直覺挑選第 <strong className="text-mystic-gold">{drawnCards.length + 1}</strong> / {requiredCount} 張牌：
                </span>
                <button
                  onClick={() => handleAutoDraw()}
                  className="text-xs text-mystic-gold font-serif flex items-center gap-1 hover:underline"
                >
                  <Zap className="w-3.5 h-3.5" /> 自動補滿
                </button>
              </div>

              {/* Horizontal Scrollable Fan-out Deck */}
              <div className="w-full overflow-x-auto py-6 flex items-center gap-2 px-6 scrollbar-thin">
                {deck.map((card, idx) => {
                  const isDrawn = drawnCards.some(d => d.cardId === card.id);
                  return (
                    <motion.div
                      key={card.id}
                      onClick={() => !isDrawn && handleSelectCard(card, idx)}
                      onHoverStart={() => setHoveredCardIdx(idx)}
                      onHoverEnd={() => setHoveredCardIdx(null)}
                      whileHover={{ y: -20, scale: 1.05 }}
                      className={`w-24 h-36 sm:w-28 sm:h-44 rounded-xl border p-2 flex-shrink-0 cursor-pointer shadow-lg transition-all relative ${
                        isDrawn
                          ? 'border-white/5 bg-white/5 opacity-20 pointer-events-none'
                          : hoveredCardIdx === idx
                          ? 'border-mystic-gold bg-deep-violet/40 shadow-mystic-gold/15'
                          : 'border-mystic-gold/25 bg-midnight-indigo hover:border-mystic-gold/50'
                      }`}
                    >
                      <div className="w-full h-full rounded-lg border border-mystic-gold/10 flex flex-col items-center justify-center p-2 relative">
                        {/* Golden star detail */}
                        <div className="w-6 h-6 rounded-full border border-mystic-gold/20 flex items-center justify-center">
                          <Sparkles className="w-3 h-3 text-mystic-gold/30" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Complete trigger state */}
          {stage === 'complete' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-6 space-y-4"
            >
              <h2 className="text-lg font-serif text-mystic-gold text-glow">
                抽牌完成，能量對齊成功
              </h2>
              <p className="text-xs text-moon-ivory/60 max-w-sm mx-auto">
                已抽齊本次牌陣所需的 {requiredCount} 張牌。點擊下方按鈕啟動 AI 與本地牌義引擎，為您解碼思緒鏡像。
              </p>
              <button
                onClick={() => saveAndRedirect()}
                className="px-8 py-3.5 rounded-full text-sm font-bold tracking-widest bg-gradient-to-r from-mystic-gold via-mystic-gold to-[#cfa043] text-midnight-indigo hover:shadow-[0_0_20px_rgba(216,169,74,0.3)] transition-all font-serif hover:scale-105 active:scale-95 inline-flex items-center gap-2"
              >
                查看解讀結果 <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Bottom Panel: Reading Slots Preview */}
          <div className="w-full max-w-4xl glass-panel rounded-3xl p-6 border border-white/5">
            <h3 className="text-xs font-bold font-serif text-mystic-gold tracking-wider mb-6 text-center">
              當前牌陣位置 (已抽 {drawnCards.length} / {requiredCount})
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {spread.positions.map(position => {
                const drawn = drawnCards.find(d => d.positionIndex === position.index);
                const cardDetail = drawn ? deck.find(c => c.id === drawn.cardId) : null;

                return (
                  <div
                    key={position.key}
                    className={`rounded-xl border p-3 flex flex-col items-center justify-between text-center min-h-[140px] transition-all ${
                      drawn
                        ? 'border-mystic-gold/40 bg-deep-violet/10'
                        : 'border-white/5 bg-black/10'
                    }`}
                  >
                    <span className="text-[10px] text-mystic-gold/60 font-serif">
                      {position.labelZh}
                    </span>
                    
                    {drawn && cardDetail ? (
                      <div className="my-2 space-y-1">
                        <p className="text-xs font-bold text-moon-ivory">{cardDetail.titleZh}</p>
                        <p className="text-[9px] text-mystic-gold/80">
                          {drawn.orientation === 'upright' ? '正位' : '逆位'}
                        </p>
                      </div>
                    ) : (
                      <div className="w-12 h-16 rounded-md border border-white/5 bg-white/5 flex items-center justify-center my-2">
                        <Layers className="w-4 h-4 text-white/10" />
                      </div>
                    )}

                    <span className="text-[9px] text-moon-ivory/30 line-clamp-1 leading-normal">
                      {position.meaning}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShufflePage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-sm text-moon-ivory/50">載入中占卜流程...</div>}>
      <ShuffleContent />
    </Suspense>
  );
}
