'use client';

import { useState } from 'react';
import { Compass, Sparkles, Heart, Layers, HelpCircle, AlertTriangle } from 'lucide-react';

type SectionType = 'how-to-ask' | 'ethics' | 'systems' | 'symbolism';

export default function LearnPage() {
  const [activeSection, setActiveSection] = useState<SectionType>('how-to-ask');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8 flex-grow flex flex-col justify-center">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-serif text-mystic-gold text-glow mb-2">
          西洋塔羅學堂
        </h1>
        <p className="text-xs text-moon-ivory/60">
          了解西洋塔羅牌背後的歷史體系、問事心態與倫理守則，讓占卜成為您自我照顧的明鏡。
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-black/40 rounded-2xl p-1 border border-white/5 self-center max-w-full overflow-x-auto">
        <button
          onClick={() => setActiveSection('how-to-ask')}
          className={`px-4 py-2 rounded-xl text-xs font-serif shrink-0 transition-all ${
            activeSection === 'how-to-ask' ? 'bg-mystic-gold text-midnight-indigo font-bold shadow-md' : 'text-moon-ivory/70 hover:text-moon-ivory'
          }`}
        >
          如何精準提問
        </button>
        <button
          onClick={() => setActiveSection('ethics')}
          className={`px-4 py-2 rounded-xl text-xs font-serif shrink-0 transition-all ${
            activeSection === 'ethics' ? 'bg-mystic-gold text-midnight-indigo font-bold shadow-md' : 'text-moon-ivory/70 hover:text-moon-ivory'
          }`}
        >
          占卜倫理規範
        </button>
        <button
          onClick={() => setActiveSection('systems')}
          className={`px-4 py-2 rounded-xl text-xs font-serif shrink-0 transition-all ${
            activeSection === 'systems' ? 'bg-mystic-gold text-midnight-indigo font-bold shadow-md' : 'text-moon-ivory/70 hover:text-moon-ivory'
          }`}
        >
          三大塔羅體系
        </button>
        <button
          onClick={() => setActiveSection('symbolism')}
          className={`px-4 py-2 rounded-xl text-xs font-serif shrink-0 transition-all ${
            activeSection === 'symbolism' ? 'bg-mystic-gold text-midnight-indigo font-bold shadow-md' : 'text-moon-ivory/70 hover:text-moon-ivory'
          }`}
        >
          偉特符號象徵
        </button>
      </div>

      {/* Content Panels */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 space-y-6">
        {/* SECTION 1: How to Ask */}
        {activeSection === 'how-to-ask' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold font-serif text-mystic-gold text-glow flex items-center gap-2">
              <Compass className="w-5 h-5" /> 開放式提問指南（How to Ask）
            </h2>
            <p className="text-xs sm:text-sm text-moon-ivory/80 leading-relaxed font-serif">
              塔羅牌不是預測命運的鐵板神算，它更像是一面反射潛意識的鏡子。當你詢問封閉式的「是/否」問題時，往往會限制了思考的彈性；而當你提出開放式的問題時，牌面能為你折射出豐富的視角、盲點與行動路徑。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-ruby-ember/5 border border-ruby-ember/15 space-y-2">
                <span className="text-[10px] text-ruby-ember font-bold font-serif flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> 避免封閉或被動提問
                </span>
                <ul className="text-xs text-moon-ivory/70 leading-relaxed list-disc list-inside space-y-1 font-serif">
                  <li>他到底愛不愛我？（試圖讀心、交出自主權）</li>
                  <li>我這輩子會不會發大財？（等待命運宣告）</li>
                  <li>我該不該馬上離職？（要牌卡直接替你做決定）</li>
                  <li>我什麼時候會結婚？（預測固定時間點）</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-veil/5 border border-emerald-veil/15 space-y-2">
                <span className="text-[10px] text-emerald-veil font-bold font-serif flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> 推薦開放與主動提問
                </span>
                <ul className="text-xs text-moon-ivory/70 leading-relaxed list-disc list-inside space-y-1 font-serif">
                  <li>我可以如何理解我們目前的互動，並做出更照顧自己的選擇？</li>
                  <li>我目前在金錢與工作上需要注意哪些模式與盲點？</li>
                  <li>留在目前工作與尋找新機會，各自可能帶來什麼成長與挑戰？</li>
                  <li>我可以如何做好自己，以建立更成熟穩定的伴侶關係？</li>
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-deep-violet/20 border border-white/5 space-y-2 text-xs leading-relaxed font-serif">
              <strong className="text-mystic-gold block">提問黃金公式：</strong>
              <p>
                「 我可以如何 (Action) + 調整/面對 (Topic) + 以達到更好的狀態/做出明智選擇 (Goal) ？ 」
                <br />
                這種提問法能幫助你奪回人生的主導權，將塔羅牌的象徵語言轉化為踏實的現實行動方針。
              </p>
            </div>
          </div>
        )}

        {/* SECTION 2: Ethics */}
        {activeSection === 'ethics' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold font-serif text-mystic-gold text-glow flex items-center gap-2">
              <Heart className="w-5 h-5" /> 塔羅占卜倫理守則（Tarot Ethics）
            </h2>
            <p className="text-xs sm:text-sm text-moon-ivory/80 leading-relaxed font-serif">
              為了保護占卜者與被占卜者的身心安全，Arcana Mirror 倡導並踐行「健康、有邊界、賦能」的現代塔羅倫理觀。
            </p>

            <div className="space-y-4 text-xs font-serif leading-relaxed text-moon-ivory/80">
              <div className="space-y-1">
                <h4 className="font-bold text-mystic-gold">1. 專業防禦線（不越界）</h4>
                <p className="text-moon-ivory/60">
                  塔羅占卜不具備法律、醫學診斷、身心科處方或證券投資顧問的法定效力。任何涉及此類範疇的提問，必須優先尋求專業機構的協助。
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-mystic-gold">2. 隱私與自主權（不強求）</h4>
                <p className="text-moon-ivory/60">
                  占卜屬於個人極為私密的內心探索。分享功能預設匿名，不主動公開您的敏感提問；同時，解讀應始終保留使用者的自由意志與最終選擇權。
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-mystic-gold">3. 拒絕製造焦慮與恐懼依賴（不恐嚇）</h4>
                <p className="text-moon-ivory/60">
                  任何牌卡（如死神、塔、惡魔）皆不應被賦予絕望、詛咒或恐嚇性的災難化解讀。牌面揭露的阻礙是用來被克服的，而非宣示末日。我們不鼓勵頻繁針對同一問題占卜，冷卻與現實的實踐是心靈成長的基礎。
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 3: Systems */}
        {activeSection === 'systems' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold font-serif text-mystic-gold text-glow flex items-center gap-2">
              <Layers className="w-5 h-5" /> 西洋塔羅三大經典體系（Systems）
            </h2>
            <p className="text-xs sm:text-sm text-moon-ivory/80 leading-relaxed font-serif">
              現代西洋塔羅牌在歷史演變中，主要分化為以下三個具有深遠影響力的主要流派：
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="p-5 rounded-2xl bg-black/30 border border-white/5 space-y-2">
                <h3 className="text-sm font-bold font-serif text-mystic-gold">馬賽體系 (Marseille)</h3>
                <p className="text-[11px] text-moon-ivory/60 leading-relaxed font-serif">
                  源於 15 世紀法國，風格古樸，色彩多使用紅黃藍基本色。其小牌多為幾何花紋（如單純畫 5 個杯子），未融入情境圖像，需要極強的數字學與元素直覺進行解碼。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/30 border border-white/5 space-y-2">
                <h3 className="text-sm font-bold font-serif text-mystic-gold">偉特體系 (Rider-Waite-Smith)</h3>
                <p className="text-[11px] text-moon-ivory/60 leading-relaxed font-serif">
                  創立於 1909 年，由黃金黎明會成員偉特與插畫家史密斯合作設計。小牌首創融入了豐富的故事性場景（如聖杯五中披黑斗篷懊悔的男子），極易上手，是目前全世界最流行、資料最豐富的經典體系。本站即基於此體系設計。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/30 border border-white/5 space-y-2">
                <h3 className="text-sm font-bold font-serif text-mystic-gold">托特體系 (Thoth)</h3>
                <p className="text-[11px] text-moon-ivory/60 leading-relaxed font-serif">
                  由克勞利與畫家哈里斯於 1944 年設計。融入了大量的占星學、卡巴拉生命之樹、煉金術與神話學。圖像極富立體感、幾何線條與強烈的魔幻抽象色彩，思想深邃。
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 4: Symbolism */}
        {activeSection === 'symbolism' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold font-serif text-mystic-gold text-glow flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-glow" /> 偉特塔羅圖像符號意涵（Symbolism）
            </h2>
            <p className="text-xs sm:text-sm text-moon-ivory/80 leading-relaxed font-serif">
              偉特塔羅牌面上的每一個線條、色彩與物件都蘊含著獨特的潛意識象徵，了解這些視覺語言能極大提升您的讀牌深度：
            </p>

            <div className="space-y-4 text-xs font-serif leading-relaxed text-moon-ivory/80">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                  <span className="font-bold text-mystic-gold block mb-1">色彩象徵：</span>
                  <ul className="list-disc list-inside space-y-1 text-moon-ivory/60">
                    <li>黃色：光明、意識、活力、理智與好運。</li>
                    <li>藍色：潛意識、直覺、冷靜、情感與被動。</li>
                    <li>灰色：低調、沉悶、限制、悲傷或客觀中立。</li>
                    <li>紅色：熱情、行動力、慾望與火元素能量。</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                  <span className="font-bold text-mystic-gold block mb-1">自然象徵：</span>
                  <ul className="list-disc list-inside space-y-1 text-moon-ivory/60">
                    <li>太陽：純真、成功、真理、光明大白。</li>
                    <li>月亮：潛意識迷霧、不安、潮汐、幻覺與直覺。</li>
                    <li>水流/池塘：情緒的流動、靈魂與直覺的載體。</li>
                    <li>高山/岩石：不可動搖的挑戰、原則、堅硬的現實。</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
