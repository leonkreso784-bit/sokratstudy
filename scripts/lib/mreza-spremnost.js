// mreza-spremnost.js — čista logika za `npm run mreza:spremnost`: što SQL datoteka stvara i čega na cilju nema. Bez mreže.
'use strict';

/** @returns {{rpc: string[], tablice: string[], stupci: string[]}} imena iz `create function/table` i `add column` (komentari se ne čitaju) */
function stvara(sql) {
  const kod = sql.replace(/--[^\n]*/g, '');
  const skupi = (re, f) => [...new Set([...kod.matchAll(re)].map(f))].sort();
  const stupci = [];
  for (const m of kod.matchAll(/alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?public\.([a-z0-9_]+)([^;]*);/gi)) {
    for (const s of m[2].matchAll(/add\s+column\s+(?:if\s+not\s+exists\s+)?([a-z0-9_]+)/gi)) stupci.push(m[1] + '.' + s[1]);
  }
  return {
    rpc: skupi(/create\s+(?:or\s+replace\s+)?function\s+public\.([a-z0-9_]+)\s*\(/gi, (m) => m[1]),
    tablice: skupi(/create\s+table\s+(?:if\s+not\s+exists\s+)?public\.([a-z0-9_]+)/gi, (m) => m[1]),
    stupci: [...new Set(stupci)].sort()
  };
}

/** @returns {string[]} imena poslova koje datoteka stavlja u pg_cron */
function raspored(sql) {
  return [...sql.replace(/--[^\n]*/g, '').matchAll(/cron\.schedule\(\s*'([^']+)'/gi)].map((m) => m[1]);
}

/** `fali` = ima uzor, nema cilj · `nevidljivo` = funkcija koje nema u opisu ni jedne baze · `niUzor` = tablica/stupac bez kojeg je i uzor */
function usporedi(s, cilj, uzor) {
  const stupac = (b, x) => { const [t, c] = x.split('.'); return !!b.tablice[t] && b.tablice[t].includes(c); };
  const sve = [...s.tablice.map((x) => [x, (b) => !!b.tablice[x], true]), ...s.stupci.map((x) => [x, (b) => stupac(b, x), true]), ...s.rpc.map((x) => [x + '()', (b) => !!b.rpc[x], false])];
  const r = { ima: 0, fali: [], nevidljivo: 0, niUzor: [] };
  for (const [ime, u, tvrdo] of sve) {
    if (u(cilj)) r.ima++;
    else if (u(uzor)) r.fali.push(ime);
    else if (tvrdo) r.niUzor.push(ime);
    else r.nevidljivo++;
  }
  return r;
}

module.exports = { stvara, usporedi, raspored };
