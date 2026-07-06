import { describe, it, expect } from 'vitest';
import { generateFallbackInterpretation } from '../../lib/ai/fallback';
import { spreadsData } from '../../lib/tarot/spreads';

describe('AI Fallback Interpretation Engine', () => {
  it('should generate a structurally valid local fallback reading interpretation', () => {
    const question = '我在目前工作上面臨的挑戰該如何應對？';
    const spread = spreadsData.find(s => s.id === 'three_card_situation')!;
    const drawnCards = [
      { cardId: 'major_00_fool', positionIndex: 0, orientation: 'upright' as const, drawnAt: new Date().toISOString() },
      { cardId: 'minor_wands_five', positionIndex: 1, orientation: 'reversed' as const, drawnAt: new Date().toISOString() },
      { cardId: 'major_13_death', positionIndex: 2, orientation: 'upright' as const, drawnAt: new Date().toISOString() },
    ];

    const interpretation = generateFallbackInterpretation({
      question,
      spread,
      drawnCards,
    });

    // Check fields
    expect(interpretation.summary).toBeDefined();
    expect(interpretation.summary).toContain('本地解析');
    expect(interpretation.coreTheme).toBeDefined();
    
    // Check card readings structure
    expect(interpretation.cardReadings).toHaveLength(3);
    interpretation.cardReadings.forEach(cr => {
      expect(cr.cardId).toBeDefined();
      expect(cr.positionKey).toBeDefined();
      expect(cr.title).toBeDefined();
      expect(cr.keywords).toBeInstanceOf(Array);
      expect(cr.interpretation).toBeTypeOf('string');
      expect(cr.advice).toBeTypeOf('string');
    });

    // Check patterns
    expect(interpretation.patterns).toBeInstanceOf(Array);
    expect(interpretation.patterns.length).toBeGreaterThan(0);
    
    // Major ratio is 2/3 (66%), should flag major ratio
    const majorPattern = interpretation.patterns.find(p => p.type === 'major_ratio');
    expect(majorPattern).toBeDefined();
    expect(majorPattern?.label).toContain('大阿爾克那');

    // Check action steps and reflection questions
    expect(interpretation.actionSteps).toHaveLength(3);
    expect(interpretation.reflectionQuestions).toHaveLength(3);
  });
});
