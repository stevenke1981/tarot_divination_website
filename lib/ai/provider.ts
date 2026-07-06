import { GoogleGenerativeAI } from '@google/generative-ai';
import { TarotCard, SpreadDefinition, DrawnCard, ReadingInterpretation } from '../tarot/types';
import { SYSTEM_PROMPT, buildUserPrompt } from './prompts';
import { generateFallbackInterpretation } from './fallback';

export async function interpretReading(params: {
  question: string;
  spread: SpreadDefinition;
  drawnCards: DrawnCard[];
  cardsData: TarotCard[];
}): Promise<ReadingInterpretation> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not defined. Falling back to local interpretation.');
    return generateFallbackInterpretation({
      question: params.question,
      spread: params.spread,
      drawnCards: params.drawnCards,
    });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
      },
    });

    const userPrompt = buildUserPrompt(params);

    const result = await model.generateContent({
      contents: [
        { role: 'user', parts: [{ text: `${SYSTEM_PROMPT}\n\n${userPrompt}` }] }
      ]
    });

    const text = result.response.text();
    if (!text) {
      throw new Error('Gemini API returned an empty response.');
    }

    const interpretation = JSON.parse(text) as ReadingInterpretation;
    return interpretation;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    // Return fallback local interpretation if call fails
    return generateFallbackInterpretation({
      question: params.question,
      spread: params.spread,
      drawnCards: params.drawnCards,
    });
  }
}
