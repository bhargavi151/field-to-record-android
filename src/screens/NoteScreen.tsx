import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { extractNote } from '../api';
import type { ClinicalNote } from '../api';

export default function NoteScreen() {
  const [note, setNote] = useState<ClinicalNote | null>(null);

  useEffect(() => {
    extractNote('').then(setNote);
  }, []);

  if (!note) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {note.entry.map((e, i) => (
        <View key={i} style={styles.card}>
          {e.resource === 'MedicationAdministration' ? (
            <>
              <Text style={styles.type}>Medication</Text>
              <Text style={styles.title}>{e.drug}</Text>
              <Text style={styles.line}>
                Dose: {e.dosage.value} {e.dosage.unit} ({e.dosage.route})
              </Text>
              <Text style={styles.line}>Time: {e.effectiveTime}</Text>
            </>
          ) : (
            <>
              <Text style={styles.type}>Procedure</Text>
              <Text style={styles.title}>{e.name}</Text>
              <Text style={styles.line}>Time: {e.performedTime}</Text>
            </>
          )}
        </View>
      ))}
      <View style={styles.audit}>
        <Text style={styles.type}>Audit hash</Text>
        <Text style={styles.hash}>{note.auditHash}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: '#f2f4f7', borderRadius: 12, padding: 16, marginBottom: 12 },
  type: { fontSize: 12, color: '#777', textTransform: 'uppercase', marginBottom: 4 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#111', marginBottom: 6 },
  line: { fontSize: 16, color: '#333', marginTop: 2 },
  audit: { padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#ddd', marginBottom: 24 },
  hash: { fontSize: 14, color: '#333' },
});