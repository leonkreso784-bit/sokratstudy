import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { useNetworkState } from 'expo-network';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { courseSummary, suggestRating } from '@sokrat/study';

import { CardView, type Reveal } from '@/components/session/card-view';
import { GradeBar } from '@/components/session/grade-bar';
import { ReportSheet } from '@/components/session/report-sheet';
import { PrimaryButton } from '@/components/primary-button';
import { sendReport, syncNow } from '@/lib/account';
import { db } from '@/lib/db';
import { hr } from '@/lib/hr';
import { useSession } from '@/lib/session';
import { addReport, nowMs, useCourses } from '@/lib/study';
import { useTheme } from '@/theme/use-theme';

export default function Session() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const course = useCourses().find((x) => x.id === courseId);
  // A deleted or unknown course has nothing to study.
  if (!course) return <Missing />;
  return <Study courseId={course.id} courseName={course.name} />;
}

/** Leaving a session pushes its reviews to Sokrat račun at once (when saving is on). */
function useSyncOnLeave() {
  useEffect(() => () => void syncNow(true), []);
}

function Missing() {
  const { c, type } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View testID="screen-session" style={{ flex: 1, backgroundColor: c.background, paddingTop: insets.top + 12, paddingHorizontal: 16, gap: 16 }}>
      <Text style={{ fontSize: type.body.size, color: c.ink }}>Kolegij nije pronađen.</Text>
      <PrimaryButton label="Zatvori" onPress={() => router.back()} />
    </View>
  );
}

function Study({ courseId, courseName }: { courseId: string; courseName: string }) {
  useSyncOnLeave();
  const { c, type } = useTheme();
  const insets = useSafeAreaInsets();
  const net = useNetworkState();
  const s = useSession(courseId);
  const [reveal, setReveal] = useState<{ key: number; r: Reveal } | null>(null);
  const [reporting, setReporting] = useState(false);
  const r = reveal && reveal.key === s.seq ? reveal.r : null;
  const progress = s.card ? Math.min(1, (s.i - 1) / Math.max(1, s.n)) : 1;

  return (
    <View testID="screen-session" style={{ flex: 1, backgroundColor: c.background, paddingTop: insets.top }}>
      {/* Header (X, i / n, progress) stays outside the scroll area on a solid background: the X is the only way out
          (fullScreenModal, gestures off), so it must stay visible and tappable at the largest text size. */}
      <View style={{ backgroundColor: c.background, zIndex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, minHeight: 44 }}>
          <Pressable testID="close" accessibilityRole="button" accessibilityLabel="Zatvori" onPress={() => router.back()} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <SymbolView name={{ ios: 'xmark', android: 'close', web: 'close' }} size={20} tintColor={c.ink} />
          </Pressable>
          <Text testID="count" accessibilityRole="header" maxFontSizeMultiplier={1.3} numberOfLines={1} style={{ flex: 1, textAlign: 'center', fontSize: type.headline.size, fontWeight: type.headline.weight, color: c.ink, fontVariant: ['tabular-nums'] }}>
            {s.card ? `${s.i} / ${s.n}` : ''}
          </Text>
          <View style={{ width: 44 }} />
        </View>
        <View style={{ height: 4, marginHorizontal: 16, marginBottom: 6, borderRadius: 2, backgroundColor: c.hairline, overflow: 'hidden' }}>
          <View style={{ height: 4, width: `${progress * 100}%`, backgroundColor: c.primaryFill }} />
        </View>
      </View>

      {net.isConnected === false ? (
        <View testID="offline-banner" accessibilityRole="alert" style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 16, marginTop: 8, padding: 12, borderRadius: 14, backgroundColor: c.surface }}>
          <SymbolView name={{ ios: 'wifi.slash', android: 'wifi_off', web: 'wifi_off' }} size={16} tintColor={c.secondary} />
          <Text style={{ flex: 1, fontSize: type.footnote.size, color: c.secondary }}>Nema veze. Sve za učenje radi i bez interneta.</Text>
        </View>
      ) : null}

      {s.card ? (
        <>
          <ScrollView key={s.seq} style={{ flex: 1 }} keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
            <CardView
              card={s.card}
              courseName={courseName}
              categoryTitle={s.categoryTitle(s.card)}
              reveal={r}
              onReveal={(x) => setReveal({ key: s.seq, r: x })}
              onReport={() => setReporting(true)}
            />
          </ScrollView>
          {r ? (
            <View style={{ paddingBottom: insets.bottom }}>
              <GradeBar suggested={suggestRating(s.card.kind, r.correct, r.usedHint === true)} onGrade={s.grade} />
            </View>
          ) : null}
          <ReportSheet visible={reporting} onClose={() => setReporting(false)} onSend={(note) => { addReport(s.card!.id, note); void sendReport(s.card!.id, note); }} />
        </>
      ) : (
        <Done courseId={courseId} />
      )}
    </View>
  );
}

function Done({ courseId }: { courseId: string }) {
  const { c, type } = useTheme();
  const insets = useSafeAreaInsets();
  // Read once when the queue runs out; the Zagreb day is taken from the clock, not from app start.
  const [tomorrow] = useState(() => courseSummary(db(), courseId, new Date(nowMs())).tomorrow);
  return (
    <View testID="session-done" style={{ flex: 1, padding: 16, paddingBottom: insets.bottom + 16, justifyContent: 'space-between' }}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 8 }}>
        <Text accessibilityRole="header" style={{ fontSize: type.title.size, fontWeight: type.title.weight, color: c.ink }}>Gotovo za danas.</Text>
        <Text style={{ fontSize: type.title3.size, color: c.secondary }}>Sutra {hr.cards(tomorrow)}.</Text>
      </View>
      <PrimaryButton testID="done-close" label="Zatvori" onPress={() => router.back()} />
    </View>
  );
}
