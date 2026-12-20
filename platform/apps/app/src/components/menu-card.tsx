import { Text, View } from 'react-native';

import { menuAgeDays, sentenceCaseHr, type MenuBlock } from '@sokrat/connectors';
import { countHr, formatAge } from '@sokrat/core';

import { Badge, Card, Meta, useUi } from '@/components/ui';
import type { LocationMenu } from '@/lib/menus';
import { shortDate, todayIso } from '@/lib/today';
import { tokens } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

function ageLabel(age: number | null, date: string | null): string {
  if (age === null || !date) return 'datum nepoznat';
  if (age === 0) return `meni ${shortDate(date)} · danas`;
  if (age === 1) return `jučerašnji meni (${shortDate(date)})`;
  return `meni od ${shortDate(date)}, star ${countHr(age, ['dan', 'dana', 'dana'])}`;
}

function Block({ b }: { b: MenuBlock }) {
  const { c } = useTheme();
  const ui = useUi();
  const label = b.meal === 'rucak' ? 'Ručak' : 'Večera';
  if (b.notCreated) return <Meta>{label}: meni još nije objavljen</Meta>;
  return (
    <View style={{ gap: 2, marginTop: tokens.space.xs }}>
      <Meta>{label.toUpperCase()}</Meta>
      {b.sections.map((sec) => (
        <Text key={sec.title} style={ui.bodySecondary}>
          <Text style={{ color: c.ink, fontWeight: '600' }}>{sentenceCaseHr(sec.title)}: </Text>
          {sec.lines.map((l) => sentenceCaseHr(l.hr)).join(', ')}
        </Text>
      ))}
    </View>
  );
}

export function MenuCard({ m, now = new Date() }: { m: LocationMenu; now?: Date }) {
  const ui = useUi();
  const r = m.result;
  if (r.outcome === 'failed') {
    return (
      <Card testID={`menu-${m.id}`}>
        <Text style={ui.headline}>{m.name}</Text>
        <Meta>Ne mogu dohvatiti meni ({r.error}). Nema spremljene kopije.</Meta>
      </Card>
    );
  }
  const date = r.data.blocks[0]?.date ?? null;
  const age = menuAgeDays(date, todayIso(now));
  return (
    <Card testID={`menu-${m.id}`}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <Text style={ui.headline}>
          {r.data.name ?? m.name}
        </Text>
        {age !== null && age > 0 ? <Badge kind="stale" label={age === 1 ? 'jučerašnji' : shortDate(date!)} /> : null}
      </View>
      <Meta>{ageLabel(age, date)}</Meta>
      {r.data.blocks.map((b) => <Block key={b.meal} b={b} />)}
      <Meta>
        app.scri.hr · {formatAge(r.asOf, now)}
        {r.stale ? ' · nema veze, zadnja kopija' : ''}
      </Meta>
    </Card>
  );
}
