import { Pressable, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { checkAnswer, type Card } from '@sokrat/study';

import { useTheme } from '@/theme/use-theme';

/** Quiz: tapping an option reveals. The chosen option is marked with an icon and a word; wrong is never red. */
export function Quiz({ card, chosen, onChoose }: { card: Card; chosen: number | null; onChoose: (i: number, r: { correct: boolean }) => void }) {
  const { c, type } = useTheme();
  const revealed = chosen !== null;
  return (
    <View style={{ gap: 8 }} accessibilityRole="radiogroup">
      {(card.options ?? []).map((opt, i) => {
        const isRight = i === card.correct;
        const isChosen = i === chosen;
        const mark = !revealed ? null : isRight ? 'Točan odgovor' : isChosen ? 'Netočno' : null;
        return (
          <Pressable
            key={i}
            testID={`option-${i}`}
            accessibilityRole="radio"
            accessibilityState={{ checked: isChosen, disabled: revealed }}
            accessibilityLabel={mark ? `${opt}. ${isChosen && isRight ? 'Točno' : mark}` : opt}
            disabled={revealed}
            onPress={() => onChoose(i, { correct: checkAnswer(card, i) })}
            style={({ pressed }) => ({
              flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 50, borderRadius: 14, padding: 12,
              backgroundColor: c.surface, borderWidth: 1.5, borderColor: revealed && isRight ? c.primary : c.hairline,
              opacity: pressed ? 0.6 : 1,
            })}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ fontSize: type.body.size, color: c.ink }}>{opt}</Text>
              {mark ? <Text style={{ fontSize: type.footnote.size, fontWeight: '600', color: c.secondary }}>{isChosen && isRight ? 'Točno' : mark}</Text> : null}
            </View>
            {revealed && isRight ? (
              <SymbolView name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }} size={24} tintColor={c.primary} />
            ) : revealed && isChosen ? (
              <SymbolView name={{ ios: 'xmark.circle', android: 'cancel', web: 'cancel' }} size={24} tintColor={c.secondary} />
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}
