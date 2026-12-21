import { Pressable, Text, View } from 'react-native';
import * as WebBrowser from 'expo-web-browser';

import { NOTICE_SOURCES, type Notice } from '@sokrat/connectors';
import { formatAge } from '@sokrat/core';

import { useTheme } from '@/theme/use-theme';

const nameOf = (id: string) => NOTICE_SOURCES.find((s) => s.id === id)?.name ?? id;

/** One official notice: title, source and age, two lines of excerpt. Opens the original in the in-app browser. */
export function NoticeRow({ n, now, last }: { n: Notice; now: Date; last?: boolean }) {
  const { c, type, space } = useTheme();
  const age = formatAge(new Date(n.date), now);
  return (
    <Pressable
      testID="notice-row"
      accessibilityRole="link"
      accessibilityLabel={`${n.title}, ${nameOf(n.sourceId)}, ${age}`}
      onPress={() => void WebBrowser.openBrowserAsync(n.url)}
      style={{ minHeight: 44, paddingVertical: space.sm, paddingHorizontal: space.md, gap: 2, borderBottomWidth: last ? 0 : 1, borderBottomColor: c.hairline }}>
      <Text style={{ fontSize: type.body.size, color: c.ink }}>{n.title}</Text>
      <Text style={{ fontSize: type.footnote.size, color: c.secondary }}>{nameOf(n.sourceId)} · {age}</Text>
      {n.excerpt ? (
        <Text numberOfLines={2} style={{ fontSize: type.subheadline.size, color: c.secondary }}>{n.excerpt}</Text>
      ) : null}
    </Pressable>
  );
}

export const NoticeList = ({ items, now }: { items: Notice[]; now: Date }) => {
  const { c, radius } = useTheme();
  return (
    <View style={{ backgroundColor: c.surface, borderRadius: radius.card, overflow: 'hidden' }}>
      {items.map((n, i) => <NoticeRow key={n.id} n={n} now={now} last={i === items.length - 1} />)}
    </View>
  );
};
