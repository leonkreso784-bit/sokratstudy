import { Pressable, Text, View } from 'react-native';

import { hr } from '@/lib/hr';
import { examLabel } from '@/lib/exam-time';
import { Card, useUi } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';

/** "Uskoro ističe": the next dated thing after the countdown's exam. Never red: the countdown above carries the one red. */
export function DeadlineItem({ title, at, daysLeft, onPress }: { title: string; at: string; daysLeft: number; onPress: () => void }) {
  const { c, type } = useTheme();
  const ui = useUi();
  return (
    <Pressable testID="deadline-item" accessibilityRole="button" accessibilityLabel={`${title}, ${examLabel(at)}, ${hr.daysLeft(daysLeft)}`} onPress={onPress}>
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 10 }}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={ui.headline}>{title}</Text>
            <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>{examLabel(at)}</Text>
          </View>
          <Text style={{ fontSize: type.subheadline.size, fontWeight: '600', color: c.ink }}>{hr.daysLeft(daysLeft)}</Text>
        </View>
      </Card>
    </Pressable>
  );
}
