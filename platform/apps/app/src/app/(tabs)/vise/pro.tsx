import { useState } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import { Redirect, router } from 'expo-router';

import { PrimaryButton } from '@/components/primary-button';
import { Card, Meta, Screen, useUi } from '@/components/ui';
import { sendProInterest, useAccount } from '@/lib/account';
import { usePref } from '@/lib/prefs';

/**
 * Demand test for Pro (MVP decision 7: no payments in the MVP). It describes an idea and asks one question; it does
 * not promise a feature or a date and shows no price.
 */
export default function Pro() {
  const ui = useUi();
  const sent = usePref('pro.interest') === '1';
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const { enabled, available } = useAccount();
  if (!available) return <Redirect href="/vise" />;
  const send = async () => {
    setBusy(true);
    setFailed(false);
    const ok = await sendProInterest();
    setBusy(false);
    setFailed(!ok);
  };
  return (
    <Screen underHeader title="Sokrat Study Pro" subtitle="ideja za koju pitamo studente" testID="screen-pro">
      <Card>
        <Text style={ui.headline}>Kartice iz tvojih bilješki</Text>
        <Text style={ui.body}>
          Razmišljamo o dodatku koji iz tvojih bilješki ili skripti napravi kartice i kviz za Uči, s izvorom uz svako pitanje. Ništa od toga još ne postoji u aplikaciji.
        </Text>
        <Text style={ui.body}>Bi li ti to koristilo?</Text>
        {sent ? (
          <Text style={ui.body} testID="pro-thanks">Hvala, zabilježili smo da te zanima.</Text>
        ) : !enabled ? (
          <>
            <Meta>Odgovor se bilježi uz tvoj Sokrat Study račun i šalje samo kad si prijavljen i imaš uključeno „Spremaj napredak”.</Meta>
            <PrimaryButton testID="pro-open-racun" label="Otvori Sokrat Study račun" onPress={() => router.push('/vise/racun')} />
          </>
        ) : busy ? (
          <ActivityIndicator />
        ) : (
          <PrimaryButton testID="pro-interest" label="Zanima me" onPress={() => void send()} />
        )}
        {failed ? <Meta>Nema veze s poslužiteljem. Pokušaj kad budeš na internetu.</Meta> : null}
        {enabled ? <Meta>Šalje se samo da te zanima, uz tvoj Sokrat Study račun.</Meta> : null}
      </Card>
    </Screen>
  );
}
