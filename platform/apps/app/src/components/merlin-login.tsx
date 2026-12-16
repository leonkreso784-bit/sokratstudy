import { SymbolView } from 'expo-symbols';
import { useEffect, useState } from 'react';
import { Linking, Modal, Pressable, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { launchUrl, merlinYearSite } from '@sokrat/connectors';

import { Meta, useUi } from '@/components/ui';
import { completeLogin, newPassport, passportHash } from '@/lib/merlin';
import { useTheme } from '@/theme/use-theme';

/** Moodle and the AAI login only. Anything else opens in the system browser. */
const isAllowed = (u: string) => {
  try {
    const p = new URL(u);
    return p.protocol === 'https:' && (p.host === 'moodle.srce.hr' || p.host === 'aaiedu.hr' || p.host.endsWith('.aaiedu.hr'));
  } catch {
    return false;
  }
};
/** The mobile launch ends in `<scheme>://token=...`; the scheme is whatever Merlin forces. */
const isTokenRedirect = (u: string) => /^(?!https?:)[a-z][a-z0-9+.-]*:\/\/token=/i.test(u);

export function MerlinLogin({ visible, onClose, onDone }: { visible: boolean; onClose: () => void; onDone: () => void }) {
  const { c } = useTheme();
  return (
    <Modal visible={visible} presentationStyle="pageSheet" animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: c.background }}>{visible ? <Sheet onClose={onClose} onDone={onDone} /> : null}</View>
    </Modal>
  );
}

// Mounted only while the sheet is open, so every opening gets a fresh passport.
function Sheet({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  const { c, space } = useTheme();
  const ui = useUi();
  const [attempt, setAttempt] = useState(() => ({ passport: newPassport(), site: merlinYearSite(new Date()), hash: null as string | null }));
  const [url, setUrl] = useState('');
  const [failed, setFailed] = useState(false);
  // The md5 the redirect must carry is computed up front (expo-crypto is async).
  useEffect(() => {
    void passportHash(attempt.site, attempt.passport).then((hash) => setAttempt((a) => ({ ...a, hash })));
  }, [attempt.site, attempt.passport]);

  const host = (() => { try { return new URL(url || 'https://moodle.srce.hr').host; } catch { return ''; } })();
  const trusted = !url || isAllowed(url);

  return (
    <>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: space.md }}>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <SymbolView
                name={trusted ? { ios: 'lock.fill', android: 'lock', web: 'lock' } : { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' }}
                size={16}
                tintColor={trusted ? c.ink : c.secondary}
              />
              <Text style={[ui.headline, !trusted && { color: c.secondary }, { flexShrink: 1 }]} testID="merlin-login-host">
                {trusted ? host : `Nepoznata stranica: ${host}`}
              </Text>
            </View>
            <Meta>{failed ? 'Prijava nije uspjela. Pokušaj ponovno.' : trusted ? 'Lozinku upisuješ samo na službenoj AAI stranici.' : 'Ne upisuj lozinku ovdje.'}</Meta>
          </View>
          <Pressable onPress={onClose} hitSlop={12} style={{ minHeight: 44, justifyContent: 'center' }} testID="merlin-login-close">
            <Text style={[ui.headline, { color: c.primary }]}>Gotovo</Text>
          </Pressable>
        </View>
        <WebView
            key={attempt.passport}
            testID="merlin-webview"
            source={{ uri: launchUrl(attempt.site, attempt.passport) }}
            incognito
            originWhitelist={['https://*', '*://token=*']}
            onNavigationStateChange={(n) => { if (!isTokenRedirect(n.url)) setUrl(n.url); }}
            onShouldStartLoadWithRequest={(req) => {
              if (isTokenRedirect(req.url)) {
                const a = attempt;
                if (a.hash) {
                  void completeLogin(req.url, a.site, a.passport, a.hash).then((r) => {
                    if (r === 'ok') onDone();
                    else setFailed(true);
                  });
                } else {
                  setFailed(true);
                }
                return false;
              }
              if (isAllowed(req.url)) return true;
              if (req.isTopFrame !== false && /^https:/i.test(req.url)) void Linking.openURL(req.url);
              return false;
            }}
          />
    </>
  );
}
