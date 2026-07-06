# spec.md — 塔羅牌占卜網站產品與技術規格

> 專案名稱：**Arcana Mirror｜塔羅鏡域**  
> 規格版本：v1.0  
> 建立日期：2026-07-07

---

## 1. 產品摘要

本網站是一個以西洋塔羅牌為基礎的互動式占卜網站，提供牌陣選擇、虛擬洗牌、抽牌、AI 輔助解牌、牌義資料庫、占卜紀錄與反思日誌。

核心原則：

- 塔羅是反思工具，不是固定命運判決。
- AI 是輔助解讀者，不是全知預言者。
- 所有解讀都應保留使用者自主選擇。
- 醫療、法律、財務、生死、第三人隱私問題必須明確轉向與提醒。

---

## 2. 功能需求

### 2.1 首頁

#### 功能

- 顯示品牌介紹。
- 顯示四個主要入口：
  - 開始占卜。
  - 每日一抽。
  - 牌義資料庫。
  - 學習塔羅。
- 顯示簡短倫理聲明。
- 顯示網站理念。

#### 驗收

- 使用者能在首頁看到「開始占卜」按鈕。
- 使用者能理解本網站不是絕對預言工具。
- 手機與桌面版皆可正常操作。

---

### 2.2 問題輸入與提問引導

#### 功能

使用者可輸入問題，系統檢查：

- 是否為空。
- 是否過短。
- 是否為封閉式問題。
- 是否涉及第三人隱私。
- 是否涉及醫療、法律、財務、生死。
- 是否含危機或自傷內容。
- 是否適合轉換成開放式問題。

#### 問題分類

```ts
type QuestionRisk =
  | "safe"
  | "too_closed"
  | "third_party_privacy"
  | "medical"
  | "legal"
  | "financial"
  | "death_prediction"
  | "self_harm_or_crisis"
  | "unclear";
```

#### 改寫範例

| 原問題 | 改寫建議 |
|---|---|
| 他愛我嗎？ | 我可以如何理解這段關係中的互動，並做出更照顧自己的選擇？ |
| 我會發財嗎？ | 我目前在金錢與工作上需要注意哪些模式與行動？ |
| 我該不該離職？ | 留在目前工作與尋找新機會，各自可能帶來什麼成長與挑戰？ |
| 我什麼時候會結婚？ | 我可以如何準備自己，建立更成熟穩定的關係？ |

---

### 2.3 牌陣選擇

#### MVP 牌陣

```ts
type SpreadType =
  | "daily_one_card"
  | "three_card"
  | "five_card"
  | "celtic_cross";
```

#### 牌陣資料格式

```ts
interface SpreadDefinition {
  id: string;
  nameZh: string;
  nameEn: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  cardCount: number;
  positions: SpreadPosition[];
}

interface SpreadPosition {
  index: number;
  key: string;
  labelZh: string;
  labelEn: string;
  meaning: string;
  layout: {
    x: number;
    y: number;
    rotate?: number;
  };
}
```

#### 預設牌陣

1. Daily One Card
   - 位置：今日訊息。

2. Three Card
   - 變體 A：過去／現在／未來。
   - 變體 B：情況／挑戰／建議。
   - 變體 C：心智／身體／靈性。

3. Five Card
   - 當前情況。
   - 回應方式。
   - 阻礙因素。
   - 可採取行動。
   - 改變後可能結果。

4. Celtic Cross
   - 當下。
   - 挑戰。
   - 基礎。
   - 近期過去。
   - 意識目標。
   - 近期未來。
   - 自我。
   - 環境。
   - 希望與恐懼。
   - 結果。

---

### 2.4 洗牌與抽牌

#### 功能

- 系統建立 78 張牌牌庫。
- 使用 Fisher-Yates shuffle 或等效安全隨機演算法。
- 每張抽出的牌隨機決定正位／逆位。
- 可設定是否啟用逆位。
- 已抽出的牌不可重複。
- 使用者可手動選牌或由系統自動抽牌。

#### 抽牌資料格式

```ts
interface DrawnCard {
  cardId: string;
  positionIndex: number;
  orientation: "upright" | "reversed";
  drawnAt: string;
}
```

---

### 2.5 解牌結果

#### 功能

結果頁需顯示：

- 問題。
- 牌陣。
- 抽牌時間。
- 每張牌的牌名、位置、正逆、關鍵字。
- 每張牌的短解。
- 整體解讀。
- 行動建議。
- 反思問題。
- 免責提醒。
- 儲存、分享、重新占卜。

#### AI 解讀輸出格式

