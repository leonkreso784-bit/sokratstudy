import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Linking, Modal, Pressable, Text, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import { ISSP_HOST, ISSP_LOGIN_URL } from '@sokrat/connectors';

import { Meta, useUi } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';

/** Only these exact hosts may load inside the login sheet; anything else opens in the system browser. */
const ALLOWED_HOSTS = new Set([ISSP_HOST, 'login.aaiedu.hr']);

function parse(u: string): URL | null {
  try { return new URL(u); } catch { return null; }
}
const isAllowed = (u: string) => {
  const p = parse(u);
  return !!p && p.protocol === 'https:' && ALLOWED_HOSTS.has(p.host);
};

export interface IsspCapture { url: string; html: string; text: string; at: Date }

// Runs after every page load. It reads ISSP's own pages only; on login.aaiedu.hr it reads nothing but the
// visible page text, to spot the first-login password change. It never touches input fields.
const INJECT = `(() => {
  const host = location.host;
  const text = document.body ? document.body.innerText.slice(0, 20000) : '';
  if (host === '${ISSP_HOST}') {
    window.ReactNativeWebView.postMessage(JSON.stringify({ kind: 'issp', url: location.href, html: document.documentElement.outerHTML, text }));
  } else {
    window.ReactNativeWebView.postMessage(JSON.stringify({ kind: 'other', url: location.protocol + '//' + host + location.pathname, text: text.slice(0, 2000) }));
  }
})(); true;`;

export function IsspLogin({ visible, onClose, onCapture, onOtherPage }: {
  visible: boolean;
  onClose: () => void;
  onCapture: (c: IsspCapture) => void;
  onOtherPage?: (url: string, text: string) => void;
}) {
  const { c, space } = useTheme();
  const ui = useUi();
  const [url, setUrl] = useState(ISSP_LOGIN_URL);
  const onMessage = (e: WebViewMessageEvent) => {
    // Trust the WebView's real URL, never the URL the page reports about itself.
    const real = parse(e.nativeEvent.url);
    if (!real || real.protocol !== 'https:' || !ALLOWED_HOSTS.has(real.host)) return;
    let m: { kind?: unknown; html?: unknown; text?: unknown };
    try { m = JSON.parse(e.nativeEvent.data); } catch { return; }
    const text = typeof m.text === 'string' ? m.text : '';
    if (real.host === ISSP_HOST && typeof m.html === 'string' && !real.pathname.startsWith('/auth/')) {
      onCapture({ url: real.origin + real.pathname, html: m.html, text, at: new Date() });
    } else {
      onOtherPage?.(real.origin + real.pathname, text);
    }
  };
  const parsed = parse(url);
  const trusted = isAllowed(url);
  return (
    <Modal visible={visible} presentationStyle="pageSheet" animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: c.background }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: space.md }}>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <SymbolView
                name={trusted ? { ios: 'lock.fill', android: 'lock', web: 'lock' } : { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' }}
                size={16}
                tintColor={trusted ? c.ink : c.secondary}
              />
              <Text style={[ui.headline, !trusted && { color: c.secondary }, { flexShrink: 1 }]} testID="login-host">
                {trusted ? parsed?.host : `Nepoznata stranica: ${parsed?.host ?? url}`}
              </Text>
            </View>
            <Meta>{trusted ? 'Lozinku upisuješ samo na službenoj AAI stranici.' : 'Ne upisuj lozinku ovdje.'}</Meta>
          </View>
          <Pressable onPress={onClose} hitSlop={12} style={{ minHeight: 44, justifyContent: 'center' }} testID="login-close">
            <Text style={[ui.headline, { color: c.primary }]}>Gotovo</Text>
          </Pressable>
        </View>
        <WebView
          testID="issp-webview"
          source={{ uri: ISSP_LOGIN_URL }}
          incognito
          injectedJavaScript={INJECT}
          onMessage={onMessage}
          onNavigationStateChange={(n) => setUrl(n.url)}
          originWhitelist={['https://issp.srce.hr', 'https://login.aaiedu.hr']}
          onShouldStartLoadWithRequest={(req) => {
            if (isAllowed(req.url)) return true;
            if (req.isTopFrame !== false && parse(req.url)?.protocol === 'https:') void Linking.openURL(req.url);
            return false;
          }}
        />
      </View>
    </Modal>
  );
}
