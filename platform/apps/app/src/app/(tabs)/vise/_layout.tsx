import { Stack } from 'expo-router';
import { Platform } from 'react-native';

import { useTheme } from '@/theme/use-theme';

export default function ViseLayout() {
  const { c } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerTintColor: c.primary,
        headerTitle: '',
        headerShadowVisible: false,
        headerStyle: { backgroundColor: c.background },
        headerBackButtonDisplayMode: 'minimal',
        contentStyle: { backgroundColor: c.background },
      }}>
      {/* iOS: native large title over the native list. Android: the Screen draws its own title. */}
      <Stack.Screen
        name="index"
        options={Platform.OS === 'ios' ? { headerShown: true, title: 'Više', headerTitle: 'Više', headerLargeTitle: true } : { headerShown: false }}
      />
    </Stack>
  );
}
