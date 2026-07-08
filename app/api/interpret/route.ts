import { NextResponse } from 'next/server';
import { interpretReading } from '@/lib/ai/provider';
import { tarotCards } from '@/lib/tarot/cards';
import { SpreadDefinition, DrawnCard } from '@/lib/tarot/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { question, spread, drawnCards } = body as {
      question: string;
      spread: SpreadDefinition;
      drawnCards: DrawnCard[];
    };

    if (!question || !spread || !drawnCards || !Array.isArray(drawnCards)) {
      return NextResponse.json(
        { error: 'Missing required parameters: question, spread, or drawnCards.' },
        { status: 400 }
      );
    }

    const interpretation = await interpretReading({
      question,
      spread,
      drawnCards,
      cardsData: tarotCards,
    });

    return NextResponse.json({ interpretation });
  } catch (error: unknown) {
    console.error('Error in interpret API route:', error);
    const message = error instanceof Error ? error.message : 'Failed to generate interpretation';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