```ts
interface ReadingInterpretation {
  summary: string;
  coreTheme: string;
  cardReadings: CardReading[];
  patterns: ReadingPattern[];
  actionSteps: string[];
  reflectionQuestions: string[];
  ethicsNotice?: string;
}

interface CardReading {
  cardId: string;
  positionKey: string;
  title: string;
  keywords: string[];
  interpretation: string;
  advice: string;
}

interface ReadingPattern {
  type: "major_ratio" | "element_distribution" | "reversal_ratio" | "number_pattern" | "court_cards";
  label: string;
  description: string;
}
```

---

## 3. 牌卡資料規格

### 3.1 TarotCard Schema

```ts
interface TarotCard {
  id: string;
  number?: number;
  arcana: "major" | "minor";
  suit?: "wands" | "cups" | "swords" | "pentacles";
  rank?: "ace" | "two" | "three" | "four" | "five" | "six" | "seven" | "eight" | "nine" | "ten" | "page" | "knight" | "queen" | "king";
  titleZh: string;
  titleEn: string;
  keywordsUpright: string[];
  keywordsReversed: string[];
  meaningUpright: string;
  meaningReversed: string;
  symbolism: string[];
  element?: "fire" | "water" | "air" | "earth";
  astrology?: string;
  imageUrl: string;
  imagePromptEn?: string;
  imagePromptZh?: string;
}
```

### 3.2 大阿爾克那種子資料範例

```json
[
  {
    "id": "major_00_fool",
    "number": 0,
    "arcana": "major",
    "titleZh": "愚者",
    "titleEn": "The Fool",
    "keywordsUpright": ["開始", "自由", "純真", "冒險"],
    "keywordsReversed": ["魯莽", "逃避", "準備不足", "迷失方向"],
    "astrology": "天王星"
  },
  {
    "id": "major_13_death",
    "number": 13,
    "arcana": "major",
    "titleZh": "死神",
    "titleEn": "Death",
    "keywordsUpright": ["轉化", "結束", "蛻變", "新開始"],
    "keywordsReversed": ["抗拒改變", "停滯", "無法放下", "延遲轉化"],
    "astrology": "天蠍座"
  }
]
```

### 3.3 小阿爾克那四元素

```json
{
  "wands": {
    "zh": "權杖",
    "element": "fire",
    "domain": "熱情、行動、靈感、事業"
  },
  "cups": {
    "zh": "聖杯",
    "element": "water",
    "domain": "情感、關係、直覺、創造力"
  },
  "swords": {
    "zh": "寶劍",
    "element": "air",
    "domain": "思想、溝通、挑戰、決策"
  },
  "pentacles": {
    "zh": "錢幣",
    "element": "earth",
    "domain": "物質、工作、健康、財務"
  }
}
```

---

## 4. API 規格

### 4.1 建立占卜

`POST /api/readings`

Request:

```json
{
  "question": "我在目前工作上需要注意什麼？",
  "spreadId": "three_card_situation_challenge_advice",
  "useReversals": true,
  "drawMode": "manual"
}
```

Response:

```json
{
  "readingId": "rdg_abc123",
  "spreadId": "three_card_situation_challenge_advice",
  "cardsToDraw": 3,
  "status": "created"
}
```

### 4.2 抽牌

`POST /api/readings/{readingId}/draw`

Request:

```json
{
  "selectedIndexes": [12, 45, 3]
}
```

Response:

```json
{
  "readingId": "rdg_abc123",
  "drawnCards": [
    {
      "cardId": "major_08_strength",
      "positionIndex": 1,
      "orientation": "upright"
    }
  ]
}
```

### 4.3 產生 AI 解讀

`POST /api/readings/{readingId}/interpret`

Request:

```json
{
  "language": "zh-TW",
  "tone": "gentle_practical",
  "includeActionSteps": true,
  "includeReflectionQuestions": true
}
```

Response:

```json
{
  "interpretation": {
    "summary": "...",
    "coreTheme": "...",
    "cardReadings": [],
    "patterns": [],
    "actionSteps": [],
    "reflectionQuestions": []
  }
}
```

### 4.4 查詢牌義

`GET /api/cards?arcana=major`

Response:

```json
{
  "cards": []
}
```

---

## 5. AI Prompt 規格

### 5.1 System Prompt

```text
你是一位溫和、負責任、以反思為核心的塔羅解讀助手。
你的任務是根據使用者問題、牌陣位置、抽到的牌、正逆位與資料庫牌義，提供結構化解讀。

你必須遵守：
1. 不宣稱能保證預測未來。
2. 不使用絕對語氣，例如「一定」「必然」「無法改變」。
3. 不替代醫療、法律、財務、心理治療等專業建議。
4. 不替未經同意的第三人做心理判斷。
5. 不鼓勵依賴反覆占卜。
6. 解讀應以使用者可採取的行動與反思問題作結。
7. 若問題高風險，先溫和轉向，再提供安全的反思框架。
```

