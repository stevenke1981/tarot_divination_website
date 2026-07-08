import { NextResponse } from 'next/server';
import { z } from 'zod';
import { deleteUserReading, getUserReadingById, saveUserReading } from '@/lib/auth/db';
import { getSessionUser } from '@/lib/auth/session';

export const runtime = 'nodejs';

const readingSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  topic: z.string().optional(),
  spreadId: z.string().min(1),
  useReversals: z.boolean(),
  drawnCards: z.array(z.object({
    cardId: z.string().min(1),
    positionIndex: z.number(),
    orientation: z.enum(['upright', 'reversed']),
    drawnAt: z.string().min(1),
  })),
  interpretation: z.any().optional(),
  createdAt: z.string().min(1),
});

async function requireApiUser() {
  const user = await getSessionUser();
  if (!user) {
    return { user: null, response: NextResponse.json({ error: '請先登入。' }, { status: 401 }) };
  }
  return { user, response: null };
}

export async function GET(_request: Request, context: { params: Promise<{ readingId: string }> }) {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  const { readingId } = await context.params;
  const reading = await getUserReadingById(user.id, readingId);
  if (!reading) {
    return NextResponse.json({ error: '找不到此占卜紀錄。' }, { status: 404 });
  }

  return NextResponse.json({ reading });
}

export async function PUT(request: Request, context: { params: Promise<{ readingId: string }> }) {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  const { readingId } = await context.params;
  const parsed = readingSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || parsed.data.id !== readingId) {
    return NextResponse.json({ error: '占卜紀錄格式不正確。' }, { status: 400 });
  }

  const reading = await saveUserReading(user.id, parsed.data);
  return NextResponse.json({ reading });
}

export async function DELETE(_request: Request, context: { params: Promise<{ readingId: string }> }) {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  const { readingId } = await context.params;
  await deleteUserReading(user.id, readingId);
  return NextResponse.json({ ok: true });
}
