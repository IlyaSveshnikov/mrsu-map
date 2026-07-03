import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="map"
          options={{
            title: 'План корпуса',
            headerBackVisible: false,
          }}
        />
        <Stack.Screen
          name="corps"
          options={{
            title: 'Корпуса'
          }}
        />
        <Stack.Screen
          name="legends"
          options={{
            title: 'Обозначения',
          }}
        />
        <Stack.Screen
          name="navigation_page"
          options={{
            title: 'Навигация',
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
