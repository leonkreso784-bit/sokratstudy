import { DomUtils, parseDocument } from 'htmlparser2';
import type { Element } from 'domhandler';

/**
 * ISSP receipts, layout seen 14 Nov 2026 (Simon's own screenshots):
 *  - /student/studentracuni?oib=...  "Pregled računa zadnjih 30 dana":
 *      Restoran | Datum dnevnika | Vrijeme računa | Iznos računa* | Iznos subvencije* | Autorizacija** | "Sastavnice računa" link
 *      amounts like "4.3500" (dot decimal, 4 places)
 *  - /student/detaljiracuna?matBrUstanove=..&brRacunala=..&datumDnevnika=..  "Sastavnice računa":
 *      Naziv artikla | Kol. | Cijena jednog artikla* | Cijena ukupno* | Iznos subvencije*
 *      amounts like "2,32" (comma decimal)
 *  - "Računi čiji je datum dnevnika prije 01.01.2023 su u kunama (Kn)".
 * Columns are matched by header text, not position. The list URL carries the OIB: never store or log it.
 */

export interface Receipt {
  restaurant: string;
  /** ISO yyyy-mm-dd ("datum dnevnika"). */
  date: string;
  time: string;
  total: number;
  subsidy: number;
  currency: 'EUR' | 'HRK';
  auth: string;
  /** Path + query of the line-items page, OIB removed. null when the row has no link. */
  detailPath: string | null;
}

export interface ReceiptItem { name: string; qty: number; unitPrice: number; total: number; subsidy: number }

const norm = (s: string) => s.replace(/\s+/g, ' ').replace(/\*/g, '').trim().toLowerCase();
const text = (el: Element) => DomUtils.textContent(el).replace(/\s+/g, ' ').trim();

/** "4.3500" -> 4.35, "2,32" -> 2.32, "1.234,56" -> 1234.56 */
export function parseIsspAmount(raw: string): number | null {
  const s = raw.replace(/[^\d.,-]/g, '');
  if (!/\d/.test(s)) return null;
  const n = s.includes(',') ? Number(s.replace(/\./g, '').replace(',', '.')) : Number(s);
  return Number.isFinite(n) ? n : null;
}

/** Drops the oib (and any other personal id) parameter from an ISSP link. */
export function stripPersonalParams(href: string): string {
  const [path, query = ''] = href.split('?');
  const kept = query.split('&').filter((kv) => kv && !/^(oib|jmbag)=/i.test(kv));
  return kept.length ? `${path}?${kept.join('&')}` : path!;
}

/** Finds the table whose header row contains all `need` labels; returns column index per label and the data rows. */
function findTable(html: string, need: string[]) {
  const doc = parseDocument(html);
  for (const table of DomUtils.getElementsByTagName('table', doc)) {
    const rows = DomUtils.getElementsByTagName('tr', table);
    for (let i = 0; i < rows.length; i++) {
      const cells = DomUtils.getElementsByTagName((n) => n === 'th' || n === 'td', rows[i]!.children, false);
      const labels = cells.map((c) => norm(text(c)));
      const idx = need.map((n) => labels.findIndex((l) => l.startsWith(n)));
      if (idx.every((x) => x >= 0)) {
        const data = rows.slice(i + 1).map((r) => DomUtils.getElementsByTagName('td', r.children, false)).filter((c) => c.length >= need.length);
        return { idx, data };
      }
    }
  }
  return null;
}

const isoDate = (s: string) => {
  const m = s.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);
  return m ? `${m[3]}-${m[2]!.padStart(2, '0')}-${m[1]!.padStart(2, '0')}` : null;
};

export function parseReceiptList(html: string): Receipt[] | null {
  const t = findTable(html, ['restoran', 'datum dnevnika', 'vrijeme računa', 'iznos računa', 'iznos subvencije', 'autorizacija']);
  if (!t) return null;
  const [cR, cD, cT, cA, cS, cAu] = t.idx as [number, number, number, number, number, number];
  const out: Receipt[] = [];
  for (const cells of t.data) {
    const date = isoDate(text(cells[cD]!));
    const total = parseIsspAmount(text(cells[cA]!));
    const subsidy = parseIsspAmount(text(cells[cS]!));
    if (!date || total === null || subsidy === null) continue; // skip "Nema podataka." and odd rows, never guess
    const a = cells.flatMap((c) => DomUtils.getElementsByTagName('a', c)).find((x) => /detaljiracuna/i.test(x.attribs.href ?? ''));
    out.push({
      restaurant: text(cells[cR]!),
      date,
      time: text(cells[cT]!),
      total,
      subsidy,
      currency: date < '2023-01-01' ? 'HRK' : 'EUR',
      auth: text(cells[cAu]!),
      detailPath: a?.attribs.href ? stripPersonalParams(a.attribs.href) : null,
    });
  }
  return out;
}

export function parseReceiptItems(html: string): ReceiptItem[] | null {
  const t = findTable(html, ['naziv artikla', 'kol', 'cijena jednog artikla', 'cijena ukupno', 'iznos subvencije']);
  if (!t) return null;
  const [cN, cQ, cU, cT, cS] = t.idx as [number, number, number, number, number];
  const out: ReceiptItem[] = [];
  for (const cells of t.data) {
    const qty = parseIsspAmount(text(cells[cQ]!));
    const unitPrice = parseIsspAmount(text(cells[cU]!));
    const total = parseIsspAmount(text(cells[cT]!));
    const subsidy = parseIsspAmount(text(cells[cS]!));
    if (qty === null || unitPrice === null || total === null || subsidy === null) continue;
    out.push({ name: text(cells[cN]!), qty, unitPrice, total, subsidy });
  }
  return out;
}
