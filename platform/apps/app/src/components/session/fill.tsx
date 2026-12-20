import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { checkAnswer, type Card } from '@sokrat/study';

import { useTheme } from '@/theme/use-theme';

import { PrimaryButton } from '../primary-button';
import { AnswerField } from './answer-field';

/**
 * Fill in the blank: type, "Provjeri" reveals using checkAnswer. The sentence is shown on the card, so only the field is here.
 * The hint stays hidden until asked for, so the student tries to recall first; using it lowers the suggested grade.
 */
export function Fill({ card, revealed, onReveal }: { card: Card; revealed: boolean; onReveal: (r: { correct: boolean; usedHint: boolean }) => void }) {
  const { c, type } = useTheme();
  const [text, setText] = useState('');
  const [ok, setOk] = useState<boolean | null>(null);
  const [hintShown, setHintShown] = useState(false);
  const check = () => {
    const correct = checkAnswer(card, text);
    setOk(correct);
    onReveal({ correct, usedHint: hintShown });
  };
  return (
    <View style={{ gap: 16 }}>
      <AnswerField
        value={text}
        onChange={setText}
        locked={revealed}
        state={!revealed ? (text.trim() ? 'typed' : 'empty') : ok ? 'correct' : 'wrong'}
        caption="Upiši, č ć š ž đ"
        multiline={false}
        onSubmit={revealed ? undefined : check}
        testID="attempt"
      />
      {card.hint && !revealed ? (
        hintShown ? (
          <Text testID="hint" style={{ fontSize: type.footnote.size, color: c.secondary }}>Savjet: {card.hint}</Text>
        ) : (
          <Pressable testID="show-hint" accessibilityRole="button" onPress={() => setHintShown(true)} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={{ fontSize: type.subheadline.size, color: c.primary }}>Treba ti savjet?</Text>
          </Pressable>
        )
      ) : null}
      {revealed ? null : <PrimaryButton testID="check" label="Provjeri" onPress={check} />}
    </View>
  );
}
