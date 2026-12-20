import { Text, View } from 'react-native';
import type { DayTarget } from '@sokrat/study';

import { clockOf, weekdayOfDate, dayLabel } from '@/lib/exam-time';
import { hr } from '@/lib/hr';
import { useTheme } from '@/theme/use-theme';

const MAX_DAYS = 5;
const BAR_MAX = 64;
// xxxLarge Dynamic Type is about 1.24x; the strip stops growing there (DESIGN.md rule 16).
const CAP = 1.24;

/** Cards per day until the exam. The exam gets its own column when it falls inside the strip. */
export function PlanStrip({ days, examAt }: { days: DayTarget[]; examAt: string }) {
  const { c, type } = useTheme();
  const shown = days.slice(0, MAX_DAYS);
  if (shown.length === 0) return null;
  const totals = shown.map((d) => d.newCount + d.reviewCount);
  const peak = Math.max(1, ...totals);
  const showExam = days.length <= MAX_DAYS;
  const label = `${shown.map((d, i) => `${weekdayOfDate(d.date)} ${hr.cards(totals[i])}`).join(', ')}${showExam ? `, kolokvij ${dayLabel(examAt)} u ${clockOf(examAt)}` : ''}`;
  return (
    <View accessible accessibilityLabel={label} style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
      {shown.map((d, i) => (
        <View key={d.date} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
          <Text maxFontSizeMultiplier={CAP} style={{ fontSize: type.caption.size, fontWeight: '600', color: c.ink, fontVariant: ['tabular-nums'] }}>{totals[i]}</Text>
          <View style={{ alignSelf: 'stretch', height: Math.max(4, (totals[i] / peak) * BAR_MAX), borderRadius: 6, backgroundColor: c.primaryFill, opacity: i === 0 ? 1 : 0.55 }} />
          <Text maxFontSizeMultiplier={CAP} numberOfLines={1} style={{ fontSize: type.caption2.size, color: c.secondary }}>{weekdayOfDate(d.date)}</Text>
        </View>
      ))}
      {showExam ? (
        <View style={{ flex: 1, alignItems: 'center', gap: 4 }}>
          <Text maxFontSizeMultiplier={CAP} style={{ fontSize: type.caption.size }}> </Text>
          <View style={{ alignSelf: 'stretch', minHeight: 34, borderRadius: 6, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center', paddingVertical: 2 }}>
            <Text maxFontSizeMultiplier={CAP} adjustsFontSizeToFit numberOfLines={1} style={{ fontSize: type.caption2.size, fontWeight: '600', color: c.background }}>Kolokvij</Text>
            <Text maxFontSizeMultiplier={CAP} adjustsFontSizeToFit numberOfLines={1} style={{ fontSize: type.caption2.size, color: c.background, fontVariant: ['tabular-nums'] }}>{clockOf(examAt)}</Text>
          </View>
          <Text maxFontSizeMultiplier={CAP} numberOfLines={1} style={{ fontSize: type.caption2.size, color: c.secondary }}>{dayLabel(examAt).split(' ')[0]}</Text>
        </View>
      ) : null}
    </View>
  );
}
