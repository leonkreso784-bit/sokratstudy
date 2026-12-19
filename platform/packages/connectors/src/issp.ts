/**
 * ISSP (X-ica) reading, M0 spike. The student logs in on the real AAI page inside a WebView;
 * the app only reads ISSP's own pages afterwards (never the AAI page fields).
 * Markup of the logged-in pages is not known yet: these heuristics are replaced by a fixture-tested
 * parser once Simon's own pages are captured (with his consent, anonymised).
 */
export const ISSP_HOST = 'issp.srce.hr';
export const ISSP_LOGIN_URL = 'https://issp.srce.hr/auth/loginaai';
export const ISSP_STUDENT_URL = 'https://issp.srce.hr/student';

export interface BalanceGuess { amount: number; label: string; confidence: 'heuristic' }

const toNumber = (s: string) => Number(s.replace(/\./g, '').replace(',', '.'));

/** Finds "Saldo"/"Stanje"/"Raspoloživo" followed by an amount in euro within the page text. */
export function guessBalance(pageText: string): BalanceGuess | null {
  const t = pageText.replace(/\s+/g, ' ');
  const m = t.match(/(saldo|stanje|raspolo[žz]iv\w*)[^0-9-]{0,40}(-?\d{1,4}(?:\.\d{3})*,\d{2})\s*(€|eur)/i);
  if (!m) return null;
  return { amount: toNumber(m[2]!), label: m[1]!, confidence: 'heuristic' };
}

/** AAI asks first-year students to change their password; background logins then lock them out after 5 tries. */
export function looksLikeForcedPasswordChange(pageText: string): boolean {
  return /promjen\w* (va[šs]e |svoje )?lozink/i.test(pageText) && /(prvoj prijavi|morate|obavezn|istekl)/i.test(pageText);
}

/**
 * The summary strip at the top of issp.srce.hr/student (seen 14 Nov 2026, from Simon's own screenshots):
 *   RAZINA PRAVA | RASPOLOŽIVI SALDO | POTROŠENO DANAS | DNEVNA POTPORA
 *   <level text> |  0,00 €           |  0,00 €        |  0,00 €
 * Read from page text (labels, then values in the same column order). Reads only these four cells;
 * the rest of that page (OIB, JMBAG, address, card numbers) is never parsed or stored.
 */
export interface IsspSummary {
  level: string;
  /** false when the level says the student has no right to subsidised meals ("Nepostojanje prava na prehranu"). */
  hasMealRight: boolean;
  balance: number;
  spentToday: number;
  dailySubsidy: number;
}

const AMOUNT = '(-?\\d{1,4}(?:\\.\\d{3})*,\\d{2})\\s*(?:€|eur)';
const SUMMARY = new RegExp(
  `razina prava\\s+raspolo[žz]ivi saldo\\s+potro[šs]eno danas\\s+dnevna potpora\\s+(.{1,120}?)\\s+${AMOUNT}\\s+${AMOUNT}\\s+${AMOUNT}`,
  'i',
);

export function parseIsspSummary(pageText: string): IsspSummary | null {
  const m = pageText.replace(/\s+/g, ' ').match(SUMMARY);
  if (!m) return null;
  const level = m[1]!.trim();
  return {
    level,
    hasMealRight: !/nepostojanje prava|nema prava/i.test(level),
    balance: toNumber(m[2]!),
    spentToday: toNumber(m[3]!),
    dailySubsidy: toNumber(m[4]!),
  };
}

/**
 * ISSP: "Potpora se dodjeljuje od prvoga do četrnaestog dana te od petnaestoga dana do kraja mjeseca."
 * So the subsidy period restarts on the 1st and the 15th. Returns that next date (calendar day, Zagreb-agnostic y/m/d).
 */
export function nextSubsidyPeriodStart(y: number, m: number, d: number): { y: number; m: number; d: number } {
  if (d < 15) return { y, m, d: 15 };
  return m === 12 ? { y: y + 1, m: 1, d: 1 } : { y, m: m + 1, d: 1 };
}
