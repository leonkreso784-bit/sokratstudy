// ===== SOKRAT STUDY — Edge Function `objava-slike` (MREŽA 2/2, ADR-052) =====
//
// ZAŠTO POSTOJI: slike osobnog materijala žive u PRIVATNOM bucketu `node-images`, a objava u zajednici je
// javna. Bazi datoteke nisu dohvatljive, pa kopiranje u javni `post-images` (i brisanje kad objava nestane)
// mora raditi netko sa `service_role`-om — a to smije samo Edge funkcija (ADR-016).
// Zašto kopija, a ne „otvori čitanje privatne slike dok je objava živa": zaglavlje supabase/m2-objave.sql
// (potpisani URL preživi povlačenje i uklanjanje — izmjereno).
//
// ─── DVIJE RADNJE ───────────────────────────────────────────────────────────────────────────────
//   { akcija: 'pripremi', node }  prijavljen korisnik, NE AI-token. Kopira slike NJEGOVOG materijala pod novi
//                                 ključ i vrati { kljuc, slike: { '<stara putanja>': '<kljuc>/<n>.<ext>' } }.
//                                 Klijent to proslijedi u RPC `objavi_materijal` — objavu potvrđuje BAZA.
//   { akcija: 'pocisti' }         bilo tko (i gost). Bez ulaza: briše samo ono što baza označi kao smeće.
//
// ─── ŠTO OVA FUNKCIJA MORA POŠTOVATI ────────────────────────────────────────────────────────────
// 1. IDENTITET ISKLJUČIVO IZ TOKENA (`auth.getUser()`), kao `delete-account`. `node` iz tijela je samo
//    „koji moj materijal"; je li moj, ima li slike i čije su — provjerava BAZA (`mreza_slike_pripremi`).
// 2. PUTANJE NE DOLAZE OD KLIJENTA. Što se kopira vraća baza iz sadržaja materijala; kamo se kopira bira
//    ova funkcija (`<kljuc>/<redni broj>.<ext>`). Klijent ne može natjerati funkciju da pročita tuđu sliku
//    ni da upiše na proizvoljno mjesto.
// 3. KLJUČ JE JEDNOKRATAN I VEZAN ZA KORISNIKA (tablica `community_post_keys`): `objavi_materijal` ga
//    prihvaća samo od onoga kome je izdan. Bez toga bi netko objavio s tuđim ključem i povlačenjem svoje
//    objave obrisao tuđe slike.
// 4. PREKINUTA PRIPREMA NE OSTAVLJA JAVNE SLIKE ZAUVIJEK: ključ koji nijedna objava ne potvrdi u roku od
//    sat vremena baza sama označi kao smeće.
// 6. JAVNA KOPIJA JE OČIŠĆENA: `_shared/slika-cisti.ts` ispušta EXIF/XMP/IPTC (GPS mjesto snimanja) i čuva
//    samo orijentaciju. Klijent čisti prije prijenosa, ali brana je ovdje, gdje kopija nastaje (BUG-062).
// 5. AI-token ovdje nema što raditi (ADR-052 t.3: objavljuje čovjek) — staje prije `getUser()`.

import { createClient, type SupabaseClient } from 'jsr:@supabase/supabase-js@2.117.0';
import { biljegTokena } from '../_shared/token-guard.ts';
import { BUCKET_OBJAVA, obrisiKljuc, pocistiSmece } from '../_shared/slike-objava.ts';
import { ocistiSliku } from '../_shared/slika-cisti.ts';
import { javniKljuc, tajniKljuc } from '../_shared/kljucevi.ts';

const IZVOR = 'node-images';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
// Isti oblik koji provodi shema sadržaja (schema/ugc-content.schema.json): <uid>/<node>/<ime>.<ext>
const PUTANJA = /^[0-9a-f-]{36}\/[0-9a-f-]{36}\/[0-9A-Za-z-]{1,64}\.(png|jpg|webp|gif)$/;
const MIME: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };

const CORS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
}

/** Poslovna greška iz baze → kod za klijenta (dio poruke prije dvotočke) i HTTP status po SQLSTATE-u. */
function izBaze(e: { code?: string; message?: string }): Response {
  const kod = String(e.message ?? 'greska').split(':')[0].trim().slice(0, 40);
  const status = e.code === '42501' ? 403 : e.code === '53400' ? 429 : e.code === '22023' || e.code === '54000' ? 400 : 500;
  return json(status, { error: status === 500 ? 'priprema_pala' : kod });
}

