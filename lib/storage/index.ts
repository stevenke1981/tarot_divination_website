import { ReadingRecord, JournalEntry } from '../tarot/types';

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