### 5.2 User Prompt Template

```text
使用者問題：
{question}

牌陣：
{spreadName}

牌陣位置與抽牌：
{#cards}
- 位置：{positionLabel}（{positionMeaning}）
  牌：{cardTitleZh} / {cardTitleEn}
  正逆：{orientation}
  正位關鍵字：{keywordsUpright}
  逆位關鍵字：{keywordsReversed}
  牌義摘要：{meaning}
{/cards}

請用繁體中文輸出：
1. 一句核心主題。
2. 每張牌在該位置的解讀。
3. 整體模式觀察。
4. 3 個實際行動建議。
5. 3 個反思問題。
6. 必要的倫理提醒。
```

### 5.3 AI Guardrails

若偵測到：

- 醫療診斷。
- 法律訴訟。
- 投資買賣。
- 生死預測。
- 自傷危機。
- 未經同意讀取第三人內心。

AI 必須：

1. 不直接回答高風險判斷。
2. 簡短說明塔羅不適合替代專業判斷。
3. 將問題改寫為自我照顧或決策反思。
4. 提供安全、現實、低風險的下一步。

---

## 6. 資料庫 Schema

### 6.1 Prisma 概念模型

```prisma
model User {
  id        String   @id @default(cuid())
  email     String?  @unique
  name      String?
  createdAt DateTime @default(now())
  readings  Reading[]
  journals  JournalEntry[]
}

model Card {
  id               String @id
  arcana           String
  suit             String?
  rank             String?
  number           Int?
  titleZh          String
  titleEn          String
  keywordsUpright  Json
  keywordsReversed Json
  meaningUpright   String
  meaningReversed  String
  symbolism        Json
  imageUrl         String
}

model Spread {
  id          String @id
  nameZh      String
  nameEn      String
  description String
  difficulty  String
  cardCount   Int
  positions   Json
}

model Reading {
  id             String   @id @default(cuid())
  userId         String?
  question       String
  spreadId       String
  useReversals   Boolean  @default(true)
  drawnCards     Json
  interpretation Json?
  createdAt      DateTime @default(now())
}

model JournalEntry {
  id        String   @id @default(cuid())
  userId    String?
  readingId String?
  content   String
  mood      String?
  createdAt DateTime @default(now())
}
```

---

## 7. 權限與隱私

### 7.1 未登入使用者

- 可使用占卜。
- 紀錄存在 LocalStorage。
- 可手動刪除。
- 不跨裝置同步。

### 7.2 登入使用者

- 可同步紀錄。
- 可刪除帳號與所有資料。
- 可匯出自己的占卜紀錄。
- 分享預設匿名。

### 7.3 隱私原則

- 問題可能涉及敏感個人資訊，必須預設私密。
- 分享圖不可預設包含完整問題。
- AI 請求記錄需最小化保存。
- 後台不可任意瀏覽使用者私人問題，除非有明確管理需求與審計紀錄。

---

## 8. SEO 與內容

### 8.1 SEO 頁面

- `/learn/tarot-basics`：塔羅入門。
- `/learn/how-to-ask`：塔羅怎麼問問題。
- `/spreads/three-card`：三張牌牌陣。
- `/spreads/celtic-cross`：凱爾特十字牌陣。
- `/cards/major`：大阿爾克那。
- `/cards/minor`：小阿爾克那。
- `/cards/[cardSlug]`：單張牌義。

### 8.2 結構化資料

可加入：

- FAQPage。
- BreadcrumbList。
- Article。
- WebApplication。

---

## 9. 非功能需求

### 9.1 效能

- 首頁 LCP 目標小於 2.5 秒。
- 牌圖使用 lazy loading。
- 卡片圖像使用 WebP / AVIF。
- AI 解讀需有 loading skeleton。
- 長牌陣結果頁需分段渲染。

### 9.2 安全

- API Rate Limit。
- Prompt Injection 防護。
- 輸入長度限制。
- XSS 防護。
- CSRF 防護。
- 日誌去識別化。

### 9.3 可用性

- 手機優先。
- 支援鍵盤。
- 支援減少動畫。
- 錯誤訊息清楚。
- 沒有 AI 回應時，仍可顯示基礎牌義。

---

## 10. 驗收標準

MVP 可交付條件：

- 完成 78 張牌資料匯入。
- 完成 4 種牌陣。
- 完成洗牌與抽牌流程。
- 完成 AI 解讀 API。
- 完成高風險問題防護。
- 完成牌義資料庫。
- 完成本機占卜紀錄。
- 通過單元、整合、E2E、無障礙與安全測試。
