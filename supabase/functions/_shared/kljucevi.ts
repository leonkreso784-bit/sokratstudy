// ===== SOKRAT STUDY — ključevi projekta za Edge Functions (jedan čitatelj) =====
//
// Supabase u okolinu funkcije stavlja NOVE ključeve kao JSON rječnik po imenu:
// `SUPABASE_SECRET_KEYS` = {"default":"sb_secret_…"} i `SUPABASE_PUBLISHABLE_KEYS`. Stari
// `SUPABASE_SERVICE_ROLE_KEY` / `SUPABASE_ANON_KEY` nose legacy JWT, koji prestaje vrijediti čim
// se legacy ključevi ugase.
//
// ZAŠTO NEMA POVRATKA NA STARI KLJUČ: funkcija bi tiho radila na legacy ključu sve do gašenja i
// pala tek tada, na produkciji. Bez njega se vidi odmah (`missing_env`), pri prvoj probi.

/** Ključ imena `default`, inače prvi upotrebljiv; `null` kad ga nema ili rječnik nije čitljiv. */
export function izRjecnika(sirovo: string | undefined, prefiks: string): string | null {
  if (!sirovo) return null;
  let r: unknown;
  try { r = JSON.parse(sirovo); } catch (_e) { return null; }
  if (!r || typeof r !== 'object' || Array.isArray(r)) return null;
  const rj = r as Record<string, unknown>;
  const valja = (v: unknown): v is string => typeof v === 'string' && v.startsWith(prefiks) && v.length > prefiks.length;
  if (valja(rj.default)) return rj.default;
  return Object.values(rj).find(valja) ?? null;
}

/** Tajni ključ (zaobilazi RLS) — SAMO na poslužitelju, nikad u odgovoru ni u logu. */
export function tajniKljuc(): string | null {
  return izRjecnika(Deno.env.get('SUPABASE_SECRET_KEYS'), 'sb_secret_');
}

/** Javni ključ — za klijenta koji radi s pozivateljevim JWT-om. */
export function javniKljuc(): string | null {
  return izRjecnika(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS'), 'sb_publishable_');
}
