import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { RootStackParamList } from './src/types';
import RecordScreen from './src/screens/RecordScreen';
import TranscriptScreen from './src/screens/TranscriptScreen';
import NoteScreen from './src/screens/NoteScreen';
import PdfScreen from './src/screens/PdfScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Record"
          screenOptions={{
            headerStyle: { backgroundColor: colors.surface },
            headerTitleStyle: { color: colors.text, fontWeight: '700' },
            headerTintColor: colors.primary,
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.background },
          }}>
          <Stack.Screen
            name="Record"
            component={RecordScreen}
            options={({ navigation }) => ({
              title: 'Field to Record',
              headerRight: () => (
                <TouchableOpacity onPress={() => navigation.navigate('History')}>
                  <Text style={{ color: colors.primary, fontWeight: '600', fontSize: 16 }}>History</Text>
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen name="Transcript" component={TranscriptScreen} options={{ title: 'Transcript' }} />
          <Stack.Screen name="Note" component={NoteScreen} options={{ title: 'Structured Note' }} />
          <Stack.Screen name="Pdf" component={PdfScreen} options={{ title: 'PDF' }} />
          <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'History' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}