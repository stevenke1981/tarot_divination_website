import { ReadingRecord, JournalEntry } from '../tarot/types';
import type { PublicUser } from '@/lib/auth/types';

const READINGS_KEY = 'arcana_mirror_readings';
const JOURNALS_KEY = 'arcana_mirror_journals';

function isClient(): boolean {
  return typeof window !== 'undefined';
}

// Readings Management
export function getLocalReadings(): ReadingRecord[] {
  if (!isClient()) return [];
  try {
    const data = localStorage.getItem(READINGS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading localStorage:', error);
    return [];
  }
}

export function saveLocalReading(record: ReadingRecord): void {
  if (!isClient()) return;
  try {
    const readings = getLocalReadings();
    const updated = [record, ...readings.filter(r => r.id !== record.id)];
    localStorage.setItem(READINGS_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

export function getLocalReadingById(id: string): ReadingRecord | undefined {
  const readings = getLocalReadings();
  return readings.find(r => r.id === id);
}

export function deleteLocalReading(id: string): void {
  if (!isClient()) return;
  try {
    const readings = getLocalReadings();
    const updated = readings.filter(r => r.id !== id);
    localStorage.setItem(READINGS_KEY, JSON.stringify(updated));

    // Also delete any journal entry linked to this reading
    const journals = getLocalJournals();
    const updatedJournals = journals.filter(j => j.readingId !== id);
    localStorage.setItem(JOURNALS_KEY, JSON.stringify(updatedJournals));
  } catch (error) {
    console.error('Error deleting from localStorage:', error);
  }
}

export function clearLocalReadings(): void {
  if (!isClient()) return;
  try {
    localStorage.removeItem(READINGS_KEY);
    localStorage.removeItem(JOURNALS_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
}

// Journals Management
export function getLocalJournals(): JournalEntry[] {
  if (!isClient()) return [];
  try {
    const data = localStorage.getItem(JOURNALS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading journals from localStorage:', error);
    return [];
  }
}

export function saveLocalJournal(entry: JournalEntry): void {
  if (!isClient()) return;
  try {
    const journals = getLocalJournals();
    const updated = [entry, ...journals.filter(j => j.id !== entry.id && (j.readingId !== entry.readingId || !j.readingId))];
    localStorage.setItem(JOURNALS_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving journal to localStorage:', error);
  }
}

export function getLocalJournalByReadingId(readingId: string): JournalEntry | undefined {
  const journals = getLocalJournals();
  return journals.find(j => j.readingId === readingId);
}

// Export/Import JSON data
export function exportDataAsJson(): string {
  const readings = getLocalReadings();
  const journals = getLocalJournals();
  return JSON.stringify({ readings, journals, exportedAt: new Date().toISOString() }, null, 2);
}

export function importDataFromJson(jsonString: string): boolean {
  if (!isClient()) return false;
  try {
    const data = JSON.parse(jsonString);
    if (data && Array.isArray(data.readings)) {
      localStorage.setItem(READINGS_KEY, JSON.stringify(data.readings));
      if (Array.isArray(data.journals)) {
        localStorage.setItem(JOURNALS_KEY, JSON.stringify(data.journals));
      }
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
}

async function readJson<T>(url: string, init?: RequestInit): Promise<T | null> {
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });

  if (response.status === 401) return null;
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || 'Request failed');
  }

  return response.json() as Promise<T>;
}

export async function getSessionUser(): Promise<PublicUser | null> {
  if (!isClient()) return null;

  const data = await readJson<{ user: PublicUser | null }>('/api/auth/me', {
    method: 'GET',
    cache: 'no-store',
  });

  return data?.user || null;
}

export async function getReadingsForSession(): Promise<{
  readings: ReadingRecord[];
  user: PublicUser | null;
  mode: 'account' | 'guest';
}> {
  const user = await getSessionUser();
  if (!user) {
    return { readings: getLocalReadings(), user: null, mode: 'guest' };
  }

  const data = await readJson<{ readings: ReadingRecord[] }>('/api/user/readings', {
    method: 'GET',
    cache: 'no-store',
  });

  return { readings: data?.readings || [], user, mode: 'account' };
}

export async function saveReadingForSession(record: ReadingRecord): Promise<ReadingRecord> {
  const user = await getSessionUser();
  if (!user) {
    saveLocalReading(record);
    return record;
  }

  const data = await readJson<{ reading: ReadingRecord }>('/api/user/readings', {
    method: 'POST',
    body: JSON.stringify(record),
  });

  return data?.reading || record;
}

export async function getReadingByIdForSession(id: string): Promise<ReadingRecord | undefined> {
  const user = await getSessionUser();
  if (!user) return getLocalReadingById(id);

  const data = await readJson<{ reading: ReadingRecord }>(`/api/user/readings/${encodeURIComponent(id)}`, {
    method: 'GET',
    cache: 'no-store',
  });

  return data?.reading;
}

export async function deleteReadingForSession(id: string): Promise<void> {
  const user = await getSessionUser();
  if (!user) {
    deleteLocalReading(id);
    return;
  }

  await readJson<{ ok: boolean }>(`/api/user/readings/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export async function clearReadingsForSession(): Promise<void> {
  const user = await getSessionUser();
  if (!user) {
    clearLocalReadings();
    return;
  }

  await readJson<{ ok: boolean }>('/api/user/readings', {
    method: 'DELETE',
  });
}

export async function saveJournalForSession(entry: JournalEntry): Promise<JournalEntry> {
  const user = await getSessionUser();
  if (!user) {
    saveLocalJournal(entry);
    return entry;
  }

  const data = await readJson<{ journal: JournalEntry }>('/api/user/journals', {
    method: 'POST',
    body: JSON.stringify(entry),
  });

  return data?.journal || entry;
}

export async function getJournalByReadingIdForSession(readingId: string): Promise<JournalEntry | undefined> {
  const user = await getSessionUser();
  if (!user) return getLocalJournalByReadingId(readingId);

  const data = await readJson<{ journal: JournalEntry | null }>(
    `/api/user/journals?readingId=${encodeURIComponent(readingId)}`,
    {
      method: 'GET',
      cache: 'no-store',
    },
  );

  return data?.journal || undefined;
}

export async function exportDataForSession(): Promise<string> {
  const user = await getSessionUser();
  if (!user) return exportDataAsJson();

  const data = await readJson<{
    readings: ReadingRecord[];
    journals: JournalEntry[];
    exportedAt: string;
  }>('/api/user/export', {
    method: 'GET',
    cache: 'no-store',
  });

  return JSON.stringify(data || { readings: [], journals: [], exportedAt: new Date().toISOString() }, null, 2);
}

export async function importDataForSession(jsonString: string): Promise<boolean> {
  const user = await getSessionUser();
  if (!user) return importDataFromJson(jsonString);

  try {
    const data = JSON.parse(jsonString);
    if (!data || !Array.isArray(data.readings)) return false;

    await readJson<{ ok: boolean }>('/api/user/import', {
      method: 'POST',
      body: JSON.stringify({
        readings: data.readings,
        journals: Array.isArray(data.journals) ? data.journals : [],
      }),
    });
    return true;
  } catch (error) {
    console.error('Error importing account data:', error);
    return false;
  }
}
