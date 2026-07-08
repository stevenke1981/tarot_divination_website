import { NextResponse } from 'next/server';
import { getUserJournals, getUserReadings } from '@/lib/auth/db';
import { getSessionUser } from '@/lib/auth/session';

export const runtime = 'nodejs';

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: '請先登入。' }, { status: 401 });
  }

  const [readings, journals] = await Promise.all([
    getUserReadings(user.id),
    getUserJournals(user.id),
  ]);

  return NextResponse.json({ readings, journals, exportedAt: new Date().toISOString() });
}
