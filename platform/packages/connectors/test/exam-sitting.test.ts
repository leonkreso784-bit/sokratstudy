import { describe, expect, it } from 'vitest';
import {
  examFiles, facts, findStudent, isExamTitle, keepSitting, MAX_PDF_BYTES, mySitting, parseDates, readSitting, roomsIn, rows,
  sittingFileKey, sittingFromItems, sittingRank, type StoredSitting, type TextItem,
} from '../src/exam-sitting';
import { makePdf, type Placed } from './pdf';

// Every name below is invented.
const ME = { firstName: 'Dora', lastName: 'Vukelić' };
const ZAGAR = { firstName: 'Lara', lastName: 'Žagar' }; // PDFs: only letters the test writer can encode

const w = (x0: number, y0: number, t: string, p = 1): TextItem => ({ p, x0, y0, x1: x0 + 6 * t.length, y1: y0 + 10, t });
/** Plain text as pseudo-boxes, one row per line, x by character offset (exam_watch's text_words). */
const textItems = (text: string): TextItem[] =>
  text.split('\n').flatMap((line, i) => [...line.matchAll(/\S+/g)].map((m) => ({ p: 1, x0: m.index! * 6, y0: i * 12, x1: (m.index! + m[0].length) * 6, y1: i * 12 + 10, t: m[0] })));

/** The two-column layout: labels on top, two columns of "R.br. Ime Prezime", first name and surname apart. */
function twoColumns(leftHasMe: boolean, student = ME): TextItem[] {
  const out = [w(99, 133, 'O-028'), w(129, 133, '(10:00-10:45)'), w(351, 133, 'O-028'), w(381, 133, '(11:00-11:45)'),
    w(58, 147, 'R.br.'), w(81, 147, 'Ime'), w(152, 147, 'Prezime'), w(311, 147, 'R.br.')];
  const x = leftHasMe ? 81 : 334;
  out.push(w(x - 15, 394, '19'), w(x, 394, student.firstName), w(x + 71, 394, student.lastName),
    w(leftHasMe ? 334 : 81, 394, 'Ivo'), w(leftHasMe ? 405 : 152, 394, 'Tomac'));
  return out;
}

/** The OOP layout: slot lines on top, three name columns, "GRUPA N" under each column. */
function oopList(me = true, student = ME): TextItem[] {
  const out = [w(435, 105, 'Ucionica:'), w(490, 105, 'O-366'),
    w(435, 119, 'G1 08:30 - 09:50'), w(435, 134, 'G2 09:55 - 11:15'), w(435, 150, 'G3 11:20 - 12:40'),
    w(80, 170, '1'), w(100, 170, 'Pero'), w(180, 170, 'Peric'), w(340, 170, '1'), w(360, 170, 'Marko'),
    w(440, 170, 'Markic'), w(600, 170, '1'), w(620, 170, 'Iva'), w(700, 170, 'Ivic')];
  if (me) out.push(w(600, 178, '9'), w(620, 178, student.firstName), w(700, 178, student.lastName));
  return [...out, w(140, 183, 'GRUPA 1'), w(392, 183, 'GRUPA 2'), w(656, 183, 'GRUPA 3')];
}

