'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Calendar, Trash2, ArrowRight, Upload, Download, AlertTriangle } from 'lucide-react';
import {
  clearReadingsForSession,
  deleteReadingForSession,
  exportDataForSession,
  getReadingsForSession,
  importDataForSession,
} from '@/lib/storage';
import { ReadingRecord } from '@/lib/tarot/types';
import { spreadsData } from '@/lib/tarot/spreads';
import AdSlot from '@/components/AdSlot';

export default function HistoryPage() {
  const [readings, setReadings] = useState<ReadingRecord[]>([]);
  const [storageMode, setStorageMode] = useState<'account' | 'guest'>('guest');
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [importStatus, setImportStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    const loadReadings = async () => {
      const snapshot = await getReadingsForSession();
      setReadings(snapshot.readings);
      setStorageMode(snapshot.mode);
    };

    loadReadings();
  }, []);

  const reloadReadings = async () => {
    const snapshot = await getReadingsForSession();
    setReadings(snapshot.readings);
    setStorageMode(snapshot.mode);
  };

  const handleDelete = async (id: string) => {
    await deleteReadingForSession(id);
    await reloadReadings();
  };

  const handleClearAll = async () => {
    await clearReadingsForSession();
    setReadings([]);
    setShowClearConfirm(false);
  };

  // Export JSON file
  const handleExport = async () => {
    const dataStr = await exportDataForSession();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `arcana_mirror_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Import JSON file
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') {
        const success = await importDataForSession(result);
        if (success) {
          await reloadReadings();
          setImportStatus({ type: 'success', message: '資料備份匯入成功！' });
        } else {
          setImportStatus({ type: 'error', message: '資料格式有誤，匯入失敗。' });
        }
        setTimeout(() => setImportStatus(null), 3000);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8 flex-grow flex flex-col justify-center">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif text-mystic-gold text-glow flex items-center gap-2">
            <History className="w-6 h-6" /> 歷史占卜日誌
          </h1>
          <p className="text-xs text-moon-ivory/60 mt-1">
            {storageMode === 'account'
              ? '在這裡回顧此帳號保存的占卜與反思歷程。'
              : '在這裡回顧您所有的占卜與反思歷程。未登入時資料保留於本機瀏覽器 LocalStorage。'}
          </p>
        </div>

        {/* Action controls */}
        {readings.length > 0 && (
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleExport}
              className="flex-grow sm:flex-grow-0 px-3.5 py-2 rounded-xl text-xs font-bold font-serif glass-panel border border-white/5 hover:border-mystic-gold/40 hover:bg-white/5 transition-all flex items-center justify-center gap-1.5"
              title="備份匯出 JSON"
            >
              <Download className="w-3.5 h-3.5" />
              備份匯出
            </button>
            <label className="flex-grow sm:flex-grow-0 px-3.5 py-2 rounded-xl text-xs font-bold font-serif glass-panel border border-white/5 hover:border-mystic-gold/40 hover:bg-white/5 transition-all flex items-center justify-center gap-1.5 cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              匯入備份
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
            <button
              onClick={() => setShowClearConfirm(true)}
              className="px-3 py-2 rounded-xl text-xs font-bold font-serif bg-ruby-ember/15 border border-ruby-ember/30 text-ruby-ember hover:bg-ruby-ember/30 transition-all flex items-center justify-center"
              title="清空歷史紀錄"
            >
              清空
            </button>
          </div>
        )}
      </div>

      {/* Import feedback status */}
      {importStatus && (
        <div
          className={`p-4 rounded-xl border text-xs text-center ${
            importStatus.type === 'success'
              ? 'bg-emerald-veil/10 border-emerald-veil/30 text-emerald-veil'
              : 'bg-ruby-ember/10 border-ruby-ember/30 text-ruby-ember'
          }`}
        >
          {importStatus.message}
        </div>
      )}

      {/* Sponsored Content */}
      {readings.length > 0 && (
        <div className="my-4">
          <AdSlot slotId="history-top" size="banner" />
        </div>
      )}

      {/* Clear Confirmation Dialog */}
      {showClearConfirm && (
        <div className="p-4 rounded-2xl bg-ruby-ember/10 border border-ruby-ember/30 text-xs space-y-3 max-w-md mx-auto">
          <div className="flex items-center gap-2 text-ruby-ember">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span className="font-bold">警告：此操作不可逆</span>
          </div>
          <p className="text-moon-ivory/70 leading-relaxed">
            清空所有占卜紀錄將同時刪除所有相關的讀牌日誌與反思備忘。建議您在清空前點擊「備份匯出」下載備份。
          </p>
          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={handleClearAll}
              className="px-4 py-1.5 rounded-lg bg-ruby-ember text-white font-bold"
            >
              確認清空
            </button>
            <button
              onClick={() => setShowClearConfirm(false)}
              className="px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 text-moon-ivory/70"
            >
              取消
            </button>
          </div>
        </div>
      )}

      {/* Readings lists */}
      {readings.length > 0 ? (
        <div className="space-y-4">
          <AnimatePresence>
            {readings.map((record) => {
              const spread = spreadsData.find(s => s.id === record.spreadId);
              return (
                <motion.div
                  key={record.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="glass-panel rounded-2xl p-5 border border-white/5 hover:border-mystic-gold/15 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-2 flex-grow">
                    {/* Meta info */}
                    <div className="flex items-center gap-2 text-[10px] text-moon-ivory/40 font-serif">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(record.createdAt).toLocaleString('zh-TW')}
                      <span className="px-1.5 py-0.5 rounded border border-mystic-gold/20 text-mystic-gold bg-mystic-gold/5 font-sans">
                        {spread?.nameZh || '未知牌陣'}
                      </span>
                    </div>

                    {/* Question */}
                    <h3 className="text-sm font-bold font-serif text-moon-ivory tracking-wide leading-relaxed">
                      「 {record.question} 」
                    </h3>

                    {/* Core Theme Snippet */}
                    {record.interpretation && (
                      <p className="text-xs text-mystic-gold/80 leading-relaxed font-serif">
                        ✨ 核心主題：{record.interpretation.coreTheme}
                      </p>
                    )}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0 w-full sm:w-auto">
                    <button
                      onClick={() => handleDelete(record.id)}
                      className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-ruby-ember/30 hover:text-ruby-ember hover:bg-ruby-ember/5 text-moon-ivory/40 transition-all flex items-center justify-center"
                      title="刪除此紀錄"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <Link
                      href={`/reading/result/${record.id}`}
                      className="flex-grow sm:flex-grow-0 px-4 py-2 rounded-xl text-xs font-bold font-serif bg-deep-violet/30 border border-white/10 hover:border-mystic-gold text-moon-ivory hover:text-mystic-gold transition-all flex items-center justify-center gap-1 group"
                    >
                      查看詳情
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-20 glass-panel border border-white/5 rounded-3xl space-y-4">
          <History className="w-12 h-12 text-moon-ivory/20 mx-auto animate-pulse" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-moon-ivory font-serif">目前尚無占卜紀錄</h3>
            <p className="text-xs text-moon-ivory/40">開啟您的首場占卜，寫下您的反思與啟迪吧！</p>
          </div>
          <Link
            href="/reading/start"
            className="px-6 py-2.5 rounded-full text-xs font-bold font-serif bg-mystic-gold text-midnight-indigo hover:shadow-[0_0_15px_rgba(216,169,74,0.3)] transition-all inline-block"
          >
            去開始占卜
          </Link>
        </div>
      )}
    </div>
  );
}
