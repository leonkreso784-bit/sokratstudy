// ===== SOKRAT STUDY — Edge Function `spremi-objavu` (MREŽA M3, „Spremi na policu") =====
//
// ZAŠTO POSTOJI: objava je snimka sa slikama u JAVNOM bucketu `post-images`, a te datoteke nestaju čim
// autor povuče objavu ili je administrator ukloni. Kopija na tuđoj polici zato mora imati SVOJE slike, u
// spremačevu PRIVATNOM prefiksu `node-images/<uid>/<novi čvor>/`. Kopiranje bez prolaska kroz mobitel (do
// 40 × 5 MB) radi poslužitelj, a `service_role` smije samo Edge funkcija (ADR-016).
// Model i brane: zaglavlje supabase/m3-korisnost.sql.
//
// ─── JEDNA RADNJA ───────────────────────────────────────────────────────────────────────────────
//   { objava, polica }  prijavljen korisnik, NE AI-token. Vrati { node, nova, verzija } — `nova: false` znači
//                       da kopija iste verzije već stoji na polici (ništa novo nije napravljeno).
//
// ─── ŠTO OVA FUNKCIJA MORA POŠTOVATI ────────────────────────────────────────────────────────────
// 1. IDENTITET ISKLJUČIVO IZ TOKENA (`auth.getUser()`). `objava` i `polica` iz tijela su samo „koja";
//    smije li se, čija je polica i što se kopira presuđuje BAZA.
// 2. PUTANJE NE DOLAZE OD KLIJENTA: izvor vraća baza iz snimke (`mreza_spremi_pripremi`), odredište bira
//    ova funkcija (`<uid>/<čvor>/<redni broj>.<ext>`), a čvor je UUID koji izabere funkcija.
// 3. MATERIJAL STVARA KORISNIK, NE `service_role`: završni `spremi_objavu` ide s KORISNIKOVIM tokenom, pa
//    vlasništvo police, AI-brava, kvota čvorova i profil sadržaja rade kao na svakom drugom upisu.
// 4. NEUSPJEH NE OSTAVLJA SIROČAD: ako završni korak padne (ili kaže da kopija već postoji), kopirane se
//    slike brišu. Pad same funkcije između kopije i upisa ostavlja datoteke u korisnikovu PRIVATNOM
//    prefiksu (nikom vidljive) — poznat sitan dug „siročad u Storageu", ne curenje.
// 5. AI-token ovdje nema što raditi (mreža ne smije ništa AI-tokenu, ADR-038/052) — staje prije `getUser()`.

import { createClient } from 'jsr:@supabase/supabase-js@2.117.0';
import { biljegTokena } from '../_shared/token-guard.ts';
import { BUCKET_OBJAVA } from '../_shared/slike-objava.ts';
import { javniKljuc, tajniKljuc } from '../_shared/kljucevi.ts';

