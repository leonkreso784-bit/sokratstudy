import { Pressable, Text, View } from 'react-native';
import { router, type Href } from 'expo-router';

import { formatAge } from '@sokrat/core';

import { Card, Meta, useUi } from '@/components/ui';
import { eur, type XicaState } from '@/lib/xica-store';
import { useTheme } from '@/theme/use-theme';

function Line({ label, value }: { label: string; value: string }) {
  const ui = useUi();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
      <Text style={ui.bodySecondary}>{label}</Text>
      <Text style={ui.body}>{value}</Text>
    </View>
  );
}

/** Balance, spent today and daily subsidy from the last ISSP summary, with source and age. */
export function XicaCard({ xica, now }: { xica: XicaState | null; now: Date }) {
  const ui = useUi();
  const { c, type } = useTheme();
  if (!xica) {
    return (
      <Pressable testID="xica-card" accessibilityRole="link" onPress={() => router.push('/vise/xica' as Href)}>
        <Card>
          <Text style={[ui.body, { color: c.primary }]}>Prijavi se u X-ici da vidiš saldo.</Text>
        </Card>
      </Pressable>
    );
  }
  const s = xica.summary;
  return (
    <Pressable testID="xica-card" accessibilityRole="button" onPress={() => router.push('/vise/xica' as Href)}>
      <Card>
        <Text style={{ fontSize: type.title2.size, fontWeight: '600', color: c.ink }}>Saldo {eur(s.balance)}</Text>
        <Line label="Danas potrošeno" value={eur(s.spentToday)} />
        <Line label="Dnevna potpora" value={eur(s.dailySubsidy)} />
        {!s.hasMealRight ? <Text style={ui.bodySecondary}>Trenutno nemaš pravo na prehranu.</Text> : null}
        <Meta>ISSP · {formatAge(xica.at, now)}</Meta>
      </Card>
    </Pressable>
  );
}
