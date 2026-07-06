'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Compass, Sparkles, BookOpen, AlertTriangle, ShieldCheck, RefreshCw, Layers } from 'lucide-react';
import { spreadsData } from '@/lib/tarot/spreads';
import { analyzeQuestion } from '@/lib/tarot/utils';
import { QuestionRisk } from '@/lib/tarot/types';

const TOPICS = [
  { id: 'today', label: '今日指引', defaultQuestion: '我今天需要注意什麼？' },
  { id: 'love', label: '感情關係', defaultQuestion: '我可以如何理解這段關係目前的狀況，並做出更好的選擇？' },
  { id: 'career', label: '工作事業', defaultQuestion: '留在目前工作與尋找新機會，各自可能為我帶來什麼樣的成長與考驗？' },
  { id: 'growth', label: '自我探索', defaultQuestion: '我目前面臨的核心課題是什麼，我可以如何發揮我的潛力？' },
  { id: 'general', label: '自由提問', defaultQuestion: '' },
];

function StartReadingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Load initial spread from URL if exists
  const initialSpreadId = searchParams.get('spread') || 'three_card_situation';
  
  const [question, setQuestion] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('today');
  const [selectedSpreadId, setSelectedSpreadId] = useState(initialSpreadId);
  const [useReversals, setUseReversals] = useState(true);
  const [drawMode, setDrawMode] = useState<'manual' | 'auto'>('manual');

  // Question coach state
  const [analysis, setAnalysis] = useState(() => analyzeQuestion(''));

  // Synchronize topic change with question
  const handleTopicChange = (topicId: string) => {
    setSelectedTopic(topicId);
    const topic = TOPICS.find(t => t.id === topicId);
    if (topic) {
      setQuestion(topic.defaultQuestion);
      // Pre-set spread for daily one card
      if (topicId === 'today') {
        setSelectedSpreadId('daily_one_card');
      } else if (selectedSpreadId === 'daily_one_card') {
        setSelectedSpreadId('three_card_situation');
      }
    }
  };

  // Run question analysis on change
  useEffect(() => {
    setAnalysis(analyzeQuestion(question));
  }, [question]);

  // Set default question if daily_one_card spread is selected directly
  useEffect(() => {
    if (selectedSpreadId === 'daily_one_card' && !question) {
      setQuestion('我今天需要注意什麼？');
      setSelectedTopic('today');
    }
  }, [selectedSpreadId, question]);

  const handleApplySuggestion = () => {
    if (analysis.suggestion) {
      // Find standard replacement question if available
      const cleanSuggestion = analysis.suggestion.match(/「([^」]+)」/);
      if (cleanSuggestion && cleanSuggestion[1]) {
        setQuestion(cleanSuggestion[1]);
      } else {
        // Fallback: put the raw suggestion or a clean question
        setQuestion('我可以如何理解目前的狀況，並做出更好的選擇？');
      }
    }
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    // Direct to shuffle page with URL parameters
    const params = new URLSearchParams({
      question: encodeURIComponent(question.trim()),
      spreadId: selectedSpreadId,
      useReversals: String(useReversals),
      drawMode,
      topic: selectedTopic,
    });

    router.push(`/reading/shuffle?${params.toString()}`);
  };

  const activeSpread = spreadsData.find(s => s.id === selectedSpreadId) || spreadsData[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex-grow flex flex-col justify-center">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-serif text-mystic-gold text-glow mb-2">
          設定占卜意圖
        </h1>
        <p className="text-xs text-moon-ivory/60">
          好的問題是得到啟發的第一步。在這裡，您可以釐清您的問題並選擇合適的牌陣。
        </p>
      </div>

      <form onSubmit={handleStart} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Topic & Question Input */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          {/* Topic Select */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <h2 className="text-sm font-bold font-serif text-mystic-gold tracking-wide flex items-center gap-2">
              <Compass className="w-4 h-4" /> 1. 選擇占卜主題
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {TOPICS.map(topic => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleTopicChange(topic.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-serif transition-all border ${
                    selectedTopic === topic.id
                      ? 'bg-mystic-gold text-midnight-indigo border-mystic-gold font-bold shadow-[0_0_15px_rgba(216,169,74,0.25)]'
                      : 'glass-panel border-white/5 text-moon-ivory/70 hover:border-white/10 hover:text-moon-ivory'
                  }`}
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          {/* Question Input & Question Coach */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4 flex-grow flex flex-col">
            <h2 className="text-sm font-bold font-serif text-mystic-gold tracking-wide flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> 2. 描述您的困惑或提問
            </h2>
            
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="請輸入您想占卜的問題... (例如：我目前工作上遇到了瓶頸，可以如何理解當前的挑戰？)"
              rows={4}
              maxLength={200}
              className="w-full bg-black/30 border border-white/10 rounded-xl p-4 text-sm text-moon-ivory placeholder-moon-ivory/30 focus:outline-none focus:border-mystic-gold/50 transition-all font-serif resize-none flex-grow"
              required
            />
            
            <div className="text-right text-[10px] text-moon-ivory/40">
              {question.length}/200 字
            </div>

            {/* Question Coach Banner */}
            {question.trim().length > 0 && (
              <div
                className={`p-4 rounded-xl border text-xs transition-all flex flex-col gap-2 ${
                  analysis.risk === 'safe'
                    ? 'bg-emerald-veil/10 border-emerald-veil/30 text-emerald-veil/90'
                    : analysis.risk === 'too_closed' || analysis.risk === 'third_party_privacy'
                    ? 'bg-mystic-gold/10 border-mystic-gold/30 text-mystic-gold'
                    : 'bg-ruby-ember/10 border-ruby-ember/30 text-ruby-ember'
                }`}
              >
                <div className="flex items-start gap-2">
                  {analysis.isSafe ? (
                    <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <span className="font-bold">問題分析師提醒：</span>
                    {analysis.message}
                  </div>
                </div>

                {/* Show suggest button */}
                {analysis.suggestion && (
                  <div className="pl-6 mt-1 flex flex-col gap-2">
                    <p className="text-moon-ivory/60 italic">「 {analysis.suggestion} 」</p>
                    {analysis.risk !== 'self_harm_or_crisis' && (
                      <button
                        type="button"
                        onClick={handleApplySuggestion}
                        className="self-start text-[11px] font-bold font-serif underline hover:text-white flex items-center gap-1"
                      >
                        <RefreshCw className="w-3 h-3" /> 套用改寫建議
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Spread Configuration */}
        <div className="space-y-6">
          {/* Spread Select */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <h2 className="text-sm font-bold font-serif text-mystic-gold tracking-wide flex items-center gap-2">
              <Layers className="w-4 h-4" /> 3. 選擇占卜牌陣
            </h2>

            <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
              {spreadsData.map(spread => (
                <button
                  key={spread.id}
                  type="button"
                  onClick={() => setSelectedSpreadId(spread.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${
                    selectedSpreadId === spread.id
                      ? 'bg-deep-violet/30 border-mystic-gold shadow-[0_0_10px_rgba(218,169,74,0.1)]'
                      : 'bg-black/20 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-moon-ivory font-serif">
                        {spread.nameZh}
                      </span>
                      <span className="text-[10px] text-mystic-gold font-serif">
                        {spread.cardCount} 張牌
                      </span>
                    </div>
                    <p className="text-[10px] text-moon-ivory/50 leading-relaxed line-clamp-2">
                      {spread.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Additional Settings */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <h2 className="text-sm font-bold font-serif text-mystic-gold tracking-wide flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> 4. 占卜設定
            </h2>

            {/* Reversals Switch */}
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <div>
                <span className="text-xs font-bold text-moon-ivory">啟用逆位牌</span>
                <p className="text-[10px] text-moon-ivory/40">隨機決定抽出的牌為正位或逆位</p>
              </div>
              <button
                type="button"
                onClick={() => setUseReversals(!useReversals)}
                className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  useReversals ? 'bg-mystic-gold' : 'bg-white/10'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-midnight-indigo shadow ring-0 transition duration-200 ease-in-out ${
                    useReversals ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Draw Mode Select */}
            <div className="flex items-center justify-between py-2">
              <div>
                <span className="text-xs font-bold text-moon-ivory">抽牌模式</span>
                <p className="text-[10px] text-moon-ivory/40">手動挑選牌卡或由系統自動抽選</p>
              </div>
              <div className="flex bg-black/40 rounded-lg p-0.5 border border-white/5">
                <button
                  type="button"
                  onClick={() => setDrawMode('manual')}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all ${
                    drawMode === 'manual' ? 'bg-mystic-gold text-midnight-indigo' : 'text-moon-ivory/50'
                  }`}
                >
                  手動
                </button>
                <button
                  type="button"
                  onClick={() => setDrawMode('auto')}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-all ${
                    drawMode === 'auto' ? 'bg-mystic-gold text-midnight-indigo' : 'text-moon-ivory/50'
                  }`}
                >
                  自動
                </button>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!question.trim() || !analysis.isSafe}
            className={`w-full py-4 rounded-xl text-sm font-bold font-serif tracking-widest text-center transition-all ${
              question.trim().length > 0 && analysis.isSafe
                ? 'bg-gradient-to-r from-mystic-gold via-mystic-gold to-[#cfa043] text-midnight-indigo hover:shadow-[0_0_20px_rgba(216,169,74,0.3)] hover:scale-[1.02] cursor-pointer'
                : 'bg-white/5 border border-white/5 text-moon-ivory/30 cursor-not-allowed'
            }`}
          >
            開始洗牌與抽牌
          </button>
        </div>
      </form>
    </div>
  );
}

export default function StartReadingPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-sm text-moon-ivory/50">載入中...</div>}>
      <StartReadingContent />
    </Suspense>
  );
}
