import { TarotCard, SpreadDefinition, DrawnCard, ReadingInterpretation, CardReading, ReadingPattern } from '../tarot/types';
import { analyzeReadingPatterns } from '../tarot/utils';
import { tarotCards } from '../tarot/cards';

export function generateFallbackInterpretation(params: {
  question: string;
  spread: SpreadDefinition;
  drawnCards: DrawnCard[];
}): ReadingInterpretation {
  const { question, spread, drawnCards } = params;

  const cardReadings: CardReading[] = drawnCards.map(d => {
    const card = tarotCards.find(c => c.id === d.cardId)!;
    const position = spread.positions.find(p => p.index === d.positionIndex)!;
    const isUpright = d.orientation === 'upright';

    const title = `${card.titleZh} (${isUpright ? '正位' : '逆位'})`;
    const keywords = isUpright ? card.keywordsUpright : card.keywordsReversed;
    const meaning = isUpright ? card.meaningUpright : card.meaningReversed;

    const interpretation = `在「${position.labelZh}」的位置上抽到了${title}。這張牌在該位置代表：${meaning}。這提示我們，針對您的問題「${question}」，此處可能暗示著您在此階段需要留意這個維度的核心能量，或是它正對您的當下局勢起著潛在的作用。`;
    const advice = `建議您關注此牌所代表的「${keywords[0]}」與「${keywords[1]}」特質，並在日常生活或決策中融入這些正向啟示。`;

    return {
      cardId: card.id,
      positionKey: position.key,
      title,
      keywords,
      interpretation,
      advice,
    };
  });

  // Analyze patterns
  const stats = analyzeReadingPatterns(drawnCards);
  const patterns: ReadingPattern[] = [];

  if (stats.majorRatio > 0.4) {
    patterns.push({
      type: 'major_ratio',
      label: '大阿爾克那比例偏高',
      description: '此次抽牌中大牌比例較多，代表您目前面臨的是人生中的重大课题、原型轉化或長期方向的調整，而非單純的日常瑣事。',
    });
  }

  if (stats.reversalRatio > 0.5) {
    patterns.push({
      type: 'reversal_ratio',
      label: '逆位牌比例偏高',
      description: '逆位牌偏多，顯示能量可能處於受阻、內化、或需要重新調整的狀態。提示您多往內心尋找答案，而非急著在外部世界尋求突破。',
    });
  }

  // Find dominant elements
  const elements = Object.entries(stats.elementCounts);
  elements.sort((a, b) => b[1] - a[1]);
  if (elements[0] && elements[0][1] > 0) {
    const [dominantElement, count] = elements[0];
    const elementZhMap: Record<string, string> = { fire: '火元素 (權杖)', water: '水元素 (聖杯)', air: '風元素 (寶劍)', earth: '土元素 (錢幣)' };
    const elementDescMap: Record<string, string> = {
      fire: '火元素代表行動力、激情與事業，顯示當前事件需要您展現勇氣與熱情。',
      water: '水元素代表情感、直覺與關係，顯示情感層面的交流或直覺的指引在此時至關重要。',
      air: '風元素代表思考、決策與溝通，暗示目前需要理智的分析與客觀清晰的判斷。',
      earth: '土元素代表物質、金錢與身體，顯示腳踏實地的規劃與實質事物的積累是當前的核心。',
    };

    if (count >= 2 || (drawnCards.length <= 3 && count >= 1)) {
      patterns.push({
        type: 'element_distribution',
        label: `${elementZhMap[dominantElement] || dominantElement}能量顯著`,
        description: elementDescMap[dominantElement] || '該元素在此次牌面中佔據主導，代表相對應的能量型態是目前的主要焦點。',
      });
    }
  }

  // Basic action steps
  const actionSteps = [
    '給自己留出一些安靜的空間，將此次抽牌中的關鍵字寫入筆記，對照自身現狀進行沉思。',
    '從最弱的能量維度出發，嘗試做出一件微小但具體的行動調整，例如主動溝通或做一個實質規劃。',
    '不要急於做出非黑即白的重大決定，保持心靈開放，觀察未來一至兩週局勢的自然演變。',
  ];

  // Basic reflection questions
  const reflectionQuestions = [
    '這幾張牌的關鍵字中，哪一個最觸動你此時此刻的內心？為什麼？',
    '牌面中代表的「阻礙」或「挑戰」部分，是否正是你在現實中一直想迴避的某個核心盲點？',
    '如果把今天占卜當成一面鏡子，它映照出你目前最渴望得到什麼樣的支持或改變？',
  ];

  return {
    summary: '（本地解析）這是一次引導您回歸內在、平衡理智與直覺的自我探索之旅。',
    coreTheme: '探索當下課題，尋找心靈的平衡與行動的契機。',
    cardReadings,
    patterns,
    actionSteps,
    reflectionQuestions,
    ethicsNotice: '本解讀由系統本地牌義引擎自動產生，提供反思與自我覺察。如需更精準的對話式啟發，請於設定中啟用 Gemini AI。',
  };
}
