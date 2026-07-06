# 🔮 Arcana Mirror ｜ 塔羅鏡域

一個結合傳統西洋偉特塔羅與 AI 深度反思模型的自我探索日誌 Web 應用。
抽一張牌，不是為了被命運決定，而是為了更清楚地看見自己。

---

## 📖 For Humans (人類開發與使用指引)

### 🌟 核心特色
1. **AI 溫和解牌**：使用 Google Gemini API 與本機牌義資料庫雙引擎，結合特定牌陣為提問者生成結構化、溫和、行動導向的啟發與指引。
2. **牌陣結構特徵分析**：自動分析所選牌組的正逆位比例、大阿爾克那比例與元素分佈。
3. **安全防護線**：自帶提問分析器，針對醫療、法律、股市投資、生死預測或自殘危機等敏感問題，提供改寫建議與倫理提示。
4. **雙重佈景主題**：支援深色 (Dark Mode) 與淺色 (Light Mode) 佈景主題。
5. **廣告預留位置**：在首頁、占卜結果頁、歷史日誌頁中預留了極簡不突兀的 `<AdSlot>` 位置，方便對接 AdSense 等廣告 SDK。
6. **圖片降級防護 (Image Fallback)**：系統支援翻牌後顯示精緻的塔羅實體圖片，若圖片不存在則自動且平滑地退回到精美的向量符號與文字佔位卡片，避免頁面破圖。

### 🛠️ 技術棧 (Tech Stack)
- **前端框架**：Next.js 16 (使用 App Router 與 Turbopack 編譯器)
- **樣式工具**：Tailwind CSS v4 (使用 `@theme` 與全自動 Light Mode 文字/邊框對比覆寫系統)
- **動畫庫**：Framer Motion
- **圖示庫**：Lucide React
- **資料庫**：瀏覽器 LocalStorage 本機存放區 (免註冊、高隱私)

### 🚀 快速開始
1. **安裝依賴**：
   ```bash
   npm install
   ```
2. **環境設定**：
   複製 `.env.example` 並命名為 `.env`，填入您的 `GEMINI_API_KEY`。
3. **啟動開發伺服器**：
   ```bash
   npm run dev
   ```
4. **打包與編譯**：
   ```bash
   npm run build
   ```

