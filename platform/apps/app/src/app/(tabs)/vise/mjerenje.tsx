import { Text } from 'react-native';

import { Screen, useUi } from '@/components/ui';

// Release: one line, nothing loaded, no background task registered, no fetch. The dev screen is required lazily so
// `lib/bglog` (which defines the background task at load) never runs outside __DEV__.
export default function Mjerenje() {
  const ui = useUi();
  if (__DEV__) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Dev = (require('@/components/mjerenje-dev') as typeof import('@/components/mjerenje-dev')).default;
    return <Dev />;
  }
  return (
    <Screen underHeader title="Mjerenje" testID="screen-mjerenje">
      <Text style={ui.body}>Nije dostupno.</Text>
    </Screen>
  );
}
