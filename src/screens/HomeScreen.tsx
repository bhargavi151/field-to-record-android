import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { checkBackend, USE_MOCK } from '../api';
import Button from '../components/Button';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { colors, spacing, font } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [online, setOnline] = useState<boolean | null>(null);

  useFocusEffect(
    useCallback(() => {
      setOnline(null);
      checkBackend().then(setOnline);
    }, []),
  );

  let label = 'Checking connection...';
  let tone: 'success' | 'danger' | 'warning' = 'warning';
  if (USE_MOCK) {
    label = 'Sample mode (no backend)';
  } else if (online === true) {
    label = 'Backend connected';
    tone = 'success';
  } else if (online === false) {
    label = 'Backend not reachable';
    tone = 'danger';
  }

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.title}>Field to Record</Text>
        <Text style={styles.subtitle}>Offline clinical note generator</Text>
      </View>

      <Card>
        <Text style={styles.cardLabel}>Status</Text>
        <StatusBadge label={label} tone={tone} />
      </Card>

      <View style={styles.actions}>
        <Button title="New encounter" onPress={() => navigation.navigate('Record')} />
        <View style={{ height: spacing.sm }} />
        <Button title="History" variant="outline" onPress={() => navigation.navigate('History')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  top: { flex: 1, justifyContent: 'center' },
  title: { fontSize: font.heading, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: font.body, color: colors.textMuted, marginTop: spacing.xs },
  cardLabel: { fontSize: font.small, color: colors.textMuted, textTransform: 'uppercase', marginBottom: spacing.sm },
  actions: { paddingBottom: spacing.xl, marginTop: spacing.md },
});