describe('facts', () => {
  const BP = 'Teorijski kolokvij. Kolokvij ce se odrzati u ponedjeljak, 23.11.2026. u ucionici O-028, u dvije grupe prema popisu. '
    + 'Prva grupa pise u 10:00 sati, a druga grupa u 11:00 sati. Vrijeme pisanja je ogranicno na 45 minuta.';
  it('reads two sittings from "prva grupa ... u 10:00, druga grupa ... u 11:00"', () => {
    const f = facts(BP, { date: '2026-11-23', onlyDate: true });
    expect(f.groups).toEqual({ 1: '10:00', 2: '11:00' });
    expect(f.sittings).toBe(true);
    expect(f.rooms).toEqual(['O-028']);
  });
  it('a date is not a time: "23.11." gives no 23:11', () => {
    const f = facts('Kolokvij je 23.11. u O-028.', { date: '2026-11-23', onlyDate: true });
    expect(f.times).toEqual([]);
    expect(f.ranges).toEqual([]);
  });
  it('"grupa 2 u 13 sati" is 13:00 for group 2', () => {
    expect(facts('Grupa 2 u 13 sati.').groups).toEqual({ 2: '13:00' });
    expect(facts('Grupa A pise u 9h.').groups).toEqual({ 1: '09:00' });
  });
  it('10.00 is a time only before h, sati or a dash', () => {
    expect(facts('Pocetak u 10.00 sati.').times).toEqual(['10:00']);
    expect(facts('Termin 10.00 - 11.30 h').ranges).toEqual([['10:00', '11:30']]);
    expect(facts('Rok je 10.00').times).toEqual([]);
  });
  it('sentences naming another date are left out', () => {
    const t = '1. kolokvij je 27.11.2026. u 12:15. Popravni kolokvij je 22.1.2027. u 14:00.';
    expect(facts(t, { date: '2026-11-27', onlyDate: false }).times).toEqual(['12:15']);
  });
  it('list header slots give group starts, ends and the room', () => {
    const f = facts('Ucionica: O-366\nG1 08:30 - 09:50\nG2 09:55 - 11:15\nG3 11:20 - 12:40');
    expect(f.groups).toEqual({ 1: '08:30', 2: '09:55', 3: '11:20' });
    expect(f.groupEnds[3]).toBe('12:40');
    expect(f.rooms).toEqual(['O-366']);
    expect(f.sittings).toBe(true);
    const g = facts('Vrijeme: G1 12:00 / G2 13:05');
    expect(g.groups).toEqual({ 1: '12:00', 2: '13:05' });
    expect(g.groupEnds).toEqual({});
  });
  it('normalises rooms', () => {
    expect(roomsIn('ucionica o366, O-366 i O 12 i s-102')).toEqual(['O-366', 'S-102']);
    expect(roomsIn('Dvorana O028')).toEqual(['O-028']);
  });
});

describe('parseDates', () => {
  it('reads d.m.yyyy, d.m. and month names; a missing year comes from the academic year', () => {
    expect(parseDates('Popis grupa 03.12.2026.', '2026-2027')).toEqual(['2026-12-03']);
    expect(parseDates('kolokvij 5.1.', '2026-2027')).toEqual(['2027-01-05']);
    expect(parseDates('3. prosinca 2026', '2026-2027')).toEqual(['2026-12-03']);
    expect(parseDates('u 10.05 sati', '2026-2027')).toEqual([]);
  });
});

describe('isExamTitle', () => {
  it('matches kolokvij, ispit, test and medjuispit, folded', () => {
    for (const t of ['Kolokvij - G1', 'Rok za Međuispit', 'Pismeni ispit', 'Test 2']) expect(isExamTitle(t)).toBe(true);
    for (const t of ['Zadaća 3', 'Projekt']) expect(isExamTitle(t)).toBe(false);
  });
});

describe('mySitting', () => {
  it('left column gives the label time and column 1', () => {
    const s = mySitting(twoColumns(true), ME)!;
    expect([s.start, s.end, s.col]).toEqual(['10:00', '10:45', 1]);
  });
  it('right column, with the name split over two segments, gives column 2', () => {
    const s = mySitting(twoColumns(false), ME)!;
    expect([s.start, s.end, s.col]).toEqual(['11:00', '11:45', 2]);
  });
  it('section headers stacked vertically: the nearest label above wins', () => {
    const items = [w(50, 100, 'Grupa'), w(90, 100, '1'), w(50, 120, 'Ana Anic'), w(50, 140, 'Grupa'), w(90, 140, '2'),
      w(50, 160, 'Vukelic Dora'), w(50, 180, 'Zoran Zec')];
    const s = mySitting(items, ME)!;
    expect(s.col).toBe(2);
    expect(s.start).toBeNull();
  });
  it('matches by JMBAG even when the name is not in the text', () => {
    const items = textItems('Termin 12:00\n0099000001\nTermin 13:00\n0099000002\n');
    const s = mySitting(items, { firstName: 'X', lastName: 'Y', jmbag: '0099000002' })!;
    expect(s.start).toBe('13:00');
  });
  it('is null when the student is not on the list', () => {
    expect(mySitting(twoColumns(true).filter((i) => i.t !== 'Dora' && i.t !== 'Vukelić'), ME)).toBeNull();
  });
});

