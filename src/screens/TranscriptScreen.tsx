import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Transcript'>;

export default function TranscriptScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transcript Screen</Text>
      <Button title="Go to Note" onPress={() => navigation.navigate('Note')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, marginBottom: 16 },
});