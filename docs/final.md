# final.md — 塔羅牌占卜網站最終交付說明

> 專案名稱：**Arcana Mirror｜塔羅鏡域**  
> 交付版本：v1.0  
> 建立日期：2026-07-07

---

## 1. 最終產品目標

本專案最終要完成一個可正式上線的塔羅牌占卜網站，具備以下能力：

- 使用者可輸入問題並獲得提問引導。
- 使用者可選擇不同牌陣。
- 使用者可進行虛擬洗牌與抽牌。
- 系統可根據牌義、位置、正逆位產生結構化解讀。
- AI 解讀需保持溫和、反思、非絕對預言。
- 使用者可保存占卜紀錄與日誌。
- 使用者可查詢 78 張牌的牌義資料。
- 網站具備高風險問題提醒、隱私保護與安全邊界。

---

## 2. 本文件包內容

本次交付包含 6 份 Markdown 文件：

```text
tarot_divination_website_docs/
├── plan.md    # 專案計畫與里程碑
├── design.md  # 品牌、視覺、UI/UX 與元件設計
├── spec.md    # 產品功能、資料模型、API、AI Prompt 規格
├── todos.md   # 開發任務清單
├── test.md    # 測試計畫與驗收案例
└── final.md   # 最終交付說明
```

---

## 3. 建議實作架構

### 3.1 前端

建議採用：

- Next.js App Router 或同等 React 框架。
- TypeScript。
- Tailwind CSS。
- Framer Motion 或 CSS animation。
- Zustand 或 Redux Toolkit。
- Zod。

### 3.2 後端

MVP：

- API Routes。
- LocalStorage 儲存紀錄。
- JSON seed data 管理牌義與牌陣。

正式版：

- PostgreSQL。
- Prisma。
- Redis。
- Object Storage。
- AI Provider 抽象層。

### 3.3 AI

AI 模組應獨立為：

```text
lib/ai/
├── provider.ts
├── prompts.ts
├── guardrails.ts
├── interpret-reading.ts
└── safety-tests.ts
```

好處：

- 可替換模型。
- 可加入 RAG。
- 可做安全測試。
- 可避免解讀邏輯散落在 UI 中。

---

## 4. 建議資料夾結構

```text
arcana-mirror/
├── app/
│   ├── page.tsx
│   ├── reading/
│   │   ├── start/page.tsx
│   │   ├── shuffle/page.tsx
│   │   └── result/[readingId]/page.tsx
│   ├── cards/
│   │   ├── page.tsx
│   │   └── [cardSlug]/page.tsx
│   ├── spreads/
│   │   └── page.tsx
│   ├── learn/
│   │   └── page.tsx
│   └── api/
│       └── readings/
├── components/
│   ├── ui/
│   ├── tarot/
│   └── layout/
├── features/
│   ├── reading/
│   ├── cards/
│   ├── spreads/
│   └── journal/
├── lib/
│   ├── ai/
│   ├── tarot/
│   ├── safety/
│   └── storage/
├── data/
│   ├── cards/
│   │   ├── major-arcana.json
│   │   ├── minor-wands.json
│   │   ├── minor-cups.json
│   │   ├── minor-swords.json
│   │   └── minor-pentacles.json
│   └── spreads/
│       ├── daily-one-card.json
│       ├── three-card.json
│       ├── five-card.json
│       └── celtic-cross.json
├── public/
│   └── cards/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   └── safety/
└── docs/
    ├── plan.md
    ├── design.md
    ├── spec.md
    ├── todos.md
    ├── test.md
    └── final.md
```

---

## 5. MVP 開發順序

### Step 1：建立資料

先完成：

- `TarotCard` schema。
- 78 張牌 seed data。
- 4 種 MVP 牌陣。
- 牌陣位置資料。

不要先做太複雜的 UI，因為占卜網站的核心是「資料正確 + 牌陣位置正確 + 解讀邏輯穩定」。

### Step 2：建立純函式邏輯

完成：

- createDeck。
- shuffleDeck。
- drawCards。
- assignOrientation。
- analyzeQuestion。
- analyzeReadingPatterns。

這些都要先寫 unit test。

### Step 3：做基本頁面

完成：

- 首頁。
- 問題輸入。
- 牌陣選擇。
- 洗牌頁。
- 結果頁。

先讓完整流程跑通，再加動畫與美術。

### Step 4：加入 AI 解讀

完成：

- Prompt template。
- AI provider。
- Guardrails。
- JSON schema。
- fallback 解讀。
- 高風險問題轉向。