describe('findStudent', () => {
  const seg = (t: string) => rows([w(10, 10, t)]);
  it('folds diacritics and case, surname and first name in either order', () => {
    expect(findStudent(seg('3 VUKELIC dora'), ME)).not.toBeNull();
    expect(findStudent(seg('Dora Vukelić'), ME)).not.toBeNull();
    expect(findStudent(seg('Vukelić, Dora'), ME)).not.toBeNull();
  });
  it('needs whole words: a longer surname or first name is not a match', () => {
    expect(findStudent(seg('Dorian Vukelić'), ME)).toBeNull();
    expect(findStudent(seg('Dora Vukelićević'), ME)).toBeNull();
    expect(findStudent(seg('Dora Horvat'), ME)).toBeNull();
  });
  it('handles a two-word surname and a second first name', () => {
    expect(findStudent(seg('Kovač Horvat Ivan'), { firstName: 'Ivan Marko', lastName: 'Kovač Horvat' })).not.toBeNull();
    expect(findStudent(seg('Kovač Ivan'), { firstName: 'Ivan', lastName: 'Kovač Horvat' })).toBeNull();
  });
  it('finds the surname and the first name in separate segments only on the same line', () => {
    const sameLine = rows([w(10, 10, 'Dora'), w(200, 11, 'Vukelić')]);
    expect(findStudent(sameLine, ME)).not.toBeNull();
    const otherLine = rows([w(10, 10, 'Dora'), w(200, 40, 'Vukelić')]);
    expect(findStudent(otherLine, ME)).toBeNull();
  });
});

describe('sittingFromItems', () => {
  it('two columns: group, time from the label, room', () => {
    expect(sittingFromItems(twoColumns(false), ME)).toEqual({ group: 'G2', from: '11:00', to: '11:45', room: 'O-028' });
  });
  it('the OOP layout: the label below has no time, so the time comes from the header slots', () => {
    expect(sittingFromItems(oopList(), { firstName: 'Dora', lastName: 'Vukelić' })).toEqual({ group: 'G3', from: '11:20', to: '12:40', room: 'O-366' });
  });
  it('a list that does not name the student is not listed', () => {
    expect(sittingFromItems(oopList(false), ME)).toEqual({ notListed: true });
  });
  it('no room when the list names two', () => {
    const items = [...oopList(), w(10, 20, 'Dvorana O-100'), w(10, 40, 'Dvorana O-200')];
    expect(sittingFromItems(items, ME)).toMatchObject({ group: 'G3', room: null });
  });
});

