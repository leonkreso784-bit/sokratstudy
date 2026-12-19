import { parseDocument, DomUtils } from 'htmlparser2';
import type { Element } from 'domhandler';

/** SC Rijeka menu pages: app.scri.hr/dnevnimeni/{id}. Public, HTML only, today's menu only. */
export const MENU_LOCATIONS = [
  { id: 41, name: 'Restoran Index' },
  { id: 42, name: 'Restoran Kampus' },
  { id: 43, name: 'Restoran Mini' },
  { id: 44, name: 'Bistro Mul' },
  { id: 45, name: 'Bistro Pravri' },
  { id: 46, name: 'Bistro Riteh' },
  { id: 47, name: 'Bistro Pomorac' },
] as const;

export const menuUrl = (id: number) => `https://app.scri.hr/dnevnimeni/${id}`;

export type Meal = 'rucak' | 'vecera';

export interface MenuLine { raw: string; hr: string; en?: string }
export interface MenuSection { title: string; lines: MenuLine[] }
export interface MenuBlock {
  meal: Meal;
  /** Date the source says the menu is for, ISO yyyy-mm-dd, or null if missing. */
  date: string | null;
  /** True when the source says no menu has been created for that day yet. */
  notCreated: boolean;
  sections: MenuSection[];
}
export interface MenuPage { name: string | null; blocks: MenuBlock[] }

const text = (n: Element) => DomUtils.textContent(n).replace(/\s+/g, ' ').trim();

/** Split "PIRE KROMPIR-MASHED POTATO" into HR and EN when the English half is plain ASCII. */
export function splitLine(raw: string): MenuLine {
  const clean = raw.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  const parts = clean.split(/\s*-\s*/);
  if (parts.length === 2 && parts[0] && parts[1] && /^[\x20-\x7e]+$/.test(parts[1]) && /[A-Z]{3}/.test(parts[1])) {
    return { raw: clean, hr: parts[0], en: parts[1] };
  }
  return { raw: clean, hr: clean };
}

/** The description cell holds HTML escaped once more (&lt;p&gt;...). Decode, then read its paragraphs. */
function cellLines(cell: Element): MenuLine[] {
  const inner = parseDocument(DomUtils.textContent(cell));
  return DomUtils.textContent(inner)
    ? DomUtils.getElementsByTagName('p', inner, true)
        .flatMap((p) => {
          const html = DomUtils.getOuterHTML(p).replace(/<br\s*\/?>/gi, '\n');
          return DomUtils.textContent(parseDocument(html)).split('\n');
        })
        .map((l) => l.replace(/ /g, ' ').trim())
        .filter((l) => l.length > 0)
        .map(splitLine)
    : [];
}

const toIso = (d: string) => {
  const m = d.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);
  return m ? `${m[3]}-${m[2]!.padStart(2, '0')}-${m[1]!.padStart(2, '0')}` : null;
};

export function parseMenuPage(html: string): MenuPage {
  const doc = parseDocument(html);
  const nodes = DomUtils.findAll(
    (e) => e.name === 'h2' || e.name === 'tr' || (e.name === 'h5' && /nisu kreirani/i.test(DomUtils.textContent(e))),
    doc.children,
  );
  let name: string | null = null;
  const blocks: MenuBlock[] = [];
  let cur: MenuBlock | undefined;
  for (const n of nodes) {
    if (n.name === 'h2') {
      const t = text(n);
      if (!/PONUDA NA DAN/i.test(t)) continue;
      name ??= t.split(/PONUDA NA DAN/i)[0]!.trim() || null;
      cur = { meal: /VE[ČC]ERA/i.test(t) ? 'vecera' : 'rucak', date: toIso(t), notCreated: false, sections: [] };
      blocks.push(cur);
    } else if (n.name === 'tr' && cur) {
      const cells = DomUtils.getElementsByTagName('td', n.children, false);
      if (cells.length < 2) continue;
      const title = text(cells[0]!);
      if (/^naziv$/i.test(title)) continue;
      cur.sections.push({ title, lines: cellLines(cells[1]!) });
    } else if (cur && /nisu kreirani/i.test(text(n))) {
      cur.notCreated = true;
    }
  }
  return { name, blocks };
}

/** Whole days between the menu's date and "today" in Zagreb (0 = today, 1 = yesterday's menu). */
export function menuAgeDays(menuDateIso: string | null, todayIso: string): number | null {
  if (!menuDateIso) return null;
  return Math.round((Date.parse(`${todayIso}T00:00:00Z`) - Date.parse(`${menuDateIso}T00:00:00Z`)) / 86_400_000);
}

/** "JUHA OD ŠPAROGA" -> "Juha od šparoga" (Croatian locale), words unchanged. */
export function sentenceCaseHr(s: string): string {
  const lower = s.toLocaleLowerCase('hr');
  return lower.charAt(0).toLocaleUpperCase('hr') + lower.slice(1);
}
