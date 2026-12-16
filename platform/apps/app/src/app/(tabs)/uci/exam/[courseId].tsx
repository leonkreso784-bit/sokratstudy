import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import ExpoDateTimePicker from '@expo/ui/community/datetime-picker';

import { PrimaryButton } from '@/components/primary-button';
import { clockOf, dayLabel, defaultExam, fromPickerDate, toPickerDate } from '@/lib/exam-time';
import { onExamSet, syncReminders } from '@/lib/reminders';
import { nowMs, setExam, useCourses } from '@/lib/study';
import { useTheme } from '@/theme/use-theme';

// The exam sheet: native date and time pickers (SwiftUI compact on iOS, Material dialogs on Android).
export default function ExamSheet() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const { c, type, dark } = useTheme();
  const course = useCourses().find((x) => x.id === courseId);
  const [value, setValue] = useState(() => toPickerDate(course?.examAt && Date.parse(course.examAt) > nowMs() ? new Date(course.examAt) : defaultExam(new Date())));
  const [open, setOpen] = useState<null | 'date' | 'time'>(null);
  if (!course) return null;
  const iso = fromPickerDate(value).toISOString();
  const save = () => {
    setExam(course.id, fromPickerDate(value));
    void onExamSet();
    router.back();
  };
  const remove = () => {
    setExam(course.id, null);
    void syncReminders(); // removing a date never asks for permission
    router.back();
  };
  const row = { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 8 } as const;
  const text = { fontSize: type.body.size, color: c.ink } as const;
  return (
    <View testID="screen-exam" style={{ flex: 1, backgroundColor: c.background, padding: 16, gap: 16 }}>
      <Text accessibilityRole="header" style={{ fontSize: type.title2.size, fontWeight: type.title2.weight, color: c.ink }}>Datum kolokvija</Text>
      <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>{course.name}</Text>
      <View style={{ backgroundColor: c.surface, borderRadius: 20, overflow: 'hidden' }}>
        {Platform.OS === 'android' ? (
          <>
            <Pressable testID="pick-date" accessibilityRole="button" onPress={() => setOpen('date')} style={row}>
              <Text style={text}>Datum</Text>
              <Text style={{ ...text, color: c.primary }}>{dayLabel(iso)}</Text>
            </Pressable>
            <View style={{ height: 1, backgroundColor: c.hairline, marginLeft: 16 }} />
            <Pressable testID="pick-time" accessibilityRole="button" onPress={() => setOpen('time')} style={row}>
              <Text style={text}>Vrijeme</Text>
              <Text style={{ ...text, color: c.primary }}>{clockOf(iso)}</Text>
            </Pressable>
          </>
        ) : (
          <View style={row}>
            <Text style={text}>Početak</Text>
            <ExpoDateTimePicker value={value} mode="datetime" display="compact" accentColor={c.primary} locale="hr_HR" themeVariant={dark ? 'dark' : 'light'} onValueChange={(_, d) => setValue(d)} />
          </View>
        )}
      </View>
      {Platform.OS === 'android' && open ? (
        <ExpoDateTimePicker
          value={value}
          mode={open}
          is24Hour
          accentColor={c.primary}
          themeVariant={dark ? 'dark' : 'light'}
          positiveButton={{ label: 'Odaberi' }}
          negativeButton={{ label: 'Odustani' }}
          onValueChange={(_, d) => {
            setValue((prev) => {
              const n = new Date(prev);
              if (open === 'date') n.setFullYear(d.getFullYear(), d.getMonth(), d.getDate());
              else n.setHours(d.getHours(), d.getMinutes(), 0, 0);
              return n;
            });
            setOpen(null);
          }}
          onDismiss={() => setOpen(null)}
        />
      ) : null}
      <PrimaryButton testID="save-exam" label="Spremi" onPress={save} />
      {course.examAt ? (
        <Pressable testID="remove-exam" accessibilityRole="button" onPress={remove} style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: type.body.size, color: c.primary }}>Ukloni datum</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
