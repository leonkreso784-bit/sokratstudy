import { useState } from 'react';
import { Pressable, RefreshControl, Text, View } from 'react-native';
import { router, type Href } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { SymbolView } from 'expo-symbols';
import type { CourseRow } from '@sokrat/study';

import { menuAgeDays } from '@sokrat/connectors';
import { countHr, daysUntil, formatAge, mergeRokovi, nextUp } from '@sokrat/core';

import { CountdownCard } from '@/components/countdown-card';
import { DemoBadge } from '@/components/demo-badge';
import { DeadlineItem } from '@/components/deadline-item';
import { MenuCard } from '@/components/menu-card';
import { NoticesCard } from '@/components/notices-card';
import { PrimaryButton } from '@/components/primary-button';
import { XicaCard } from '@/components/xica-card';
import { Card, Meta, Screen, SectionLabel, useUi } from '@/components/ui';
import { nearestFutureExam } from '@/lib/exam-time';
import { useMenus } from '@/lib/menus';
import { useMerlin } from '@/lib/merlin';
import { useMerlinFlags } from '@/lib/merlin-cache';
import { useNotices } from '@/lib/notices';
import { setPref, usePref } from '@/lib/prefs';
import { useCourseSummary, useCourses, useNow } from '@/lib/study';
import { longDateHr, todayIso } from '@/lib/today';
import { useXica } from '@/lib/xica-store';
import { useTheme } from '@/theme/use-theme';

function Countdown({ course }: { course: CourseRow }) {
  const summary = useCourseSummary(course.id);
  if (!summary) return null;
  return <CountdownCard summary={summary} courseName={course.name} institution={course.institution} onStart={() => router.push({ pathname: '/session/[courseId]', params: { courseId: course.id } })} />;
}

/** A tappable row inside a card-coloured group: label, optional chevron. */
function LinkRow({ label, href, testID }: { label: string; href: Href; testID: string }) {
  const { c, type, radius } = useTheme();
  return (
    <Pressable testID={testID} accessibilityRole="link" onPress={() => router.push(href)} style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, backgroundColor: c.surface, borderRadius: radius.card }}>
      <Text style={{ flex: 1, fontSize: type.body.size, color: c.primary }}>{label}</Text>
      <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={16} tintColor={c.secondary} />
    </Pressable>
  );
}

export default function Danas() {
  const ui = useUi();
  const courses = useCourses();
  const nowMs = useNow(); // also the Zagreb midnight tick: countdown, "Uskoro" and lunch follow it
  const now = new Date(nowMs);
  const menus = useMenus();
  const notices = useNotices();
  const xica = useXica();
  const merlin = useMerlin();
  const seenAt = Number(usePref('notices.seenAt'));
  const faculty = usePref('faculty');
  const nudgeDismissed = usePref('faculty.dismissed') === '1';
  const showNudge = faculty === '' && !nudgeDismissed && (notices.items?.length ?? 0) > 0;
  const [refreshing, setRefreshing] = useState(false);

  const merlinFlags = useMerlinFlags();
  const first = nearestFutureExam(courses, nowMs);
  const soon = nextUp(
    mergeRokovi({
      now,
      exams: courses.filter((x) => x.examAt).map((x) => ({ id: x.id, name: x.name, examAt: x.examAt! })),
      deadlines: merlin.deadlines,
      showMerlin: merlinFlags.ui,
    }),
    first ? `uci:${first.id}` : null,
  );

  const today = todayIso(now);
  const all = menus.items;
  const fresh = all?.filter((m) => m.result.outcome !== 'failed' && menuAgeDays(m.result.data.blocks[0]?.date ?? null, today) === 0) ?? [];
  const newest = all?.reduce<Date | null>((a, m) => (m.result.asOf && (!a || m.result.asOf > a) ? m.result.asOf : a), null) ?? null;

  // seenAt 0 means Obavijesti was never opened: no "N novih" on a first launch, everything would count.
  const unseen = seenAt > 0 ? (notices.items?.filter((n) => Date.parse(n.date) > seenAt).length ?? 0) : 0;
  const menusDown = !!all && all.every((m) => m.result.outcome === 'failed');

  async function onRefresh() {
    setRefreshing(true);
    await Promise.all([menus.refresh(true), notices.refresh(true), merlinFlags.ui ? merlin.refresh(true) : null]);
    setRefreshing(false);
  }

  return (
    <Screen
      title="Danas"
      subtitle={longDateHr(now)}
      testID="screen-danas"
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => void onRefresh()} />}>
      <DemoBadge />
      {first ? (
        <Countdown course={first} />
      ) : (
        <Card testID="countdown-empty">
          <Text style={ui.body}>Dodaj datum kolokvija i Sokrat Study složi plan po danima.</Text>
          <View style={{ marginTop: 8 }}>
            <PrimaryButton testID="pick-course" label="Odaberi predmet" onPress={() => router.navigate('/uci' as Href)} />
          </View>
        </Card>
      )}

      {soon ? (
        <>
          <SectionLabel>Uskoro ističe</SectionLabel>
          <DeadlineItem
            title={soon.title}
            at={soon.at}
            daysLeft={daysUntil(soon.at, now)}
            onPress={() => (soon.url ? void WebBrowser.openBrowserAsync(soon.url) : router.navigate('/uci' as Href))}
          />
        </>
      ) : null}

      <SectionLabel>X-ica</SectionLabel>
      <XicaCard xica={xica} now={now} />

      <SectionLabel>Za ručak</SectionLabel>
      {fresh.slice(0, 2).map((m) => <MenuCard key={m.id} m={m} now={now} />)}
      {menusDown ? (
        <Card testID="lunch-down">
          <Text style={ui.body}>Meniji se trenutno ne mogu učitati.</Text>
          <Meta>Nema veze ili stranica SC Rijeka ne odgovara. Pokušaj kasnije ili povuci prema dolje.</Meta>
        </Card>
      ) : null}
      {all && !menusDown && fresh.length === 0 ? (
        <Card testID="lunch-none">
          <Text style={ui.body}>Nijedna menza još nije objavila današnji meni.</Text>
          <Meta>Starije menije vidiš u Menzama.{newest ? ` Zadnje osvježeno ${formatAge(newest, now)}.` : ''}</Meta>
        </Card>
      ) : null}
      {!all ? (
        <Card><Text style={ui.body}>Učitavam menije.</Text></Card>
      ) : null}
      <LinkRow testID="all-menus" label="Sve menze (7)" href={'/vise/menze' as Href} />

      <SectionLabel>{unseen > 0 ? `Obavijesti · ${countHr(unseen, ['nova', 'nove', 'novih'])}` : 'Obavijesti'}</SectionLabel>
      {showNudge ? (
        <Card testID="faculty-nudge">
          <Text style={ui.body}>Odaberi svoj fakultet da vidiš i njegove obavijesti.</Text>
          <View style={{ marginTop: 8 }}>
            <PrimaryButton testID="faculty-nudge-pick" label="Odaberi fakultet" onPress={() => router.push('/vise/fakultet' as Href)} />
          </View>
          <Pressable testID="faculty-nudge-dismiss" accessibilityRole="button" onPress={() => setPref('faculty.dismissed', '1')} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Text style={ui.bodySecondary}>Ne sada</Text>
          </Pressable>
        </Card>
      ) : null}
      <NoticesCard items={notices.items} failed={notices.failed} asOf={notices.asOf} now={now} />
      <LinkRow testID="all-notices" label="Sve obavijesti" href={'/vise/obavijesti' as Href} />
    </Screen>
  );
}
