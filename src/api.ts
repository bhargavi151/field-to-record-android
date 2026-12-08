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

// Sample data based on the slide 5 example. Replace with real model output later.
export const MOCK_TRANSCRIPT =
  'Gave two milligrams of Narcan intranasal, then started bag valve mask ventilation.';

export const MOCK_NOTE: ClinicalNote = {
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

export async function transcribeAudio(_audioPath: string): Promise<string>  {
  return MOCK_TRANSCRIPT;
}

export async function extractNote(_transcript: string): Promise<ClinicalNote> {
  return MOCK_NOTE;
}

export type HistoryItem = {
  id: string;
  title: string;
  time: string;
  status: 'sample' | 'verified' | 'unverified';
};

const MOCK_HISTORY: HistoryItem[] = [
  { id: '1', title: 'Naloxone 2 mg IN + BVM ventilation', time: '2026-10-30 21:35', status: 'sample' },
  { id: '2', title: 'Epinephrine 0.3 mg IM', time: '2026-10-30 19:12', status: 'sample' },
];

export async function getHistory(): Promise<HistoryItem[]> {
  return MOCK_HISTORY;
}

// Replace with a real call to Akul's PDF endpoint once the URL is known.
export async function generatePdf(): Promise<{ connected: boolean; message: string }> {
  return {
    connected: false,
    message: 'PDF service is not connected yet. This will call the backend once the endpoint is confirmed.',
  };
}