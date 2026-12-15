import { Modal, Pressable, ScrollView, Text, View } from 'react-native';

import { Meta, useUi } from '@/components/ui';
import { examLabel } from '@/lib/exam-time';
import { useCourses } from '@/lib/study';
import { useTheme } from '@/theme/use-theme';

/** "Napravi plan": pick the Uči course whose exam date becomes this item's time. */
export function PlanSheet({ visible, at, onClose, onPick }: { visible: boolean; at: string | null; onClose: () => void; onPick: (courseId: string) => void }) {
  const { c, space, radius } = useTheme();
  const ui = useUi();
  const courses = useCourses();
  return (
    <Modal visible={visible} presentationStyle="pageSheet" animationType="slide" onRequestClose={onClose}>
      <View testID="plan-sheet" style={{ flex: 1, backgroundColor: c.background, padding: space.md, gap: space.sm }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={[ui.headline, { flex: 1 }]}>Za koji predmet?</Text>
          <Pressable testID="plan-close" accessibilityRole="button" onPress={onClose} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={{ fontSize: 17, color: c.primary }}>Zatvori</Text>
          </Pressable>
        </View>
        {courses.length === 0 ? (
          <Text testID="plan-empty" style={ui.body}>Najprije dodaj predmet u Uči.</Text>
        ) : (
          <>
            {at ? <Meta>Datum kolokvija postaje {examLabel(at)}.</Meta> : null}
            <ScrollView contentContainerStyle={{ gap: 0 }}>
              <View style={{ backgroundColor: c.surface, borderRadius: radius.card, overflow: 'hidden' }}>
                {courses.map((course, i) => (
                  <Pressable
                    key={course.id}
                    testID={`plan-course-${course.id}`}
                    accessibilityRole="button"
                    onPress={() => onPick(course.id)}
                    style={[{ minHeight: 52, justifyContent: 'center', paddingHorizontal: space.md }, i > 0 ? { borderTopWidth: 1, borderTopColor: c.hairline } : null]}>
                    <Text style={ui.body}>{course.name}</Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          </>
        )}
      </View>
    </Modal>
  );
}
