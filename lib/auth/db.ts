import 'server-only';

import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import { JournalEntry, ReadingRecord } from '@/lib/tarot/types';
import { hashPassword, verifyPassword } from './crypto';
import { ActivityLogEntry, AuthDatabase, AuthUser, PublicUser, UserRole } from './types';

const DEFAULT_ADMIN_EMAIL = 'admin@example.com';
const DEFAULT_ADMIN_PASSWORD = 'ChangeMe123!';

function getDatabasePath(): string {
  return path.join(process.cwd(), '.data', 'arcana-auth-db.json');
}

function nowIso(): string {
  return new Date().toISOString();
}

function toPublicUser(user: AuthUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    lastLoginAt: user.lastLoginAt,
  };
}

async function emptyDatabase(): Promise<AuthDatabase> {
  return {
    users: [],
    readings: [],
    journals: [],
    activity: [],
  };
}

async function readDatabaseRaw(): Promise<AuthDatabase> {
  const dbPath = getDatabasePath();
  try {
    const raw = await readFile(dbPath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AuthDatabase>;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      readings: Array.isArray(parsed.readings) ? parsed.readings : [],
      journals: Array.isArray(parsed.journals) ? parsed.journals : [],
      activity: Array.isArray(parsed.activity) ? parsed.activity : [],
    };
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return emptyDatabase();
    }
    throw error;
  }
}

async function writeDatabaseRaw(db: AuthDatabase): Promise<void> {
  const dbPath = getDatabasePath();
  await mkdir(path.dirname(dbPath), { recursive: true });
  await writeFile(dbPath, `${JSON.stringify(db, null, 2)}\n`, 'utf8');
}

async function ensureAdminUser(db: AuthDatabase): Promise<boolean> {
  const adminEmail = (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME || 'Arcana Admin';

  if (!adminEmail || db.users.some(user => user.email.toLowerCase() === adminEmail)) {
    return false;
  }

  db.users.push({
    id: randomUUID(),
    name: adminName,
    email: adminEmail,
    role: 'admin',
    passwordHash: await hashPassword(adminPassword),
    createdAt: nowIso(),
  });
  db.activity.unshift({
    id: randomUUID(),
    action: 'admin_seeded',
    createdAt: nowIso(),
    metadata: { email: adminEmail },
  });
  return true;
}

async function readDatabase(): Promise<AuthDatabase> {
  const db = await readDatabaseRaw();
  if (await ensureAdminUser(db)) {
    await writeDatabaseRaw(db);
  }
  return db;
}

async function mutateDatabase<T>(mutator: (db: AuthDatabase) => Promise<T> | T): Promise<T> {
  const db = await readDatabase();
  const result = await mutator(db);
  await writeDatabaseRaw(db);
  return result;
}

function logActivity(db: AuthDatabase, entry: Omit<ActivityLogEntry, 'id' | 'createdAt'>): void {
  db.activity.unshift({
    id: randomUUID(),
    createdAt: nowIso(),
    ...entry,
  });
  db.activity = db.activity.slice(0, 500);
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}): Promise<PublicUser> {
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim();

  return mutateDatabase(async (db) => {
    if (db.users.some(user => user.email.toLowerCase() === email)) {
      throw new Error('EMAIL_EXISTS');
    }

    const user: AuthUser = {
      id: randomUUID(),
      name,
      email,
      role: input.role || 'user',
      passwordHash: await hashPassword(input.password),
      createdAt: nowIso(),
    };

    db.users.push(user);
    logActivity(db, { userId: user.id, action: 'user_registered', metadata: { email } });
    return toPublicUser(user);
  });
}

export async function authenticateUser(emailInput: string, password: string): Promise<PublicUser | null> {
  const email = emailInput.trim().toLowerCase();

  return mutateDatabase(async (db) => {
    const user = db.users.find(candidate => candidate.email.toLowerCase() === email);
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return null;
    }

    user.lastLoginAt = nowIso();
    logActivity(db, { userId: user.id, action: 'user_login', metadata: { email } });
    return toPublicUser(user);
  });
}