describe('examFiles (which course file may be the list)', () => {
  const POSTED = Date.parse('2026-12-02T08:51:00Z') / 1000;
  const contents = (modified: number, name = 'Popis grupa za prakticni kolokvij 03.12.2026.', file = 'OP_Grupe_kolokvij_26.pdf') => [
    { name: 'Materijali s vjezbi', modules: [{ id: 7, modname: 'resource', name: 'Priprema za kolokvij',
      contents: [{ type: 'file', filename: 'Zadaci za vježbu.pdf', fileurl: 'https://m/x/zadaci.pdf', timemodified: modified }] }] },
    { name: 'Kolokvij', modules: [{ id: 9, modname: 'resource', name, url: 'https://moodle.srce.hr/2026-2027/mod/resource/view.php?id=9',
      contents: [{ type: 'file', filename: file, fileurl: 'https://m/x/OP_Grupe.pdf', timemodified: modified }] }] },
  ];

  it('picks the list and skips the decoy "Priprema za kolokvij / Zadaci za vjezbu.pdf"', () => {
    const got = examFiles(contents(POSTED), '2026-12-03', '2026-2027');
    expect(got.map((f) => f.fileName)).toEqual(['OP_Grupe_kolokvij_26.pdf']);
    expect(got[0]).toMatchObject({ isPdf: true, moduleUrl: 'https://moodle.srce.hr/2026-2027/mod/resource/view.php?id=9', modified: POSTED });
  });
  it('ignores an old September list', () => {
    const sep = Date.parse('2026-09-14T09:00:00Z') / 1000;
    expect(examFiles(contents(sep, 'Popis studenata po grupama za kolokvij'), '2026-12-03', '2026-2027')).toEqual([]);
  });
  it('ignores a list uploaded after the exam day', () => {
    const later = Date.parse('2026-12-04T09:00:00Z') / 1000;
    expect(examFiles(contents(later), '2026-12-03', '2026-2027')).toEqual([]);
  });
  it('a date in the name must be the exam date', () => {
    expect(examFiles(contents(POSTED, 'Popis grupa za kolokvij 10.12.2026.'), '2026-12-03', '2026-2027')).toEqual([]);
    expect(examFiles(contents(POSTED, 'Popis grupa za kolokvij 3.12.'), '2026-12-03', '2026-2027')).toHaveLength(1);
  });
  it('needs both a list word and an exam word', () => {
    const lit = [{ name: 'Materijali', modules: [{ id: 1, modname: 'resource', name: 'Popis literature',
      contents: [{ type: 'file', filename: 'knjige.pdf', fileurl: 'https://m/k.pdf', timemodified: POSTED }] }] }];
    expect(examFiles(lit, '2026-12-03', '2026-2027')).toEqual([]); // a list word, but no exam word
    expect(examFiles(contents(POSTED, 'Raspored kolokvija', 'raspored.pdf'), '2026-12-03', '2026-2027')).toHaveLength(1);
  });
  it('only the newest file of a module counts', () => {
    const c = [{ name: 'Kolokvij', modules: [{ id: 1, modname: 'folder', name: 'Popis grupa za kolokvij', contents: [
      { type: 'file', filename: 'stari.pdf', fileurl: 'https://m/old.pdf', timemodified: POSTED - 3600 },
      { type: 'file', filename: 'novi.pdf', fileurl: 'https://m/new.pdf', timemodified: POSTED },
    ] }] }];
    expect(examFiles(c, '2026-12-03', '2026-2027').map((f) => f.fileName)).toEqual(['novi.pdf']);
  });
  it('flags files that are not PDFs and survives junk', () => {
    expect(examFiles(contents(POSTED, undefined, 'popis_grupa_kolokvij.docx'), '2026-12-03', '2026-2027')[0]!.isPdf).toBe(false);
    expect(examFiles(null, '2026-12-03', '2026-2027')).toEqual([]);
    expect(examFiles([{ modules: [{ modname: 'resource' }] }, null, { modules: null }], '2026-12-03', '2026-2027')).toEqual([]);
  });
});

describe('each version is processed once, and a sitting is never downgraded', () => {
  it('the file key changes with the event, the url or the modified time, and with nothing else', async () => {
    const k = await sittingFileKey('merlin:5', 'https://m/a.pdf', 100);
    expect(k).toMatch(/^[0-9a-f]{64}$/);
    expect(await sittingFileKey('merlin:5', 'https://m/a.pdf', 100)).toBe(k);
    expect(await sittingFileKey('merlin:5', 'https://m/a.pdf', 101)).not.toBe(k);
    expect(await sittingFileKey('merlin:5', 'https://m/b.pdf', 100)).not.toBe(k);
    expect(await sittingFileKey('merlin:6', 'https://m/a.pdf', 100)).not.toBe(k);
  });
  const base = { fileName: 'l.pdf', postedAt: '2026-12-02T08:51:00.000Z', deadlineUid: 'merlin:5' };
  const confirmed: StoredSitting = { ...base, group: 'G3', from: '11:20', to: '12:40', room: 'O-366' };
  const open: StoredSitting = { ...base, listPosted: true, url: 'https://moodle.srce.hr/2026-2027/mod/resource/view.php?id=9' };
  it('ranks a time above a group or room above "list posted"', () => {
    expect([sittingRank(confirmed), sittingRank({ ...base, group: 'G1' }), sittingRank({ ...base, room: 'O-1' }), sittingRank(open)]).toEqual([3, 2, 2, 1]);
  });
  it('a vaguer result never replaces a confirmed one', () => {
    expect(keepSitting(confirmed, open)).toBe(confirmed);
    expect(keepSitting(confirmed, { ...base, group: 'G3' })).toBe(confirmed);
  });
  it('an equal or better result replaces (a corrected list), and anything replaces nothing', () => {
    const corrected = { ...confirmed, from: '11:30' };
    expect(keepSitting(confirmed, corrected)).toBe(corrected);
    expect(keepSitting(open, confirmed)).toBe(confirmed);
    expect(keepSitting(null, open)).toBe(open);
  });
});

