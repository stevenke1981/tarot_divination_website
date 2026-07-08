'use client';

import { useCallback, useEffect, use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowLeft, 
  HelpCircle, 
  Check, 
  Copy, 
  Download, 
  Calendar, 
  MessageSquare, 
  TrendingUp,
  AlertCircle,
  Eye,
  Bookmark
} from 'lucide-react';
import {
  getJournalByReadingIdForSession,
  getReadingByIdForSession,
  saveJournalForSession,
  saveReadingForSession,
} from '@/lib/storage';
import { tarotCards } from '@/lib/tarot/cards';
import { spreadsData } from '@/lib/tarot/spreads';
import { ReadingRecord, ReadingInterpretation, JournalEntry } from '@/lib/tarot/types';
import AdSlot from '@/components/AdSlot';

const MOODS = [
  { emoji: '🧘', label: '平靜' },
  { emoji: '💡', label: '啟發' },
  { emoji: '🌿', label: '放鬆' },
  { emoji: '🌀', label: '迷茫' },
  { emoji: '⚡', label: '充滿力量' },
];

export default function ResultPage({ params }: { params: Promise<{ readingId: string }> }) {
  const router = useRouter();
  const { readingId } = use(params);

  // Reading state
  const [reading, setReading] = useState<ReadingRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [activeCardIdx, setActiveCardIdx] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  // Journal form state
  const [journalContent, setJournalContent] = useState('');
  const [selectedMood, setSelectedMood] = useState('🧘');
  const [journalSaved, setJournalSaved] = useState(false);

  // General action states
  const [copied, setCopied] = useState(false);

  // Call API handler
  const generateInterpretation = useCallback(async (currentReading: ReadingRecord) => {
    try {
      const spread = spreadsData.find(s => s.id === currentReading.spreadId);
      if (!spread) throw new Error('Invalid spread configuration.');

      const response = await fetch('/api/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentReading.question,
          spread,
          drawnCards: currentReading.drawnCards,
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const result = await response.json();
      const interpretation: ReadingInterpretation = result.interpretation;

      const updatedRecord: ReadingRecord = {
        ...currentReading,
        interpretation,
      };

      await saveReadingForSession(updatedRecord);
      setReading(updatedRecord);
    } catch (err) {
      console.error('Failed to call interpret API:', err);
      // Fallback local interpretation is handled in API, but if network fails completely:
      setError('無法連接解牌服務，請稍後重試。您仍可在下方查閱單張牌義。');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load reading data on mount
  useEffect(() => {
    const loadReading = async () => {
      const data = await getReadingByIdForSession(readingId);
      if (!data) {
        setError('找不到此占卜紀錄。');
        setLoading(false);
        return;
      }
      setReading(data);

      // Load linked journal if exists
      const linkedJournal = await getJournalByReadingIdForSession(readingId);
      if (linkedJournal) {
        setJournalContent(linkedJournal.content);
        setSelectedMood(linkedJournal.mood || '🧘');
      }

      // Flip all cards by default for auto mode or smaller spreads
      const spread = spreadsData.find(s => s.id === data.spreadId);
      if (spread && spread.cardCount <= 3) {
        const flips: Record<string, boolean> = {};
        data.drawnCards.forEach(c => {
          flips[c.cardId] = true;
        });
        setFlippedCards(flips);
        setActiveCardIdx(0);
      }

      // Call API if interpretation doesn't exist
      if (!data.interpretation) {
        generateInterpretation(data);
      } else {
        setLoading(false);
      }
    };

    loadReading();
  }, [generateInterpretation, readingId]);

  // Flip card toggler
  const handleFlipCard = (cardId: string, idx: number) => {
    setFlippedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
    setActiveCardIdx(idx);
  };

  // Save journal entry
  const handleSaveJournal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reading) return;

    const entry: JournalEntry = {
      id: `jnl_${Math.random().toString(36).substring(2, 9)}`,
      readingId: reading.id,
      content: journalContent,
      mood: selectedMood,
      createdAt: new Date().toISOString(),
    };

    await saveJournalForSession(entry);
    setJournalSaved(true);
    setTimeout(() => setJournalSaved(false), 2000);
  };

  // Share text summary
  const handleShare = () => {
    if (!reading || !reading.interpretation) return;
    const spread = spreadsData.find(s => s.id === reading.spreadId);
    
    const text = `🔮 Arcana Mirror 塔羅鏡域 🔮
占卜主題：【${spread?.nameZh}】
我的提問："${reading.question}"
解讀核心：${reading.interpretation.summary}
核心課題：${reading.interpretation.coreTheme}

前往探索更多心靈鏡像與自我對話。`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Export as Markdown File
  const handleExportMarkdown = () => {
    if (!reading || !reading.interpretation) return;
    const spread = spreadsData.find(s => s.id === reading.spreadId);

    const cardsMarkdown = reading.drawnCards.map(d => {
      const card = tarotCards.find(c => c.id === d.cardId);
      const position = spread?.positions.find(p => p.index === d.positionIndex);
      const interpretation = reading.interpretation?.cardReadings.find(cr => cr.cardId === d.cardId);
      return `### ${position?.labelZh || ''}：${card?.titleZh} (${d.orientation === 'upright' ? '正位' : '逆位'})
- **位置意義**：${position?.meaning || ''}
- **關鍵字**：${interpretation?.keywords.join(', ') || ''}
- **位置解讀**：${interpretation?.interpretation || ''}
- **行動啟示**：${interpretation?.advice || ''}
`;
    }).join('\n');

    const markdownContent = `# 塔羅鏡域占卜日誌 — Arcana Mirror
- **占卜時間**：${new Date(reading.createdAt).toLocaleDateString('zh-TW')}
- **牌陣選用**：${spread?.nameZh} (${spread?.nameEn})
- **我的問題**："${reading.question}"

## 🔮 占卜整體解讀
- **核心課題**：${reading.interpretation.coreTheme}
- **主題摘要**：${reading.interpretation.summary}

## 🎴 牌面解析
${cardsMarkdown}

## 🐾 可採取行動
${reading.interpretation.actionSteps.map(step => `- [ ] ${step}`).join('\n')}

## 🧘 反思問題
${reading.interpretation.reflectionQuestions.map((q, idx) => `${idx + 1}. ${q}`).join('\n')}

---
*本解讀由 Arcana Mirror AI 輔助系統生成，適合作為自我反思，不代替任何專業決策建議。*`;

    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `arcana_mirror_${reading.id}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-8 flex-grow flex flex-col justify-center items-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 rounded-full border-4 border-dashed border-mystic-gold flex items-center justify-center"
        >
          <Sparkles className="w-6 h-6 text-mystic-gold text-glow" />
        </motion.div>
        
        <div className="space-y-3 max-w-md">
          <h2 className="text-xl font-serif text-mystic-gold text-glow animate-pulse">
            正在解碼心靈能量鏡像...
          </h2>
          <p className="text-xs text-moon-ivory/60 leading-relaxed">
            我們正在連結 AI 解讀引擎，結合西洋塔羅牌義與位置關係，為您編織深度、溫和且具行動力的分析，請保持內心專注與放鬆...
          </p>
        </div>

        {/* Skeleton panels */}
        <div className="w-full max-w-2xl space-y-4 opacity-30 mt-8">
          <div className="h-10 bg-white/10 rounded-xl skeleton-pulse" />
          <div className="h-28 bg-white/10 rounded-xl skeleton-pulse" />
          <div className="h-44 bg-white/10 rounded-xl skeleton-pulse" />
        </div>
      </div>
    );
  }

  if (error && !reading) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6 flex-grow flex flex-col justify-center">
        <AlertCircle className="w-16 h-16 text-ruby-ember mx-auto" />
        <h2 className="text-xl font-serif text-ruby-ember">{error}</h2>
        <button
          onClick={() => router.push('/reading/start')}
          className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-serif text-moon-ivory hover:border-mystic-gold transition-all"
        >
          返回重新占卜
        </button>
      </div>
    );
  }

  const record = reading!;
  const spread = spreadsData.find(s => s.id === record.spreadId) || spreadsData[0];
  const interpretation = record.interpretation;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      {/* Back button & title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/reading/start')}
            className="p-2 rounded-xl glass-panel hover:bg-white/5 text-moon-ivory hover:text-mystic-gold border border-white/5 transition-all"
            title="重新占卜"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 text-xs text-moon-ivory/50 font-serif">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(record.createdAt).toLocaleDateString('zh-TW')}
              <span className="px-1.5 py-0.5 rounded border border-mystic-gold/20 text-mystic-gold text-[9px] bg-mystic-gold/5 font-sans">
                {spread.nameZh}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold font-serif text-glow text-mystic-gold mt-1">
              「 {record.question} 」
            </h1>
          </div>
        </div>

        {/* Action Panel */}
        {interpretation && (
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleShare}
              className="flex-grow sm:flex-grow-0 px-4 py-2 rounded-full text-xs font-bold font-serif glass-panel border border-white/5 hover:border-mystic-gold/40 hover:bg-white/5 transition-all flex items-center justify-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-veil" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? '已複製摘要' : '分享紀錄'}
            </button>
            <button
              onClick={handleExportMarkdown}
              className="flex-grow sm:flex-grow-0 px-4 py-2 rounded-full text-xs font-bold font-serif glass-panel border border-white/5 hover:border-mystic-gold/40 hover:bg-white/5 transition-all flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              匯出日誌
            </button>
          </div>
        )}
      </div>

      {/* Visual Spread Board Layout */}
      <div className="flex flex-col items-center justify-center py-6">
        <h3 className="text-xs font-bold font-serif text-mystic-gold tracking-widest text-center mb-10 flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5" /> 點擊下方卡牌翻面查看牌位解析
        </h3>

        {/* Relative Positioning Board Container */}
        <div className="relative w-full max-w-[640px] h-[520px] mx-auto border border-white/5 bg-black/10 rounded-3xl p-8 overflow-hidden flex items-center justify-center">
          {/* Subtle star points background */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d8a94a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

          {/* Cards Placed by Coordinates */}
          {record.drawnCards.map((d, index) => {
            const card = tarotCards.find(c => c.id === d.cardId)!;
            const position = spread.positions.find(p => p.index === d.positionIndex)!;
            const isFlipped = !!flippedCards[card.id];

            // Celtic cross positioning needs slight adjustments to center nicely
            const isCeltic = spread.id === 'celtic_cross';
            const scale = isCeltic ? 0.7 : 0.85;
            
            // Inline coordinates positioning
            const leftOffset = `calc(50% + ${position.layout.x * scale}px)`;
            const topOffset = `calc(50% + ${position.layout.y * scale}px)`;

            return (
              <div
                key={card.id}
                style={{
                  position: 'absolute',
                  left: leftOffset,
                  top: topOffset,
                  transform: `translate(-50%, -50%) rotate(${position.layout.rotate || 0}deg) scale(${scale})`,
                  zIndex: activeCardIdx === index ? 20 : 10,
                }}
                className="transition-transform duration-300"
              >
                <div 
                  onClick={() => handleFlipCard(card.id, index)}
                  className="w-24 h-36 rounded-xl card-flip-container cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
                >
                  <div className={`w-full h-full card-flip-inner rounded-xl relative ${isFlipped ? 'card-flipped' : ''}`}>
                    {/* Face Down Back */}
                    <div className="absolute inset-0 w-full h-full rounded-xl bg-midnight-indigo border border-mystic-gold/25 p-2 card-face card-back flex items-center justify-center">
                      <div className="w-full h-full border border-mystic-gold/10 rounded-lg flex flex-col items-center justify-center p-1 text-center">
                        <span className="text-[7px] text-mystic-gold/50 font-serif leading-tight">
                          {position.labelZh}
                        </span>
                        <Sparkles className="w-4 h-4 text-mystic-gold/20 my-1" />
                        <span className="text-[7px] text-moon-ivory/20 font-serif">
                          No. {index + 1}
                        </span>
                      </div>
                    </div>

                    {/* Face Up Front */}
                    <div className="absolute inset-0 w-full h-full rounded-xl bg-deep-violet/90 border border-mystic-gold p-1 card-face card-front flex flex-col justify-between overflow-hidden">
                      {imageErrors[card.id] ? (
                        <div className={`w-full h-full rounded-lg bg-black/20 flex flex-col justify-between p-2 relative ${d.orientation === 'reversed' ? 'rotate-180' : ''}`}>
                          <span className="text-[7px] text-mystic-gold/80 font-serif text-center block tracking-widest border-b border-mystic-gold/10 pb-1">
                            {card.titleZh}
                          </span>
                          
                          {/* Simplistic stylized graphics for card content */}
                          <div className="w-full flex-grow flex items-center justify-center my-1 relative">
                            <div className="w-10 h-10 rounded-full border border-mystic-gold/15 flex items-center justify-center bg-deep-violet/40">
                              {card.arcana === 'major' ? (
                                <span className="text-[10px] font-serif text-mystic-gold/60">{card.number}</span>
                              ) : (
                                <span className="text-[9px] font-serif text-mystic-gold/60">
                                  {card.suit?.charAt(0).toUpperCase()}
                                </span>
                              )}
                            </div>
                          </div>

                          <span className="text-[7px] text-moon-ivory/50 font-serif text-center block pt-1 border-t border-mystic-gold/10">
                            {d.orientation === 'upright' ? '正位' : '逆位'}
                          </span>
                        </div>
                      ) : (
                        <div className={`w-full h-full rounded-lg relative overflow-hidden ${d.orientation === 'reversed' ? 'rotate-180' : ''}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={card.imageUrl}
                            alt={card.titleZh}
                            className="w-full h-full object-cover rounded-lg"
                            onError={() => setImageErrors(prev => ({ ...prev, [card.id]: true }))}
                          />
                          {/* Overlay Title */}
                          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-1 text-center">
                            <p className="text-[8px] text-mystic-gold font-serif font-bold tracking-wider">{card.titleZh}</p>
                            <span className="text-[6px] text-moon-ivory/70 font-serif">
                              {d.orientation === 'upright' ? '正位' : '逆位'}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sponsored Content */}
      <div className="max-w-3xl mx-auto my-6">
        <AdSlot slotId="result-mid-content" size="inline" />
      </div>

      {/* Detail Analysis of Currently Selected Card */}
      {activeCardIdx !== null && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto glass-panel rounded-3xl p-6 border border-mystic-gold/20 relative"
        >
          {/* Ornate corner borders */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-mystic-gold/40 rounded-tl-sm" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-mystic-gold/40 rounded-tr-sm" />
          <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-mystic-gold/40 rounded-bl-sm" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-mystic-gold/40 rounded-br-sm" />

          {(() => {
            const d = record.drawnCards[activeCardIdx];
            const card = tarotCards.find(c => c.id === d.cardId)!;
            const position = spread.positions.find(p => p.index === d.positionIndex)!;
            const cardInterpret = interpretation?.cardReadings.find(cr => cr.cardId === d.cardId);

            return (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div>
                    <span className="text-[10px] text-mystic-gold font-serif tracking-wider">
                      位置 {activeCardIdx + 1} ：{position.labelZh}（{position.meaning}）
                    </span>
                    <h4 className="text-base font-bold font-serif text-moon-ivory mt-0.5">
                      {card.titleZh} / {card.titleEn} ({d.orientation === 'upright' ? '正位' : '逆位'})
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-moon-ivory/50 block font-serif">
                      元素：{card.element ? (card.element === 'fire' ? '火' : card.element === 'water' ? '水' : card.element === 'air' ? '風' : '土') : '無'}
                    </span>
                    {card.astrology && (
                      <span className="text-[10px] text-mystic-gold/60 block font-serif">
                        占星：{card.astrology}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Local static description */}
                  <div className="md:col-span-2 space-y-4">
                    <p className="text-sm text-moon-ivory/80 leading-relaxed font-serif">
                      {cardInterpret ? cardInterpret.interpretation : card.meaningUpright}
                    </p>
                    {cardInterpret?.advice && (
                      <div className="p-3.5 rounded-xl bg-deep-violet/20 border border-white/5 text-xs text-mystic-gold leading-relaxed">
                        <strong className="font-serif">對位指引：</strong>
                        {cardInterpret.advice}
                      </div>
                    )}
                  </div>

                  {/* Card metadata sidebar */}
                  <div className="space-y-4 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6 text-[11px]">
                    <div className="space-y-1">
                      <strong className="text-mystic-gold/80 block font-serif">牌面關鍵字：</strong>
                      <div className="flex flex-wrap gap-1">
                        {(cardInterpret?.keywords || (d.orientation === 'upright' ? card.keywordsUpright : card.keywordsReversed)).map(kw => (
                          <span key={kw} className="px-1.5 py-0.5 rounded bg-white/5 text-moon-ivory/70 border border-white/5">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <strong className="text-mystic-gold/80 block font-serif">牌面象徵符號：</strong>
                      <p className="text-moon-ivory/60 leading-relaxed">
                        {card.symbolism.join('、')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </motion.div>
      )}

      {/* Global AI Interpretation Block */}
      {interpretation && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main interpretation: 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Core Analysis */}
            <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
              <h2 className="text-base font-bold font-serif text-mystic-gold tracking-wide flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-glow" /> 占卜鏡像大綱
              </h2>
              
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-deep-violet/10 border border-white/5">
                  <span className="text-[10px] text-mystic-gold/60 font-serif uppercase tracking-wider block">核心課題</span>
                  <p className="text-base font-bold font-serif text-moon-ivory mt-0.5">{interpretation.coreTheme}</p>
                </div>
                
                <p className="text-sm text-moon-ivory/80 leading-relaxed font-serif p-1">
                  {interpretation.summary}
                </p>
              </div>
            </div>

            {/* Action steps */}
            <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
              <h2 className="text-base font-bold font-serif text-mystic-gold tracking-wide flex items-center gap-2">
                <TrendingUp className="w-5 h-5" /> 實踐與行動建議
              </h2>
              <div className="space-y-3">
                {interpretation.actionSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-3 text-sm leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-mystic-gold/10 text-mystic-gold flex items-center justify-center shrink-0 font-serif text-[10px]">
                      {idx + 1}
                    </span>
                    <p className="text-moon-ivory/80 pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reflection questions */}
            <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
              <h2 className="text-base font-bold font-serif text-mystic-gold tracking-wide flex items-center gap-2">
                <HelpCircle className="w-5 h-5" /> 深度自我反思問題
              </h2>
              <div className="space-y-3">
                {interpretation.reflectionQuestions.map((q, idx) => (
                  <div key={idx} className="flex gap-3 text-sm leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-deep-violet/30 border border-white/10 text-moon-ivory/80 flex items-center justify-center shrink-0 font-serif text-[10px]">
                      {idx + 1}
                    </span>
                    <p className="text-moon-ivory/80 pt-0.5 italic">{q}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Patterns & Journaling */}
          <div className="space-y-6">
            {/* Structural Patterns */}
            {interpretation.patterns && interpretation.patterns.length > 0 && (
              <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
                <h2 className="text-sm font-bold font-serif text-mystic-gold tracking-wide flex items-center gap-2">
                  <Bookmark className="w-4 h-4" /> 牌陣結構特徵
                </h2>
                <div className="space-y-4">
                  {interpretation.patterns.map((pat, idx) => (
                    <div key={idx} className="space-y-1">
                      <span className="text-xs font-bold text-glow text-mystic-gold font-serif">
                        {pat.label}
                      </span>
                      <p className="text-xs text-moon-ivory/60 leading-relaxed">
                        {pat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Journaling section */}
            <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
              <h2 className="text-sm font-bold font-serif text-mystic-gold tracking-wide flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> 寫下你的占卜日誌
              </h2>
              
              <form onSubmit={handleSaveJournal} className="space-y-4">
                <textarea
                  value={journalContent}
                  onChange={(e) => setJournalContent(e.target.value)}
                  placeholder="在此記錄您看到結果時的直覺反應、情感共鳴或未來的具體決定..."
                  rows={5}
                  className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-moon-ivory placeholder-moon-ivory/30 focus:outline-none focus:border-mystic-gold/50 transition-all font-serif resize-none"
                  required
                />

                {/* Mood Select */}
                <div className="space-y-2">
                  <span className="text-[10px] text-moon-ivory/40 block">記錄您此刻的情緒：</span>
                  <div className="flex flex-wrap gap-1.5">
                    {MOODS.map(m => (
                      <button
                        key={m.emoji}
                        type="button"
                        onClick={() => setSelectedMood(m.emoji)}
                        className={`px-2 py-1 rounded-lg text-xs transition-all border ${
                          selectedMood === m.emoji
                            ? 'bg-mystic-gold/20 border-mystic-gold text-mystic-gold'
                            : 'bg-black/10 border-white/5 text-moon-ivory/70 hover:border-white/10'
                        }`}
                        title={m.label}
                      >
                        {m.emoji} <span className="text-[9px]">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-xs font-bold font-serif bg-mystic-gold text-midnight-indigo hover:shadow-[0_0_15px_rgba(216,169,74,0.2)] hover:scale-[1.01] active:scale-95 transition-all text-center flex items-center justify-center gap-1"
                >
                  {journalSaved ? <Check className="w-4 h-4" /> : null}
                  {journalSaved ? '日誌已保存' : '保存此筆日誌'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Ethics Warnings at Bottom */}
      {interpretation?.ethicsNotice && (
        <div className="max-w-4xl mx-auto p-4 rounded-2xl bg-ruby-ember/5 border border-ruby-ember/15 text-xs text-ruby-ember/90 flex gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <p className="leading-relaxed">
            <strong>倫理輔導提示：</strong> {interpretation.ethicsNotice}
          </p>
        </div>
      )}
    </div>
  );
}