export async function getUserById(userId: string): Promise<PublicUser | null> {
  const db = await readDatabase();
  const user = db.users.find(candidate => candidate.id === userId);
  return user ? toPublicUser(user) : null;
}

export async function listUsers(): Promise<PublicUser[]> {
  const db = await readDatabase();
  return db.users.map(toPublicUser).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getUserReadings(userId: string): Promise<ReadingRecord[]> {
  const db = await readDatabase();
  return db.readings
    .filter(reading => reading.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getUserReadingById(userId: string, readingId: string): Promise<ReadingRecord | null> {
  const db = await readDatabase();
  return db.readings.find(reading => reading.userId === userId && reading.id === readingId) || null;
}

export async function saveUserReading(userId: string, record: ReadingRecord): Promise<ReadingRecord> {
  const normalized: ReadingRecord = { ...record, userId };

  return mutateDatabase((db) => {
    db.readings = [normalized, ...db.readings.filter(reading => reading.id !== normalized.id)];
    logActivity(db, {
      userId,
      action: 'reading_saved',
      metadata: { readingId: normalized.id, spreadId: normalized.spreadId },
    });
    return normalized;
  });
}

export async function deleteUserReading(userId: string, readingId: string): Promise<void> {
  await mutateDatabase((db) => {
    db.readings = db.readings.filter(reading => !(reading.userId === userId && reading.id === readingId));
    db.journals = db.journals.filter(journal => !(journal.userId === userId && journal.readingId === readingId));
    logActivity(db, { userId, action: 'reading_deleted', metadata: { readingId } });
  });
}

export async function clearUserData(userId: string): Promise<void> {
  await mutateDatabase((db) => {
    db.readings = db.readings.filter(reading => reading.userId !== userId);
    db.journals = db.journals.filter(journal => journal.userId !== userId);
    logActivity(db, { userId, action: 'user_data_cleared' });
  });
}

export async function getUserJournals(userId: string): Promise<JournalEntry[]> {
  const db = await readDatabase();
  return db.journals
    .filter(journal => journal.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getUserJournalByReadingId(userId: string, readingId: string): Promise<JournalEntry | null> {
  const db = await readDatabase();
  return db.journals.find(journal => journal.userId === userId && journal.readingId === readingId) || null;
}

export async function saveUserJournal(userId: string, entry: JournalEntry): Promise<JournalEntry> {
  const normalized: JournalEntry = { ...entry, userId };

  return mutateDatabase((db) => {
    db.journals = [
      normalized,
      ...db.journals.filter(journal => {
        if (journal.id === normalized.id) return false;
        return !(journal.userId === userId && normalized.readingId && journal.readingId === normalized.readingId);
      }),
    ];
    logActivity(db, {
      userId,
      action: 'journal_saved',
      metadata: { journalId: normalized.id, readingId: normalized.readingId || null },
    });
    return normalized;
  });
}

export async function importUserData(
  userId: string,
  readings: ReadingRecord[],
  journals: JournalEntry[],
): Promise<void> {
  await mutateDatabase((db) => {
    const normalizedReadings = readings.map(reading => ({ ...reading, userId }));
    const normalizedJournals = journals.map(journal => ({ ...journal, userId }));
    const importedReadingIds = new Set(normalizedReadings.map(reading => reading.id));
    const importedJournalIds = new Set(normalizedJournals.map(journal => journal.id));

    db.readings = [
      ...normalizedReadings,
      ...db.readings.filter(reading => reading.userId !== userId || !importedReadingIds.has(reading.id)),
    ];
    db.journals = [
      ...normalizedJournals,
      ...db.journals.filter(journal => journal.userId !== userId || !importedJournalIds.has(journal.id)),
    ];
    logActivity(db, {
      userId,
      action: 'data_imported',
      metadata: { readings: normalizedReadings.length, journals: normalizedJournals.length },
    });
  });
}

export async function getAdminOverview() {
  const db = await readDatabase();
  const users = db.users.map(toPublicUser);
  return {
    users,
    readings: [...db.readings].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    journals: [...db.journals].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    activity: db.activity.slice(0, 80),
  };
}
