import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { generatePdf } from '../api';
import Button from '../components/Button';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { colors, spacing, font } from '../theme';

export default function PdfScreen() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);

  const onGenerate = async () => {
    setLoading(true);
    const result = await generatePdf();
    setConnected(result.connected);
    setMessage(result.message);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Card>
        <StatusBadge label={connected ? 'Ready' : 'Not connected'} tone={connected ? 'success' : 'warning'} />
        <Text style={styles.title}>Clinical handover PDF</Text>
        <Text style={styles.body}>
          Creates the handover document from the structured note. The audit chain is checked before the PDF is stamped.
        </Text>
        {message ? <Text style={styles.message}>{message}</Text> : null}
      </Card>

      <View style={styles.footer}>
        {loading ? <ActivityIndicator color={colors.primary} /> : <Button title="Generate PDF" onPress={onGenerate} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  title: { fontSize: font.title, fontWeight: '700', color: colors.text, marginTop: spacing.sm },
  body: { fontSize: font.body, color: colors.textMuted, marginTop: spacing.sm, lineHeight: 22 },
  message: { fontSize: font.body, color: colors.text, marginTop: spacing.md },
  footer: { marginTop: spacing.md },
});