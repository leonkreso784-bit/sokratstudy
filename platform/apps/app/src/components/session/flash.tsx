import { useState } from 'react';
import { View } from 'react-native';

import { PrimaryButton } from '../primary-button';
import { AnswerField } from './answer-field';

/** Flash card: the attempt is optional, "Prikaži odgovor" reveals even when it is empty. */
export function Flash({ revealed, onReveal }: { revealed: boolean; onReveal: (r: { correct: null }) => void }) {
  const [text, setText] = useState('');
  return (
    <View style={{ gap: 16 }}>
      {revealed && text.trim() === '' ? null : (
        <AnswerField value={text} onChange={setText} locked={revealed} state={text.trim() ? 'typed' : 'empty'} caption="Tvoj odgovor" placeholder="Upiši što znaš (nije obavezno)" testID="attempt" multiline />
      )}
      {revealed ? null : <PrimaryButton testID="reveal" label="Prikaži odgovor" onPress={() => onReveal({ correct: null })} />}
    </View>
  );
}
