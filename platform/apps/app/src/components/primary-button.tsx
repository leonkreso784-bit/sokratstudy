import { Pressable, Text } from 'react-native';

import { useTheme } from '@/theme/use-theme';

// Android and web: a capsule in the primary fill. iOS uses the native Liquid Glass button (primary-button.ios.tsx).
export function PrimaryButton({ label, onPress, disabled, testID }: { label: string; onPress: () => void; disabled?: boolean; testID?: string }) {
  const { c, type } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 50,
        borderRadius: 999,
        paddingHorizontal: 20,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: pressed ? c.primaryPressed : c.primaryFill,
        opacity: disabled ? 0.4 : 1,
      })}>
      <Text style={{ fontSize: type.headline.size, fontWeight: type.headline.weight, color: c.onPrimary, textAlign: 'center' }}>{label}</Text>
    </Pressable>
  );
}
