import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { countHr } from '@sokrat/core';
import type { CourseRow as CourseRowData, CourseSummary } from '@sokrat/study';

import { hr } from '@/lib/hr';
import { useCourseSummary } from '@/lib/study';
import { useTheme } from '@/theme/use-theme';

import { PrivateBadge } from './badges';

const examHref = (id: string) => ({ pathname: '/uci/exam/[courseId]', params: { courseId: id } }) as const;

function todayLine(s: CourseSummary): string {
  const t = s.today;
  if (t.total > 0 && t.remaining > 0) return `Danas ${hr.cards(t.total)}, ${countHr(t.newCount, ['nova', 'nove', 'novih'])} i ${countHr(t.reviewCount, ['ponavljanje', 'ponavljanja', 'ponavljanja'])}`;
  if (t.done > 0) return 'Gotovo za danas';
  return 'Danas nema kartica';
}

/** One course in the Predmeti group: name, today's target and, without an exam date, the empty state with "Dodaj datum". */
export function CourseRow({ course, summary }: { course: CourseRowData; summary: CourseSummary }) {
  const { c, type } = useTheme();
  const exam = summary.exam;
  const noDate = !exam || exam.past;
  return (
    <View style={{ paddingVertical: 12, paddingHorizontal: 16, gap: 6 }}>
      <Pressable
        testID={`course-${course.id}`}
        accessibilityRole="button"
        onPress={() => router.push({ pathname: '/uci/[courseId]', params: { courseId: course.id } })}
        style={{ minHeight: 44, justifyContent: 'center', gap: 3 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <Text style={{ fontSize: type.headline.size, fontWeight: type.headline.weight, color: c.ink, flexShrink: 1 }}>{course.name}</Text>
          {course.visibility === 'private' ? <PrivateBadge /> : null}
        </View>
        {summary.backlog > 0 && !noDate ? (
          <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>Zaostalo {summary.backlog} kartica: raspoređeno na sljedeća 3 dana</Text>
        ) : (
          <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>{todayLine(summary)}</Text>
        )}
      </Pressable>
      {noDate ? (
        <View style={{ gap: 2 }}>
          <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>
            {exam?.past ? 'Kolokvij je prošao. Dodaj novi datum.' : 'Nema datuma kolokvija. Dodaj datum i Sokrat Study složi plan.'}
          </Text>
          <Pressable testID={`add-date-${course.id}`} accessibilityRole="button" onPress={() => router.push(examHref(course.id))} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Text style={{ fontSize: type.subheadline.size, fontWeight: '600', color: c.primary }}>Dodaj datum</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

/** Reads the summary for a course and renders its row; renders nothing for a deleted course. */
export function CourseRowItem({ course }: { course: CourseRowData }) {
  const summary = useCourseSummary(course.id);
  return summary ? <CourseRow course={course} summary={summary} /> : null;
}
