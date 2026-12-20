import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Card, Meta, Screen, useUi } from '@/components/ui';
import { PRIVACY, forScreen } from '@/content/privacy';
import { contactEmail } from '@/lib/contact';
import { useTheme } from '@/theme/use-theme';

/** The privacy policy, from the same data as docs/legal. Text scales with the system font size. */
export default function Privatnost() {
  const ui = useUi();
  const { c, space } = useTheme();
  const [lang, setLang] = useState<'hr' | 'en'>('hr');
  const policy = PRIVACY[lang];
  const sections = forScreen(policy, contactEmail());
  return (
    <Screen underHeader title={policy.title} subtitle={`${policy.updatedLabel}: ${policy.updated}`} testID="screen-privatnost">
      <Pressable
        testID="privatnost-jezik"
        accessibilityRole="button"
        onPress={() => setLang(lang === 'hr' ? 'en' : 'hr')}
        style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
        <Text style={[ui.headline, { color: c.primary }]}>{lang === 'hr' ? 'English' : 'Hrvatski'}</Text>
      </Pressable>
      <Text style={ui.body}>{policy.intro}</Text>
      {sections.map((s) => (
        <Card key={s.h}>
          <Text style={ui.headline} accessibilityRole="header">{s.h}</Text>
          {s.blocks.map((b, i) =>
            'ul' in b ? (
              <View key={i} style={{ gap: space.xxs }}>
                {b.ul.map((item) => (
                  <View key={item} style={{ flexDirection: 'row', gap: space.xs }}>
                    <Text style={ui.body}>•</Text>
                    <Text style={[ui.body, { flex: 1 }]}>{item}</Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text key={i} style={ui.body}>{b.p}</Text>
            ),
          )}
        </Card>
      ))}
      <Meta>Sokrat Study</Meta>
    </Screen>
  );
}
