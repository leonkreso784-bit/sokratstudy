import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { matchFill, normalizeFill, planExam, review, todayQueue, type CardState, type PlanCard, type Rating } from '@sokrat/study';

import { BgLogCard } from '@/components/bglog-card';
import { PrimaryButton } from '@/components/primary-button';
import { buildDemoDeadlines } from '@/lib/demo';
import { loadSampleDeadlines } from '@/lib/merlin';
import { scheduledSummary } from '@/lib/reminders';
import { Card, Screen, SectionLabel, useUi } from '@/components/ui';

// Dev only: the route (app/(tabs)/vise/mjerenje.tsx) requires this file only when __DEV__, so release never loads bglog. Synthetic data built in memory: nothing here touches the database.
const DAY = 86_400_000;
const CARDS = 5000;
const REVIEWS = 1000;

type Result = { lines: string[] };

const ms = (n: number) => `${n.toFixed(2)} ms`;

function time(fn: () => void, runs: number) {
  const t: number[] = [];
  for (let i = 0; i < runs; i++) {
    const a = performance.now();
    fn();
    t.push(performance.now() - a);
  }
  t.sort((x, y) => x - y);
  return { first: t[0]!, median: t[Math.floor(runs / 2)]!, max: t[runs - 1]!, mean: t.reduce((s, x) => s + x, 0) / runs };
}

function synthetic(now: Date): PlanCard[] {
  return Array.from({ length: CARDS }, (_, i) => {
    if (i % 5 === 0) return { id: `c${i}`, state: null };
    const dueDay = ((i * 37) % 90) - 15;
    const state: CardState = {
      due: new Date(now.getTime() + dueDay * DAY + (i % 24) * 3_600_000).toISOString(),
      stability: 10, difficulty: 5, scheduledDays: 7, learningSteps: 0, reps: 4, lapses: 0, state: 2,
    };
    return { id: `c${i}`, state };
  });
}

function run(): Result {
  const now = new Date();
  const exam = new Date(now.getTime() + 65 * DAY);
  const cards = synthetic(now);
  const lines: string[] = [];
  const plan = time(() => void planExam({ cards, now, exam }), 20);
  lines.push(`planExam, ${CARDS} kartica: srednja ${ms(plan.median)}, najgora ${ms(plan.max)} (limit 50 ms)`);
  const queue = time(() => void todayQueue({ cards, now, exam }), 20);
  lines.push(`todayQueue, ${CARDS} kartica: srednja ${ms(queue.median)}, najgora ${ms(queue.max)} (limit 50 ms)`);

  let state: CardState = cards.find((c) => c.state)!.state!;
  let worst = 0;
  const t0 = performance.now();
  for (let i = 0; i < REVIEWS; i++) {
    const a = performance.now();
    state = review(state, ((i % 4) + 1) as Rating, new Date(now.getTime() + i * 60_000)).state;
    worst = Math.max(worst, performance.now() - a);
  }
  const total = performance.now() - t0;
  lines.push(`review x ${REVIEWS}: ukupno ${ms(total)}, po pozivu ${ms(total / REVIEWS)}, najgori ${ms(worst)} (limit 1 ms)`);

  const nfd = 'é'.normalize('NFD');
  lines.push(`'é'.normalize('NFD'): duljina ${nfd.length} (očekivano 2), normalizeFill('Café') = ${normalizeFill('Café')}`);
  lines.push(`matchFill('é', cafe): ${matchFill('Café', { answer: 'cafe' })}, 'č ć š ž đ' = ${normalizeFill('č ć š ž đ')}, 'ö á' = ${normalizeFill('ö á')}`);
  lines.push(`Hermes: ${typeof (globalThis as { HermesInternal?: unknown }).HermesInternal !== 'undefined' ? 'da' : 'ne'}, __DEV__ = ${String(__DEV__)}`);
  for (const l of lines) console.log(`[mjerenje] ${l}`);
  return { lines };
}

export default function Mjerenje() {
  const ui = useUi();
  const [res, setRes] = useState<Result | null>(null);
  const [sched, setSched] = useState('Podsjetnici: čitam…');
  useEffect(() => {
    scheduledSummary().then(setSched, () => setSched('Podsjetnici: nedostupni'));
  }, []);
  return (
    <Screen underHeader title="Mjerenje" subtitle="Samo za razvoj. Sintetički podaci, baza se ne dira." testID="screen-mjerenje">
      <PrimaryButton testID="bench-run" label="Pokreni mjerenje" onPress={() => setRes(run())} />
      {res ? (
        <Card testID="bench-result">
          {res.lines.map((l) => <Text key={l} style={ui.body}>{l}</Text>)}
        </Card>
      ) : null}
      <Text testID="mjerenje-podsjetnici" style={ui.body}>{sched}</Text>
      <PrimaryButton testID="load-sample-deadlines" label="Učitaj probne Merlin rokove" onPress={() => loadSampleDeadlines(buildDemoDeadlines(new Date()))} />
      <SectionLabel>Pozadina · M0 test</SectionLabel>
      <BgLogCard />
    </Screen>
  );
}
