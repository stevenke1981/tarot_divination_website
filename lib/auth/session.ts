import 'server-only';

import { cookies } from 'next/headers';
import { AuthSession, PublicUser } from './types';
import { getUserById } from './db';
import { signValue, verifySignature } from './crypto';

const SESSION_COOKIE = 'arcana_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

function encodePayload(payload: AuthSession): string {
  return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
}

function decodePayload(payload: string): AuthSession | null {
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as AuthSession;
  } catch {
    return null;
  }
}

function createSessionToken(session: AuthSession): string {
  const payload = encodePayload(session);
  return `${payload}.${signValue(payload)}`;
}

export function verifySessionToken(token?: string): AuthSession | null {
  if (!token) return null;

  const [payload, signature] = token.split('.');
  if (!payload || !signature || !verifySignature(payload, signature)) return null;

  const session = decodePayload(payload);
  if (!session || new Date(session.expiresAt).getTime() <= Date.now()) return null;

  return session;
}

export async function createSession(user: PublicUser): Promise<void> {
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000).toISOString();
  const token = createSessionToken({ userId: user.id, role: user.role, expiresAt });
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSessionUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const session = verifySessionToken(token);
  if (!session) return null;

  const user = await getUserById(session.userId);
  if (!user) return null;

  return user;
}
