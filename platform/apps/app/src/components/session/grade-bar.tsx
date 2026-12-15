import { PixelRatio, Pressable, Text, View } from 'react-native';
import type { Rating } from '@sokrat/study';

import { useTheme } from '@/theme/use-theme';

export const GRADES: { rating: Rating; label: string }[] = [
  { rating: 1, label: 'Opet' },
  { rating: 2, label: 'Teško' },
  { rating: 3, label: 'Dobro' },
  { rating: 4, label: 'Lako' },
];

/** From this font scale on, the four buttons wrap to a 2 x 2 grid (accessibility text sizes). */
export const wrapAt = 1.5;
export const useWrapGrades = () => PixelRatio.getFontScale() >= wrapAt;

/**
 * Opet, Teško, Dobro, Lako: equal width, 8 apart, 20 side inset, one shared label size. The suggested rating gets a
 * ring only; nothing is graded until a button is pressed. Android and web: filled capsules (iOS uses native glass).
 */
export function GradeBar({ suggested, onGrade }: { suggested: Rating | null; onGrade: (r: Rating) => void }) {
  const { c, type } = useTheme();
  const wrap = useWrapGrades();
  const button = ({ rating, label }: (typeof GRADES)[number]) => {
    const ring = suggested === rating;
    return (
      <Pressable
        key={rating}
        testID={`grade-${rating}`}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint={ring ? 'Predloženo' : undefined}
        accessibilityState={{ selected: ring }}
        onPress={() => onGrade(rating)}
        style={({ pressed }) => ({
          flex: 1,
          minHeight: 50,
          borderRadius: 999,
          paddingVertical: 12,
          paddingHorizontal: 4,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: c.surface,
          borderWidth: ring ? 2 : 1,
          borderColor: ring ? c.primary : c.hairline,
          opacity: pressed ? 0.6 : 1,
        })}>
        <Text style={{ fontSize: type.headline.size, fontWeight: type.headline.weight, color: c.primary }}>{label}</Text>
      </Pressable>
    );
  };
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