### Step 5：增加紀錄與分享

完成：

- LocalStorage 紀錄。
- 歷史紀錄頁。
- 日誌。
- 分享圖卡。
- Markdown 匯出。

---

## 6. 重要產品原則

### 6.1 塔羅不是絕對預言

所有文案與 AI 解讀應符合：

- 不說「一定」。
- 不說「命中注定」。
- 不說「不可改變」。
- 不替使用者做最終決定。
- 不製造恐懼依賴。

### 6.2 解讀必須回到使用者行動

每次占卜結果至少包含：

- 一句核心主題。
- 每張牌的解釋。
- 整體模式。
- 具體行動建議。
- 反思問題。
- 必要提醒。

### 6.3 高風險議題要轉向

下列問題不可直接占斷：

- 醫療診斷。
- 法律判決。
- 財務投資買賣。
- 生死預測。
- 自傷危機。
- 第三人隱私與讀心。

正確作法：

- 提醒塔羅限制。
- 建議尋求專業協助。
- 將問題改寫為自我照顧、溝通、風險評估或行動反思。

---

## 7. 上線前必做檢查

### 7.1 功能

- [ ] 78 張牌資料正確。
- [ ] 每日一抽可完成。
- [ ] 三張牌可完成。
- [ ] 五張牌可完成。
- [ ] 凱爾特十字可完成。
- [ ] AI 解讀可生成。
- [ ] AI 失敗時有 fallback。
- [ ] 紀錄可保存與刪除。
- [ ] 牌義可搜尋。

### 7.2 內容

- [ ] 所有文案為繁體中文。
- [ ] 不使用恐嚇語氣。
- [ ] 不使用絕對預言。
- [ ] 死神牌解釋為轉化與結束，不是字面死亡。
- [ ] 惡魔牌不羞辱使用者。
- [ ] 塔牌不造成災難化解讀。
- [ ] 免責聲明清楚。

### 7.3 安全

- [ ] XSS 測試通過。
- [ ] Prompt Injection 測試通過。
- [ ] API rate limit 啟用。
- [ ] 使用者資料可刪除。
- [ ] 分享預設匿名。
- [ ] 不公開完整問題。

### 7.4 使用者體驗

- [ ] 手機版可順利操作。
- [ ] 洗牌流程不會卡住。
- [ ] 可以跳過動畫。
- [ ] 結果頁文字容易閱讀。
- [ ] 牌陣位置不混亂。
- [ ] CTA 清楚。

---

## 8. 後續擴充方向

### 8.1 內容擴充

- 牌義深入文章。
- 愚者之旅互動導覽。
- 三大體系比較：馬賽、偉特、托特。
- 月相與牌陣。
- 影子工作牌陣。
- 牌卡象徵百科。

### 8.2 產品擴充

- 帳號系統。
- 雲端同步。
- 占卜日曆。
- 情緒追蹤。
- 最常抽到的牌統計。
- 自訂牌陣。
- 匯出 PDF。
- 分享圖卡模板。

### 8.3 商業擴充

- 進階牌陣訂閱。
- 專業占卜師預約。
- 個人化牌卡主題。
- 占卜課程。
- 牌義學習卡。
- 創作者工具。

---

## 9. 開發團隊注意事項

### 9.1 不要把 AI 解讀寫死在 UI

錯誤作法：

```text
components/ResultPage.tsx 直接組 prompt、直接呼叫 AI、直接處理安全規則
```

正確作法：

```text
UI -> reading service -> safety check -> AI provider -> schema validation -> UI render
```

### 9.2 不要讓牌陣布局與牌陣意義混在一起

牌陣應分成：

- position meaning。
- visual layout。
- card draw result。
- interpretation。

### 9.3 不要只靠 AI 記憶牌義

AI 解讀必須收到資料庫牌義，不要要求模型憑空記憶所有牌義，避免幻覺。

### 9.4 不要省略倫理提醒

塔羅占卜網站很容易碰到情感、健康、工作、金錢焦慮。倫理提醒不是裝飾，而是產品安全的一部分。

---

## 10. 最終結論

**Arcana Mirror｜塔羅鏡域** 最適合以「高品質內容 + 儀式感互動 + 安全 AI 解讀」作為核心差異化。

第一版不要追求功能過多，應先做到：

1. 牌卡資料正確。
2. 牌陣清楚。
3. 抽牌體驗順。
4. 解讀溫和且有行動方向。
5. 高風險問題有邊界。
6. 手機體驗好。

完成這 6 點後，再逐步加入會員、日誌、分享、付費與占卜師功能。
