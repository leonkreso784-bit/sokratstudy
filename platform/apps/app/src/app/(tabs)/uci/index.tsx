import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import type { CourseRow } from '@sokrat/study';

import { CountdownCard } from '@/components/countdown-card';
import { CourseRowItem } from '@/components/course-row';
import { PrimaryButton } from '@/components/primary-button';
import { Card, Meta, Screen, SectionLabel, useUi } from '@/components/ui';
import { setSyncEnabled, useAccount } from '@/lib/account';
import { catalogueAvailable } from '@/lib/catalogue';
import { setPref, usePref } from '@/lib/prefs';
import { nearestFutureExam } from '@/lib/exam-time';
import { hasPublicProgress, useCourseSummary, useCourses, useNow, useStudyVersion } from '@/lib/study';
import { useTheme } from '@/theme/use-theme';

/** Offered once, after the first reviewed card of a public course: save progress to Sokrat račun? */
function SaveProgressCard() {
  const ui = useUi();
  const { c, type } = useTheme();
  const asked = usePref('sync.asked') === '1';
  const a = useAccount();
  const version = useStudyVersion();
  const studied = hasPublicProgress(version);
  if (!a.available || asked || a.enabled || !studied) return null;
  return (
    <Card testID="save-progress-card">
      <Text style={ui.headline}>Spremi napredak?</Text>
      <Text style={ui.body}>Ako izgubiš ili promijeniš mobitel, napredak u predmetima iz kataloga možeš vratiti. Uz tvoj Sokrat Study račun.</Text>
      <PrimaryButton testID="save-progress-on" label="Spremaj napredak" onPress={() => { setPref('sync.asked', '1'); if (a.hasAccount) setSyncEnabled(true); router.push('/vise/racun'); }} />
      <Pressable testID="save-progress-later" accessibilityRole="button" onPress={() => setPref('sync.asked', '1')} style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: type.body.size, color: c.primary }}>Ne sada</Text>
      </Pressable>
      <Meta>Uvijek se može uključiti u Više, Sokrat Study račun.</Meta>
    </Card>
  );
}

function Countdown({ course }: { course: CourseRow }) {
  const summary = useCourseSummary(course.id);
  if (!summary) return null;
  return <CountdownCard summary={summary} courseName={course.name} institution={course.institution} onStart={() => router.push({ pathname: '/session/[courseId]', params: { courseId: course.id } })} />;
}

export default function Uci() {
  const ui = useUi();
  const { c, type } = useTheme();
  const courses = useCourses();
  const now = useNow();
  const next = nearestFutureExam(courses, now);
  return (
    <Screen title="Uči" testID="screen-uci">
      {next ? <Countdown course={next} /> : null}
      <SaveProgressCard />
      <SectionLabel>Predmeti</SectionLabel>
      {courses.length === 0 ? (
        <Card><Text style={ui.body}>Nema predmeta.</Text></Card>
      ) : (
        <View style={{ backgroundColor: c.surface, borderRadius: 20, overflow: 'hidden' }}>
          {courses.map((course, i) => (
            <View key={course.id} style={i > 0 ? { borderTopWidth: 1, borderTopColor: c.hairline } : null}>
              <CourseRowItem course={course} />
            </View>
          ))}
        </View>
      )}
      <View style={{ backgroundColor: c.surface, borderRadius: 20, overflow: 'hidden', marginTop: 12 }}>
        {catalogueAvailable() ? (
          <Pressable testID="catalogue-row" accessibilityRole="button" onPress={() => router.push('/uci/katalog')} style={{ minHeight: 56, justifyContent: 'center', paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: c.hairline }}>
            <Text style={{ fontSize: type.body.size, fontWeight: '600', color: c.primary }}>Dodaj predmet iz kataloga</Text>
          </Pressable>
        ) : null}
        <Pressable testID="import-row" accessibilityRole="button" onPress={() => router.push('/uci/import')} style={{ minHeight: 56, justifyContent: 'center', paddingHorizontal: 16 }}>
          <Text style={{ fontSize: type.body.size, fontWeight: '600', color: c.primary }}>Dodaj predmet iz datoteke</Text>
        </Pressable>
      </View>
    </Screen>
  );
}
