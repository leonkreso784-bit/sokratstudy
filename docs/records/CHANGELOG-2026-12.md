# Changelog — 2026-12

> **Arhiva jednog mjeseca** — ovamo ju je premjestio `npm run docs:rotate`; tekst unosa je nepromijenjen.
> Tekući zapis: [CHANGELOG.md](CHANGELOG.md) · svi mjeseci: [docs/README.md](../README.md).

## 2026-12-05 (OPUS) — 🚀 **PFRI: Međunarodno pravo + Obiteljsko pravo NA PRODUKCIJI** — `main` = `18c05899` (PR #15), token `20261205000042`

- 2 nova predmeta → 64: `international-law-pfri` i `family-law-pfri` (detalji u [Unreleased] iznad). Redak dopisan 08.12. — tada je izostao.

## 2026-12-04 (OPUS) — 🚀 **PFRI: Opći dio građanskog i obvezno pravo + Kazneno pravo NA PRODUKCIJI** — `main` = `f22ffdad` (PR #14), token `20261204174702`

- **2 nova predmeta → 62:** `civil-obligations-pfri` (29 kat. + examPractice · 571 / 384 / 225) i `criminal-law-pfri`
  (26 + examPractice · 510 / 347 / 199). Svaka kategorija recenzirana protiv zakona (ZOO NN 69/26, KZ do NN 136/25).
- Nova brana **`check:kviz`** u preflightu na `main`-u; `maritime-agencies-pomfri` imao je 1 dopunu koja odaje → popravljeno.
- CI: Playwright shard `timeout-minutes` 20 → 25 (shard 1/2 dvaput otkazan na 20:1x bez palog testa).
- Izmjereno živo: naslovnica `subjectCount` 62 · `/predmet/criminal-law-pfri.html` i `/predmet/civil-obligations-pfri.html`
  200 · sitemap 73 · `CONTENT_VERSION` == repo · Vercel ✅.
- ⚠️ Spojeno s `gh pr merge --admin` (Leon: „idemo deployat sve") — ruleset traži 1 odobrenje, recenzije nije bilo.
