import { useState } from 'react';
import { Alert, Pressable, Share, Text } from 'react-native';

import { looksLikeForcedPasswordChange, nextSubsidyPeriodStart, parseIsspSummary, parseReceiptList } from '@sokrat/connectors';
import { formatAge, zagrebParts } from '@sokrat/core';

import { DemoBadge } from '@/components/demo-badge';
import { IsspLogin, type IsspCapture } from '@/components/issp-login';
import { Badge, Card, Meta, Screen, SectionLabel, useUi } from '@/components/ui';
import { getPref, setPref, usePref } from '@/lib/prefs';
import { clearXica, eur, setReceipts, setXica, useReceipts, useXica } from '@/lib/xica-store';
import { useTheme } from '@/theme/use-theme';

const DEMO_LOCK = 'Isključi probne podatke da bi upravljao svojim podacima.';

/** Once, before the first AAI login: what the X-ica login is and is not. */
function withNotice(open: () => void) {
  if (getPref('xica.consent') === '1') return open();
  Alert.alert(
    'Prije prve prijave',
    'Sokrat Study nije službena aplikacija Srca. Prijavljuješ se na službenoj stranici login.aaiedu.hr, a Sokrat Study lozinku ne vidi i ne sprema. Saldo i računi ostaju samo na ovom mobitelu.',
    [
      { text: 'Odustani', style: 'cancel' },
      { text: 'Razumijem', onPress: () => { setPref('xica.consent', '1'); open(); } },
    ],
  );
}

export default function Xica() {
  const { c, radius, space } = useTheme();
  const ui = useUi();
  const [open, setOpen] = useState(false);
  const [pages, setPages] = useState<IsspCapture[]>([]);
  const [pwChange, setPwChange] = useState(false);
  const latest = pages[pages.length - 1];
  const demo = usePref('demo') === '1';
  const xica = useXica();
  const sum = xica?.summary;
  const receipts = useReceipts();
  const p = zagrebParts(new Date());
  const next = nextSubsidyPeriodStart(p.year, p.month, p.day);

  return (
    <Screen underHeader title="X-ica" subtitle="stanje i računi" testID="screen-xica">
      <DemoBadge />
      {pwChange ? (
        <Card><Badge kind="urgent" label="Stani" /><Text style={ui.body}>AAI traži promjenu lozinke. Promijeni je na službenoj stranici, aplikacija se do tada neće prijavljivati (inače se račun zaključa nakon 5 pokušaja).</Text></Card>
      ) : null}
      <Card testID="xica-balance">
        <Meta>RASPOLOŽIVI SALDO</Meta>
        <Text style={ui.figure}>{sum ? eur(sum.balance) : 'nepoznato'}</Text>
        {sum && !sum.hasMealRight ? (
          <>
            <Badge kind="stale" label="Nemaš pravo na prehranu" />
            <Text style={ui.bodySecondary}>ISSP kaže: {sum.level}. Zato su saldo i potpora 0. Uvjete vidiš na issp.srce.hr/student pod „Kriterij dodjele prava na prehranu“.</Text>
          </>
        ) : null}
        {sum && sum.hasMealRight ? (
          <Text style={ui.bodySecondary}>Potrošeno danas {eur(sum.spentToday)} · dnevna potpora {eur(sum.dailySubsidy)} · novo razdoblje od {next.d}.{next.m}.</Text>
        ) : null}
        {xica ? <Meta>ISSP · {formatAge(xica.at, new Date())}</Meta> : latest ? <Meta>ISSP · stranica učitana, ali ne nalazim stanje (možda se izgled promijenio)</Meta> : <Meta>Još nisi prijavljen.</Meta>}
      </Card>
      <Pressable testID="login-issp" onPress={() => withNotice(() => setOpen(true))} style={{ height: 50, borderRadius: radius.full, backgroundColor: c.primaryFill, alignItems: 'center', justifyContent: 'center', marginTop: space.md }}>
        <Text style={[ui.headline, { color: c.onPrimary }]}>{latest ? 'Osvježi preko AAI@EduHr' : 'Prijava preko AAI@EduHr'}</Text>
      </Pressable>
      <Meta style={{ textAlign: 'center' }}>Otvara službenu stranicu login.aaiedu.hr. Aplikacija ne vidi lozinku.</Meta>

      <SectionLabel>Računi · zadnjih 30 dana</SectionLabel>
      {receipts ? (
        <Card testID="xica-receipts">
          {receipts.list.length === 0 ? <Text style={ui.body}>Nema računa u zadnjih 30 dana.</Text> : null}
          {receipts.list.map((r, i) => (
            <Text key={i} style={ui.body}>
              {r.date.slice(8)}.{r.date.slice(5, 7)}. {r.time} · {r.restaurant} · <Text style={{ fontWeight: '600' }}>{r.currency === 'EUR' ? eur(r.total) : `${r.total.toFixed(2).replace('.', ',')} kn`}</Text>
              {r.subsidy > 0 ? ` (potpora ${eur(r.subsidy)})` : ''}
            </Text>
          ))}
          <Meta>ISSP · {formatAge(receipts.at, new Date())}</Meta>
        </Card>
      ) : (
        <Card><Text style={ui.bodySecondary}>Nepoznato. U M0 se računi učitaju kad u prijavi otvoriš „Prikaz liste osobnih računa“.</Text></Card>
      )}

      {demo ? (
        <>
          <Text testID="clear-xica-disabled" accessibilityRole="button" accessibilityState={{ disabled: true }} style={[ui.headline, { color: c.secondary, textAlign: 'center', minHeight: 44, marginTop: space.md }]}>Obriši podatke s ovog telefona</Text>
          <Meta style={{ textAlign: 'center' }}>{DEMO_LOCK}</Meta>
        </>
      ) : xica || receipts ? (
        <Pressable
          testID="clear-xica"
          accessibilityRole="button"
          onPress={() =>
            Alert.alert('Obrisati podatke s ovog telefona?', 'Spremljeni saldo i računi bit će izbrisani. Ponovno ih učitaš novom prijavom.', [
              { text: 'Odustani', style: 'cancel' },
              { text: 'Obriši', style: 'destructive', onPress: () => { clearXica(); setPages([]); } },
            ])
          }
          style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center', marginTop: space.md }}
        >
          <Text style={[ui.headline, { color: c.primary }]}>Obriši podatke s ovog telefona</Text>
        </Pressable>
      ) : null}

      {__DEV__ && pages.length ? (
        <>
          <SectionLabel>M0 test: učitane ISSP stranice</SectionLabel>
          {pages.map((p, i) => (
            <Card key={i}>
              <Text style={ui.body} numberOfLines={1}>{p.url}</Text>
              <Meta>{Math.round(p.html.length / 1024)} KB · {formatAge(p.at, new Date())}</Meta>
              <Pressable onPress={() => Share.share({ message: p.html })} style={{ minHeight: 44, justifyContent: 'center' }}>
                <Text style={[ui.headline, { color: c.primary }]}>Podijeli HTML (samo za razvoj)</Text>
              </Pressable>
            </Card>
          ))}
        </>
      ) : null}

      <IsspLogin
        visible={open}
        onClose={() => setOpen(false)}
        onCapture={(c) => {
          setPages((prev) => [...prev.filter((x) => x.url !== c.url), c]);
          const summary = parseIsspSummary(c.text);
          if (summary) setXica({ summary, at: c.at });
          const list = parseReceiptList(c.html);
          if (list) setReceipts(list, c.at);
        }}
        onOtherPage={(_, text) => looksLikeForcedPasswordChange(text) && setPwChange(true)}
      />
    </Screen>
  );
}
