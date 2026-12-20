import { useState } from 'react';
import { Linking, Platform, Pressable, Switch, Text, View } from 'react-native';
import ExpoDateTimePicker from '@expo/ui/community/datetime-picker';

import { Card, Meta, Screen, useUi } from '@/components/ui';
import { useMerlinFlags } from '@/lib/merlin-cache';
import { setPref, usePref, type PrefKey } from '@/lib/prefs';
import { requestReminderPermission, syncReminders, useReminderPermission } from '@/lib/reminders';
import { useTheme } from '@/theme/use-theme';

const pad = (n: number) => String(n).padStart(2, '0');
const parse = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return new Date(2026, 0, 1, h ?? 19, m ?? 0);
};

type SwitchKey = Extract<PrefKey, 'reminders.study' | 'reminders.exam' | 'reminders.subsidy' | 'reminders.deadline'>;

export default function Podsjetnici() {
  const ui = useUi();
  const { c, type, radius, space, dark } = useTheme();
  const [perm, refreshPerm] = useReminderPermission();
  const merlinReal = useMerlinFlags().real;
  const study = usePref('reminders.study') === '1';
  const exam = usePref('reminders.exam') === '1';
  const subsidy = usePref('reminders.subsidy') === '1';
  const deadline = usePref('reminders.deadline') === '1';
  const studyTime = usePref('reminders.studyTime');
  const [open, setOpen] = useState(false);

  // The permission is asked here, when a switch is turned on, and never at launch.
  const toggle = async (key: SwitchKey, on: boolean) => {
    setPref(key, on ? '1' : '0');
    if (on) {
      await requestReminderPermission();
      await refreshPerm();
    }
    await syncReminders();
  };
  const setTime = (d: Date) => {
    setPref('reminders.studyTime', `${pad(d.getHours())}:${pad(d.getMinutes())}`);
    void syncReminders();
  };

  const row = { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.md } as const;
  const line = <View style={{ height: 1, backgroundColor: c.hairline, marginLeft: space.md }} />;
  const sw = (testID: string, label: string, key: SwitchKey, value: boolean) => (
    <View style={row}>
      <Text style={[ui.body, { flex: 1 }]}>{label}</Text>
      <Switch testID={testID} accessibilityLabel={label} value={value} onValueChange={(v) => void toggle(key, v)} trackColor={{ true: c.primary }} />
    </View>
  );

  return (
    <Screen underHeader title="Podsjetnici" subtitle="Lokalno na telefonu, bez poslužitelja" testID="screen-podsjetnici">
      {perm === 'denied' ? (
        <Card>
          <Text style={ui.body}>Obavijesti su isključene u postavkama telefona.</Text>
          <Pressable testID="podsjetnici-postavke" accessibilityRole="button" onPress={() => void Linking.openSettings()} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={{ fontSize: type.body.size, color: c.primary }}>Otvori postavke</Text>
          </Pressable>
        </Card>
      ) : null}
      {perm === 'undetermined' && (study || exam || subsidy || deadline) ? (
        <Card>
          <Text style={ui.body}>Za podsjetnike Sokrat Study treba dopuštenje za obavijesti.</Text>
          <Pressable
            testID="podsjetnici-dopusti"
            accessibilityRole="button"
            onPress={async () => {
              await requestReminderPermission();
              await refreshPerm();
              await syncReminders();
            }}
            style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={{ fontSize: type.body.size, color: c.primary }}>Dopusti obavijesti</Text>
          </Pressable>
        </Card>
      ) : null}

      <View style={{ backgroundColor: c.surface, borderRadius: radius.card, overflow: 'hidden' }}>
        {sw('switch-study', 'Dnevno učenje', 'reminders.study', study)}
        {line}
        {Platform.OS === 'android' ? (
          <Pressable testID="pick-study-time" accessibilityRole="button" onPress={() => setOpen(true)} style={row}>
            <Text style={[ui.body, { flex: 1 }]}>Vrijeme</Text>
            <Text style={{ fontSize: type.body.size, color: c.primary }}>{studyTime}</Text>
          </Pressable>
        ) : (
          <View style={row}>
            <Text style={[ui.body, { flex: 1 }]}>Vrijeme</Text>
            <ExpoDateTimePicker value={parse(studyTime)} mode="time" display="compact" accentColor={c.primary} locale="hr_HR" themeVariant={dark ? 'dark' : 'light'} onValueChange={(_, d) => setTime(d)} />
          </View>
        )}
        {line}
        {sw('switch-exam', 'Dan prije kolokvija', 'reminders.exam', exam)}
        {line}
        {sw('switch-subsidy', 'Novo razdoblje potpore za prehranu', 'reminders.subsidy', subsidy)}
        {merlinReal ? (
          <>
            {line}
            {sw('switch-deadline', 'Rokovi iz Merlina (72, 24 i 3 h prije)', 'reminders.deadline', deadline)}
          </>
        ) : null}
      </View>
      <Meta>
        Podsjetnik za učenje stiže samo ako je za danas ostalo kartica. Podsjetnik o potpori traži prijavu u X-icu. Nije pouzdano za svaku minutu: telefon ih može malo odgoditi.
      </Meta>
      {Platform.OS === 'android' && open ? (
        <ExpoDateTimePicker
          value={parse(studyTime)}
          mode="time"
          is24Hour
          accentColor={c.primary}
          themeVariant={dark ? 'dark' : 'light'}
          positiveButton={{ label: 'Odaberi' }}
          negativeButton={{ label: 'Odustani' }}
          onValueChange={(_, d) => {
            setOpen(false);
            setTime(d);
          }}
          onDismiss={() => setOpen(false)}
        />
      ) : null}
    </Screen>
  );
}
