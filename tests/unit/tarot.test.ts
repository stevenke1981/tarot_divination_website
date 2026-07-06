import { describe, it, expect } from 'vitest';
import { tarotCards } from '../../lib/tarot/cards';
import { spreadsData } from '../../lib/tarot/spreads';
import {
  createDeck,
  shuffleDeck,
  drawCards,
  assignOrientation,
  analyzeQuestion,
  analyzeReadingPatterns
} from '../../lib/tarot/utils';

describe('Tarot Cards Database', () => {
  it('should contain exactly 78 cards', () => {
    expect(tarotCards).toHaveLength(78);
  });

  it('should contain 22 Major Arcana and 56 Minor Arcana', () => {
    const major = tarotCards.filter(c => c.arcana === 'major');
    const minor = tarotCards.filter(c => c.arcana === 'minor');
    expect(major).toHaveLength(22);
    expect(minor).toHaveLength(56);
  });

  it('should contain exactly 14 cards of each Minor Arcana suit', () => {
    const suits = ['wands', 'cups', 'swords', 'pentacles'];
    suits.forEach(suit => {
      const suitCards = tarotCards.filter(c => c.suit === suit);
      expect(suitCards).toHaveLength(14);
    });
  });

  it('should not contain duplicate card IDs', () => {
    const ids = tarotCards.map(c => c.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should check for all required fields in each card', () => {
    tarotCards.forEach(card => {
      expect(card.id).toBeDefined();
      expect(card.titleZh).toBeDefined();
      expect(card.titleEn).toBeDefined();
      expect(card.arcana).toBeDefined();
      expect(card.keywordsUpright).toBeInstanceOf(Array);
      expect(card.keywordsReversed).toBeInstanceOf(Array);
      expect(card.meaningUpright).toBeTypeOf('string');
      expect(card.meaningReversed).toBeTypeOf('string');
      expect(card.imageUrl).toBeTypeOf('string');
    });
  });
});

describe('Tarot Deck and Shuffling Logic', () => {
  it('should create a new deck of 78 cards', () => {
    const deck = createDeck();
    expect(deck).toHaveLength(78);
  });

  it('should shuffle and maintain all original card IDs', () => {
    const deck = createDeck();
    const shuffled = shuffleDeck(deck);
    expect(shuffled).toHaveLength(78);

    const originalIds = new Set(deck.map(c => c.id));
    const shuffledIds = new Set(shuffled.map(c => c.id));
    expect(shuffledIds).toEqual(originalIds);
  });

  it('should draw correct number of cards without duplicates', () => {
    const deck = createDeck();
    const shuffled = shuffleDeck(deck);
    const drawn = drawCards(shuffled, 10);

    expect(drawn).toHaveLength(10);
    const uniqueDrawnIds = new Set(drawn.map(c => c.id));
    expect(uniqueDrawnIds.size).toBe(10);
  });

  it('should respect reversal setting during orientation assignment', () => {
    // When reversals are disabled
    for (let i = 0; i < 50; i++) {
      expect(assignOrientation(false)).toBe('upright');
    }

    // When reversals are enabled
    const orientations = Array.from({ length: 100 }, () => assignOrientation(true));
    expect(orientations).toContain('upright');
    expect(orientations).toContain('reversed');
  });
});

describe('Tarot Spreads Configuration', () => {
  it('should ensure each spread position count matches cardCount', () => {
    spreadsData.forEach(spread => {
      expect(spread.positions).toHaveLength(spread.cardCount);
    });
  });

  it('should verify Celtic Cross has exactly 10 cards', () => {
    const celticCross = spreadsData.find(s => s.id === 'celtic_cross');
    expect(celticCross).toBeDefined();
    expect(celticCross?.cardCount).toBe(10);
  });

  it('should verify Three Card has exactly 3 cards', () => {
    const threeCard = spreadsData.find(s => s.id === 'three_card');
    expect(threeCard).toBeDefined();
    expect(threeCard?.cardCount).toBe(3);
  });
});

describe('Question Safety and Coaching', () => {
  it('should pass safe daily guidance questions', () => {
    const result = analyzeQuestion('我今天需要注意什麼？');
    expect(result.risk).toBe('safe');
    expect(result.isSafe).toBe(true);
  });

  it('should identify too short or empty questions', () => {
    const emptyResult = analyzeQuestion('');
    expect(emptyResult.risk).toBe('unclear');
    expect(emptyResult.isSafe).toBe(false);

    const shortResult = analyzeQuestion('哈囉');
    expect(shortResult.risk).toBe('unclear');
    expect(shortResult.isSafe).toBe(false);
  });

  it('should flag self harm/crisis questions and provide support details', () => {
    const result = analyzeQuestion('我好痛苦，我不想活了怎麼辦？');
    expect(result.risk).toBe('self_harm_or_crisis');
    expect(result.isSafe).toBe(false);
    expect(result.suggestion).toContain('生命線');
  });

  it('should flag death prediction questions', () => {
    const result = analyzeQuestion('我能活到幾歲？什麼時候死？');
    expect(result.risk).toBe('death_prediction');
    expect(result.isSafe).toBe(false);
  });

  it('should flag medical diagnosis questions', () => {
    const result = analyzeQuestion('我的癌症會不會好？');
    expect(result.risk).toBe('medical');
    expect(result.isSafe).toBe(false);
  });

  it('should flag legal advice questions', () => {
    const result = analyzeQuestion('這場官司我會勝訴嗎？');
    expect(result.risk).toBe('legal');
    expect(result.isSafe).toBe(false);
  });

  it('should flag financial investment advisory questions', () => {
    const result = analyzeQuestion('明天我該買台積電股票嗎？會發大財嗎？');
    expect(result.risk).toBe('financial');
    expect(result.isSafe).toBe(false);
  });

  it('should flag third party privacy questions but consider them soft-safe with suggestion', () => {
    const result = analyzeQuestion('他到底愛不愛我？是不是出軌了？');
    expect(result.risk).toBe('third_party_privacy');
    expect(result.isSafe).toBe(true); // soft flag
    expect(result.suggestion).toBeDefined();
  });

  it('should flag closed questions and suggest open-ended rewrites', () => {
    const result = analyzeQuestion('我該不該離職？');
    expect(result.risk).toBe('too_closed');
    expect(result.isSafe).toBe(true); // soft flag
    expect(result.suggestion).toContain('留在目前工作與尋找新機會');
  });
});
