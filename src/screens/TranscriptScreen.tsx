import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Alert } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Sound from 'react-native-nitro-sound';
import type { RootStackParamList } from '../types';
import { transcribeAudio, USE_MOCK } from '../api';
import Button from '../components/Button';
import Card from '../components/Card';
import ErrorState from '../components/ErrorState';
import { colors, spacing, font } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Transcript'>;

export default function TranscriptScreen({ navigation, route }: Props) {
  const { audioPath } = route.params;
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    transcribeAudio(audioPath)
      .then(setText)
      .catch(e => setError(e?.message ?? 'Could not reach the backend.'))
      .finally(() => setLoading(false));
  }, [audioPath]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    return () => {
      Sound.stopPlayer().catch(() => {});
      Sound.removePlayBackListener();
      Sound.removePlaybackEndListener();
    };
  }, []);

  const togglePlay = async () => {
    try {
      if (playing) {
        await Sound.stopPlayer();
        Sound.removePlayBackListener();
        Sound.removePlaybackEndListener();
        setPlaying(false);
        return;
      }
      Sound.addPlaybackEndListener(() => setPlaying(false));
      await Sound.startPlayer(audioPath);
      setPlaying(true);
    } catch (e) {
      Alert.alert('Playback failed', String(e));
    }
  };

  const fileName = audioPath.split('/').pop();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Recording saved</Text>
        <Card>
          <Text style={styles.file}>{fileName}</Text>
        </Card>

        <Text style={styles.label}>
          {USE_MOCK ? 'What was heard (sample text for now)' : 'What was heard'}
        </Text>
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : (
          <Card>
            <Text style={styles.body}>{loading ? 'Transcribing...' : text}</Text>
          </Card>
        )}
        <Text style={styles.note}>
          Check the text before generating the note. Fix it if anything was misheard.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={playing ? 'Stop playback' : 'Play recording'}
          variant="outline"
          onPress={togglePlay}
        />
        <View style={{ height: spacing.sm }} />
        <Button
          title="Generate Note"
          onPress={() => navigation.navigate('Note')}
          disabled={loading || !!error}
        />
        <View style={{ height: spacing.sm }} />
        <Button title="Record again" variant="outline" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  label: { fontSize: font.small, color: colors.textMuted, textTransform: 'uppercase', marginBottom: spacing.sm },
  file: { fontSize: font.body, color: colors.text },
  body: { fontSize: font.title, color: colors.text, lineHeight: 28 },
  note: { fontSize: font.small, color: colors.textMuted },
  footer: { padding: spacing.lg, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border },
});