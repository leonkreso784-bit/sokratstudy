import { describe, expect, it } from 'vitest';
import { parseIsspAmount, parseReceiptItems, parseReceiptList, stripPersonalParams } from '../src/issp-receipts';

// Synthetic HTML in the column layout seen on ISSP (14 Nov 2026). Real markup still unseen; matching is by header text.
const LIST = `<table><thead><tr><th>Restoran</th><th>Datum dnevnika</th><th>Vrijeme računa</th><th>Iznos računa*</th><th>Iznos subvencije*</th><th>Autorizacija**</th><th></th></tr></thead>
<tbody>
<tr><td>Bistro "RITEH", šank</td><td>29.10.2026</td><td>14:10</td><td>4.3500</td><td>0.0000</td><td>Skenirano</td><td><a href="/student/detaljiracuna?matBrUstanove=1&brRacunala=2&datumDnevnika=2026-10-29&oib=00000000000">Sastavnice računa</a></td></tr>
<tr><td>Restoran Index</td><td>3.12.2022</td><td>12:01</td><td>25,50</td><td>20,00</td><td>Ručno</td><td></td></tr>
<tr><td colspan="7">Nema podataka.</td></tr>
</tbody></table>`;

const ITEMS = `<table><tr><td>Naziv artikla</td><td>Kol.</td><td>Cijena jednog artikla*</td><td>Cijena ukupno*</td><td>Iznos subvencije*</td></tr>
<tr><td>Pureći bečki</td><td>1</td><td>2,32</td><td>2,32</td><td>0,00</td></tr>
<tr><td>Juha od brokule (0,200 kg)</td><td>1</td><td>0,39</td><td>0,39</td><td>0,00</td></tr></table>`;

describe('parseIsspAmount', () => {
  it('handles both decimal styles ISSP uses', () => {
    expect(parseIsspAmount('4.3500')).toBe(4.35);
    expect(parseIsspAmount('2,32')).toBe(2.32);
    expect(parseIsspAmount('1.234,56')).toBe(1234.56);
    expect(parseIsspAmount('')).toBeNull();
  });
});

describe('parseReceiptList', () => {
  const r = parseReceiptList(LIST)!;
  it('reads rows by header, skips the empty-state row', () => {
    expect(r).toHaveLength(2);
    expect(r[0]).toMatchObject({ restaurant: 'Bistro "RITEH", šank', date: '2026-10-29', time: '14:10', total: 4.35, subsidy: 0, currency: 'EUR', auth: 'Skenirano' });
  });
  it('drops the OIB from the detail link', () => {
    expect(r[0]!.detailPath).toBe('/student/detaljiracuna?matBrUstanove=1&brRacunala=2&datumDnevnika=2026-10-29');
    expect(JSON.stringify(r)).not.toMatch(/oib/i);
  });
  it('marks pre-2023 receipts as kuna', () => {
    expect(r[1]).toMatchObject({ currency: 'HRK', total: 25.5, subsidy: 20, detailPath: null });
  });
  it('returns null when the table is not there', () => {
    expect(parseReceiptList('<p>Prijava</p>')).toBeNull();
  });
});

describe('parseReceiptItems', () => {
  it('reads line items, header row in td', () => {
    expect(parseReceiptItems(ITEMS)).toEqual([
      { name: 'Pureći bečki', qty: 1, unitPrice: 2.32, total: 2.32, subsidy: 0 },
      { name: 'Juha od brokule (0,200 kg)', qty: 1, unitPrice: 0.39, total: 0.39, subsidy: 0 },
    ]);
  });
});

describe('stripPersonalParams', () => {
  it('keeps other params', () => {
    expect(stripPersonalParams('/student/studentracuni?oib=123')).toBe('/student/studentracuni');
    expect(stripPersonalParams('/x?a=1&OIB=2&b=3')).toBe('/x?a=1&b=3');
  });
});
