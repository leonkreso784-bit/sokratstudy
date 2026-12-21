import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

import { Card, Screen, useUi } from '@/components/ui';
import { noteToText } from '@/lib/import-meta';
import { useCategoryNotes, useCourseOutline } from '@/lib/study';
import { useTheme } from '@/theme/use-theme';

export default function Note() {
  const { courseId, category } = useLocalSearchParams<{ courseId: string; category: string }>();
  const ui = useUi();
  const { c, type } = useTheme();
  const notes = useCategoryNotes(courseId, category);
  const title = useCourseOutline(courseId).find((x) => x.key === category)?.title ?? category;
  return (
    <Screen title={title} testID="screen-note" underHeader>
      {notes.length === 0 ? (
        <Card><Text style={ui.body}>Nema bilješki.</Text></Card>
      ) : (
        notes.map((n, i) => (
          <View key={i} style={{ backgroundColor: c.surface, borderRadius: 20, padding: 16, gap: 8 }}>
            {n.title ? <Text accessibilityRole="header" style={{ fontSize: type.headline.size, fontWeight: type.headline.weight, color: c.ink }}>{n.title}</Text> : null}
            {/* No fixed line height or font cap: the text follows Dynamic Type to the accessibility sizes. */}
            <Text selectable style={{ fontSize: type.body.size, color: c.ink }}>{noteToText(n.content)}</Text>
          </View>
        ))
      )}
    </Screen>
  );
}
