import { useColorScheme } from 'react-native';

import { usePref } from '@/lib/prefs';
import { normalizeTheme, paletteFor, resolveScheme, type Palette } from '@/theme/scheme';
import { tokens } from '@/theme/tokens';

export type { Palette };

/**
 * The pref goes through usePref (a hook), never getPref: the React Compiler memoizes plain function reads forever.
 * `dark` is true for Tamno and Noć; `noc` marks the Noć look (card edges, tone-based depth).
 */
export function useTheme() {
  const pref = normalizeTheme(usePref('theme'));
  const scheme = resolveScheme(pref, useColorScheme());
  return { c: paletteFor(scheme, pref), space: tokens.space, radius: tokens.radius, type: tokens.type, dark: scheme === 'dark', noc: pref === 'noc', scheme, pref };
}
