import { router, type Href } from 'expo-router';
import { Button, Host, HStack, Image, Label, List, Section, Spacer } from '@expo/ui/swift-ui';
import { accessibilityIdentifier, background, buttonStyle, contentShape, listRowBackground, listStyle, preferredColorScheme, scrollContentBackground, shapes, tint } from '@expo/ui/swift-ui/modifiers';

import { usePref } from '@/lib/prefs';
import { useTheme } from '@/theme/use-theme';

import { viseRows } from './vise-rows';

// iOS: native inset grouped SwiftUI list. Written from the v58 docs; checked on the M3 iPhone 17 simulator, 17 Dec 2026.
export default function ViseList() {
  const { c, noc, scheme } = useTheme();
  const demo = usePref('demo') === '1'; // rows change with demo mode
  const invited = usePref('beta.ok') === '1'; // and when an invite is accepted
  return (
    <Host style={{ flex: 1 }} testID="screen-vise" modifiers={[preferredColorScheme(scheme)]}>
      {/* Noć: the list canvas and rows take the Noć tones instead of the system grouped colours. */}
      <List modifiers={[listStyle('insetGrouped'), tint(c.primary), ...(noc ? [scrollContentBackground('hidden'), background(c.background)] : [])]}>
        <Section>
          {viseRows(invited, demo).map((r) => (
            <Button key={r.href} onPress={() => router.push(r.href as Href)} modifiers={[buttonStyle('plain'), accessibilityIdentifier(r.testID), ...(noc ? [listRowBackground(c.surface)] : [])]}>
              {/* A plain button only reacts where something is drawn; without this the empty middle of a row (the Spacer) ignored taps. */}
              <HStack modifiers={[contentShape(shapes.rectangle())]}>
                <Label title={r.label} systemImage={r.sf} />
                <Spacer />
                <Image systemName="chevron.right" size={13} color={c.secondary} />
              </HStack>
            </Button>
          ))}
        </Section>
      </List>
    </Host>
  );
}
