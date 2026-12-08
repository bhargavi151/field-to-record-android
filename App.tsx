import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { RootStackParamList } from './src/types';
import RecordScreen from './src/screens/RecordScreen';
import TranscriptScreen from './src/screens/TranscriptScreen';
import NoteScreen from './src/screens/NoteScreen';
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
          <Stack.Screen name="Record" component={RecordScreen} options={{ title: 'Field to Record' }} />
          <Stack.Screen name="Transcript" component={TranscriptScreen} options={{ title: 'Transcript' }} />
          <Stack.Screen name="Note" component={NoteScreen} options={{ title: 'Structured Note' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}