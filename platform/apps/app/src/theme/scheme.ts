// Pure theme helpers: no React Native imports, so node --test can run them (scripts/scheme.test.mjs).
import { tokens } from './tokens.ts';

export type ThemePref = 'sustav' | 'svjetlo' | 'tamno' | 'noc';
export type Scheme = 'light' | 'dark';

export const THEME_PREFS: readonly ThemePref[] = ['sustav', 'svjetlo', 'tamno', 'noc'];

export interface Palette {
  primary: string;
  primaryFill: string;
  primaryPressed: string;
  onPrimary: string;
  background: string;
  surface: string;
  /** A row or card one step above the surface. Noć only; elsewhere the surface. */
  raised: string;
  /** Fields and pressed states. Noć only; elsewhere the existing quiet fill. */
  field: string;
  ink: string;
  secondary: string;
  /** The quietest text. Noć only; elsewhere the secondary. */
  tertiary: string;
  hairline: string;
  /** 1px card edge. White at 5% in Noć, transparent elsewhere (those looks draw no card edge). */
  edge: string;
  urgent: string;
  stale: string;
  sample: string;
}

/** Noć values from DESIGN.md (`-noc` tokens). Tint, fill and urgent stay the dark ones. */
export const NOC = {
  background: '#090909',
  surface: '#111112',
  raised: '#1a1a1c',
  field: '#242427',
  ink: '#f2f2f3',
  secondary: '#a8a8ad',
  tertiary: '#828289',
  hairline: '#2a2a2c',
  edge: 'rgba(255,255,255,0.05)',
} as const;

export function normalizeTheme(raw: string): ThemePref {
  return (THEME_PREFS as readonly string[]).includes(raw) ? (raw as ThemePref) : 'sustav';
}

/** Sustav follows the phone, Svjetlo forces light, Tamno and Noć force dark. */
export function resolveScheme(pref: ThemePref, system: Scheme | null | undefined): Scheme {
  if (pref === 'svjetlo') return 'light';
  if (pref === 'tamno' || pref === 'noc') return 'dark';
  return system === 'dark' ? 'dark' : 'light';
}

/** What to hand to Appearance.setColorScheme: 'auto' removes the override and follows the phone. */
export function forcedScheme(pref: ThemePref): Scheme | 'auto' {
  return pref === 'sustav' ? 'auto' : resolveScheme(pref, null);
}

export function paletteFor(scheme: Scheme, pref: ThemePref): Palette {
  if (scheme === 'light') {
    const l = tokens.light;
    return { ...l, raised: l.surface, field: l.background, tertiary: l.secondary, edge: 'transparent' };
  }
  const d = tokens.dark;
  if (pref === 'noc') return { ...d, ...NOC };
  return { ...d, raised: d.surface, field: d.hairline, tertiary: d.secondary, edge: 'transparent' };
}

// WCAG 2.x contrast, used by the tests and available for checks.
const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
}
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
