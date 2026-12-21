import { Text } from 'react-native';

import type { Notice } from '@sokrat/connectors';
import { formatAge } from '@sokrat/core';

import { NoticeList } from '@/components/notice-row';
import { Card, Meta, useUi } from '@/components/ui';

/** The 3 newest notices, or one quiet line when there never was a copy. */
export function NoticesCard({ items, failed, asOf, now }: { items: Notice[] | null; failed: string[]; asOf: Date | null; now: Date }) {
  const ui = useUi();
  if (!items) {
    return (
      <Card testID="notices-card">
        <Text style={ui.body}>{failed.length > 0 ? 'Obavijesti trenutno nisu dostupne.' : 'Učitavam obavijesti.'}</Text>
      </Card>
    );
  }
  return (
    <>
      <NoticeList items={items.slice(0, 3)} now={now} />
      {asOf ? <Meta style={{ marginHorizontal: 16 }}>{failed.length > 0 ? 'Neki izvori se nisu učitali' : 'Zadnje osvježeno'} · {formatAge(asOf, now)}</Meta> : null}
    </>
  );
}
