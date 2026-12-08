import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HistoryItem } from './api';

const KEY = 'notes-history';

export async function loadHistory(): Promise<HistoryItem[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveHistoryItem(item: HistoryItem): Promise<void> {
  try {
    const list = await loadHistory();
    await AsyncStorage.setItem(KEY, JSON.stringify([item, ...list]));
  } catch {
    // saving history should never crash the app
  }
}