import { useCallback, useEffect, useState } from 'react';
import { AppState, Pressable, Share, Text, View } from 'react-native';

import { formatAge, formatClock } from '@sokrat/core';

import { Card, Meta, useUi } from '@/components/ui';
import { ensureRegistered, exportRows, logRun, recentRuns, wakeStats } from '@/lib/bglog';
import { useTheme } from '@/theme/use-theme';

type Runs = Awaited<ReturnType<typeof recentRuns>>;
type Stats = Awaited<ReturnType<typeof wakeStats>>;

/** M0 spike 3 debug view: background wakes and per-run fetch outcomes. Goes away after M0. */
export function BgLogCard() {
  const { c, space } = useTheme();
  const ui = useUi();
  const [reg, setReg] = useState('provjeravam');
  const [runs, setRuns] = useState<Runs>([]);
  const [stats, setStats] = useState<Stats>(null);

  const load = useCallback(async () => {
    setRuns(await recentRuns(8));
    setStats(await wakeStats());
  }, []);

  useEffect(() => {
    void (async () => {
      setReg(await ensureRegistered().catch((e) => `greška: ${String(e).slice(0, 60)}`));
      await logRun('fg').catch(() => undefined);
      await load();
    })();
    const sub = AppState.addEventListener('change', (st) => st === 'active' && void logRun('fg').then(load, load));
    return () => sub.remove();
  }, [load]);

  const share = async () => {
    const rows = await exportRows();
    const csv = ['run_id,at,kind,source,outcome,ms,detail', ...rows.map((r) => [r.run_id, r.at, r.kind, r.source, r.outcome, r.ms, JSON.stringify(r.detail ?? '')].join(','))].join('\n');
    await Share.share({ message: csv, title: 'Sokrat Study pozadinski dnevnik' });
  };

  const now = new Date();
  return (
    <Card testID="bglog-card">
      <Text style={ui.headline}>Buđenja u pozadini: {stats?.bg ?? 0}</Text>
      <Meta>
        zadatak {reg} · otvaranja {stats?.fg ?? 0}
        {stats?.lastBg ? ` · zadnje buđenje ${formatAge(new Date(stats.lastBg), now)}` : ' · još nijedno buđenje'}
      </Meta>
      <View style={{ marginTop: space.xs, gap: 2 }}>
        {runs.map((r) => (
          <Meta key={r.run_id} style={{ marginTop: 0 }}>
            {formatClock(new Date(r.at))} {r.kind === 'bg' ? 'POZADINA' : 'otvoreno '} · {r.ok}/7 ok{r.fail ? ` · ${r.fail} greška` : ''} · {r.ms} ms
          </Meta>
        ))}
      </View>
      <Pressable accessibilityRole="button" onPress={share} style={{ minHeight: space.tap, justifyContent: 'center' }}>
        <Text style={[ui.body, { color: c.primary, fontWeight: '600' }]}>Podijeli dnevnik (CSV)</Text>
      </Pressable>
    </Card>
  );
}
