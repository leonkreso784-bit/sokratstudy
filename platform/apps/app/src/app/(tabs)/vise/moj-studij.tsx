import { ActivityIndicator, Pressable, Switch, Text, View } from 'react-native';
import { Redirect, router } from 'expo-router';

import { countHr, formatAge } from '@sokrat/core';

import { PrimaryButton } from '@/components/primary-button';
import { Card, Meta, Screen, SectionLabel, useUi } from '@/components/ui';
import { matchedSetIds, studyLine } from '@/lib/match-courses';
import { useMerlinFlags } from '@/lib/merlin-cache';
import { useMyStudies } from '@/lib/my-studies';
import { setPref } from '@/lib/prefs';
import { useTheme } from '@/theme/use-theme';

/**
 * Moj studij: the student's university, faculty and programme as Merlin knows them, their courses, and which of them
 * already have a set in Uči. Needs the Merlin sign-in; the calendar link alone has no course data.
 */
export default function MojStudij() {
  const ui = useUi();
  const { c, type, space } = useTheme();
  const flags = useMerlinFlags();
  const s = useMyStudies();
  if (!flags.ui) return <Redirect href="/vise" />;

  const line = s.studies ? studyLine(s.studies) : null;
  const sets = matchedSetIds(s.match);

  if (!s.signedIn) {
    return (
      <Screen underHeader title="Moj studij" subtitle="tvoji kolegiji iz Merlina" testID="screen-moj-studij">
        <Card testID="moj-studij-needs-login">
          <Text style={ui.headline}>{s.mode === 'calendar' ? 'Treba prijava u Merlin' : 'Poveži Merlin'}</Text>
          <Text style={ui.body}>
            {s.mode === 'calendar'
              ? 'Povezan si preko linka kalendara, a on ne sadrži popis kolegija. Moj studij treba prijavu u Merlin.'
              : 'Moj studij čita popis tvojih kolegija iz Merlina, pa treba prijavu u Merlin.'}
          </Text>
          <PrimaryButton testID="moj-studij-open-merlin" label="Otvori Merlin" onPress={() => router.push('/vise/merlin')} />
        </Card>
      </Screen>
    );
  }

  return (
    <Screen underHeader title="Moj studij" subtitle="tvoji kolegiji iz Merlina" testID="screen-moj-studij">
      {s.loading && !s.studies ? <ActivityIndicator style={{ marginTop: space.lg }} /> : null}
      {s.failed ? <Card><Text style={ui.body} testID="moj-studij-error">Merlin se nije učitao. Prikazano je zadnje spremljeno.</Text></Card> : null}

      {s.studies ? (
        <Card testID="moj-studij-header">
          {line ? <Text style={ui.headline} testID="moj-studij-line">{line}</Text> : <Text style={ui.body}>Merlin nije otkrio fakultet i program.</Text>}
          <Meta>{countHr(s.studies.courses.filter((x) => x.isvu !== null).length, ['kolegij', 'kolegija', 'kolegija'])} u Merlinu</Meta>
          {s.asOf ? <Meta>Osvježeno {formatAge(s.asOf, new Date())}</Meta> : null}
        </Card>
      ) : null}

      <Card testID="moj-studij-auto">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 44 }}>
          <Text style={[ui.body, { flex: 1 }]}>Automatski dodaj setove u Uči</Text>
          <Switch
            testID="moj-studij-auto-switch"
            accessibilityLabel="Automatski dodaj setove u Uči"
            value={s.autoAdd}
            trackColor={{ true: c.primary }}
            onValueChange={(on) => {
              setPref('studies.autoAdd', on ? '1' : '0');
              if (on) void s.addMatched();
            }}
          />
        </View>
        <Meta>Setovi za tvoje kolegije dodaju se sami kad Sokrat Study pročita Merlin.</Meta>
      </Card>

      {s.studies && s.match.matched.length ? (
        <>
          <SectionLabel>Ima set</SectionLabel>
          <View style={{ backgroundColor: c.surface, borderRadius: 16, overflow: 'hidden' }}>
            {s.match.matched.map((m, i) => {
              const inUci = m.sets.length > 0 && m.sets.every((x) => s.installedIds.has(x.id));
              const first = m.sets.find((x) => s.installedIds.has(x.id)) ?? m.sets[0]!;
              return (
                <Pressable
                  key={m.study.merlinId}
                  testID={`moj-studij-matched-${m.study.merlinId}`}
                  accessibilityRole="button"
                  disabled={!s.installedIds.has(first.id)}
                  onPress={() => router.push({ pathname: '/uci/[courseId]', params: { courseId: first.id } })}
                  style={{ minHeight: 56, justifyContent: 'center', paddingHorizontal: space.md, paddingVertical: space.sm, borderTopWidth: i ? 1 : 0, borderTopColor: c.hairline }}>
                  <Text style={{ fontSize: type.body.size, color: c.ink }}>{m.study.name}</Text>
                  <Text style={{ fontSize: type.footnote.size, color: inUci ? c.primary : c.secondary }}>{inUci ? 'U Uči' : 'Set je spreman za dodavanje'}</Text>
                </Pressable>
              );
            })}
          </View>
          {sets.length ? <Meta>{countHr(sets.length, ['set', 'seta', 'setova'])} u katalogu za tvoje kolegije</Meta> : null}
        </>
      ) : null}

      {s.studies && s.match.unmatched.length ? (
        <>
          <SectionLabel>Nema seta</SectionLabel>
          {s.match.unmatched.map((u) => (
            <Card key={u.merlinId} testID={`moj-studij-unmatched-${u.merlinId}`}>
              <Text style={ui.body}>{u.name}</Text>
              <Meta>Još nema seta za ovaj kolegij.</Meta>
              <Text
                testID={`moj-studij-send-${u.merlinId}`}
                accessibilityRole="button"
                accessibilityState={{ disabled: true }}
                style={[ui.body, { color: c.secondary, minHeight: 44, textAlignVertical: 'center' }]}>
                Pošalji gradivo
              </Text>
              <Meta>Stiže u idućoj verziji.</Meta>
            </Card>
          ))}
        </>
      ) : null}

      {s.studies && !s.catalogue.data && s.catalogue.error ? <Meta>Katalog se ne može učitati, pa se setovi ne mogu povezati.</Meta> : null}

      <Pressable testID="moj-studij-refresh" accessibilityRole="button" onPress={() => void s.refresh(true)} style={{ minHeight: 44, justifyContent: 'center' }}>
        <Text style={{ fontSize: type.body.size, color: c.primary }}>Osvježi</Text>
      </Pressable>
    </Screen>
  );
}
