import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createUser } from '@/lib/auth/db';
import { createSession } from '@/lib/auth/session';

export const runtime = 'nodejs';

const registerSchema = z.object({
  name: z.string().trim().min(2, '名稱至少需要 2 個字。').max(50, '名稱過長。'),
  email: z.email('請輸入有效的電子信箱。').trim().toLowerCase(),
  password: z.string().min(8, '密碼至少需要 8 個字元。'),
});

export async function POST(request: Request) {
  const parsed = registerSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || '註冊資料格式不正確。' },
      { status: 400 },
    );
  }

  try {
    const user = await createUser(parsed.data);
    await createSession(user);
    return NextResponse.json({ user }, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error && error.message === 'EMAIL_EXISTS') {
      return NextResponse.json({ error: '這個電子信箱已經註冊。' }, { status: 409 });
    }

    console.error('Register failed:', error);
    return NextResponse.json({ error: '註冊失敗，請稍後再試。' }, { status: 500 });
  }
}
