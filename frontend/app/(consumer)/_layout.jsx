import { Stack } from 'expo-router';

export default function ConsumerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="call" />
    </Stack>
  );
}
