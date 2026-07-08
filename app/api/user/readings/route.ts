import { NextResponse } from 'next/server';
import { z } from 'zod';
import { clearUserData, getUserReadings, saveUserReading } from '@/lib/auth/db';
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

export async function GET() {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  const readings = await getUserReadings(user.id);
  return NextResponse.json({ readings });
}

export async function POST(request: Request) {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  const parsed = readingSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: '占卜紀錄格式不正確。' }, { status: 400 });
  }

  const reading = await saveUserReading(user.id, parsed.data);
  return NextResponse.json({ reading });
}

export async function DELETE() {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  await clearUserData(user.id);
  return NextResponse.json({ ok: true });
}
