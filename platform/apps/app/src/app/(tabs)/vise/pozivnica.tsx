import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Text, TextInput } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { PrimaryButton } from '@/components/primary-button';
import { Card, Meta, Screen, useUi } from '@/components/ui';
import { formatInvite, normalizeInvite, redeemInvite, type InviteResult } from '@/lib/beta';
import { usePref } from '@/lib/prefs';
import { useTheme } from '@/theme/use-theme';

const ERR: Record<Exclude<InviteResult, 'ok'>, string> = {
  invalid: 'Ta pozivnica ne vrijedi ili je već iskorištena. Provjeri slova i pokušaj ponovno.',
  offline: 'Nema veze s poslužiteljem. Pokušaj ponovno kad budeš na internetu.',
};

/** Beta invite: typed, or opened from a link sokrat://vise/pozivnica?kod=XXXX-XXXX. */
export default function Pozivnica() {
  const ui = useUi();
  const { c, type, space } = useTheme();
  const { kod } = useLocalSearchParams<{ kod?: string }>();
  const accepted = usePref('beta.ok') === '1';
  const [typed, setTyped] = useState(kod ? formatInvite(normalizeInvite(kod)) : '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const tried = useRef(false);

  const submit = async (value: string) => {
    setBusy(true);
    setError(null);
    const r = await redeemInvite(value);
    setBusy(false);
    if (r !== 'ok') setError(ERR[r]);
  };

  // A link fills the code in; check it once so the tester only has to tap the link.
  useEffect(() => {
    if (kod && !tried.current && !accepted) {
      tried.current = true;
      void submit(kod);
    }
  }, [kod, accepted]);

  return (
    <Screen underHeader title="Pozivnica" subtitle="zatvoreno testiranje" testID="screen-pozivnica">
      {accepted ? (
        <Card testID="invite-accepted">
          <Text style={ui.headline}>Dobrodošao u testiranje.</Text>
          <Text style={ui.body}>Sad imaš Merlin rokove i ostale testne mogućnosti. Nađeš ih pod Više.</Text>
          <Text style={ui.bodySecondary}>Ako nešto ne radi ili zbunjuje, javi se: to nam je najvažnije.</Text>
          <PrimaryButton testID="invite-done" label="U redu" onPress={() => router.back()} />
        </Card>
      ) : (
        <Card>
          <Text style={ui.body}>Sokrat Study je u zatvorenom testiranju. Pozivnica otključava Merlin rokove i testne mogućnosti. Sokrat Study račun, Uči i sve ostalo rade i bez nje.</Text>
          <TextInput
            testID="invite-input"
            value={typed}
            onChangeText={(t) => { setTyped(t); setError(null); }}
            placeholder="XXXX-XXXX"
            placeholderTextColor={c.secondary}
            autoCapitalize="characters"
            autoCorrect={false}
            maxLength={12}
            accessibilityLabel="Kod pozivnice"
            style={{ minHeight: 44, fontSize: type.body.size, color: c.ink, borderBottomWidth: 1, borderBottomColor: c.hairline, marginTop: space.sm }}
          />
          {error ? <Text style={[ui.body, { color: c.urgent }]} testID="invite-error">{error}</Text> : null}
          {busy ? <ActivityIndicator /> : (
            <PrimaryButton testID="invite-submit" label="Potvrdi pozivnicu" disabled={normalizeInvite(typed).length !== 8} onPress={() => void submit(typed)} />
          )}
          <Meta>Pozivnicu dobivaš osobno od nas. Osobna je, nemoj je dijeliti.</Meta>
        </Card>
      )}
    </Screen>
  );
}
