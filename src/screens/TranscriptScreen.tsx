import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { transcribeAudio } from '../api';

type Props = NativeStackScreenProps<RootStackParamList, 'Transcript'>;

export default function TranscriptScreen({ navigation }: Props) {
  const [text, setText] = useState('Loading...');

  useEffect(() => {
    transcribeAudio().then(setText);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Transcript</Text>
      <View style={styles.card}>
        <Text style={styles.body}>{text}</Text>
      </View>
      <Button title="Generate Note" onPress={() => navigation.navigate('Note')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 14, color: '#777', marginBottom: 8 },
  card: { backgroundColor: '#f2f4f7', borderRadius: 12, padding: 16, marginBottom: 20 },
  body: { fontSize: 18, color: '#111', lineHeight: 26 },
});