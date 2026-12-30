// ===== Mail-sažetak obavijesti iz zajednice — sastavljanje (čista jezgra, bez Deno uvoza) =====
//
// Vrti je i `tests/unit/mail-sazetak.test.js` u Nodeu. Model: `supabase/m9-mail-sazetak.sql`.
// Od podataka iz baze u mail ulaze SAMO brojevi, id-evi provjerenog oblika i naslov VLASTITE objave (kroz `esc`).

import { esc } from './mail-core.ts';

export type Stavka = { vrsta?: unknown; cilj?: unknown; cilj_id?: unknown; predmet?: unknown; naslov?: unknown; broj?: unknown };

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const PREDMET = /^[a-z0-9-]{1,80}$/;
const NAJVISE = 5;                                       // redaka u mailu; ostatak je u aplikaciji

/** 1 novi odgovor · 2 nova odgovora · 5 novih odgovora · 11 novih odgovora · 21 novi odgovor */
export function novihOdgovora(n: number, jezik: string): string {
  if (jezik !== 'hr') return n + (n === 1 ? ' new reply' : ' new replies');
  const d = n % 10, s = n % 100;
  if (d === 1 && s !== 11) return n + ' novi odgovor';
  if (d >= 2 && d <= 4 && (s < 12 || s > 14)) return n + ' nova odgovora';
  return n + ' novih odgovora';
}

function tekstStavke(s: Stavka, n: number, hr: boolean): string {
  const naslov = typeof s.naslov === 'string' ? s.naslov.replace(/\s+/g, ' ').trim().slice(0, 150) : '';
  if (s.vrsta === 'prihvacen') return hr ? 'Tvoj odgovor je prihvaćen kao rješenje' : 'Your answer was accepted';
  const kolko = novihOdgovora(n, hr ? 'hr' : 'en');
  if (s.vrsta === 'odgovor') return kolko + (hr ? ' na tvoj komentar' : ' to your comment') + (naslov ? (hr ? ' u „' + naslov + '”' : ' in “' + naslov + '”') : '');
  return kolko + (naslov ? (hr ? ' na „' + naslov + '”' : ' to “' + naslov + '”') : '');
}

/** `null` = nema valjane stavke, pa se ne šalje ništa. */
export function sastaviSazetak(o: { stavke: Stavka[] | null | undefined; jezik?: unknown; site: string; odjavaUrl: string }):
  { subject: string; html: string; text: string } | null {
  const hr = o.jezik !== 'en';
  const site = o.site.replace(/\/+$/, '');
  const redci = (o.stavke || []).map((s) => {
    const n = typeof s?.broj === 'number' && Number.isInteger(s.broj) && s.broj > 0 ? s.broj : 0;
    if (!n || !['komentar', 'odgovor', 'prihvacen'].includes(String(s.vrsta)) || !UUID.test(String(s.cilj_id)) || !PREDMET.test(String(s.predmet))) return null;
    const put = '/#/zajednica/' + s.predmet + (s.cilj === 'rasprava' ? '/rasprava/' : '/') + s.cilj_id;
    return { tekst: tekstStavke(s, n, hr), url: site + put, odgovora: s.vrsta === 'prihvacen' ? 0 : n };
  }).filter((x) => x !== null);
  if (!redci.length) return null;

  const odgovora = redci.reduce((z, r) => z + r.odgovora, 0);
  const subject = odgovora ? 'Sokrat: ' + novihOdgovora(odgovora, hr ? 'hr' : 'en') : 'Sokrat: ' + (hr ? 'tvoj odgovor je prihvaćen' : 'your answer was accepted');
  const prvi = redci.slice(0, NAJVISE), ostalo = redci.length - prvi.length;
  const jos = ostalo ? (hr ? 'Ostalo čeka u aplikaciji.' : 'The rest is waiting in the app.') : '';
  const gumb = hr ? 'Otvori obavijesti' : 'Open notifications';
  const sve = site + '/#/obavijesti';
  const uvod = hr ? 'Novo u zajednici otkad te nije bilo:' : 'New in the community since your last visit:';
  const kraj = hr
    ? 'Ovaj mail stiže najviše jednom dnevno, jer si uključio/la mailove o odgovorima u zajednici.'
    : 'You get this at most once a day because you turned on emails about replies in the community.';
  const odjava = hr ? 'Isključi ove mailove' : 'Turn these emails off';

  const html =
    '<!doctype html><html lang="' + (hr ? 'hr' : 'en') + '"><body style="margin:0;padding:24px;background:#f5f6fa;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">' +
    '<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;padding:28px;color:#1f2937">' +
    '<p style="margin:0 0 20px;font-size:14px;font-weight:700;color:#4f46e5">Sokrat Study</p>' +
    '<p style="margin:0 0 12px;font-size:16px;line-height:1.55">' + uvod + '</p>' +
    prvi.map((r) => '<p style="margin:0 0 12px;font-size:16px;line-height:1.55"><a href="' + esc(r.url) + '" style="color:#4338ca;font-weight:600">' + esc(r.tekst) + '</a></p>').join('') +
    (jos ? '<p style="margin:0 0 12px;font-size:16px;line-height:1.55">' + jos + '</p>' : '') +
    '<p style="margin:24px 0"><a href="' + esc(sve) + '" style="display:inline-block;padding:12px 20px;border-radius:10px;background:#4f46e5;color:#ffffff;font-weight:600;text-decoration:none">' + gumb + '</a></p>' +
    '<hr style="border:0;border-top:1px solid #e5e7eb;margin:28px 0 16px">' +
    '<p style="margin:0;font-size:12px;line-height:1.5;color:#6b7280">' + kraj + ' <a href="' + esc(o.odjavaUrl) + '" style="color:#6b7280">' + odjava + '</a>.</p>' +
    '</div></body></html>';
  const text = uvod + '\n\n' + prvi.map((r) => '- ' + r.tekst + '\n  ' + r.url).join('\n') + (jos ? '\n\n' + jos : '') +
    '\n\n' + gumb + ': ' + sve + '\n\n' + kraj + '\n' + odjava + ': ' + o.odjavaUrl + '\n';
  return { subject, html, text };
}
