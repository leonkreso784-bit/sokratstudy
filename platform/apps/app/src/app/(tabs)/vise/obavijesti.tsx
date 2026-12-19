import { useEffect } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, Text } from 'react-native';
import { router, type Href } from 'expo-router';
import { SymbolView } from 'expo-symbols';

import { FACULTIES } from '@sokrat/connectors';
import { formatAge } from '@sokrat/core';

import { NoticeList } from '@/components/notice-row';
import { Badge, Card, Meta, Screen, useUi } from '@/components/ui';
import { useNotices } from '@/lib/notices';
import { setPref, usePref } from '@/lib/prefs';
import { useTheme } from '@/theme/use-theme';

export default function Obavijesti() {
  const ui = useUi();
  const { c, radius, space } = useTheme();
  const faculty = usePref('faculty');
  const { items, failed, asOf, loading, refresh } = useNotices();
  const now = new Date();
  const facultyName = FACULTIES.find((f) => f.code === faculty)?.name;

  // Opening the screen marks everything as seen (the Danas count is "newer than seenAt").
  useEffect(() => {
    setPref('notices.seenAt', String(Date.now()));
  }, []);

  return (
    <Screen
      underHeader
      title="Obavijesti"
      subtitle="UNIRI, fakulteti, SC, Srce"
      testID="screen-obavijesti"
      refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void refresh(true)} tintColor={c.primary} />}>
      {facultyName ? (
        <Pressable
          testID="obavijesti-fakultet"
          accessibilityRole="button"
          onPress={() => router.push('/vise/fakultet' as Href)}
          style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.md, backgroundColor: c.surface, borderRadius: radius.card }}>
          <Text style={[ui.body, { flex: 1 }]}>Tvoj fakultet: {facultyName}</Text>
          <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={16} tintColor={c.secondary} />
        </Pressable>
      ) : (
        <Pressable testID="obavijesti-fakultet" accessibilityRole="button" onPress={() => router.push('/vise/fakultet' as Href)}>
          <Card>
            <Text style={ui.body}>Odaberi fakultet da vidiš i njegove obavijesti.</Text>
          </Card>
        </Pressable>
      )}

      {failed.length ? <Meta>Nije se učitalo: {failed.join(', ')}. Prikazano je zadnje spremljeno.</Meta> : null}

      {items ? (
        <>
          <NoticeList items={items} now={now} />
          {asOf ? <Meta>Provjereno {formatAge(asOf, now)}</Meta> : null}
        </>
      ) : loading ? (
        <ActivityIndicator color={c.primary} />
      ) : (
        <Card>
          <Badge kind="stale" label="Nepoznato" />
          <Text style={ui.bodySecondary}>Obavijesti se nisu učitale i još nema spremljene kopije. Povuci prema dolje da pokušaš opet.</Text>
        </Card>
      )}
    </Screen>
  );
}