### 🖼️ 卡牌圖片規格與存放
如果您想將卡牌的文字佔位符更換成實體圖片，請按照以下規格放置：
- **尺寸**：建議 **480 × 720 px** (寬高比 2:3，若需 Retina 螢幕支援可準備 960 × 1440 px)
- **格式**：PNG 或 WebP
- **存放目錄**：`public/images/cards/`
- **檔名命名規則**：需與卡牌的 ID 一致，如 `major_00_fool.png`, `wands_ace.png` 等 (所有 ID 可在 [cards.ts](file:///D:/tarot_divination_website/lib/tarot/cards.ts) 中查詢)。
- **自動容錯**：如果您只放置了部分圖片，系統會自動在讀取失敗時退回原有的精緻圖形，不會影響使用者體驗。

---

## 🤖 For Agents (AI 代理人開發指引)

歡迎來到本專案的 AI 協同開發區域！以下是專案的關鍵結構和修改約定，能幫助您快速定位代碼與擴充功能。

### 📂 檔案目錄結構與職責
- `app/`：Next.js App Router 路由與主要頁面
  - [app/layout.tsx](file:///D:/tarot_divination_website/app/layout.tsx)：Root Layout，包含全域 Header、Footer 和字型載入。
  - [app/page.tsx](file:///D:/tarot_divination_website/app/page.tsx)：首頁，包含牌陣介紹與核心理念。置有 `home-spreads-bottom` 廣告位。
  - [app/cards/](file:///D:/tarot_divination_website/app/cards/)：78 張塔羅牌義資料庫與詳情頁，支援 `imageErrors` 縮圖降級。
  - [app/history/](file:///D:/tarot_divination_website/app/history/)：占卜歷史紀錄日誌，支援備份備份匯出/匯入 (JSON格式) 及 `history-top` 廣告位。
  - [app/learn/](file:///D:/tarot_divination_website/app/learn/)：西洋塔羅學堂，包括開放式提問技巧、占卜倫理、歷史體系與符號意涵。
  - [app/reading/start/](file:///D:/tarot_divination_website/app/reading/start/)：占卜設定頁，使用者在此輸入問題、選擇牌陣、設定是否開啟逆位/自動抽牌。
  - [app/reading/shuffle/](file:///D:/tarot_divination_website/app/reading/shuffle/)：抽牌儀式頁，手動扇形展開抽牌或自動洗牌。
  - [app/reading/result/[readingId]/](file:///D:/tarot_divination_website/app/reading/result/[readingId]/)：AI 解牌結果展示頁，有卡牌 3D 翻轉動效、實體卡牌圖片/佔位符容錯切換，以及 `result-mid-content` 廣告位。
- `components/`：通用組件
  - [components/Header.tsx](file:///D:/tarot_divination_website/components/Header.tsx)：頂部導覽列，處理 **Dark/Light Theme** 切換狀態 (存儲於 localStorage `arcana_mirror_theme`，在 `<html>` 上切換 `light` class)。
  - [components/AdSlot.tsx](file:///D:/tarot_divination_website/components/AdSlot.tsx)：預留廣告位置元件，包裝好 `slotId` 及 `size` 屬性。
- `lib/`：底層業務邏輯與工具函式
  - [lib/storage.ts](file:///D:/tarot_divination_website/lib/storage.ts)：封裝 LocalStorage 讀寫方法，儲存占卜紀錄與隨筆日誌。
  - `lib/tarot/`：塔羅牌邏輯核心
    - [cards.ts](file:///D:/tarot_divination_website/lib/tarot/cards.ts)：定義 78 張牌的 ID、中英文名稱、正逆位關鍵字、象徵意義、占星與元素。
    - [spreads.ts](file:///D:/tarot_divination_website/lib/tarot/spreads.ts)：定義單張指引、三張牌 (時間/狀態)、五張牌、凱爾特十字牌陣的版面座標與解牌含意。
    - [utils.ts](file:///D:/tarot_divination_website/lib/tarot/utils.ts)：洗牌演算法、正逆位隨機、敏感詞與安全性改寫分析機制。
- `public/`：靜態資源，圖片應放置於 `public/images/cards/`。

### 💡 開發約定與設計細節
1. **Light Mode 樣式約定**：
   - 專案在 HTML 套用 `.light` 類別表示淺色模式。
   - 所有通用黑色透明底 (`bg-black/x`) 和白邊框 (`border-white/x`)，在 [globals.css](file:///D:/tarot_divination_website/app/globals.css) 中皆有針對 `.light` 的強制覆寫规则，會自動映射為對比度適中的深色透明背景與淡紫色邊框。
   - 在輕量模式下，米白色變數 `--color-moon-ivory` 會自動映射為深紫藍色 (`#2D2554`)，任何使用 `text-moon-ivory` 的標題與內文將自動變深，無需手動於各組件中修改。
2. **卡牌圖片降級邏輯 (Resilient Fallback)**：
   - 在渲染正面卡牌時，必須透過 React 的 `useState` 維護 `imageErrors` 物件，為 `<img>` 綁定 `onError` 事件：
     ```tsx
     onError={() => setImageErrors(prev => ({ ...prev, [card.id]: true }))}
     ```
   - 若 `imageErrors[card.id]` 為 `true`，自動切換顯示為向量佔位卡片，避免出現瀏覽器破圖框，確保介面體驗極致 premium。
3. **廣告元件用法**：
   - 插入廣告時，請使用 `import AdSlot from '@/components/AdSlot';`，並包裝於合適的外層容器中調整間距 (如 `my-6`)。
   - 廣告 Slot ID 命名格式推薦使用：`[頁面名稱]-[所屬區域]`，例如 `home-spreads-bottom`。
