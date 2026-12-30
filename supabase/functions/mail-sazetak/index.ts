// ===== SOKRAT STUDY — Edge Function `mail-sazetak` (MREZA.md §8, red 5) =====
//
// Šalje sažetak obavijesti iz zajednice onima koji su ga uključili. Zove je `pg_cron`; tko je na redu, koliko često
// i što smije u mail odlučuje BAZA (`supabase/m9-mail-sazetak.sql`), a ne ova funkcija.
//
// 1. NEMA ULAZA i ODGOVOR JE UVIJEK ISTI (`{ ok: true }`): poziva je i gost s javnim ključem. Greška ide u log, bez adresa.
// 2. JEDAN PO JEDAN, S POTVRDOM ODMAH POSLIJE SLANJA: loša adresa ne zadržava ostale, a prekid ne ponavlja već poslano.
//    Ponovljen isti mail Resend prepozna po `Idempotency-Key` i ne šalje ga dvaput.
// 3. SVAKI MAIL IMA SVOJU ODJAVU (poveznica + one-click, RFC 8058); bez tajne za potpis se ne šalje ništa.
// 4. STAGING NE ŠALJE LJUDIMA: `MAIL_REDIRECT_TO`, kao u `send-notification`.

import { createClient } from 'jsr:@supabase/supabase-js@2.117.0';
import { tokenOdjave } from '../_shared/mail-core.ts';
import { sastaviSazetak, type Stavka } from '../_shared/mail-sazetak.ts';
import { tajniKljuc } from '../_shared/kljucevi.ts';

type Primatelj = { korisnik: string; adresa: string; jezik: string; obavijesti: string[]; stavke: Stavka[] };

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

async function posalji(url: string, serviceKey: string): Promise<void> {
  const resendKey = Deno.env.get('RESEND_API_KEY');
  const tajna = Deno.env.get('MAIL_UNSUB_SECRET') ?? '';
  if (!resendKey || tajna.length < 32) throw new Error('mail nije podešen');
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  const { data, error } = await admin.rpc('mail_sazetak_uzmi');
  if (error) throw new Error('uzmi: ' + error.code);
  if (!data) return;

  const from = Deno.env.get('MAIL_FROM') ?? 'Sokrat Study <sokrat@sokratstudy.com>';
  const site = (Deno.env.get('MAIL_SITE') ?? 'https://www.sokratstudy.com').replace(/\/+$/, '');
  const redirect = Deno.env.get('MAIL_REDIRECT_TO') ?? '';
  let prvi = true;
  for (const p of data as Primatelj[]) {
    const t = encodeURIComponent(await tokenOdjave(tajna, p.korisnik, 'zajednica'));
    const mail = sastaviSazetak({ stavke: p.stavke, jezik: p.jezik, site, odjavaUrl: site + '/odjava.html?s=zajednica&t=' + t });
    if (!mail) continue;
    if (!prvi) await new Promise((r) => setTimeout(r, 250));               // Resend ograničava broj poziva u sekundi
    prvi = false;
    const tijelo = JSON.stringify({
      from, to: [redirect || p.adresa], ...mail,
      headers: {
        'List-Unsubscribe': '<' + url + '/functions/v1/mail-unsubscribe?t=' + t + '>',
        'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click'
      }
    });
    // Otisak ide i preko primatelja: na STAGINGU je `to` svima isti.
    const otisak = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(p.korisnik + tijelo)));
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + resendKey,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'sazetak-' + Array.from(otisak, (b) => b.toString(16).padStart(2, '0')).join('')
      },
      body: tijelo,
      signal: AbortSignal.timeout(5000)
    });
    await res.body?.cancel();
    // Odbijen ovaj primatelj (400/422) → idući. Sve drugo (ključ, granica, ispad) pogađa svakoga, pa se staje.
    if (res.status === 400 || res.status === 422) { console.error('mail-sazetak: odbijen primatelj, HTTP ' + res.status); continue; }
    if (!res.ok) throw new Error('resend: HTTP ' + res.status);
    const { error: e2 } = await admin.rpc('mail_sazetak_poslano', { p_poslano: [{ korisnik: p.korisnik, obavijesti: p.obavijesti }] });
    if (e2) throw new Error('poslano: ' + e2.code);
  }
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') return json(405, { error: 'method_not_allowed' });
  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = tajniKljuc();
  if (!url || !serviceKey) return json(500, { error: 'missing_env' });
  try { await posalji(url, serviceKey); }
  catch (e) { console.error('mail-sazetak: ' + String((e as Error)?.message ?? e)); }
  return json(200, { ok: true });
});
