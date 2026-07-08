import { JournalEntry, ReadingRecord } from '@/lib/tarot/types';

export type UserRole = 'user' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  passwordHash: string;
  createdAt: string;
  lastLoginAt?: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
  lastLoginAt?: string;
}

export interface AuthSession {
  userId: string;
  role: UserRole;
  expiresAt: string;
}

export interface ActivityLogEntry {
  id: string;
  userId?: string;
  action: string;
  createdAt: string;
  metadata?: Record<string, string | number | boolean | null>;
}

export interface AuthDatabase {
  users: AuthUser[];
  readings: ReadingRecord[];
  journals: JournalEntry[];
  activity: ActivityLogEntry[];
}
