import Constants from 'expo-constants';
import * as WebBrowser from 'expo-web-browser';
import { Platform, Pressable, Switch, Text, View } from 'react-native';

import { NOTICE_SOURCES } from '@sokrat/connectors';

import { Card, Meta, Screen, SectionLabel, useUi } from '@/components/ui';
import { LICENCES, MIT_TEXT } from '@/content/licences';
import { contactEmail } from '@/lib/contact';
import { setPref, usePref } from '@/lib/prefs';
import { useTheme } from '@/theme/use-theme';

interface Source { name: string; owner: string; url: string }

/** Owners per notice source id; a faculty owns its own site. Same list as the privacy policy. */
const OWNER: Record<string, string> = {
  uniri: 'Sveučilište u Rijeci',
  svkri: 'Sveučilišna knjižnica Rijeka',
  srce: 'Srce (Sveučilišni računski centar)',
  svjetionik: 'Studentski centar u Rijeci (scri.hr)',
  veleri: 'Veleučilište u Rijeci',
};
const origin = (u: string) => new URL(u).origin;

const SOURCES: Source[] = [
  { name: 'Jelovnici', owner: 'Studentski centar u Rijeci', url: origin('https://app.scri.hr') },
  ...NOTICE_SOURCES.map((s) => ({ name: s.name, owner: OWNER[s.id] ?? `${s.name}, Sveučilište u Rijeci`, url: origin(s.url) })),
  { name: 'X-ica (ISSP)', owner: 'Srce', url: 'https://issp.srce.hr' },
  { name: 'Prijava (AAI@EduHr)', owner: 'Srce', url: 'https://login.aaiedu.hr' },
  { name: 'Predmeti u katalogu', owner: 'Sokrat Study, studenti FMTU-a', url: 'https://sokratstudy.com' },
];

/** Version and build from expo-constants. The build is the iOS build number or the Android version code, when the build has one. */
function buildOf(): string | null {
  const b = Platform.OS === 'ios' ? Constants.platform?.ios?.buildNumber : Platform.OS === 'android' ? Constants.platform?.android?.versionCode : null;
  return b == null ? null : String(b);
}

export default function OAplikaciji() {
  const ui = useUi();
  const { c, type, space, radius } = useTheme();
  const email = contactEmail();
  const build = buildOf();
  const demo = usePref('demo') === '1';
  const version = Constants.expoConfig?.version ?? '';
  return (
    <Screen underHeader title="O aplikaciji" subtitle="Sokrat Study" testID="screen-o-aplikaciji">
      <Card>
        <Text style={ui.body}>Verzija {version}{build ? ` (${build})` : ''}</Text>
        {email ? <Text style={ui.body} selectable>Kontakt: {email}</Text> : null}
      </Card>

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm, minHeight: 44 }}>
          <Text style={[ui.body, { flex: 1 }]}>Probni podaci (za prikaz)</Text>
          <Switch testID="demo-switch" accessibilityLabel="Probni podaci (za prikaz)" value={demo} onValueChange={(v) => setPref('demo', v ? '1' : '0')} />
        </View>
        <Meta>Prikazuje izmišljene primjere salda, računa i rokova, označene s PRIMJER. Tvoji stvarni podaci se ne mijenjaju i vraćaju se kad isključiš.</Meta>
      </Card>

      <SectionLabel>Izvori podataka</SectionLabel>
      <Meta style={{ marginHorizontal: space.md }}>
        Aplikacija dohvaća javne jelovnike i obavijesti s ovih stranica, a podatke o X-ici tek nakon tvoje prijave. Više u Privatnosti.
      </Meta>
      <View style={{ backgroundColor: c.surface, borderRadius: radius.card, overflow: 'hidden' }}>
        {SOURCES.map((s, i) => (
          <Pressable
            key={s.url + s.name}
            accessibilityRole="link"
            accessibilityLabel={`${s.name}, ${s.owner}`}
            onPress={() => void WebBrowser.openBrowserAsync(s.url)}
            style={{ minHeight: 44, paddingVertical: space.sm, paddingHorizontal: space.md, gap: 2, borderTopWidth: i === 0 ? 0 : 1, borderTopColor: c.hairline }}>
            <Text style={{ fontSize: type.body.size, color: c.ink }}>{s.name}</Text>
            <Text style={{ fontSize: type.footnote.size, color: c.secondary }}>{s.owner} · {s.url.replace('https://', '')}</Text>
          </Pressable>
        ))}
      </View>

      <SectionLabel>Otvoreni kod i licence</SectionLabel>
      <Card>
        {LICENCES.map((l) => (
          <View key={l.name}>
            <Text style={ui.body}>{l.name} {l.version} · {l.licence}</Text>
            <Meta>{l.copyright}</Meta>
          </View>
        ))}
        <Meta style={{ marginTop: space.sm }}>{MIT_TEXT}</Meta>
      </Card>
    </Screen>
  );
}
