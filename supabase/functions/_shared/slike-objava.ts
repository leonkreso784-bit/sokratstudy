// ===== SOKRAT STUDY — slike objava u bucketu `post-images` (MREŽA 2/2) =====
//
// Jedan modul, dva čitatelja (`objava-slike` i `delete-account`) — nikad dvije kopije pravila brisanja.
// Što je smeće odlučuje BAZA (`mreza_slike_smece`, supabase/m2-objave.sql); ovdje se samo brišu datoteke
// i baci javi da je obrisano. Sve se radi `service_role` klijentom koji prosljeđuje pozivatelj.

import type { SupabaseClient } from 'jsr:@supabase/supabase-js@2.117.0';

export const BUCKET_OBJAVA = 'post-images';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Obriši sve datoteke jednog ključa. Ključ je uvijek UUID koji je izdala ova funkcija — nikad korisnikov unos. */
export async function obrisiKljuc(admin: SupabaseClient, kljuc: string): Promise<number> {
  if (!UUID.test(kljuc)) throw new Error('kljuc_neispravan');
  const { data, error } = await admin.storage.from(BUCKET_OBJAVA).list(kljuc, { limit: 100 });
  if (error) throw new Error('storage.list: ' + error.message);
  const putanje = (data ?? []).filter((e) => e.id !== null && e.id !== undefined).map((e) => `${kljuc}/${e.name}`);
  if (putanje.length) {
    const { error: e2 } = await admin.storage.from(BUCKET_OBJAVA).remove(putanje);
    if (e2) throw new Error('storage.remove: ' + e2.message);
  }
  return putanje.length;
}

/**
 * Obriši sve što baza označi kao smeće (povučene, uklonjene i zamijenjene objave, obrisani računi,
 * pripreme koje nijedna objava nije potvrdila). Idempotentno; pad na jednom ključu ne staje ostale —
 * ključ ostaje u bazi i sljedeći poziv ga pokuša opet.
 */
export async function pocistiSmece(admin: SupabaseClient): Promise<{ kljuceva: number; datoteka: number; palo: number }> {
  const { data, error } = await admin.rpc('mreza_slike_smece');
  if (error) throw new Error('mreza_slike_smece: ' + error.message);
  const kljucevi: string[] = Array.isArray(data) ? data : [];
  let datoteka = 0, palo = 0, kljuceva = 0;
  for (const k of kljucevi) {
    try {
      datoteka += await obrisiKljuc(admin, k);
      const { error: e } = await admin.rpc('mreza_slike_obrisano', { p_kljuc: k });
      if (e) throw new Error(e.message);
      kljuceva++;
    } catch (_e) {
      palo++;
    }
  }
  return { kljuceva, datoteka, palo };
}
