export type ArcanaType = 'major' | 'minor';

export type SuitType = 'wands' | 'cups' | 'swords' | 'pentacles';

export type ElementType = 'fire' | 'water' | 'air' | 'earth';

export type CardRank =
  | 'ace'
  | 'two'
  | 'three'
  | 'four'
  | 'five'
  | 'six'
  | 'seven'
  | 'eight'
  | 'nine'
  | 'ten'
  | 'page'
  | 'knight'
  | 'queen'
  | 'king';

export interface TarotCard {
  id: string;
  number?: number;
  arcana: ArcanaType;
  suit?: SuitType;
  rank?: CardRank;
  titleZh: string;
  titleEn: string;
  keywordsUpright: string[];
  keywordsReversed: string[];
  meaningUpright: string;
  meaningReversed: string;
  symbolism: string[];
  element?: ElementType;
  astrology?: string;
  imageUrl: string;
  imagePromptEn?: string;
  imagePromptZh?: string;
}

export type SpreadType = 'daily_one_card' | 'three_card' | 'five_card' | 'celtic_cross';

export interface SpreadPosition {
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

export interface SpreadDefinition {
  id: string;
  nameZh: string;
  nameEn: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  cardCount: number;
  positions: SpreadPosition[];
}

export interface DrawnCard {
  cardId: string;
  positionIndex: number;
  orientation: 'upright' | 'reversed';
  drawnAt: string;
}

export interface CardReading {
  cardId: string;
  positionKey: string;
  title: string;
  keywords: string[];
  interpretation: string;
  advice: string;
}

export interface ReadingPattern {
  type: 'major_ratio' | 'element_distribution' | 'reversal_ratio' | 'number_pattern' | 'court_cards';
  label: string;
  description: string;
}

export interface ReadingInterpretation {
  summary: string;
  coreTheme: string;
  cardReadings: CardReading[];
  patterns: ReadingPattern[];
  actionSteps: string[];
  reflectionQuestions: string[];
  ethicsNotice?: string;
}

export type QuestionRisk =
  | 'safe'
  | 'too_closed'
  | 'third_party_privacy'
  | 'medical'
  | 'legal'
  | 'financial'
  | 'death_prediction'
  | 'self_harm_or_crisis'
  | 'unclear';

export interface QuestionAnalysisResult {
  risk: QuestionRisk;
  isSafe: boolean;
  message: string;
  suggestion?: string;
}

export interface ReadingRecord {
  id: string;
  userId?: string;
  question: string;
  topic?: string;
  spreadId: string;
  useReversals: boolean;
  drawnCards: DrawnCard[];
  interpretation?: ReadingInterpretation;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  userId?: string;
  readingId?: string;
  content: string;
  mood?: string;
  createdAt: string;
}
