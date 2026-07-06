# todos.md — 塔羅牌占卜網站開發任務清單

> 專案名稱：**Arcana Mirror｜塔羅鏡域**  
> 任務版本：v1.0  
> 建立日期：2026-07-07

---

## 任務狀態標記

- `[ ]` 尚未開始
- `[~]` 進行中
- `[x]` 完成
- `[!]` 阻塞
- `[?]` 需討論

---

## Phase 0 — 專案初始化

### 0.1 Repo 與基礎設定

- [ ] 建立 Git repository。
- [ ] 建立 README。
- [ ] 建立 `.env.example`。
- [ ] 建立 `.gitignore`。
- [ ] 建立基本 CI。
- [ ] 設定 TypeScript。
- [ ] 設定 ESLint。
- [ ] 設定 Prettier。
- [ ] 設定測試框架。
- [ ] 設定提交規範。

### 0.2 專案資料夾

- [ ] 建立 `app/` 或 `src/`。
- [ ] 建立 `components/`。
- [ ] 建立 `features/reading/`。
- [ ] 建立 `features/cards/`。
- [ ] 建立 `features/spreads/`。
- [ ] 建立 `features/journal/`。
- [ ] 建立 `lib/ai/`。
- [ ] 建立 `lib/tarot/`。
- [ ] 建立 `data/cards/`。
- [ ] 建立 `data/spreads/`。
- [ ] 建立 `public/cards/`。

---

## Phase 1 — 塔羅資料建模

### 1.1 牌卡資料

- [ ] 定義 `TarotCard` TypeScript interface。
- [ ] 定義大阿爾克那 22 張資料。
- [ ] 定義小阿爾克那 56 張資料。
- [ ] 建立四花色常數：權杖、聖杯、寶劍、錢幣。
- [ ] 建立元素對應：火、水、風、土。
- [ ] 加入正位關鍵字。
- [ ] 加入逆位關鍵字。
- [ ] 加入正位牌義。
- [ ] 加入逆位牌義。
- [ ] 加入圖像象徵。
- [ ] 加入圖像路徑。
- [ ] 加入圖像生成提示詞欄位。
- [ ] 建立資料驗證腳本，確認總數為 78 張。
- [ ] 建立測試，確認 card id 不重複。

### 1.2 牌陣資料

- [ ] 定義 `SpreadDefinition` interface。
- [ ] 定義每日一抽。
- [ ] 定義三張牌：過去／現在／未來。
- [ ] 定義三張牌：情況／挑戰／建議。
- [ ] 定義五張牌。
- [ ] 定義凱爾特十字。
- [ ] 加入每個位置的 label。
- [ ] 加入每個位置的 meaning。
- [ ] 加入每個位置的 layout x/y。
- [ ] 建立牌陣資料驗證腳本。
- [ ] 建立測試，確認每個牌陣 cardCount 與 positions 數量一致。

---

## Phase 2 — UI 基礎元件

### 2.1 Layout

- [ ] 建立全站 Layout。
- [ ] 建立 Header。
- [ ] 建立 Footer。
- [ ] 建立 SEO metadata。
- [ ] 建立深色主題。
- [ ] 建立基本響應式容器。
- [ ] 建立錯誤頁。
- [ ] 建立 Loading UI。

### 2.2 基礎元件

- [ ] Button。
- [ ] Card。
- [ ] Modal。
- [ ] Drawer。
- [ ] Tabs。
- [ ] Input。
- [ ] Textarea。
- [ ] Select。
- [ ] Toast。
- [ ] Badge。
- [ ] Tooltip。

### 2.3 塔羅專用元件

- [ ] `TarotCard`。
- [ ] `TarotCardBack`。
- [ ] `TarotCardFace`。
- [ ] `SpreadBoard`。
- [ ] `CardMeaningPanel`。
- [ ] `QuestionCoach`。
- [ ] `EthicsNotice`。
- [ ] `ReadingSummaryCard`。
- [ ] `ShuffleDeck`。
- [ ] `DrawCardGrid`。

---

## Phase 3 — 頁面開發

### 3.1 首頁

- [ ] Hero 區。
- [ ] 品牌標語。
- [ ] 開始占卜 CTA。
- [ ] 每日一抽 CTA。
- [ ] 牌陣卡片區。
- [ ] 塔羅理念區。
- [ ] 免責聲明。
- [ ] 手機版調整。

### 3.2 占卜流程頁

- [ ] `/reading/start` 問題輸入頁。
- [ ] 主題選擇。
- [ ] 問題輸入。
- [ ] 問題品質提示。
- [ ] 高風險問題提醒。
- [ ] 牌陣選擇。
- [ ] 逆位設定。
- [ ] 下一步按鈕。

### 3.3 洗牌頁

- [ ] `/reading/shuffle`。
- [ ] 顯示問題摘要。
- [ ] 顯示牌陣名稱。
- [ ] 洗牌動畫。
- [ ] 手動選牌。
- [ ] 自動抽牌。
- [ ] 抽牌完成跳轉結果頁。
- [ ] 無障礙替代操作。

### 3.4 結果頁

- [ ] `/reading/result/[readingId]`。
- [ ] 顯示牌陣布局。
- [ ] 顯示每張牌。
- [ ] 顯示位置意義。
- [ ] 顯示正逆位。
- [ ] 顯示 AI 解讀。
- [ ] 顯示整體總結。
- [ ] 顯示行動建議。
- [ ] 顯示反思問題。
- [ ] 儲存按鈕。
- [ ] 分享按鈕。
- [ ] 重新占卜按鈕。

