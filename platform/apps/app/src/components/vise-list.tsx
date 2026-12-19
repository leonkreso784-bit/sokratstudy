import { router, type Href } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Screen, useUi } from '@/components/ui';
import { usePref } from '@/lib/prefs';
import { useTheme } from '@/theme/use-theme';

import { viseRows } from './vise-rows';

// Android and web: inset grouped look drawn with RN views. iOS uses vise-list.ios.tsx (native list).
export default function ViseList() {
  const { c, radius, space, noc } = useTheme();
  const ui = useUi();
  const demo = usePref('demo') === '1'; // rows change with demo mode
  const invited = usePref('beta.ok') === '1'; // and when an invite is accepted
  return (
    <Screen title="Više" testID="screen-vise">
      <View style={{ backgroundColor: c.surface, borderRadius: radius.card, overflow: 'hidden', ...(noc ? { borderWidth: 1, borderColor: c.edge } : null) }}>
        {viseRows(invited, demo).map((r, i) => (
          <Pressable
            key={r.href}
            testID={r.testID}
            accessibilityRole="button"
            onPress={() => router.push(r.href as Href)}
            style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.md, borderTopWidth: i === 0 ? 0 : 1, borderTopColor: c.hairline }}>
            <SymbolView name={{ ios: r.sf, android: r.md, web: r.md }} size={22} tintColor={c.primary} />
            <Text style={[ui.body, { flex: 1 }]}>{r.label}</Text>
            <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={16} tintColor={c.secondary} />
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
