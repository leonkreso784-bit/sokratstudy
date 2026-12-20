import { Stack } from 'expo-router';

import { useTheme } from '@/theme/use-theme';

export default function UciLayout() {
  const { c } = useTheme();
  // Pages below the list get the native header for its back button; they draw their own large title.
  const page = { headerShown: true, title: '', headerShadowVisible: false, headerBackButtonDisplayMode: 'minimal', headerTintColor: c.primary, headerStyle: { backgroundColor: c.background } } as const;
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.background } }}>
      <Stack.Screen name="[courseId]" options={page} />
      <Stack.Screen name="import" options={page} />
      <Stack.Screen name="katalog" options={page} />
      <Stack.Screen name="note/[courseId]/[category]" options={page} />
      <Stack.Screen name="exam/[courseId]" options={{ presentation: 'formSheet', sheetAllowedDetents: [0.45, 0.7], sheetGrabberVisible: true, contentStyle: { backgroundColor: c.background } }} />
    </Stack>
  );
}
