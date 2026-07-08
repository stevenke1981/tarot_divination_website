import { NextResponse } from 'next/server';
import { z } from 'zod';
import { authenticateUser } from '@/lib/auth/db';
import { createSession } from '@/lib/auth/session';

export const runtime = 'nodejs';

const loginSchema = z.object({
  email: z.email('請輸入有效的電子信箱。').trim().toLowerCase(),
  password: z.string().min(1, '請輸入密碼。'),
});

export async function POST(request: Request) {
  const parsed = loginSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || '登入資料格式不正確。' },
      { status: 400 },
    );
  }

  const user = await authenticateUser(parsed.data.email, parsed.data.password);
  if (!user) {
    return NextResponse.json({ error: '帳號或密碼不正確。' }, { status: 401 });
  }

  await createSession(user);
  return NextResponse.json({ user });
}
