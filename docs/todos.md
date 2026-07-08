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

- [x] 建立 Git repository。
- [x] 建立 README。
- [x] 建立 `.env.example`。
- [x] 建立 `.gitignore`。
- [x] 設定 TypeScript。
- [x] 設定 ESLint。
- [x] 設定 Prettier。
- [x] 設定測試框架（Vitest）。

### 0.2 專案資料夾

- [x] 建立 `app/`。
- [x] 建立 `components/`。
- [x] 建立 `lib/ai/`。
- [x] 建立 `lib/tarot/`。
- [x] 建立 `lib/storage/`。
- [x] 建立 `tests/unit/`。

---

## Phase 1 — 塔羅資料建模

### 1.1 牌卡資料

- [x] 定義 `TarotCard` TypeScript interface。
- [x] 定義大阿爾克那 22 張資料。
- [x] 定義小阿爾克那 56 張資料。
- [x] 建立四花色常數：權杖、聖杯、寶劍、錢幣。
- [x] 建立元素對應：火、水、風、土。
- [x] 加入正位關鍵字與逆位關鍵字。
- [x] 加入正位與逆位牌義。
- [x] 加入圖像象徵與路徑。
- [x] 建立資料驗證，確認總數為 78 張。
- [x] 建立測試，確認 card id 不重複。

### 1.2 牌陣資料

- [x] 定義 `SpreadDefinition` interface。
- [x] 定義每日一抽。
- [x] 定義三張牌：過去／現在／未來、情況／挑戰／建議。
- [x] 定義五張牌。
- [x] 定義凱爾特十字。
- [x] 加入每個位置的 label 與 meaning。
- [x] 加入每個位置的 layout x/y 與旋轉。
- [x] 建立測試，確認每個牌陣 cardCount 與 positions 數量一致。

---

## Phase 2 — UI 基礎元件與配置

### 2.1 Layout

- [x] 建立全站 Layout (`app/layout.tsx`)。
- [x] 建立 Header Navbar。
- [x] 建立 Footer 免責聲明。
- [x] 建立 SEO metadata。
- [x] 建立神秘色調漸層主題與 responsive 容器。

### 2.2 塔羅專用元件與面板

- [x] `TarotCard` 3D 翻牌動畫。
- [x] `SpreadBoard` 坐標牌陣面板。
- [x] `QuestionCoach` 提問分析小教練。
- [x] `EthicsNotice` 倫理防護提醒。
- [x] `ShuffleDeck` 虛擬洗牌。
- [x] `DrawCardGrid` 手動與自動選牌卡。

---

## Phase 3 — 頁面開發

### 3.1 首頁

- [x] Hero 漂浮卡牌區。
- [x] 品牌標語與理念。
- [x] 開始占卜與每日一抽 CTA。
- [x] 牌陣與理念區展示。

### 3.2 占卜流程頁

- [x] `/reading/start` 問題輸入與教練。
- [x] 主題與牌陣配置選擇。
- [x] 逆位與抽牌模式設定。

### 3.3 洗牌與抽牌頁

- [x] `/reading/shuffle` 洗牌動畫與直覺選牌。
- [x] 自動選牌補滿。

### 3.4 結果頁

- [x] `/reading/result/[readingId]`。
- [x] 3D 卡牌翻面與對應位置意義。
- [x] AI 整體分析與行動建議。
- [x] 反思日記與情緒標籤。
- [x] 重新占卜、分享複製與 Markdown 匯出。

### 3.5 牌義資料庫

- [x] `/cards` 搜尋與篩選。
- [x] `/cards/[cardSlug]` 正逆位細節切換。

### 3.6 學習頁

- [x] `/learn` 開放式提問、三大流派與倫理守則 tab 面板。

---

## Phase 4 — 占卜邏輯與安全檢測

### 4.1 牌庫與洗牌

- [x] 建立 `createDeck()` 與 Fisher-Yates `shuffleDeck()`。
- [x] 抽牌排重與逆位分配。
- [x] 單元測試編寫與驗證。

### 4.2 問題安全檢查

- [x] 建立 `analyzeQuestion()`。
- [x] 檢測醫療、法律、財務、自傷、生死、第三人隱私與封閉問題。
- [x] 提供改寫建議與套用邏輯。

### 4.3 模式分析

- [x] 統計大牌比、逆位比與主導元素。

---

## Phase 5 — AI 解讀與防禦

### 5.1 AI Provider 與 Fallback

- [x] 接入 Gemini 1.5 Flash 服務。
- [x] 建立無 API 情況下的本地 mock Fallback 引擎。
- [x] 建立 API route 轉接安全呼叫。

### 5.2 System Prompt 與 Guardrails

- [x] 制定倫理 System Prompt，拒絕絕對預言、醫療診斷與法律判決。
- [x] 制定 User Prompt Template 帶入牌義與位置。
- [x] 輸出結構化 JSON。

---

## Phase 6 — 本地儲存與日誌

- [x] 本機 LocalStorage 讀寫。
- [x] 日誌情緒與備忘保存。
- [x] JSON 備份包匯出與匯入。

---

## Phase 7 — 帳號登入、個人紀錄與後台管理

- [x] 建立帳號註冊與登入 API。
- [x] 使用 HttpOnly cookie session 保存登入狀態。
- [x] 以 `scrypt` 雜湊密碼，避免明文儲存。
- [x] 建立 `.data/arcana-auth-db.json` 檔案型後端資料庫，並加入 `.gitignore`。
- [x] 已登入使用者的占卜紀錄與反思日誌改由帳號隔離保存。
- [x] 未登入訪客保留原本 LocalStorage 使用模式。
- [x] 建立登入/註冊頁與 Header 帳號入口。
- [x] 建立 admin 角色與 `/admin` 後台管理總覽。
- [x] 驗證 lint/test/build。