const ODREDISTE = 'node-images';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
// Isti oblik koji upisuje `objavi_materijal` (supabase/m2-objave.sql): <ključ>/<n>.<ext>
const IZVOR = /^[0-9a-f-]{36}\/[0-9]{1,2}\.(png|jpg|webp|gif)$/;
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
  const status = e.code === '42501' ? 403 : e.code === '53400' ? 429 : e.code === '22023' ? 400
    : e.code === 'P0002' ? 404 : e.code === 'PT409' ? 409
    : /^node_/.test(kod) ? 403 : 500;
  return json(status, { error: status === 500 ? 'spremanje_palo' : kod });
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json(405, { error: 'method_not_allowed' });

  const url = Deno.env.get('SUPABASE_URL');
  const anonKey = javniKljuc();
  const serviceKey = tajniKljuc();
  if (!url || !anonKey || !serviceKey) return json(500, { error: 'missing_env' });

  const authHeader = req.headers.get('Authorization') ?? '';
  if (!authHeader.toLowerCase().startsWith('bearer ')) return json(401, { error: 'missing_token' });
  const biljeg = biljegTokena(authHeader);
  if (biljeg.aiToken) return json(403, { error: 'ai_token_forbidden', detail: biljeg.razlog });

  let tijelo: { objava?: unknown; polica?: unknown } = {};
  try { tijelo = await req.json(); } catch (_e) { return json(400, { error: 'bad_json' }); }
  const { objava, polica } = tijelo;
  if (typeof objava !== 'string' || !UUID.test(objava) || typeof polica !== 'string' || !UUID.test(polica)) {
    return json(400, { error: 'neispravno' });
  }

  const asUser = createClient(url, anonKey, { global: { headers: { Authorization: authHeader } }, auth: { persistSession: false } });
  const { data: userData, error: userErr } = await asUser.auth.getUser();
  const user = userData?.user;
  if (userErr || !user) return json(401, { error: 'unauthorized' });

  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
  // Čvor se bira PRIJE pripreme: baza ga zapisuje kao pokušaj (brana 20/24 h broji i neuspjeh), a polica,
  // kvota i brana se provjeravaju prije nego se ijedna slika kopira (recenzija 24.12.).
  const node = crypto.randomUUID();
  const { data: prip, error: e0 } = await admin.rpc('mreza_spremi_pripremi',
    { p_user: user.id, p_post: objava, p_polica: polica, p_node: node });
  if (e0) return izBaze(e0);
  if (prip?.vec) return json(200, { node: prip.vec, nova: false, verzija: prip.verzija });

  const izvori: unknown[] = Array.isArray(prip?.slike) ? prip.slike : [];
  const slike: Record<string, string> = {};
  const kopirano: string[] = [];
  const pocisti = async () => {
    if (kopirano.length) await admin.storage.from(ODREDISTE).remove(kopirano).catch(() => {});
  };

  try {
    for (let i = 0; i < izvori.length; i++) {
      const izvor = izvori[i];
      // Baza je izvor već izvukla iz snimke; ovo je druga brava nad onim što ide u Storage poziv.
      if (typeof izvor !== 'string' || !IZVOR.test(izvor)) throw new Error('putanja');
      const ext = izvor.slice(izvor.lastIndexOf('.') + 1);
      const nova = `${user.id}/${node}/${i}.${ext}`;
      const { data: blob, error: e1 } = await admin.storage.from(BUCKET_OBJAVA).download(izvor);
      if (e1 || !blob) throw new Error('nema_slike');
      const { error: e2 } = await admin.storage.from(ODREDISTE)
        .upload(nova, blob, { contentType: MIME[ext], upsert: false });
      if (e2) throw new Error('upload');
      kopirano.push(nova);
      slike[izvor] = nova;
    }
  } catch (e) {
    await pocisti();
    const razlog = String((e as Error)?.message ?? e);
    // slika snimke je nestala između pripreme i kopije = objava je upravo povučena ili zamijenjena
    return json(razlog === 'nema_slike' ? 409 : 500, { error: razlog === 'nema_slike' ? 'spremi_promijenjena' : 'spremanje_palo' });
  }

  const { data, error } = await asUser.rpc('spremi_objavu', {
    p_id: objava, p_polica: polica, p_node: node, p_verzija: prip?.verzija ?? null,
    p_slike: izvori.length ? slike : null
  });
  if (error) {
    // Izgubljen ODGOVOR nije isto što i neuspjeh: baza je možda spremila, a brisanje bi kopiju ostavilo bez slika
    // zauvijek (ponovni pokušaj vidi da kopija postoji). Briši samo kad se sigurno zna da čvora nema.
    const { data: cvor, error: e3 } = await admin.from('nodes').select('id').eq('id', node).maybeSingle();
    if (cvor) return json(200, { node, nova: true, verzija: prip?.verzija });
    if (!e3) await pocisti();
    return izBaze(error);
  }
  if (!data?.nova) await pocisti();                      // istodobno spremanje je pobijedilo: kopija već postoji
  return json(200, data);
});
