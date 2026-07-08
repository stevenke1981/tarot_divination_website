import { NextResponse } from 'next/server';
import { z } from 'zod';
import { importUserData } from '@/lib/auth/db';
import { getSessionUser } from '@/lib/auth/session';

export const runtime = 'nodejs';

const importSchema = z.object({
  readings: z.array(z.any()),
  journals: z.array(z.any()).optional().default([]),
});

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: '請先登入。' }, { status: 401 });
  }

  const parsed = importSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: '資料備份格式有誤，匯入失敗。' }, { status: 400 });
  }

  await importUserData(user.id, parsed.data.readings, parsed.data.journals);
  return NextResponse.json({ ok: true });
}
