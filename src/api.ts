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

export async function transcribeAudio(): Promise<string> {
  return MOCK_TRANSCRIPT;
}

export async function extractNote(_transcript: string): Promise<ClinicalNote> {
  return MOCK_NOTE;
}