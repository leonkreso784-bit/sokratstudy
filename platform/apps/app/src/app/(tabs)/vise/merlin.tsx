import { useState } from 'react';
import { ActivityIndicator, Pressable, Text, TextInput } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Redirect, router, type Href } from 'expo-router';

import { formatAge, pluralHr } from '@sokrat/core';

import { DemoBadge } from '@/components/demo-badge';
import { MerlinLogin } from '@/components/merlin-login';
import { PrimaryButton } from '@/components/primary-button';
import { Card, Meta, Screen, SectionLabel, useUi } from '@/components/ui';
import { setPref, usePref } from '@/lib/prefs';
import { CALENDAR_BROKEN, merlinUiShown, setCalendarUrl, signOut, useMerlin } from '@/lib/merlin';
import { useTheme } from '@/theme/use-theme';

/**
 * Merlin for beta testers. First a plain notice (unofficial, read-only, nothing leaves the phone), then two ways in:
 * the student's calendar link from Merlin (no login, recommended) or the full AAI sign-in.
 */
export default function Merlin() {
  const ui = useUi();
  const { c, type, space } = useTheme();
  const m = useMerlin();
  const demo = usePref('demo') === '1';
  const accepted = usePref('merlin.enabled') === '1';
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  if (!merlinUiShown()) return <Redirect href="/vise" />;
  const n = m.deadlines?.length ?? 0;

  const saveLink = async (value: string) => {
    setSaving(true);
    setLinkError(null);
    const ok = await setCalendarUrl(value);
    setSaving(false);
    if (!ok) {
      setLinkError('To nije link Merlin kalendara. Treba početi s https://moodle.srce.hr/ i sadržavati export_execute.php.');
      return;
    }
    setLink('');
    void m.refresh(true);
  };

  const calendarCard = (
    <>
            <SectionLabel>Preporučeno: link kalendara</SectionLabel>
            <Card testID="merlin-calendar">
              <Text style={ui.body}>Bez prijave. U Merlinu otvori Kalendar, pa Izvoz kalendara (Export calendar), odaberi „Svi događaji” i „Nedavni i sljedeći”, pa „Dohvati URL kalendara”. Kopiraj link i zalijepi ga ovdje.</Text>
              <TextInput
                testID="merlin-calendar-input"
                value={link}
                onChangeText={(t) => { setLink(t); setLinkError(null); }}
                placeholder="https://moodle.srce.hr/..."
                placeholderTextColor={c.secondary}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="url"
                accessibilityLabel="Link Merlin kalendara"
                style={{ minHeight: 44, fontSize: type.body.size, color: c.ink, borderBottomWidth: 1, borderBottomColor: c.hairline, marginTop: space.sm }}
              />
              {linkError ? <Text style={[ui.body, { color: c.urgent }]} testID="merlin-calendar-error">{linkError}</Text> : null}
              {saving ? <ActivityIndicator /> : link.trim() ? (
                <PrimaryButton testID="merlin-calendar-save" label="Poveži kalendar" onPress={() => void saveLink(link)} />
              ) : (
                <PrimaryButton
                  testID="merlin-calendar-paste"
                  label="Zalijepi link"
                  onPress={() => void Clipboard.getStringAsync().then((t) => (t ? saveLink(t) : setLinkError('Međuspremnik je prazan. Prvo kopiraj link u Merlinu.')))}
                />
              )}
              <Meta>Link je tvoj osobni ključ za kalendar. Ostaje samo na ovom mobitelu, nikome ga ne šalji.</Meta>
            </Card>
    </>
  );

  if (!accepted) {
    return (
      <Screen underHeader title="Merlin" subtitle="rokovi zadaća i kvizova" testID="screen-merlin">
        <Card testID="merlin-notice">
          <Text style={ui.headline}>Prije nego uključiš</Text>
          <Text style={ui.body}>Merlin u Sokrat Studyju je dio zatvorenog testiranja. Sokrat Study nije službena aplikacija Srca ni fakulteta.</Text>
          <Text style={ui.body}>Sokrat Study samo čita rokove zadaća i kvizova. Ne čita poruke ni forume i ništa ne šalje u Merlin.</Text>
          <Text style={ui.body}>Rokovi i pristup Merlinu ostaju samo na ovom mobitelu. Ne idu na poslužitelj Sokrat Studyja.</Text>
          <PrimaryButton testID="merlin-accept" label="Razumijem, uključi" onPress={() => setPref('merlin.enabled', '1')} />
        </Card>
      </Screen>
    );
  }

  return (
    <Screen underHeader title="Merlin" subtitle="rokovi zadaća i kvizova" testID="screen-merlin">
      <DemoBadge />
      {m.error ? <Card><Text style={ui.body} testID="merlin-error">{m.error}</Text></Card> : null}
      {m.signedIn ? (
        <Card testID="merlin-signed-in">
          <Meta>{m.mode === 'calendar' ? 'POVEZANO PREKO KALENDARA' : 'AKADEMSKA GODINA'}</Meta>
          {m.mode === 'calendar' ? null : <Text style={ui.headline}>{m.year}./{Number(m.year) + 1}.</Text>}
          <Text style={ui.body} testID="merlin-count">
            {m.deadlines ? `${n} ${pluralHr(n, ['rok', 'roka', 'rokova'])} u idućih 60 dana` : 'Rokovi se još nisu učitali.'}
          </Text>
          {m.loading ? <ActivityIndicator /> : null}
          {m.asOf ? <Meta>Osvježeno {formatAge(m.asOf, new Date())}</Meta> : null}
          {demo ? (
            <>
              <Text testID="merlin-signout-disabled" accessibilityRole="button" accessibilityState={{ disabled: true }} style={[ui.body, { color: c.secondary, minHeight: 44 }]}>Odjavi se</Text>
              <Meta>Isključi probne podatke da bi upravljao svojim podacima.</Meta>
            </>
          ) : (
            <Pressable testID="merlin-signout" accessibilityRole="button" onPress={() => void signOut()} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={[ui.body, { color: c.primary }]}>{m.mode === 'calendar' ? 'Odspoji kalendar' : 'Odjavi se'}</Text>
            </Pressable>
          )}
        </Card>
      ) : null}
      {m.signedIn && m.mode === 'login' ? (
        <Card testID="merlin-moj-studij">
          <Text style={ui.headline}>Moj studij</Text>
          <Text style={ui.body}>Sokrat Study može iz Merlina pročitati tvoje kolegije i dodati setove u Uči.</Text>
          <PrimaryButton testID="merlin-open-moj-studij" label="Otvori Moj studij" onPress={() => router.push('/vise/moj-studij' as Href)} />
        </Card>
      ) : null}
      {m.signedIn && m.mode === 'calendar' && (m.error === CALENDAR_BROKEN || m.error?.startsWith('Počela je nova')) ? calendarCard : null}
      {m.signedIn ? null : (
        <>
          {calendarCard}
          <SectionLabel>Ili: prijava u Merlin</SectionLabel>
          <Card testID="merlin-signed-out">
            <Text style={ui.body}>Prijava na službenoj AAI@EduHr stranici. Sokrat Study ne vidi lozinku.</Text>
            <PrimaryButton testID="merlin-signin" label="Prijavi se u Merlin" onPress={() => setOpen(true)} />
          </Card>
        </>
      )}
      <MerlinLogin visible={open} onClose={() => setOpen(false)} onDone={() => { setOpen(false); void m.refresh(true); }} />
    </Screen>
  );
}
