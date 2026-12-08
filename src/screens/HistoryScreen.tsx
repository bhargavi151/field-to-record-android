import React, { useEffect, useState } from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { getHistory } from '../api';
import type { HistoryItem } from '../api';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { colors, spacing, font } from '../theme';

const badges = {
  sample: { label: 'Sample', tone: 'warning' },
  verified: { label: 'Verified', tone: 'success' },
  unverified: { label: 'Unverified', tone: 'danger' },
} as const;

export default function HistoryScreen() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHistory().then(list => {
      setItems(list);
      setLoading(false);
    });
  }, []);

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={items}
      keyExtractor={item => item.id}
      ListEmptyComponent={
        <Text style={styles.empty}>{loading ? 'Loading...' : 'No notes yet. Record one to get started.'}</Text>
      }
      renderItem={({ item }) => (
        <Card>
          <StatusBadge label={badges[item.status].label} tone={badges[item.status].tone} />
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </Card>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  title: { fontSize: font.title, fontWeight: '700', color: colors.text, marginTop: spacing.sm },
  time: { fontSize: font.body, color: colors.textMuted, marginTop: spacing.xs },
  empty: { textAlign: 'center', color: colors.textMuted, marginTop: spacing.xl, fontSize: font.body },
});