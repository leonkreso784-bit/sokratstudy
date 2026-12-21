import { describe, expect, it } from 'vitest';
import { guessBalance, looksLikeForcedPasswordChange, nextSubsidyPeriodStart, parseIsspSummary } from '../src/issp';

describe('guessBalance (heuristic until real pages are captured)', () => {
  it('finds a labelled euro amount', () => {
    expect(guessBalance('Dobrodošli. Saldo: 12,40 € Potrošeno danas 0,00 €')).toMatchObject({ amount: 12.4, label: 'Saldo' });
    expect(guessBalance('Raspoloživo stanje   1.234,56 EUR')).toMatchObject({ amount: 1234.56 });
  });
  it('returns null rather than a made-up number', () => {
    expect(guessBalance('Nema podataka')).toBeNull();
    expect(guessBalance('Potrošeno danas 0,00 €')).toBeNull();
  });
});

describe('looksLikeForcedPasswordChange', () => {
  it('flags a first-login password change notice', () => {
    expect(looksLikeForcedPasswordChange('Pri prvoj prijavi morate promijeniti lozinku. Promjena lozinke')).toBe(true);
  });
  it('ignores the normal login page', () => {
    expect(looksLikeForcedPasswordChange('Korisnička oznaka Zaporka Prijava Zaboravili ste lozinku?')).toBe(false);
  });
});

// Synthetic page text in the shape of issp.srce.hr/student (14 Nov 2026). No real personal data.
const PAGE = (level: string, a: string, b: string, c: string) => `Odjava Naslovnica / Pregled osobnih podataka Ime Prezime
Nadležna ustanova: Fakultet informatike i digitalnih tehnologija, Rijeka
RAZINA PRAVA RASPOLOŽIVI SALDO POTROŠENO DANAS DNEVNA POTPORA
${level} ${a} € ${b} € ${c} €
Potpora se dodjeljuje od prvoga do četrnaestog dana te od petnaestoga dana do kraja mjeseca.
Prebivalište: X OIB: 00000000000 JMBAG: 0000000000`;

describe('parseIsspSummary', () => {
  it('reads the no-right state as real zeros, not unknown', () => {
    expect(parseIsspSummary(PAGE('Nepostojanje prava na prehranu', '0,00', '0,00', '0,00'))).toEqual({
      level: 'Nepostojanje prava na prehranu', hasMealRight: false, balance: 0, spentToday: 0, dailySubsidy: 0,
    });
  });
  it('reads amounts by column, in mixed case and with line breaks', () => {
    const t = PAGE('Puno pravo', '12,40', '1,32', '5,31').toLowerCase().replace(/ /g, '\n ');
    expect(parseIsspSummary(t)).toMatchObject({ hasMealRight: true, balance: 12.4, spentToday: 1.32, dailySubsidy: 5.31 });
  });
  it('returns null when the strip is missing (login page, layout change)', () => {
    expect(parseIsspSummary('Prijava AAI@EduHr korisnička oznaka')).toBeNull();
    expect(parseIsspSummary('RASPOLOŽIVI SALDO 0,00 €')).toBeNull();
  });
  it('never returns personal fields', () => {
    expect(Object.keys(parseIsspSummary(PAGE('Puno pravo', '1,00', '0,00', '0,00'))!)).toEqual(['level', 'hasMealRight', 'balance', 'spentToday', 'dailySubsidy']);
  });
});

describe('nextSubsidyPeriodStart', () => {
  it('restarts on the 15th and the 1st', () => {
    expect(nextSubsidyPeriodStart(2026, 11, 14)).toEqual({ y: 2026, m: 11, d: 15 });
    expect(nextSubsidyPeriodStart(2026, 11, 15)).toEqual({ y: 2026, m: 12, d: 1 });
    expect(nextSubsidyPeriodStart(2026, 12, 31)).toEqual({ y: 2027, m: 1, d: 1 });
  });
});