describe('readSitting on generated PDFs', () => {
  const placed = (items: TextItem[]): Placed[] => items.map((i) => ({ x: i.x0, y: i.y0 + 10, t: i.t }));
  const pdf = (items: TextItem[]) => makePdf([placed(items)]);

  it('the two-column layout end to end', async () => {
    const more = [w(81, 160, 'Ana Babic'), w(81, 175, 'Marko Kralj'), w(81, 190, 'Petra Novak'), w(334, 160, 'Luka Jukic'), w(334, 175, 'Nina Maric')];
    const r = await readSitting(pdf([...twoColumns(false, ZAGAR), ...more]), ZAGAR);
    expect(r).toEqual({ group: 'G2', from: '11:00', to: '11:45', room: 'O-028' });
  });
  it('the OOP layout: time and end from the header slots, room from the header', async () => {
    const r = await readSitting(pdf(oopList(true, ZAGAR)), ZAGAR);
    expect(r).toEqual({ group: 'G3', from: '11:20', to: '12:40', room: 'O-366' });
  });
  it('a landscape page stored with /Rotate 90 (three columns, labels under each) is read upright', async () => {
    const bytes = makePdf([placed(oopList(true, ZAGAR))], 842, 900, true);
    expect(await readSitting(bytes, ZAGAR)).toEqual({ group: 'G3', from: '11:20', to: '12:40', room: 'O-366' });
    expect(await readSitting(makePdf([placed(oopList(false))], 842, 900, true), ZAGAR)).toEqual({ notListed: true });
  });
  it('a list that does not name the student is notListed', async () => {
    expect(await readSitting(pdf(oopList(false)), ZAGAR)).toEqual({ notListed: true });
  });
  it('a page with fewer than 20 words (a scan) is unreadable', async () => {
    expect(await readSitting(pdf([w(50, 50, 'Lara'), w(90, 50, 'Žagar'), w(50, 70, 'G1')]), ZAGAR)).toEqual({ unreadable: true });
  });
  it('reads page 1 only by default, and more pages when asked', async () => {
    const filler = Array.from({ length: 25 }, (_, i) => w(50, 20 + i * 12, `redak${i}`));
    const page2 = [w(50, 100, 'Lara'), w(90, 100, 'Žagar'), w(50, 120, 'Termin 09:00')];
    const bytes = makePdf([placed(filler), placed(page2)]);
    expect(await readSitting(bytes, ZAGAR)).toEqual({ notListed: true });
    expect(await readSitting(bytes, ZAGAR, { pages: 2 })).toMatchObject({ from: '09:00' });
  });
  it('the same bytes can be read twice', async () => {
    const bytes = pdf(oopList(true, ZAGAR));
    const a = await readSitting(bytes, ZAGAR);
    expect(await readSitting(bytes, ZAGAR)).toEqual(a);
  });
  it('refuses files that are not PDFs, empty, broken, or over 5 MB', async () => {
    expect(await readSitting(new TextEncoder().encode('hello'), ZAGAR)).toEqual({ unreadable: true });
    expect(await readSitting(new Uint8Array(), ZAGAR)).toEqual({ unreadable: true });
    expect(await readSitting(new TextEncoder().encode('%PDF-1.4 garbage'), ZAGAR)).toEqual({ unreadable: true });
    const big = new Uint8Array(MAX_PDF_BYTES + 1);
    big.set(new TextEncoder().encode('%PDF-'));
    expect(await readSitting(big, ZAGAR)).toEqual({ unreadable: true });
  });
});
