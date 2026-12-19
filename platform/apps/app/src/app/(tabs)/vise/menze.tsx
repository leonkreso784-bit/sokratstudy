import { ActivityIndicator, RefreshControl, ScrollView, Text } from 'react-native';

import { MenuCard } from '@/components/menu-card';
import { Meta, s, SectionLabel, useUi } from '@/components/ui';
import { useMenus } from '@/lib/menus';
import { longDateHr } from '@/lib/today';
import { useTheme } from '@/theme/use-theme';

export default function Menze() {
  const { items, loading, refresh } = useMenus();
  const { c, space } = useTheme();
  const ui = useUi();
  return (
    <ScrollView
      testID="screen-menze"
      style={{ backgroundColor: c.background }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={s.screen}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void refresh(true)} tintColor={c.primary} />}>
      <Text style={ui.largeTitle} accessibilityRole="header">Menze</Text>
      <Text style={ui.subhead}>{longDateHr()}</Text>
      <SectionLabel>SC Rijeka · 7 lokacija</SectionLabel>
      {!items ? <ActivityIndicator color={c.primary} /> : items.map((m) => <MenuCard key={m.id} m={m} />)}
      <Meta style={{ marginTop: space.md }}>Cijene i radno vrijeme: nepoznato (izvor ih ne objavljuje).</Meta>
    </ScrollView>
  );
}
