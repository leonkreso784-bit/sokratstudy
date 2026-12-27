// rest-citaj.js — čitanje cijele tablice GET-om (REST, servisni ključ) za izvještaje. Ništa ne piše.
'use strict';

const PROD_REF = 'naxjubnedhrbhsuasayu';

/** Projekt iz .env uz provjeru da varijable ne gađaju krivi. `greska` umjesto iznimke. */
function projekt(prod) {
  const baza = String((prod ? process.env.SUPABASE_URL : process.env.STAGING_SUPABASE_URL) || '').replace(/\/+$/, '');
  const kljuc = prod ? process.env.SUPABASE_SERVICE_KEY : process.env.STAGING_SUPABASE_SERVICE_KEY;
  const greska = !baza || !kljuc
    ? (prod ? 'Treba SUPABASE_URL i SUPABASE_SERVICE_KEY u .env.' : 'Treba STAGING_SUPABASE_URL i STAGING_SUPABASE_SERVICE_KEY u .env.')
    : baza.includes(PROD_REF) !== prod
      ? (prod ? 'ODBIJENO: --produkcija, a SUPABASE_URL nije produkcija.' : 'ODBIJENO: staging-varijable gađaju produkciju.') : '';
  return { baza, kljuc, greska };
}

/** Svi redci, stranicu po stranicu; pada ako baza ne kaže ukupan broj (inače bi izvještaj tiho bio nepotpun). */
async function sve({ baza, kljuc }, tablica, stupci, red, stranica = 1000) {
  const redci = [];
  for (let od = 0; ;) {
    const r = await fetch(`${baza}/rest/v1/${tablica}?select=${stupci}&order=${red}`, {
      method: 'GET',
      headers: { apikey: kljuc, Authorization: 'Bearer ' + kljuc, 'Range-Unit': 'items', Range: `${od}-${od + stranica - 1}`, Prefer: 'count=exact' },
      signal: AbortSignal.timeout(60000)
    });
    if (r.status === 416) return redci;
    if (!r.ok) throw new Error(`${tablica}: HTTP ${r.status}`);
    const dio = await r.json();
    redci.push(...dio);
    const ukupno = Number((r.headers.get('content-range') || '').split('/')[1]);
    if (!Number.isFinite(ukupno)) throw new Error(`${tablica}: nema ukupnog broja`);
    if (!dio.length || redci.length >= ukupno) return redci;
    od += dio.length;
  }
}

module.exports = { projekt, sve };
