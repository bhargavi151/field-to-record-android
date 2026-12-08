import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Record'>;

const formatTime = (total: number) => {
  const m = Math.floor(total / 60).toString().padStart(2, '0');
  const s = (total % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

export default function RecordScreen({ navigation }: Props) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!recording) {
      return;
    }
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [recording]);

  const toggle = () => {
    if (recording) {
      setRecording(false);
      navigation.navigate('Transcript');
    } else {
      setSeconds(0);
      setRecording(true);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.status}>
        {recording ? 'Recording...' : 'Tap to start recording'}
      </Text>
      <Text style={styles.timer}>{formatTime(seconds)}</Text>
      <TouchableOpacity
        style={[styles.mic, recording && styles.micActive]}
        onPress={toggle}>
        <Text style={styles.micText}>{recording ? 'Stop' : 'Record'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  status: { fontSize: 18, color: '#555', marginBottom: 12 },
  timer: { fontSize: 56, fontWeight: 'bold', color: '#111', marginBottom: 40 },
  mic: { width: 140, height: 140, borderRadius: 70, backgroundColor: '#1e88e5', alignItems: 'center', justifyContent: 'center' },
  micActive: { backgroundColor: '#e53935' },
  micText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
});