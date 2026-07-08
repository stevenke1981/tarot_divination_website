import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getUserJournalByReadingId, getUserJournals, saveUserJournal } from '@/lib/auth/db';
import { getSessionUser } from '@/lib/auth/session';

export const runtime = 'nodejs';

const journalSchema = z.object({
  id: z.string().min(1),
  readingId: z.string().optional(),
  content: z.string().min(1),
  mood: z.string().optional(),
  createdAt: z.string().min(1),
});

async function requireApiUser() {
  const user = await getSessionUser();
  if (!user) {
    return { user: null, response: NextResponse.json({ error: '請先登入。' }, { status: 401 }) };
  }
  return { user, response: null };
}

export async function GET(request: Request) {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  const { searchParams } = new URL(request.url);
  const readingId = searchParams.get('readingId');

  if (readingId) {
    const journal = await getUserJournalByReadingId(user.id, readingId);
    return NextResponse.json({ journal });
  }

  const journals = await getUserJournals(user.id);
  return NextResponse.json({ journals });
}

export async function POST(request: Request) {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  const parsed = journalSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: '日誌格式不正確。' }, { status: 400 });
  }

  const journal = await saveUserJournal(user.id, parsed.data);
  return NextResponse.json({ journal });
}
