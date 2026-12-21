import { Pressable, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Screen, SectionLabel, useUi } from '@/components/ui';
import { setPref, usePref } from '@/lib/prefs';
import { NOC, normalizeTheme, paletteFor, resolveScheme, type ThemePref } from '@/theme/scheme';
import { useTheme } from '@/theme/use-theme';

const OPTIONS: { value: ThemePref; label: string; hint: string }[] = [
  { value: 'sustav', label: 'Sustav', hint: 'Prati mobitel' },
  { value: 'svjetlo', label: 'Svjetlo', hint: 'Uvijek svijetlo' },
  { value: 'tamno', label: 'Tamno', hint: 'Uvijek tamno' },
  { value: 'noc', label: 'Noć', hint: 'Gotovo crna, mirna' },
];

export default function Izgled() {
  const { c, radius, space, type, noc, scheme: current } = useTheme();
  const ui = useUi();
  const chosen = normalizeTheme(usePref('theme'));
  // The preview shows the chosen look; Sustav previews what the phone shows now.
  const pc = paletteFor(chosen === 'sustav' ? current : resolveScheme(chosen, null), chosen);
  const edge = chosen === 'noc' ? { borderWidth: 1, borderColor: NOC.edge } : null;
  return (
    <Screen underHeader title="Izgled" subtitle="Odaberi kako Sokrat Study izgleda" testID="screen-izgled">
      <View accessibilityRole="radiogroup" style={{ backgroundColor: c.surface, borderRadius: radius.card, overflow: 'hidden', ...(noc ? { borderWidth: 1, borderColor: c.edge } : null) }}>
        {OPTIONS.map((o, i) => (
          <Pressable
            key={o.value}
            testID={`izgled-${o.value}`}
            accessibilityRole="radio"
            accessibilityLabel={`${o.label}, ${o.hint}`}
            accessibilityState={{ selected: chosen === o.value }}
            onPress={() => setPref('theme', o.value)}
            style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.md, paddingVertical: space.xs, borderTopWidth: i === 0 ? 0 : 1, borderTopColor: c.hairline }}>
            <View style={{ flex: 1 }}>
              <Text style={ui.body}>{o.label}</Text>
              <Text style={{ fontSize: type.footnote.size, color: c.secondary }}>{o.hint}</Text>
            </View>
            {chosen === o.value ? <SymbolView name={{ ios: 'checkmark', android: 'check', web: 'check' }} size={18} tintColor={c.primary} /> : null}
          </Pressable>
        ))}
      </View>

      <SectionLabel>Pregled</SectionLabel>
      <View testID="izgled-preview" style={[{ backgroundColor: pc.background, borderRadius: radius.card, padding: space.sm }]}>
        <View style={[{ backgroundColor: pc.surface, borderRadius: radius.field, padding: space.md, gap: space.xs }, edge]}>
          <Text style={{ fontSize: type.headline.size, fontWeight: type.headline.weight, color: pc.ink }}>Sokrat Study</Text>
          <Text style={{ fontSize: type.footnote.size, color: pc.secondary }}>Sutra u 9:00, Anatomija</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.xxs }}>
            <View style={{ minHeight: 44, borderRadius: radius.full, paddingHorizontal: space.lg, justifyContent: 'center', backgroundColor: pc.primaryFill }}>
              <Text style={{ fontSize: type.headline.size, fontWeight: type.headline.weight, color: pc.onPrimary }}>Nastavi</Text>
            </View>
            <Text style={{ fontSize: type.caption2.size, fontWeight: type.caption2.weight, letterSpacing: 0.6, color: pc.sample, borderColor: pc.sample, borderWidth: 1, borderRadius: radius.full, paddingHorizontal: space.xs, paddingVertical: space.xxs, overflow: 'hidden' }}>
              PRIMJER
            </Text>
          </View>
        </View>
      </View>
    </Screen>
  );
}
