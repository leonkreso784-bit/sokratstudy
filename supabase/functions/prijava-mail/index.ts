// ===== SOKRAT STUDY — Edge Function `prijava-mail` (MREZA.md §8, red 1) =====
//
// ZAŠTO POSTOJI: mail administratoru kad netko prijavi sadržaj. Ključ za Resend živi samo u Edge tajnama
// (ADR-016), pa ga baza ne može poslati sama. Zove je `pg_cron`; model i granice su u `supabase/m7c-prijava-mail.sql`.
//
// ─── ŠTO OVA FUNKCIJA MORA POŠTOVATI ────────────────────────────────────────────────────────────
// 1. NEMA ULAZA. Poziva je i gost s javnim ključem, pa ne čita tijelo: ima li se što poslati, kome i koliko
//    često odlučuje BAZA (`mreza_prijave_mail_uzmi`: najviše jednom na sat).
// 2. ODGOVOR JE UVIJEK ISTI (`{ ok: true }`), i kad je mail otišao i kad nema prijava i kad je slanje palo:
//    inače bi prijavljeni mogao provjeravati je li ga netko prijavio. Greška ide u log funkcije, bez adresa.
// 3. POTVRDA TEK POSLIJE SLANJA: padne li Resend, prijave ostaju nejavljene i raspored pokuša ponovno.
// 4. STAGING NE ŠALJE LJUDIMA: `MAIL_REDIRECT_TO`, kao u `send-notification`.

import { createClient } from 'jsr:@supabase/supabase-js@2.117.0';
import { sastaviMailPrijave } from '../_shared/prijava-mail.ts';
import { tajniKljuc } from '../_shared/kljucevi.ts';

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

async function posalji(url: string, serviceKey: string): Promise<void> {
  const resendKey = Deno.env.get('RESEND_API_KEY');
  if (!resendKey) throw new Error('nema RESEND_API_KEY');
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  const { data, error } = await admin.rpc('mreza_prijave_mail_uzmi');
  if (error) throw new Error('uzmi: ' + error.code);
  if (!data) return;

  const from = Deno.env.get('MAIL_FROM') ?? 'Sokrat Study <sokrat@sokratstudy.com>';
  const site = Deno.env.get('MAIL_SITE') ?? 'https://www.sokratstudy.com';
  const redirect = Deno.env.get('MAIL_REDIRECT_TO') ?? '';
  const mail = sastaviMailPrijave(data, site);
  const primatelji: string[] = redirect ? [redirect] : data.primatelji;
  const res = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + resendKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(primatelji.map((to) => ({ from, to: [to], ...mail }))),   // svakome zaseban mail
    signal: AbortSignal.timeout(15000)
  });
  if (!res.ok) throw new Error('resend: HTTP ' + res.status);

  const { error: e2 } = await admin.rpc('mreza_prijave_mail_poslano', { p_objava: data.prijave_objava, p_teksta: data.prijave_teksta });
  if (e2) throw new Error('poslano: ' + e2.code);
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') return json(405, { error: 'method_not_allowed' });
  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = tajniKljuc();
  if (!url || !serviceKey) return json(500, { error: 'missing_env' });
  try { await posalji(url, serviceKey); }
  catch (e) { console.error('prijava-mail: ' + String((e as Error)?.message ?? e)); }
  return json(200, { ok: true });
});
