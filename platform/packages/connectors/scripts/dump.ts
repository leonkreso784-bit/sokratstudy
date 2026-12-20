/**
 * Read-only bridge: fetch the public SC Rijeka menu pages and print parsed JSON to stdout.
 * Run: packages/connectors/node_modules/.bin/tsx packages/connectors/scripts/dump.ts
 * One request at a time, 2 s apart. A failed location is reported in its own `error` field.
 */
import { MENU_LOCATIONS, menuUrl, parseMenuPage } from '../src/index';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const out: unknown[] = [];
  let first = true;
  for (const loc of MENU_LOCATIONS) {
    if (!first) await sleep(2000);
    first = false;
    const url = menuUrl(loc.id);
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) uniri-map/1.0', 'Accept-Language': 'hr,en;q=0.8' },
        signal: AbortSignal.timeout(15_000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      out.push({ id: loc.id, name: loc.name, url, page: parseMenuPage(await res.text()), error: null });
    } catch (e) {
      const err = e as Error & { cause?: { code?: string } };
      out.push({ id: loc.id, name: loc.name, url, page: null, error: `${err.message}${err.cause?.code ? ` (${err.cause.code})` : ''}` });
    }
  }
  process.stdout.write(JSON.stringify({ fetched: new Date().toISOString(), locations: out }));
}

main();
