import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Sound from 'react-native-nitro-sound';
import type { RootStackParamList } from '../types';
import StatusBadge from '../components/StatusBadge';
import { colors, spacing, font } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Record'>;

const formatTime = (total: number) => {
  const m = Math.floor(total / 60).toString().padStart(2, '0');
  const s = (total % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

const requestMic = async () => {
  if (Platform.OS !== 'android') {
    return true;
  }
  const result = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    {
      title: 'Microphone permission',
      message: 'Field to Record needs the microphone to record the dictation.',
      buttonPositive: 'Allow',
      buttonNegative: 'Deny',
    },
  );
  return result === PermissionsAndroid.RESULTS.GRANTED;
};

export default function RecordScreen({ navigation }: Props) {
  const [recording, setRecording] = useState(false);
  const [busy, setBusy] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!recording) {
      return;
    }
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [recording]);

  const start = async () => {
    setBusy(true);
    try {
      const allowed = await requestMic();
      if (!allowed) {
        Alert.alert('Microphone needed', 'Allow the microphone to record.');
        return;
      }
      await Sound.startRecorder(undefined, {
        AudioSamplingRate: 16000,
        AudioChannels: 1,
      });
      setSeconds(0);
      setRecording(true);
    } catch (e) {
      Alert.alert('Could not start recording', String(e));
    } finally {
      setBusy(false);
    }
  };

  const stop = async () => {
    setBusy(true);
    try {
      const path = await Sound.stopRecorder();
      setRecording(false);
      setSeconds(0);
      navigation.navigate('Transcript', { audioPath: path });
    } catch (e) {
      setRecording(false);
      Alert.alert('Could not stop recording', String(e));
    } finally {
      setBusy(false);
    }
  };

  const toggle = () => {
    if (busy) {
      return;
    }
    if (recording) {
      stop();
    } else {
      start();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View>
          <StatusBadge
            label={recording ? 'Recording' : 'Ready'}
            tone={recording ? 'danger' : 'success'}
          />
        </View>
        <Text style={styles.timer}>{formatTime(seconds)}</Text>
        <Text style={styles.hint}>
          {recording
            ? 'Speak clearly. Tap Stop when you are done.'
            : 'Tap Record and describe the drug, dose, route and time.'}
        </Text>
      </View>

      <View style={styles.bottom}>
        <View style={[styles.ring, recording && styles.ringActive]}>
          <TouchableOpacity
            style={[styles.mic, recording && styles.micActive, busy && styles.micBusy]}
            onPress={toggle}
            activeOpacity={0.85}>
            <Text style={styles.micText}>{recording ? 'Stop' : 'Record'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  top: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  timer: { fontSize: 64, fontWeight: '700', color: colors.text, marginVertical: spacing.md },
  hint: { fontSize: font.body, color: colors.textMuted, textAlign: 'center', paddingHorizontal: spacing.lg },
  bottom: { alignItems: 'center', paddingBottom: spacing.xl },
  ring: {
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: '#DCE7FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringActive: { backgroundColor: colors.dangerBg },
  mic: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micActive: { backgroundColor: colors.danger },
  micBusy: { opacity: 0.6 },
  micText: { color: '#fff', fontSize: font.title, fontWeight: '700' },
});