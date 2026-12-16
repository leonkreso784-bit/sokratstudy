import { useEffect } from 'react';
import { router, useLocalSearchParams } from 'expo-router';

import { demoPrefFromParam } from '@/lib/demo';
import { setPref } from '@/lib/prefs';

/** Deep links `sokrat://demo/on` and `sokrat://demo/off` (Maestro, store screenshots, App Review). Sets the pref, opens Danas. */
export default function DemoLink() {
  const { state } = useLocalSearchParams<{ state: string }>();
  useEffect(() => {
    const v = demoPrefFromParam(state);
    if (v) setPref('demo', v);
    router.replace('/');
  }, [state]);
  return null;
}
