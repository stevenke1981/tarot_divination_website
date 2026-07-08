import 'server-only';

import { redirect } from 'next/navigation';
import { getSessionUser } from './session';
import { PublicUser } from './types';

export async function requireUser(redirectTo = '/login'): Promise<PublicUser> {
  const user = await getSessionUser();
  if (!user) redirect(redirectTo);
  return user;
}

export async function requireAdmin(): Promise<PublicUser> {
  const user = await requireUser('/login?next=/admin');
  if (user.role !== 'admin') redirect('/');
  return user;
}
