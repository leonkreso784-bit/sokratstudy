import { Text, TextInput, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { useTheme } from '@/theme/use-theme';

export type FieldState = 'empty' | 'typed' | 'correct' | 'wrong';

/**
 * The answer field (DESIGN.md). Editable until the answer is revealed. After: correct gets a primary outline and a
 * filled check, wrong a plain xmark (the right answer is on the answer card). Wrong is never red (rule 13).
 */
export function AnswerField({
  value, onChange, locked, state, placeholder = 'Tvoj odgovor', caption, multiline, onSubmit, autoFocus, testID,
}: {
  value: string;
  onChange: (t: string) => void;
  locked: boolean;
  state: FieldState;
  placeholder?: string;
  caption?: string;
  /** Set per usage: it must not change when the answer is revealed. */
  multiline: boolean;
  onSubmit?: () => void;
  autoFocus?: boolean;
  testID?: string;
}) {
  const { c, type } = useTheme();
  const icon = state === 'correct' ? { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' } as const : state === 'wrong' ? { ios: 'xmark.circle', android: 'cancel', web: 'cancel' } as const : null;
  const label = state === 'correct' ? 'Točno' : state === 'wrong' ? 'Netočno' : caption;
  return (
    <View style={{ gap: 6 }}>
      {label ? <Text style={{ fontSize: type.footnote.size, fontWeight: '600', color: c.secondary }}>{label}</Text> : null}
      <View
        style={{
          flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, borderRadius: 14, paddingHorizontal: 12,
          backgroundColor: c.hairline + '55', borderWidth: 1.5, borderColor: state === 'correct' ? c.primary : 'transparent',
        }}>
        <TextInput
          testID={testID}
          value={value}
          onChangeText={onChange}
          editable={!locked}
          placeholder={placeholder}
          placeholderTextColor={c.secondary}
          autoFocus={autoFocus}
          autoCapitalize="none"
          autoCorrect={false}
          multiline={multiline}
          returnKeyType={onSubmit ? 'done' : 'default'}
          onSubmitEditing={onSubmit}
          accessibilityLabel={placeholder}
          style={{ flex: 1, fontSize: type.body.size, color: c.ink, paddingVertical: 10 }}
        />
        {icon ? <SymbolView name={icon} size={type.body.size + 4} tintColor={c.primary} accessibilityLabel={label} /> : null}
      </View>
    </View>
  );
}
