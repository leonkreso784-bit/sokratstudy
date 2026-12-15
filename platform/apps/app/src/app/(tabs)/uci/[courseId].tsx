import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Pressable, Text, View } from 'react-native';

import { PrivateBadge } from '@/components/badges';
import { CountdownCard } from '@/components/countdown-card';
import { PrimaryButton } from '@/components/primary-button';
import { Card, Screen, SectionLabel, useUi } from '@/components/ui';
import { hr } from '@/lib/hr';
import { deleteCourse, useCourseOutline, useCourseSummary, useCourses } from '@/lib/study';
import { useTheme } from '@/theme/use-theme';

const examHref = (id: string) => ({ pathname: '/uci/exam/[courseId]', params: { courseId: id } }) as const;
const startSession = (id: string) => router.push({ pathname: '/session/[courseId]', params: { courseId: id } });

export default function CourseDetail() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const ui = useUi();
  const { c, type } = useTheme();
  const course = useCourses().find((x) => x.id === courseId);
  const summary = useCourseSummary(courseId);
  const outline = useCourseOutline(courseId);
  // A deleted course has nothing to show.
  if (!course || !summary) return null;
  const exam = summary.exam;
  const upcoming = exam && !exam.past ? exam : null;
  const t = summary.today;

  const remove = () =>
    Alert.alert('Ukloni predmet', 'Predmet i tvoj napredak u njemu bit će izbrisani s ovog uređaja.', [
      { text: 'Odustani', style: 'cancel' },
      {
        text: 'Ukloni',
        style: 'destructive',
        onPress: () => {
          deleteCourse(course.id);
          router.dismissTo('/uci');
        },
      },
    ]);

  return (
    <Screen title={course.name} testID="screen-course" underHeader>
      {course.visibility === 'private' ? (
        <View style={{ flexDirection: 'row' }}>
          <PrivateBadge />
        </View>
      ) : null}

      {upcoming ? (
        <>
          <CountdownCard summary={summary} courseName={course.name} institution={course.institution} onStart={() => startSession(course.id)} />
          <Pressable testID="change-date" accessibilityRole="button" onPress={() => router.push(examHref(course.id))} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', paddingHorizontal: 4 }}>
            <Text style={{ fontSize: type.body.size, fontWeight: '600', color: c.primary }}>Promijeni datum</Text>
          </Pressable>
        </>
      ) : (
        <Card testID="no-exam-card">
          <Text style={ui.body}>{exam?.past ? 'Kolokvij je prošao. Dodaj novi datum.' : 'Nema datuma kolokvija. Dodaj datum i Sokrat Study složi plan.'}</Text>
          <Text style={ui.bodySecondary}>Viđeno {summary.seen} od {summary.total}</Text>
          <Pressable testID="add-date" accessibilityRole="button" onPress={() => router.push(examHref(course.id))} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Text style={{ fontSize: type.body.size, fontWeight: '600', color: c.primary }}>Dodaj datum</Text>
          </Pressable>
          {t.remaining > 0 ? (
            <PrimaryButton testID="start-button" label={`Počni: ${hr.cards(t.remaining)}`} onPress={() => startSession(course.id)} />
          ) : (
            <View style={{ gap: 6 }}>
              <PrimaryButton testID="start-button" label="Gotovo za danas" disabled onPress={() => startSession(course.id)} />
              <Text style={{ fontSize: type.subheadline.size, color: c.secondary, textAlign: 'center' }}>Sutra {hr.cards(summary.tomorrow)}.</Text>
            </View>
          )}
        </Card>
      )}

      <SectionLabel>Gradivo</SectionLabel>
      <View testID="categories" style={{ backgroundColor: c.surface, borderRadius: 20, overflow: 'hidden' }}>
        {outline.map((cat, i) => (
          <View key={cat.key} style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10, minHeight: 56 }, i > 0 ? { borderTopWidth: 1, borderTopColor: c.hairline } : null]}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ fontSize: type.body.size, color: c.ink }}>{cat.title}</Text>
              <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>{hr.cards(cat.count)}</Text>
            </View>
            {cat.hasNote ? (
              <Pressable
                testID={`note-${cat.key}`}
                accessibilityRole="button"
                accessibilityLabel={`Bilješke: ${cat.title}`}
                onPress={() => router.push({ pathname: '/uci/note/[courseId]/[category]', params: { courseId: course.id, category: cat.key } })}
                style={{ minHeight: 44, justifyContent: 'center' }}>
                <Text style={{ fontSize: type.body.size, fontWeight: '600', color: c.primary }}>Bilješke</Text>
              </Pressable>
            ) : null}
          </View>
        ))}
      </View>

      {course.source === 'file' ? (
        <Pressable testID="remove-course" accessibilityRole="button" onPress={remove} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', marginTop: 16, paddingHorizontal: 4 }}>
          <Text style={{ fontSize: type.body.size, fontWeight: '600', color: c.primary }}>Ukloni predmet</Text>
        </Pressable>
      ) : null}
    </Screen>
  );
}
