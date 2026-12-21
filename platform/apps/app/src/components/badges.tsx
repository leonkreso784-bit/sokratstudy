import { Text } from 'react-native';

import { useTheme } from '@/theme/use-theme';

/** The quiet "privatno" capsule on lecturer-derived private sets. (PRIMJER lives in ui.tsx's Badge, sample data only.) */
export function PrivateBadge() {
  const { c, type } = useTheme();
  return (
    <Text
      style={{
        fontSize: type.caption.size,
        fontWeight: '500',
        color: c.secondary,
        borderColor: c.hairline,
        borderWidth: 1,
        borderRadius: 999,
        paddingHorizontal: 8,
        paddingVertical: 2,
        overflow: 'hidden',
      }}>
      privatno
    </Text>
  );
}
