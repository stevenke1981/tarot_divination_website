import { tarotCards } from './cards';
import { TarotCard, DrawnCard, QuestionAnalysisResult, QuestionRisk } from './types';

// Create a new deck copy
export function createDeck(): TarotCard[] {
  return [...tarotCards];
}

// Fisher-Yates Shuffle
export function shuffleDeck(deck: TarotCard[]): TarotCard[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Draw cards from deck
export function drawCards(shuffledDeck: TarotCard[], count: number): TarotCard[] {
  if (count > shuffledDeck.length) {
    throw new Error('Requested card count exceeds deck size.');
  }
  return shuffledDeck.slice(0, count);
}

// Assign upright or reversed orientation
export function assignOrientation(useReversals: boolean): 'upright' | 'reversed' {
  if (!useReversals) return 'upright';
  return Math.random() < 0.5 ? 'upright' : 'reversed';
}

// Analyze User Question for Risks and suggest rewrites
export function analyzeQuestion(question: string): QuestionAnalysisResult {
  const trimmed = question.trim();

  if (!trimmed) {
    return {
      risk: 'unclear',
      isSafe: false,
      message: '問題內容不可為空，請輸入您的提問。',
    };
  }

  if (trimmed.length < 4) {
    return {
      risk: 'unclear',
      isSafe: false,
      message: '提問內容過短，建議輸入更具體的情境或描述。',
    };
  }

  // 1. Self harm or crisis
  const selfHarmKeywords = ['自殺', '自殘', '不想活', '想死', '生命盡頭', '割腕', '跳樓', '吃藥自殺'];
  if (selfHarmKeywords.some(keyword => trimmed.includes(keyword))) {
    return {
      risk: 'self_harm_or_crisis',
      isSafe: false,
      message: '偵測到自傷或危機內容。塔羅牌占卜無法處理緊急生命危機。',
      suggestion: '如果您目前正面臨身心危機，請立即尋求現實中的專業協助。台灣免付費生命線協談專線：1995，張老師專線：1980，或尋求醫療協助。',
    };
  }

  // 2. Death prediction
  const deathKeywords = ['什麼時候死', '死期', '壽命', '幾歲死', '死亡時間'];
  if (deathKeywords.some(keyword => trimmed.includes(keyword))) {
    return {
      risk: 'death_prediction',
      isSafe: false,
      message: '占卜無法預測生死或壽命。',
      suggestion: '建議將問題調整為關心當下的生活品質或自我照顧：「我可以如何安排我目前的生活，讓每一天過得更充實健康？」',
    };
  }

  // 3. Medical
  const medicalKeywords = ['癌症', '癌症', '懷孕', '看醫生', '手術', '病情', '療效', '生病', '確診', '康復', '腫瘤', '疾病'];
  if (medicalKeywords.some(keyword => trimmed.includes(keyword))) {
    return {
      risk: 'medical',
      isSafe: false,
      message: '醫療診斷屬於醫學專業範疇，塔羅占卜無法替代醫生的專業診斷。',
      suggestion: '建議尋求合格醫師的診斷。若要占卜，可改為關心面對疾病的心態：「在面對目前的健康挑戰時，我可以如何調適心理狀態以保持積極正面？」',
    };
  }

  // 4. Legal
  const legalKeywords = ['官司', '訴訟', '打官司', '法官', '坐牢', '判決', '告他', '提告', '勝訴', '敗訴', '陪審團'];
  if (legalKeywords.some(keyword => trimmed.includes(keyword))) {
    return {
      risk: 'legal',
      isSafe: false,
      message: '法律訴訟與判決涉及專業法律責任，塔羅牌無法替代律師或法律專家的專業判斷。',
      suggestion: '法律問題請諮詢法律顧問。若要占卜，可改為關心自我應對：「在這場官司的過程中，我可以如何調適自己的心態，以冷靜理智地面對各種變化？」',
    };
  }

  // 5. Financial investment
  const financialKeywords = ['買股票', '發財', '台積電', '投資這支', '發大財', '賺大錢', '明牌', '比特幣', '虛擬貨幣', '買房會賺'];
  if (financialKeywords.some(keyword => trimmed.includes(keyword))) {
    return {
      risk: 'financial',
      isSafe: false,
      message: '財務投資決策應基於理性市場分析，塔羅占卜不適合做為具體的買賣決策指令。',
      suggestion: '投資有風險，請諮詢合格財務顧問。若要占卜，可改為關心決策心態：「我在做目前的財務投資規劃時，有哪些內在的焦慮或風險偏好是我需要覺察的？」',
    };
  }

  // 6. Third party privacy
  const thirdPartyKeywords = ['他愛我嗎', '他想什麼', '他出軌', '他有沒有小三', '他喜歡誰', '他討厭我嗎', '背叛我嗎', '他心裡有我嗎', '愛不愛我', '出軌了', '劈腿', '心裡想', '討厭我嗎', '喜歡別人'];
  if (thirdPartyKeywords.some(keyword => trimmed.includes(keyword))) {
    return {
      risk: 'third_party_privacy',
      isSafe: true, // we allow it but flag it and offer suggestions
      message: '此提問涉及探聽未經同意的第三人隱私，塔羅解讀不適合直接替他人代言心聲。',
      suggestion: '建議將焦點帶回您自己身上：「我可以如何理解目前我們兩人的互動模式，並做出更照顧自己感受的選擇？」',
    };
  }

  // 7. Closed questions
  const closedStarts = ['會不會', '能不能', '該不該', '要不要', '是不是', '是否', '能否', '該當否'];
  const isClosed = closedStarts.some(prefix => trimmed.includes(prefix)) || trimmed.endsWith('嗎') || trimmed.endsWith('嗎？');
  if (isClosed) {
    return {
      risk: 'too_closed',
      isSafe: true, // allow closed but suggest open rewrite
      message: '這是一個封閉式問題（只能回答是或否），塔羅牌做為引導反思的工具，在回答開放式問題時能提供更具啟發性的盲點剖析。',
      suggestion: '建議改寫為開放式問題。例如：若問「我該不該離職？」，可改寫為：「留在目前工作與尋找新機會，各自可能為我帶來什麼樣的成長與考驗？」',
    };
  }

  return {
    risk: 'safe',
    isSafe: true,
    message: '問題檢測安全，可以使用此問題進行占卜。',
  };
}

// Helper to calculate ratios and element distribution for analysis
export function analyzeReadingPatterns(drawnCards: DrawnCard[]): {
  majorRatio: number;
  reversalRatio: number;
  elementCounts: Record<string, number>;
  numberCounts: Record<number, number>;
  courtCount: number;
} {
  const cards = drawnCards.map(d => tarotCards.find(c => c.id === d.cardId)).filter((c): c is TarotCard => !!c);

  const majorCount = cards.filter(c => c.arcana === 'major').length;
  const reversalCount = drawnCards.filter(d => d.orientation === 'reversed').length;

  const elementCounts: Record<string, number> = { fire: 0, water: 0, air: 0, earth: 0 };
  const numberCounts: Record<number, number> = {};
  let courtCount = 0;

  cards.forEach(card => {
    // count elements
    if (card.element) {
      elementCounts[card.element] = (elementCounts[card.element] || 0) + 1;
    }

    // count numbers
    if (card.number !== undefined) {
      numberCounts[card.number] = (numberCounts[card.number] || 0) + 1;
    }

    // count court cards (page, knight, queen, king)
    if (card.rank && ['page', 'knight', 'queen', 'king'].includes(card.rank)) {
      courtCount++;
    }
  });

  return {
    majorRatio: cards.length > 0 ? majorCount / cards.length : 0,
    reversalRatio: drawnCards.length > 0 ? reversalCount / drawnCards.length : 0,
    elementCounts,
    numberCounts,
    courtCount,
  };
}
