import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import type { Card } from '@sokrat/study';

import { markNextCardRendered } from '@/lib/session';
import { useTheme } from '@/theme/use-theme';

import { Fill } from './fill';
import { Flash } from './flash';
import { Quiz } from './quiz';

export type Reveal = { correct: boolean | null; choice?: number; usedHint?: boolean };

/** `"{course}, {chapter or category}"` plus `", str. {page}"` when the card has a page. */
export function sourceLine(card: Card, courseName: string, categoryTitle: string): string {
  const base = `${courseName}, ${card.chapter || categoryTitle}`;
  return card.src?.page ? `${base}, str. ${card.src.page}` : base;
}

/** One card: question, the attempt by kind, then answer, source line, explanation (open by itself after a wrong answer) and "Prijavi grešku". */
export function CardView({
  card, courseName, categoryTitle, reveal, onReveal, onReport,
}: {
  card: Card;
  courseName: string;
  categoryTitle: string;
  reveal: Reveal | null;
  onReveal: (r: Reveal) => void;
  onReport: () => void;
}) {
  const { c, type } = useTheme();
  const [explain, setExplain] = useState(false);
  useEffect(markNextCardRendered, [card.id]);
  const revealed = reveal !== null;
  const missed = reveal?.correct === false;
  // A miss is when the why matters most: open the explanation without a tap (docs/research/08, feedback after errors).
  useEffect(() => {
    if (missed) setExplain(true);
  }, [missed]);
  return (
    <View style={{ gap: 20 }}>
      <View style={{ gap: 4 }}>
        <Text style={{ fontSize: type.subheadline.size, color: c.secondary }}>{categoryTitle}</Text>
        <Text testID="question" accessibilityRole="header" style={{ fontSize: card.kind === 'fill' ? type.title2.size : type.title.size, fontWeight: type.title.weight, color: c.ink }}>
          {card.question}
        </Text>
      </View>

      {card.kind === 'flash' ? <Flash revealed={revealed} onReveal={(r) => onReveal(r)} /> : null}
      {card.kind === 'quiz' ? <Quiz card={card} chosen={reveal?.choice ?? null} onChoose={(choice, r) => onReveal({ ...r, choice })} /> : null}
      {card.kind === 'fill' ? <Fill card={card} revealed={revealed} onReveal={(r) => onReveal(r)} /> : null}

      {revealed ? (
        <>
          <View testID="answer-card" style={{ backgroundColor: c.surface, borderRadius: 20, padding: 16, gap: 8 }}>
            <Text style={{ fontSize: type.footnote.size, fontWeight: '600', color: c.secondary }}>Odgovor</Text>
            <Text selectable style={{ fontSize: type.title3.size, color: c.ink }}>{card.answer}</Text>
            <Text testID="source-line" style={{ fontSize: type.caption.size, color: c.secondary }}>{sourceLine(card, courseName, categoryTitle)}</Text>
          </View>
          {card.explanation ? (
            <View style={{ gap: 8 }}>
              <Pressable testID="explain" accessibilityRole="button" accessibilityState={{ expanded: explain }} onPress={() => setExplain((v) => !v)} style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <SymbolView name={{ ios: explain ? 'chevron.down' : 'chevron.right', android: explain ? 'expand_more' : 'chevron_right', web: 'chevron_right' }} size={16} tintColor={c.primary} />
                <Text style={{ fontSize: type.subheadline.size, color: c.primary }}>Objašnjenje</Text>
              </Pressable>
              {explain ? <Text selectable style={{ fontSize: type.body.size, color: c.ink }}>{card.explanation}</Text> : null}
            </View>
          ) : null}
          <Pressable testID="report" accessibilityRole="button" onPress={onReport} style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <SymbolView name={{ ios: 'flag', android: 'flag', web: 'flag' }} size={16} tintColor={c.primary} />
            <Text style={{ fontSize: type.subheadline.size, color: c.primary }}>Prijavi grešku</Text>
          </Pressable>
        </>
      ) : null}
    </View>
  );
}
