import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, Switch, Text, TextInput, View } from 'react-native';
import { Redirect } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';

import { formatAge } from '@sokrat/core';

import { PrimaryButton } from '@/components/primary-button';
import { Card, Meta, Screen, SectionLabel, useUi } from '@/components/ui';
import { checkLegacyLinked, deleteAccount, linkWithStudy, restoreWithKey, setSyncEnabled, signInWithStudy, signOutStudy, syncNow, useAccount, type LinkResult, type LoginOutcome, type RestoreResult } from '@/lib/account';
import { useTheme } from '@/theme/use-theme';

const ERR: Record<string, string> = {
  offline: 'Nema veze s poslužiteljem. Napredak je spremljen na mobitelu i poslat će se kasnije.',
  timeout: 'Poslužitelj se nije javio na vrijeme. Pokušat ćemo ponovno.',
  more: 'Spremljen je dio napretka; ostatak se šalje pri sljedećem spremanju.',
  unauthorized: 'Prijava je istekla ili ovaj mobitel više nije povezan s računom. Prijavi se ponovno sa Sokrat Study računom.',
};
const LOGIN_ERR: Record<Exclude<LoginOutcome, 'ok' | 'cancelled'>, string> = {
  denied: 'Prijava je odbijena. Pokušaj ponovno.',
  offline: 'Nema veze s poslužiteljem. Pokušaj kad budeš na internetu.',
  error: 'Prijava nije uspjela. Pokušaj ponovno.',
};
const LINK_ERR: Record<Exclude<LinkResult, 'ok' | 'cancelled'>, string> = {
  denied: LOGIN_ERR.denied,
  offline: LOGIN_ERR.offline,
  error: 'Povezivanje nije uspjelo. Pokušaj ponovno.',
  already_linked: 'Taj Sokrat Study račun već je povezan s drugim mobitelom. Prijavi se njime umjesto povezivanja.',
};
const STUDY_URL = 'https://www.sokratstudy.com';
const RESTORE_ERR: Record<Exclude<RestoreResult, 'ok'>, string> = {
  bad_key: 'Ključ ima 20 znakova, slova i brojke. Provjeri je li dobro prepisan.',
  unknown_key: 'Taj ključ ne postoji. Možda je na drugom mobitelu napravljen noviji.',
  offline: 'Nema veze s poslužiteljem. Pokušaj kad budeš na internetu.',
  error: 'Vraćanje nije uspjelo. Pokušaj ponovno.',
  pending: 'Mobitel je povezan s računom. Napredak će se vratiti čim bude veze s poslužiteljem.',
};

