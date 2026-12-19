import type { ReactElement, ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View, type RefreshControlProps, type TextProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { tokens } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

const tabular = ['tabular-nums' as const];

/** Themed text styles. Colours come from the active palette, so call this inside a component. */
export function useUi() {
  const { c, type } = useTheme();
  return {
    largeTitle: { fontSize: type.largeTitle.size, fontWeight: type.largeTitle.weight, color: c.ink, marginTop: tokens.space.xs },
    subhead: { fontSize: type.subheadline.size, color: c.secondary, marginBottom: tokens.space.xs },
    headline: { fontSize: type.headline.size, fontWeight: type.headline.weight, color: c.ink },
    body: { fontSize: type.body.size, color: c.ink },
    bodySecondary: { fontSize: type.subheadline.size, color: c.secondary },
    figure: { fontSize: 48, fontWeight: type.largeTitle.weight, fontVariant: tabular, color: c.ink },
  } as const;
}

export function Screen({ title, subtitle, children, testID, underHeader, refreshControl }: { title: string; subtitle?: string; children: ReactNode; testID?: string; underHeader?: boolean; refreshControl?: ReactElement<RefreshControlProps> }) {
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const ui = useUi();
  // iOS adjusts for the status bar itself; Android needs the top inset by hand.
  const top = Platform.OS === 'android' && !underHeader ? { paddingTop: insets.top + tokens.space.xs } : null;
  return (
    <ScrollView testID={testID} refreshControl={refreshControl} style={{ backgroundColor: c.background }} contentInsetAdjustmentBehavior="automatic" contentContainerStyle={[s.screen, top]}>
      <Text style={ui.largeTitle} accessibilityRole="header">{title}</Text>
      {subtitle ? <Text style={ui.subhead}>{subtitle}</Text> : null}
      {children}
    </ScrollView>
  );
}

export const SectionLabel = ({ children }: { children: ReactNode }) => {
  const { c, type } = useTheme();
  return (
    <Text style={[s.section, { fontSize: type.footnote.size, color: c.secondary }]}>{children}</Text>
  );
};
export const Meta = (p: TextProps) => {
  const { c, type } = useTheme();
  return <Text {...p} style={[s.meta, { fontSize: type.footnote.size, color: c.secondary }, p.style]} />;
};
export const Card = ({ children, testID }: { children: ReactNode; testID?: string }) => {
  const { c, noc } = useTheme();
  // Noć: no visible border, only a 1px edge at white 5%.
  return <View testID={testID} style={[s.card, { backgroundColor: c.surface }, noc ? { borderWidth: 1, borderColor: c.edge } : null]}>{children}</View>;
};

/** Urgent is the only filled badge. Stale is a secondary line with an icon, sample an outlined PRIMJER capsule. */
export const Badge = ({ label, kind }: { label: string; kind: 'sample' | 'stale' | 'urgent' }) => {
  const { c, type } = useTheme();
  if (kind === 'urgent') {
    return <Text style={[s.badge, { fontSize: type.caption2.size, fontWeight: type.caption2.weight, backgroundColor: c.urgent, color: c.background }]}>{label}</Text>;
  }
  if (kind === 'sample') {
    return (
      <Text style={[s.badge, s.capsule, { fontSize: type.caption2.size, fontWeight: type.caption2.weight, color: c.sample, borderColor: c.sample }]}>
        {label}
      </Text>
    );
  }
  return (
    <View style={s.staleRow}>
      <SymbolView name={{ ios: 'clock', android: 'schedule', web: 'schedule' }} size={type.footnote.size} tintColor={c.stale} />
      <Text style={{ fontSize: type.footnote.size, color: c.stale }}>{label}</Text>
    </View>
  );
};

export const s = StyleSheet.create({
  screen: { paddingHorizontal: tokens.space.md, paddingBottom: 120, gap: tokens.space.xs },
  section: { fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase', marginTop: tokens.space.lg, marginHorizontal: tokens.space.md },
  meta: { fontVariant: tabular, marginTop: tokens.space.xxs },
  card: { borderRadius: tokens.radius.card, padding: tokens.space.md, gap: tokens.space.xxs },
  badge: { alignSelf: 'flex-start', overflow: 'hidden', borderRadius: tokens.radius.full, paddingHorizontal: tokens.space.xs, paddingVertical: tokens.space.xxs },
  capsule: { borderWidth: StyleSheet.hairlineWidth * 2, letterSpacing: 0.6 },
  staleRow: { flexDirection: 'row', alignItems: 'center', gap: tokens.space.xxs },
});
