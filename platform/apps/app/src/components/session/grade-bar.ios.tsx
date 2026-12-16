import { Button, Host } from '@expo/ui/swift-ui';
import { buttonStyle, controlSize, tint } from '@expo/ui/swift-ui/modifiers';
import { View } from 'react-native';
import type { Rating } from '@sokrat/study';

import { useTheme } from '@/theme/use-theme';

import { GRADES, useWrapGrades } from './grade-bar';

/** iOS: native .glass buttons, one shared headline size; labels in the navy tint (c.primary); the suggested one is a prominent fill. Written from the v58 docs; checked on the M3 later. */
export function GradeBar({ suggested, onGrade }: { suggested: Rating | null; onGrade: (r: Rating) => void }) {
  const { c } = useTheme();
  const wrap = useWrapGrades();
  const button = ({ rating, label }: (typeof GRADES)[number]) => (
    <Host key={rating} matchContents={{ vertical: true }} style={{ flex: 1 }} testID={`grade-${rating}`}>
      <Button
        label={label}
        onPress={() => onGrade(rating)}
        modifiers={[buttonStyle(suggested === rating ? 'glassProminent' : 'glass'), controlSize('large'), tint(suggested === rating ? c.primaryFill : c.primary)]}
      />
    </Host>
  );
  return (
    <View testID="grade-bar" style={{ paddingHorizontal: 20, paddingVertical: 8, gap: 8 }}>
      {wrap ? (
        <>
          <View style={{ flexDirection: 'row', gap: 8 }}>{GRADES.slice(0, 2).map(button)}</View>
          <View style={{ flexDirection: 'row', gap: 8 }}>{GRADES.slice(2).map(button)}</View>
        </>
      ) : (
        <View style={{ flexDirection: 'row', gap: 8 }}>{GRADES.map(button)}</View>
      )}
    </View>
  );
}
