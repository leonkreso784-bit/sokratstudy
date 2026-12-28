// ===== Mail administratoru o prijavljenom sadržaju — sastavljanje (čista jezgra, bez Deno uvoza) =====
//
// Vrti je i `tests/unit/prijava-mail.test.js` u Nodeu. U mail idu SAMO brojevi i razlozi iz popisa ispod:
// prijavljeni tekst je tuđ (i možda uvredljiv), pa ga administrator čita na stranici, ne u pošti. Zato ovdje nema ni
// escapea: iz baze u HTML ulaze isključivo cijeli brojevi (`broj`) i naši nazivi razloga (`RAZLOZI`).

export type Prijave = {
  objave?: unknown; tekstovi?: unknown; profili?: unknown; otvoreno?: unknown;
  razlozi?: Record<string, unknown> | null;
};

const RAZLOZI: Record<string, string> = {
  autorska_prava: 'autorska prava',
  uvredljivo: 'uvredljivo',
  lazno: 'lažno predstavljanje',
  netocno: 'netočno',
  spam: 'spam',
  ostalo: 'ostalo'
};

const broj = (v: unknown): number => (typeof v === 'number' && Number.isInteger(v) && v > 0 ? v : 0);

/** 1 nova prijava · 2 nove prijave · 5 novih prijava · 11 novih prijava · 21 nova prijava */
export function novihPrijava(n: number): string {
  const d = n % 10, s = n % 100;
  if (d === 1 && s !== 11) return n + ' nova prijava';
  if (d >= 2 && d <= 4 && (s < 12 || s > 14)) return n + ' nove prijave';
  return n + ' novih prijava';
}

export function sastaviMailPrijave(p: Prijave, site: string): { subject: string; html: string; text: string } {
  const objave = broj(p.objave), tekstovi = broj(p.tekstovi), profili = broj(p.profili);
  const ukupno = objave + tekstovi + profili;
  const r = p.razlozi || {};
  const razlozi = Object.keys(RAZLOZI).filter((k) => broj(r[k])).map((k) => RAZLOZI[k] + ' (' + broj(r[k]) + ')');
  const url = site.replace(/\/+$/, '') + '/editor.html?view=admin';

  const redci = [
    objave ? 'Objave: ' + objave : '',
    tekstovi ? 'Rasprave i komentari: ' + tekstovi : '',
    profili ? 'Profili: ' + profili : '',
    razlozi.length ? 'Razlozi: ' + razlozi.join(', ') : '',
    'Ukupno čeka odluku: ' + Math.max(broj(p.otvoreno), ukupno)
  ].filter(Boolean);

  // Autorska prava idu u naslov: to je jedini razlog koji ima i pravnu posljedicu ako čeka.
  const subject = 'Sokrat: ' + novihPrijava(ukupno) + (broj(r.autorska_prava) ? ' (autorska prava)' : '');
  const uvod = 'Netko je prijavio sadržaj u zajednici.';
  const kraj = 'Dok ne odlučiš, prijavljeni sadržaj ostaje vidljiv. Ovakav mail stiže najviše jednom na sat.';
  const html =
    '<!doctype html><html lang="hr"><body style="margin:0;padding:24px;background:#f5f6fa;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">' +
    '<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;padding:28px;color:#1f2937">' +
    '<p style="margin:0 0 20px;font-size:14px;font-weight:700;color:#4f46e5">Sokrat Study</p>' +
    '<p style="margin:0 0 16px;font-size:18px;font-weight:700">' + novihPrijava(ukupno) + '</p>' +
    '<p style="margin:0 0 16px;font-size:16px;line-height:1.55">' + uvod + '</p>' +
    '<p style="margin:0 0 16px;font-size:16px;line-height:1.7">' + redci.join('<br>') + '</p>' +
    '<p style="margin:24px 0"><a href="' + url + '" style="display:inline-block;padding:12px 20px;border-radius:10px;' +
    'background:#4f46e5;color:#ffffff;font-weight:600;text-decoration:none">Otvori prijave</a></p>' +
    '<p style="margin:0;font-size:12px;line-height:1.5;color:#6b7280">' + kraj + '</p>' +
    '</div></body></html>';
  const text = novihPrijava(ukupno) + '\n\n' + uvod + '\n\n' + redci.join('\n') + '\n\n' + url + '\n\n' + kraj + '\n';
  return { subject, html, text };
}