export default function Racun() {
  const ui = useUi();
  const { c, type, space } = useTheme();
  const a = useAccount();
  const [busy, setBusy] = useState<'login' | 'link' | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [showRestore, setShowRestore] = useState(false);
  const [typed, setTyped] = useState('');
  const [restoring, setRestoring] = useState(false);
  const [restoreMsg, setRestoreMsg] = useState<string | null>(null);
  const legacy = a.legacy;
  useEffect(() => {
    if (legacy) void checkLegacyLinked();
  }, [legacy]);
  if (!a.available) return <Redirect href="/vise" />;

  const login = async () => {
    setBusy('login');
    setMsg(null);
    const r = await signInWithStudy();
    setBusy(null);
    if (r !== 'ok' && r !== 'cancelled') setMsg(LOGIN_ERR[r]);
  };
  const link = async () => {
    setBusy('link');
    setMsg(null);
    const r = await linkWithStudy();
    setBusy(null);
    if (r === 'ok') setMsg('Račun je povezan sa Sokrat Study računom.');
    else if (r !== 'cancelled') setMsg(LINK_ERR[r]);
  };
  const askSignOut = () =>
    Alert.alert('Odjava?', 'Napredak ostaje na mobitelu i na poslužitelju. Prijavom se opet spaja s računom.', [
      { text: 'Odustani', style: 'cancel' },
      { text: 'Odjava', onPress: () => void signOutStudy() },
    ]);
  const restore = async () => {
    setRestoring(true);
    setRestoreMsg(null);
    const r = await restoreWithKey(typed);
    setRestoring(false);
    if (r === 'ok') {
      setTyped('');
      setRestoreMsg('Napredak je vraćen.');
    } else setRestoreMsg(RESTORE_ERR[r]);
  };
  const askDelete = () =>
    Alert.alert(
      'Obrisati podatke na poslužitelju?',
      'Briše se sve što Sokrat Study sprema na poslužitelju: napredak, datumi ispita i prijave grešaka. Sokrat Study račun ostaje. Na ovom mobitelu sve ostaje.',
      [
        { text: 'Odustani', style: 'cancel' },
        {
          text: 'Obriši',
          style: 'destructive',
          onPress: () => void deleteAccount().then((ok) => !ok && Alert.alert('Brisanje nije uspjelo', 'Nema veze s poslužiteljem. Pokušaj ponovno.')),
        },
      ],
    );

  const status = a.status;
  const linkText = (label: string, onPress: () => void, testID?: string) => (
    <Pressable testID={testID} accessibilityRole="link" onPress={onPress} style={{ minHeight: 44, justifyContent: 'center' }}>
      <Text style={{ fontSize: type.body.size, color: c.primary }}>{label}</Text>
    </Pressable>
  );
  return (
    <Screen underHeader title="Sokrat Study račun" subtitle="isti račun kao na sokratstudy.com" testID="screen-racun">
      <Card testID="account-card">
        {a.studyLoggedIn ? (
          <>
            <Text style={ui.headline}>Sokrat Study račun</Text>
            <Text testID="account-in-use" style={ui.body}>{a.email ? `Prijavljen si kao ${a.email}.` : 'Prijavljen si sa Sokrat Study računom.'}</Text>
            {linkText('Odjava', askSignOut, 'study-logout')}
          </>
        ) : (
          <>
            {legacy ? <Text testID="account-in-use" style={ui.body}>Na ovom mobitelu koristiš stari račun, bez e-maila.</Text> : null}
            {busy === 'login' ? <ActivityIndicator /> : (
              <PrimaryButton testID="study-login" label="Prijava sa Sokrat Study računom" onPress={() => void login()} />
            )}
            <Meta>Isti račun kao na sokratstudy.com. Nemaš ga? Napravi ga ondje besplatno.</Meta>
            {linkText('Otvori sokratstudy.com', () => void WebBrowser.openBrowserAsync(STUDY_URL), 'study-site')}
          </>
        )}
        {msg ? <Meta testID="account-message">{msg}</Meta> : null}
      </Card>

      {legacy && a.legacyLinked !== true ? (
        <Card testID="link-card">
          <Text style={ui.body}>Stari račun ovog mobitela možeš prebaciti na Sokrat Study račun. Napredak se čuva.</Text>
          {busy === 'link' ? <ActivityIndicator /> : (
            <PrimaryButton testID="study-link" label="Poveži sa Sokrat Study računom" onPress={() => void link()} />
          )}
        </Card>
      ) : null}

      {a.hasAccount ? (
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm, minHeight: 44 }}>
            <Text style={[ui.body, { flex: 1 }]}>Spremaj napredak</Text>
            <Switch testID="sync-switch" accessibilityLabel="Spremaj napredak" value={a.enabled} onValueChange={setSyncEnabled} />
          </View>
          <Meta>
            Sprema napredak u javnim predmetima iz kataloga (ocjene kartica i datume ispita) na poslužitelj Sokrat Studyja, uz tvoj Sokrat Study račun.
            Predmeti iz tvojih datoteka, X-ica i Merlin ostaju samo na ovom mobitelu.
          </Meta>
          {a.enabled ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 32 }}>
              {a.busy ? <ActivityIndicator /> : null}
              <Meta testID="sync-status" style={{ flex: 1 }}>
                {a.busy
                  ? 'Spremam...'
                  : status?.ok
                    ? `Spremljeno ${formatAge(new Date(status.at), new Date())}.`
                    : status?.error
                      ? ERR[status.error] ?? 'Spremanje trenutno ne radi. Pokušat ćemo ponovno.'
                      : 'Još nije spremljeno.'}
              </Meta>
              {!a.busy ? (
                <Pressable accessibilityRole="button" onPress={() => void syncNow(true)} style={{ minHeight: 44, justifyContent: 'center' }}>
                  <Text style={{ fontSize: type.body.size, color: c.primary }}>Spremi sad</Text>
                </Pressable>
              ) : null}
            </View>
          ) : null}
        </Card>
      ) : status?.error === 'unauthorized' ? (
        <Card><Meta testID="sync-status">{ERR.unauthorized}</Meta></Card>
      ) : null}

      {!a.studyLoggedIn ? (
        <>
          {linkText(showRestore ? 'Sakrij ključ za oporavak' : 'Imaš ključ za oporavak starog računa?', () => setShowRestore((v) => !v), 'restore-toggle')}
          {showRestore ? (
            <Card>
              <TextInput
                testID="restore-input"
                value={typed}
                onChangeText={setTyped}
                placeholder="XXXXX-XXXXX-XXXXX-XXXXX"
                placeholderTextColor={c.secondary}
                autoCapitalize="characters"
                autoCorrect={false}
                accessibilityLabel="Ključ za oporavak"
                style={{ minHeight: 44, fontSize: type.body.size, color: c.ink, borderBottomWidth: 1, borderBottomColor: c.hairline }}
              />
              {restoring ? <ActivityIndicator /> : (
                <PrimaryButton testID="restore-button" label="Vrati napredak" disabled={typed.replace(/[\s-]/g, '').length < 20} onPress={() => void restore()} />
              )}
              {restoreMsg ? <Meta testID="restore-message">{restoreMsg}</Meta> : null}
              <Meta>Samo za testere sa starim računom. Nakon vraćanja možeš ga povezati sa Sokrat Study računom.</Meta>
            </Card>
          ) : null}
        </>
      ) : null}

      {a.hasAccount ? (
        <Pressable testID="delete-account" accessibilityRole="button" onPress={askDelete} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: space.md }}>
          <Text style={{ fontSize: type.body.size, color: c.primary }}>Obriši podatke na poslužitelju</Text>
        </Pressable>
      ) : null}
    </Screen>
  );
}
