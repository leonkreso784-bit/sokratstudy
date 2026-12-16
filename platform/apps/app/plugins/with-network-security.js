/**
 * Android network security config (Expo config plugin, no dependencies).
 * - Release traffic is HTTPS only; localhost stays open for Metro through `adb reverse` in dev builds.
 * - veleri.hr sends an incomplete TLS chain (no "GEANT TLS RSA 1" intermediate, checked 20 Nov 2026). Android does not
 *   fetch missing intermediates, so the public GEANT intermediate is added as an extra trust anchor for that domain only.
 *   Source: http://crt.harica.gr/HARICA-GEANT-TLS-R1.cer, SHA-256 5B:67:8D:C4:40:95:A5:28:95:B6:3B:31:F2:72:27:F4:B3:6C:3E:34:74:91:BF:2B:FA:69:18:37:A5:FB:8C:79,
 *   valid to 31 Dec 2039. Remove once veleri.hr serves its full chain.
 */
const fs = require('fs');
const path = require('path');
const { withAndroidManifest, withDangerousMod } = require('expo/config-plugins');

const XML = `<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
  <base-config cleartextTrafficPermitted="false">
    <trust-anchors>
      <certificates src="system" />
    </trust-anchors>
  </base-config>
  <domain-config cleartextTrafficPermitted="true">
    <domain includeSubdomains="false">localhost</domain>
    <domain includeSubdomains="false">127.0.0.1</domain>
    <domain includeSubdomains="false">10.0.2.2</domain>
  </domain-config>
  <domain-config>
    <domain includeSubdomains="true">veleri.hr</domain>
    <trust-anchors>
      <certificates src="system" />
      <certificates src="@raw/geant_tls_rsa_1" />
    </trust-anchors>
  </domain-config>
</network-security-config>
`;

module.exports = function withNetworkSecurity(config) {
  config = withAndroidManifest(config, (c) => {
    const app = c.modResults.manifest.application[0];
    app.$['android:networkSecurityConfig'] = '@xml/network_security_config';
    return c;
  });
  return withDangerousMod(config, ['android', (c) => {
    const res = path.join(c.modRequest.platformProjectRoot, 'app/src/main/res');
    fs.mkdirSync(path.join(res, 'xml'), { recursive: true });
    fs.mkdirSync(path.join(res, 'raw'), { recursive: true });
    fs.writeFileSync(path.join(res, 'xml/network_security_config.xml'), XML);
    fs.copyFileSync(path.join(c.modRequest.projectRoot, 'assets/certs/geant_tls_rsa_1.pem'), path.join(res, 'raw/geant_tls_rsa_1.pem'));
    return c;
  }]);
};
