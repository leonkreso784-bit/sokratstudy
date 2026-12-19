import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { FACULTIES } from '@sokrat/connectors';

import { Screen, useUi } from '@/components/ui';
import { setPref, usePref } from '@/lib/prefs';
import { useTheme } from '@/theme/use-theme';

const NONE = { code: '', name: 'Ništa od navedenog' };

export default function Fakultet() {
  const { c, radius, space } = useTheme();
  const ui = useUi();
  const chosen = usePref('faculty');
  const rows = [...FACULTIES, NONE];
  return (
    <Screen underHeader title="Tvoj fakultet" subtitle="Njegove obavijesti dolaze uz opće" testID="screen-fakultet">
      <View style={{ backgroundColor: c.surface, borderRadius: radius.card, overflow: 'hidden' }}>
        {rows.map((f, i) => (
          <Pressable
            key={f.code || 'none'}
            testID={`fakultet-${f.code || 'none'}`}
            accessibilityRole="radio"
            accessibilityState={{ selected: chosen === f.code }}
            onPress={() => {
              setPref('faculty', f.code);
              if (!f.code) setPref('faculty.dismissed', '1'); // "none" is an answer: no more nudge on Danas
              router.back();
            }}
            style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.md, borderTopWidth: i === 0 ? 0 : 1, borderTopColor: c.hairline }}>
            <Text style={[ui.body, { flex: 1 }]}>{f.name}</Text>
            {chosen === f.code ? <SymbolView name={{ ios: 'checkmark', android: 'check', web: 'check' }} size={18} tintColor={c.primary} /> : null}
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