async function pripremi(req: Request, url: string, anonKey: string, admin: SupabaseClient, node: unknown): Promise<Response> {
  const authHeader = req.headers.get('Authorization') ?? '';
  if (!authHeader.toLowerCase().startsWith('bearer ')) return json(401, { error: 'missing_token' });
  const biljeg = biljegTokena(authHeader);
  if (biljeg.aiToken) return json(403, { error: 'ai_token_forbidden', detail: biljeg.razlog });
  if (typeof node !== 'string' || !UUID.test(node)) return json(400, { error: 'neispravno' });

  const asUser = createClient(url, anonKey, { global: { headers: { Authorization: authHeader } } });
  const { data: userData, error: userErr } = await asUser.auth.getUser();
  const user = userData?.user;
  if (userErr || !user) return json(401, { error: 'unauthorized' });

  const kljuc = crypto.randomUUID();
  const { data, error } = await admin.rpc('mreza_slike_pripremi', { p_user: user.id, p_node: node, p_kljuc: kljuc });
  if (error) return izBaze(error);
  const putanje: unknown[] = Array.isArray(data?.slike) ? data.slike : [];
  if (!putanje.length) return json(200, { kljuc: null, slike: {} });   // materijal bez slika: ključ nije ni izdan

  const slike: Record<string, string> = {};
  try {
    for (let i = 0; i < putanje.length; i++) {
      const stara = putanje[i];
      // Baza je već provjerila prefiks; ovo je druga brava nad onim što ide u Storage poziv.
      if (typeof stara !== 'string' || !PUTANJA.test(stara) || !stara.startsWith(user.id + '/')) throw new Error('putanja');
      const ext = stara.slice(stara.lastIndexOf('.') + 1);
      const nova = `${kljuc}/${i}.${ext}`;
      const { data: blob, error: e1 } = await admin.storage.from(IZVOR).download(stara);
      if (e1 || !blob) throw new Error('nema_slike');
      // JAVNA kopija ne nosi EXIF/GPS (BUG-062). Sliku čija se građa ne da pročitati ne kopiramo:
      // `ocistiSliku` baca, a objava staje s `objava_slike` — pada zatvoreno.
      let cista: Uint8Array;
      try { cista = ocistiSliku(new Uint8Array(await blob.arrayBuffer()), ext); }
      catch (_e) { throw new Error('nema_slike'); }
      const { error: e2 } = await admin.storage.from(BUCKET_OBJAVA)
        .upload(nova, cista, { contentType: MIME[ext], cacheControl: '60', upsert: false });
      if (e2) throw new Error('upload');
      slike[stara] = nova;
    }
  } catch (e) {
    // Polovična kopija ne smije ostati javna: obriši što je kopirano; red ključa baza sama očisti poslije sat vremena.
    await obrisiKljuc(admin, kljuc).catch(() => {});
    const razlog = String((e as Error)?.message ?? e);
    return json(razlog === 'nema_slike' ? 400 : 500, { error: razlog === 'nema_slike' ? 'objava_slike' : 'priprema_pala' });
  }
  return json(200, { kljuc, slike });
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json(405, { error: 'method_not_allowed' });

  const url = Deno.env.get('SUPABASE_URL');
  const anonKey = javniKljuc();
  const serviceKey = tajniKljuc();
  if (!url || !anonKey || !serviceKey) return json(500, { error: 'missing_env' });

  let tijelo: { akcija?: unknown; node?: unknown } = {};
  try { tijelo = await req.json(); } catch (_e) { return json(400, { error: 'bad_json' }); }
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  if (tijelo.akcija === 'pripremi') return await pripremi(req, url, anonKey, admin, tijelo.node);
  if (tijelo.akcija === 'pocisti') {
    try {
      const r = await pocistiSmece(admin);
      return json(200, { ok: true, kljuceva: r.kljuceva, palo: r.palo });
    } catch (_e) {
      return json(500, { error: 'ciscenje_palo' });
    }
  }
  return json(400, { error: 'neispravno' });
});
