// ===== BRISANJE KORISNIKA S JEDNIM PONAVLJANJEM (`delete-account`) =====
//
// ZAŠTO: komentar poslan u istom trenutku kad se briše račun autora objave može izazvati `40P01` (deadlock).
// Postgres tada zna prekinuti baš brisanje, a slike su do tog časa već obrisane → poluobrisan račun. Auth ne javlja
// kôd baze (samo status 5xx), pa se ponavlja svaki pad poslužitelja ili veze, i to JEDNOM: trajan uzrok (vlasništvo nad
// objektom, FK) padne i drugi put i vrati se kao greška.
//
// ⚠️ „Nema ga" (404) poslije neuspjelog prvog poziva znači da je prvi ipak prošao, a odgovor se izgubio → uspjeh.
// Na PRVOM pozivu 404 nije uspjeh: tada nismo mi ništa obrisali.

export type Greska = { message: string; status?: number } | null;

export async function obrisiKorisnika(
  obrisi: () => Promise<{ error: Greska }>,
  pricekaj: (ms: number) => Promise<unknown> = (ms) => new Promise((r) => setTimeout(r, ms))
): Promise<Greska> {
  const prva = (await obrisi()).error;
  if (!prva) return null;
  if (prva.status && prva.status < 500) return prva;   // odbijeno, ne prekinuto: ponavljanje ne pomaže
  await pricekaj(500);
  const druga = (await obrisi()).error;
  return druga && druga.status !== 404 ? druga : null;
}