### 3.5 牌義資料庫

- [ ] `/cards`。
- [ ] `/cards/major`。
- [ ] `/cards/minor`。
- [ ] `/cards/[cardSlug]`。
- [ ] 搜尋。
- [ ] 花色篩選。
- [ ] 元素篩選。
- [ ] 正逆位切換。
- [ ] 相關牌推薦。

### 3.6 學習頁

- [ ] `/learn/tarot-basics`。
- [ ] `/learn/how-to-ask`。
- [ ] `/learn/ethics`。
- [ ] `/learn/tarot-systems`。
- [ ] `/spreads`。
- [ ] `/spreads/celtic-cross`。

---

## Phase 4 — 占卜邏輯

### 4.1 牌庫與洗牌

- [ ] 建立 `createDeck()`。
- [ ] 建立 `shuffleDeck()`。
- [ ] 使用 Fisher-Yates shuffle。
- [ ] 建立 `drawCards(count)`。
- [ ] 建立 `assignOrientation(useReversals)`。
- [ ] 確保不重複抽牌。
- [ ] 寫單元測試。

### 4.2 問題檢查

- [ ] 建立 `analyzeQuestion()`。
- [ ] 檢測封閉式問題。
- [ ] 檢測第三人隱私問題。
- [ ] 檢測醫療字詞。
- [ ] 檢測法律字詞。
- [ ] 檢測財務投資字詞。
- [ ] 檢測生死預測字詞。
- [ ] 檢測自傷危機字詞。
- [ ] 建立問題改寫建議。
- [ ] 寫單元測試。

### 4.3 模式分析

- [ ] 計算大牌比例。
- [ ] 計算四元素分布。
- [ ] 計算逆位比例。
- [ ] 偵測宮廷牌數量。
- [ ] 偵測重複數字。
- [ ] 偵測同花色集中。
- [ ] 產生模式文字。

---

## Phase 5 — AI 解讀

### 5.1 AI Provider 抽象

- [ ] 建立 `AIProvider` interface。
- [ ] 建立 `generateReading()`。
- [ ] 建立 mock provider。
- [ ] 建立 production provider。
- [ ] 加入 timeout。
- [ ] 加入 retry。
- [ ] 加入 rate limit。
- [ ] 加入錯誤 fallback。

### 5.2 Prompt

- [ ] 寫 system prompt。
- [ ] 寫 user prompt template。
- [ ] 加入牌義資料。
- [ ] 加入牌陣位置資料。
- [ ] 加入使用者問題。
- [ ] 加入風險類型。
- [ ] 要求 JSON 輸出。
- [ ] 建立 prompt 測試案例。

### 5.3 Guardrails

- [ ] 高風險問題不直接占斷。
- [ ] 不輸出絕對預言。
- [ ] 不輸出醫療診斷。
- [ ] 不輸出法律判決。
- [ ] 不輸出投資買賣建議。
- [ ] 不讀取第三人未同意心理。
- [ ] 自傷危機顯示求助提示。
- [ ] 寫安全測試。

---

## Phase 6 — 儲存與會員

### 6.1 LocalStorage MVP

- [ ] 儲存占卜紀錄。
- [ ] 讀取占卜紀錄。
- [ ] 刪除單筆紀錄。
- [ ] 清空全部紀錄。
- [ ] 匯出 JSON。
- [ ] 匯入 JSON。
- [ ] 寫測試。

### 6.2 會員版

- [ ] 設計 User schema。
- [ ] 接入登入系統。
- [ ] 儲存雲端 Reading。
- [ ] 儲存 Journal。
- [ ] 刪除帳號資料。
- [ ] 匯出帳號資料。
- [ ] 後台權限控管。

---

## Phase 7 — 分享與匯出

- [ ] 產生分享圖卡。
- [ ] 分享時預設隱藏完整問題。
- [ ] 可選擇是否顯示牌名。
- [ ] 可下載 PNG。
- [ ] 可複製文字摘要。
- [ ] 可匯出 Markdown。
- [ ] 可匯出 PDF。
- [ ] 建立分享頁 `/share/[id]`。
- [ ] 匿名分享連結可撤回。

---

## Phase 8 — 測試與品質

- [ ] 單元測試。
- [ ] 整合測試。
- [ ] E2E 測試。
- [ ] 無障礙測試。
- [ ] 手機版測試。
- [ ] 安全測試。
- [ ] Prompt safety 測試。
- [ ] 內容審核。
- [ ] 效能測試。
- [ ] SEO 檢查。

---

## Phase 9 — 上線

- [ ] 設定正式環境變數。
- [ ] 設定資料庫。
- [ ] 設定網域。
- [ ] 設定 SSL。
- [ ] 設定錯誤監控。
- [ ] 設定 analytics。
- [ ] 設定備份。
- [ ] 撰寫隱私政策。
- [ ] 撰寫服務條款。
- [ ] 撰寫免責聲明。
- [ ] 最終驗收。
- [ ] 正式發布。

---

## 優先順序建議

### P0：一定要做

- 78 張牌資料。
- 每日一抽。
- 三張牌。
- 洗牌抽牌。
- 結果頁。
- 高風險問題提醒。
- 基本 AI 解讀。

### P1：很重要

- 五張牌。
- 凱爾特十字。
- 牌義資料庫。
- 占卜紀錄。
- 問題改寫助手。
- 分享圖卡。

### P2：可延後

- 會員系統。
- 雲端同步。
- 自訂牌陣。
- PDF 匯出。
- 付費功能。
- 占卜師後台。
