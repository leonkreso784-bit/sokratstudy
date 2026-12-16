import { useState } from 'react';
import { router } from 'expo-router';
import { Text, TextInput, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { PrivateBadge } from '@/components/badges';
import { PrimaryButton } from '@/components/primary-button';
import { Card, Screen, SectionLabel, useUi } from '@/components/ui';
import { pickDeckFile, saveImport, type PreparedImport } from '@/lib/import-file';
import { hr } from '@/lib/hr';
import { useTheme } from '@/theme/use-theme';

export default function ImportScreen() {
  const ui = useUi();
  const { c, type } = useTheme();
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<PreparedImport | null>(null);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);

  const pick = async () => {
    setBusy(true);
    try {
      const r = await pickDeckFile();
      if (r.ok) {
        setError(null);
        setPrepared(r.prepared);
        setName(r.prepared.defaultName);
      } else if (!r.canceled) {
        // Nothing was written; keep the previous pick out of the way so the error is the only thing to act on.
        setPrepared(null);
        setError(r.message);
      }
    } finally {
      setBusy(false);
    }
  };

  const save = () => {
    if (!prepared) return;
    try {
      const { courseId } = saveImport(prepared, name);
      router.dismissTo('/uci');
      router.push({ pathname: '/uci/[courseId]', params: { courseId } });
    } catch {
      // The upsert is one transaction, so nothing was written.
      setError('Spremanje nije uspjelo. Pokušaj ponovno.');
    }
  };

  return (
    <Screen title="Dodaj predmet" subtitle="Datoteka .json ili .js. Ostaje samo na ovom uređaju." testID="screen-import" underHeader>
      {error ? (
        <Card testID="import-error">
          {error.split('\n').map((line, i) =>
            i === 0 ? (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <SymbolView name={{ ios: 'exclamationmark.circle', android: 'error', web: 'error' }} size={type.body.size} tintColor={c.ink} />
                <Text accessibilityRole="alert" style={{ flexShrink: 1, fontSize: type.body.size, fontWeight: '600', color: c.ink }}>{line}</Text>
              </View>
            ) : (
              <Text key={i} style={ui.bodySecondary}>{line}</Text>
            ),
          )}
        </Card>
      ) : null}

      {prepared ? (
        <>
          <SectionLabel>Naziv</SectionLabel>
          <Card>
            <TextInput
              testID="import-name"
              value={name}
              onChangeText={setName}
              placeholder="Moj predmet"
              placeholderTextColor={c.secondary}
              accessibilityLabel="Naziv predmeta"
              returnKeyType="done"
              style={{ minHeight: 44, fontSize: type.body.size, color: c.ink }}
            />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <Text style={ui.bodySecondary}>{hr.cards(prepared.deck.cards.length)}</Text>
              <PrivateBadge />
            </View>
          </Card>
          <View style={{ marginTop: 12, gap: 8 }}>
            <PrimaryButton testID="import-save" label="Dodaj predmet" onPress={save} />
          </View>
        </>
      ) : null}

      <View style={{ marginTop: 12 }}>
        <PrimaryButton testID="import-pick" label={prepared ? 'Odaberi drugu datoteku' : 'Odaberi datoteku'} disabled={busy} onPress={pick} />
      </View>
    </Screen>
  );
}
