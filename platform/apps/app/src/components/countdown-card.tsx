import { Text, View } from 'react-native';
import type { CourseSummary } from '@sokrat/study';

import { examLabel } from '@/lib/exam-time';
import { hr } from '@/lib/hr';
import { useTheme } from '@/theme/use-theme';

import { PlanStrip } from './plan-strip';
import { PrimaryButton } from './primary-button';

/** The nearest exam: countdown, plan strip, progress and the Počni button. Red only when the exam is two days away or less. */
export function CountdownCard({ summary, courseName, institution, onStart }: { summary: CourseSummary; courseName: string; institution?: string; onStart: () => void }) {
  const { c, type } = useTheme();
  const exam = summary.exam;
  if (!exam || exam.past) return null;
  const t = summary.today;
  const urgent = exam.daysLeft <= 2;
  const sub = [examLabel(exam.at), institution, `oko ${t.minutes} min dnevno`].filter(Boolean).join(' · ');
  const progress = summary.total > 0 ? Math.min(1, summary.seen / summary.total) : 0;
  return (
    <View testID="countdown-card" style={{ backgroundColor: c.surface, borderRadius: 20, padding: 16, gap: 14 }}>
      <View style={{ gap: 2 }}>
        <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>{courseName}</Text>
        <Text testID="countdown-days" accessibilityRole="header" style={{ fontSize: type.largeTitle.size, fontWeight: '700', color: urgent ? c.urgent : c.ink }}>{hr.daysLeft(exam.daysLeft)}</Text>
        <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>{sub}</Text>
      </View>
      <PlanStrip days={summary.plan} examAt={exam.at} />
      <View style={{ gap: 4 }}>
        <View style={{ height: 6, borderRadius: 3, backgroundColor: c.hairline, overflow: 'hidden' }}>
          <View style={{ height: 6, width: `${progress * 100}%`, backgroundColor: c.primaryFill }} />
        </View>
        <Text style={{ fontSize: type.footnote.size, color: c.secondary }}>Viđeno {summary.seen} od {summary.total}</Text>
      </View>
      {summary.backlog > 0 ? (
        <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>Zaostalo {summary.backlog} kartica: raspoređeno na sljedeća 3 dana</Text>
      ) : null}
      {t.remaining > 0 ? (
        <PrimaryButton testID="start-button" label={`Počni: ${hr.cards(t.remaining)}`} onPress={onStart} />
      ) : (
        <View style={{ gap: 6 }}>
          <PrimaryButton testID="start-button" label="Gotovo za danas" disabled onPress={onStart} />
          <Text style={{ fontSize: type.subheadline.size, color: c.secondary, textAlign: 'center' }}>Sutra {hr.cards(summary.tomorrow)}.</Text>
        </View>
      )}
    </View>
  );
}
