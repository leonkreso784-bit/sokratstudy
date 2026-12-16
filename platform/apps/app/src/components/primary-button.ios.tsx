import { Button, Host } from '@expo/ui/swift-ui';
import { buttonStyle, controlSize, disabled as disabledModifier, tint } from '@expo/ui/swift-ui/modifiers';

import { useTheme } from '@/theme/use-theme';

// iOS: native .glassProminent button (DESIGN.md: glass only on primary and grade buttons). Written from the v58 docs;
// checked on the M3 later.
export function PrimaryButton({ label, onPress, disabled, testID }: { label: string; onPress: () => void; disabled?: boolean; testID?: string }) {
  const { c } = useTheme();
  return (
    <Host matchContents={{ vertical: true }} style={{ alignSelf: 'stretch' }} testID={testID}>
      <Button
        label={label}
        onPress={onPress}
        modifiers={[buttonStyle('glassProminent'), controlSize('large'), tint(c.primaryFill), disabledModifier(!!disabled)]}
      />
    </Host>
  );
}
