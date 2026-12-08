import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { extractNote, USE_MOCK } from '../api';
import type { ClinicalNote } from '../api';
import Button from '../components/Button';
import Card from '../components/Card';
import ErrorState from '../components/ErrorState';
import StatusBadge from '../components/StatusBadge';
import { colors, spacing, font } from '../theme';
import { saveHistoryItem } from '../storage';

type Props = NativeStackScreenProps<RootStackParamList, 'Note'>;

const summarize = (n: ClinicalNote) =>
  n.entry
    .map(e =>
      e.resource === 'MedicationAdministration'
        ? `${e.drug} ${e.dosage.value} ${e.dosage.unit} ${e.dosage.route}`
        : e.name,
    )
    .join(' + ');

export default function NoteScreen({ navigation }: Props) {
  const [note, setNote] = useState<ClinicalNote | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setNote(null);
    setError(null);
        extractNote('')
        .then(n => {
            setNote(n);
        saveHistoryItem({
            id: Date.now().toString(),
            title: summarize(n),
            time: new Date().toLocaleString(),
            status: USE_MOCK ? 'sample' : 'unverified',
            });
        })
      .catch(e => setError(e?.message ?? 'Could not reach the backend.'));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (error) {
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <ErrorState message={error} onRetry={load} />
        </ScrollView>
      </View>
    );
  }

  if (!note) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Generating note...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>
          {USE_MOCK ? 'Sample note (not from your recording yet)' : 'Extracted from the recording'}
        </Text>

        {note.entry.map((e, i) => (
          <Card key={i}>
            {e.resource === 'MedicationAdministration' ? (
              <>
                <StatusBadge label="Medication" tone="warning" />
                <Text style={styles.title}>{e.drug}</Text>
                <Text style={styles.line}>
                  Dose: {e.dosage.value} {e.dosage.unit} ({e.dosage.route})
                </Text>
                <Text style={styles.muted}>Time: {e.effectiveTime}</Text>
              </>
            ) : (
              <>
                <StatusBadge label="Procedure" tone="success" />
                <Text style={styles.title}>{e.name}</Text>
                <Text style={styles.muted}>Time: {e.performedTime}</Text>
              </>
            )}
          </Card>
        ))}

        <Card>
          <StatusBadge label={USE_MOCK ? 'Audit chain: sample' : 'Audit chain'} tone="warning" />
          <Text style={styles.hashLabel}>Audit hash</Text>
          <Text style={styles.hash}>{note.auditHash}</Text>
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <Button title="View PDF" variant="outline" onPress={() => navigation.navigate('Pdf')} />
        <View style={{ height: spacing.sm }} />
        <Button title="Done" onPress={() => navigation.popToTop()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  content: { padding: spacing.lg },
  label: { fontSize: font.small, color: colors.textMuted, textTransform: 'uppercase', marginBottom: spacing.sm },
  title: { fontSize: font.title, fontWeight: '700', color: colors.text, marginTop: spacing.sm, marginBottom: spacing.xs },
  line: { fontSize: font.body, color: colors.text, marginBottom: spacing.xs },
  muted: { fontSize: font.body, color: colors.textMuted },
  hashLabel: { fontSize: font.small, color: colors.textMuted, marginTop: spacing.sm },
  hash: { fontSize: font.body, color: colors.text, marginTop: spacing.xs },
  footer: { padding: spacing.lg, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border },
});