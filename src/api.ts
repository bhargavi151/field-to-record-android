import { loadHistory } from './storage';
export type NoteEntry =
  | {
      resource: 'MedicationAdministration';
      drug: string;
      dosage: { value: number; unit: string; route: string };
      effectiveTime: string;
    }
  | { resource: 'Procedure'; name: string; performedTime: string };

export type ClinicalNote = {
  resourceType: string;
  auditHash: string;
  entry: NoteEntry[];
};

export type HistoryItem = {
  id: string;
  title: string;
  time: string;
  status: 'sample' | 'verified' | 'unverified';
};

// ---------- SETTINGS: change these once the team confirms ----------
export const USE_MOCK = true; // true = sample data, false = real backend
export const BASE_URL = 'http://localhost:8000'; // with USB: adb reverse tcp:8000 tcp:8000
// -------------------------------------------------------------------

const MOCK_TRANSCRIPT =
  'Gave two milligrams of Narcan intranasal, then started bag valve mask ventilation.';

const MOCK_NOTE: ClinicalNote = {
  resourceType: 'Bundle',
  auditHash: '8f9d2a7c4b1e...39a1',
  entry: [
    {
      resource: 'MedicationAdministration',
      drug: 'Naloxone',
      dosage: { value: 2.0, unit: 'mg', route: 'IN' },
      effectiveTime: '2026-10-30T21:33:00Z',
    },
    {
      resource: 'Procedure',
      name: 'Bag-Valve-Mask Ventilation',
      performedTime: '2026-10-30T21:35:00Z',
    },
  ],
};

const MOCK_HISTORY: HistoryItem[] = [
  { id: '1', title: 'Naloxone 2 mg IN + BVM ventilation', time: '2026-10-30 21:35', status: 'sample' },
  { id: '2', title: 'Epinephrine 0.3 mg IM', time: '2026-10-30 19:12', status: 'sample' },
];

// PLACEHOLDER endpoints below: replace the paths and field names
// with whatever Harsha, Guna and Akul confirm.

export async function transcribeAudio(audioPath: string): Promise<string> {
  if (USE_MOCK) {
    return MOCK_TRANSCRIPT;
  }
  const form = new FormData();
  form.append('file', {
    uri: audioPath.startsWith('file://') ? audioPath : `file://${audioPath}`,
    name: 'recording.mp4',
    type: 'audio/mp4',
  } as any);
  const res = await fetch(`${BASE_URL}/api/transcribe`, { method: 'POST', body: form });
  if (!res.ok) {
    throw new Error(`Transcription failed (${res.status})`);
  }
  const data = await res.json();
  return data.text;
}

export async function extractNote(transcript: string): Promise<ClinicalNote> {
  if (USE_MOCK) {
    return MOCK_NOTE;
  }
  const res = await fetch(`${BASE_URL}/api/extract`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ transcript }),
  });
  if (!res.ok) {
    throw new Error(`Note extraction failed (${res.status})`);
  }
  return res.json();
}

export async function getHistory(): Promise<HistoryItem[]> {
  const saved = await loadHistory();
  return USE_MOCK ? [...saved, ...MOCK_HISTORY] : saved;
}

export async function generatePdf(): Promise<{ connected: boolean; message: string }> {
  if (USE_MOCK) {
    return {
      connected: false,
      message: 'PDF service is not connected yet. This will call the backend once the endpoint is confirmed.',
    };
  }
  return { connected: false, message: 'PDF endpoint not set up yet.' };
}