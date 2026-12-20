import { useEffect } from 'react';
import { Appearance, AppState } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';

import { forgetStaleTokenOnFreshInstall, syncNow } from '@/lib/account';
import { updateInstalledCourses } from '@/lib/catalogue';
import { syncReminders, useForegroundSync } from '@/lib/reminders';
import { seedBundled, useStudyVersion } from '@/lib/study';
import { getPref, usePref } from '@/lib/prefs';
import { forcedScheme, normalizeTheme } from '@/theme/scheme';
import { useXica } from '@/lib/xica-store';
import { useTheme } from '@/theme/use-theme';

// Open the database, migrate and seed the bundled public courses once, synchronously, before any tab renders.
// Dev only: defines the M0 background logger task. Release never loads it, so nothing is registered or fetched in the background.
// eslint-disable-next-line @typescript-eslint/no-require-imports
if (__DEV__) require('@/lib/bglog');
// react-native-web (and the static render during a Release export) has no setColorScheme; there the CSS theme does the job.
function setScheme(v: Parameters<typeof Appearance.setColorScheme>[0]) {
  if (typeof Appearance.setColorScheme === 'function') Appearance.setColorScheme(v);
}
seedBundled();
// Force the chosen scheme before the first render so native chrome (status and navigation bars, tab bar, Liquid Glass, headers) never flashes the system look.
setScheme(forcedScheme(normalizeTheme(getPref('theme'))));
forgetStaleTokenOnFreshInstall();

export default function RootLayout() {
  const { c, dark, pref } = useTheme();
  // Appearance.setColorScheme overrides the app's window: iOS overrideUserInterfaceStyle (Liquid Glass follows it),
  // Android AppCompat night mode (navigation bar and native tab bar follow). null hands control back to the phone.
  useEffect(() => {
    setScheme(forcedScheme(pref));
  }, [pref]);
  // The root view colour shows behind the keyboard and during overscroll; Noć is #090909, not the pure black of Tamno.
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(c.background);
  }, [c.background]);
  // Reschedule on start and whenever something the plan depends on changes (a grade, an exam date, a pref, the X-ica
  // summary). The short delay folds a burst of grades into one sync. The permission is never asked here.
  const version = useStudyVersion();
  const prefs = [usePref('reminders.study'), usePref('reminders.studyTime'), usePref('reminders.exam'), usePref('reminders.subsidy')].join('|');
  const meal = useXica()?.summary.hasMealRight;
  useEffect(() => {
    const t = setTimeout(() => void syncReminders(), 1500);
    return () => clearTimeout(t);
  }, [version, prefs, meal]);
  useForegroundSync();
  // Sokrat račun: sync a few seconds after start and after study changes (at most every 10 minutes, see lib/account),
  // and refresh downloaded catalogue courses once per launch. Both are quiet and never block the UI.
  useEffect(() => {
    const t = setTimeout(() => void syncNow(), 5000);
    return () => clearTimeout(t);
  }, [version]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => {
      if (st === 'active') void syncNow();
    });
    return () => sub.remove();
  }, []);
  useEffect(() => {
    const t = setTimeout(() => void updateInstalledCourses(), 8000);
    return () => clearTimeout(t);
  }, []);
  const base = dark ? DarkTheme : DefaultTheme;
  const theme = {
    ...base,
    colors: { ...base.colors, primary: c.primary, background: c.background, card: c.surface, text: c.ink, border: c.hairline },
  };
  return (
    <ThemeProvider value={theme}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.background } }}>
        <Stack.Screen name="(tabs)" />
        {/* The session is full screen with no tab bar (DESIGN.md rule 12). */}
        <Stack.Screen name="session/[courseId]" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
      </Stack>
    </ThemeProvider>
  );
}
