import { useState } from 'react';
import { Pressable, RefreshControl, Text, View } from 'react-native';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';

import { formatAge, groupByDay, mergeRokovi, urgentKey, daysUntil, type RokItem } from '@sokrat/core';

import { DemoBadge } from '@/components/demo-badge';
import { PlanSheet } from '@/components/plan-sheet';
import { Card, Meta, Screen, SectionLabel, useUi } from '@/components/ui';
import { examLabel } from '@/lib/exam-time';
import { hr } from '@/lib/hr';
import { useMerlin } from '@/lib/merlin';
import { useMerlinFlags } from '@/lib/merlin-cache';
import { onExamSet } from '@/lib/reminders';
import { setExam, useCourses, useNow } from '@/lib/study';
import { useTheme } from '@/theme/use-theme';

export default function Rokovi() {
  const ui = useUi();
  const { c, type } = useTheme();
  const nowMs = useNow();
  const now = new Date(nowMs);
  const courses = useCourses();
  const merlin = useMerlin();
  const showMerlin = useMerlinFlags().ui;
  const [planFor, setPlanFor] = useState<RokItem | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const items = mergeRokovi({
    now,
    exams: courses.filter((x) => x.examAt).map((x) => ({ id: x.id, name: x.name, examAt: x.examAt! })),
    deadlines: merlin.deadlines,
    showMerlin,
  });
  const red = urgentKey(items, now);
  const groups = groupByDay(items, now);

  const open = (it: RokItem) => {
    if (it.source === 'uci') router.push({ pathname: '/uci/exam/[courseId]', params: { courseId: it.courseId! } });
    else if (it.url) void WebBrowser.openBrowserAsync(it.url);
  };
  const pick = (courseId: string) => {
    if (!planFor) return;
    setExam(courseId, new Date(planFor.at));
    void onExamSet();
    setPlanFor(null);
    router.push({ pathname: '/uci/[courseId]', params: { courseId } });
  };
  const meta = (it: RokItem) => (it.source === 'uci' ? 'Uči' : `Merlin${merlin.asOf ? ` · ${formatAge(merlin.asOf, now)}` : ''}`);

  return (
    <Screen
      title="Rokovi"
      testID="screen-rokovi"
      refreshControl={showMerlin ? <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); void merlin.refresh(true).finally(() => setRefreshing(false)); }} /> : undefined}>
      {showMerlin ? <DemoBadge /> : null}
      {items.length === 0 ? (
        <Card><Text style={ui.body}>Još nema rokova. Datum kolokvija dodaješ u Uči.</Text></Card>
      ) : (
        groups.map((g) => (
          <View key={g.label} style={{ gap: 4 }}>
            <SectionLabel>{g.label}</SectionLabel>
            <View style={{ backgroundColor: c.surface, borderRadius: 20, overflow: 'hidden' }}>
              {g.items.map((it, i) => {
                const urgent = it.key === red;
                return (
                  <View key={it.key} style={i > 0 ? { borderTopWidth: 1, borderTopColor: c.hairline } : null}>
                    <Pressable
                      testID={it.source === 'uci' ? `exam-${it.courseId}` : `deadline-${it.key}`}
                      accessibilityRole="button"
                      onPress={() => open(it)}
                      style={{ minHeight: 44, paddingTop: 12, paddingBottom: it.canPlan ? 4 : 12, paddingHorizontal: 16, gap: 3 }}>
                      <Text style={{ fontSize: type.headline.size, fontWeight: type.headline.weight, color: c.ink }}>{it.title}</Text>
                      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 12 }}>
                        <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>{examLabel(it.at)} · {meta(it)}</Text>
                        <Text style={{ fontSize: type.subheadline.size, fontWeight: urgent ? '600' : '400', color: urgent ? c.urgent : c.secondary }}>{hr.daysLeft(daysUntil(it.at, now))}</Text>
                      </View>
                    </Pressable>
                    {it.canPlan ? (
                      <Pressable testID={`plan-${it.key}`} accessibilityRole="button" accessibilityLabel={`Napravi plan: ${it.title}`} onPress={() => setPlanFor(it)} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 16 }}>
                        <Text style={{ fontSize: type.body.size, color: c.primary }}>Napravi plan</Text>
                      </Pressable>
                    ) : null}
                  </View>
                );
              })}
            </View>
          </View>
        ))
      )}
      {showMerlin && merlin.error ? <Meta testID="rokovi-merlin-error">{merlin.error}</Meta> : null}
      <PlanSheet visible={planFor !== null} at={planFor?.at ?? null} onClose={() => setPlanFor(null)} onPick={pick} />
    </Screen>
  );
}
