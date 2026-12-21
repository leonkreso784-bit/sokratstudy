import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchCourses, matchedSetIds, normalizeName, studyLine } from '../src/lib/match-courses.ts';

const set = (id, subject, isvu) => ({ id, name: `${subject}, M1`, subject, lesson: 'M1', year: 1, semester: 1, cards: 10, version: 'v', lang: 'hr', ...(isvu ? { isvu } : {}) });
const catalogue = {
  version: 'x',
  institutions: [
    { id: 'riteh', name: 'Tehnički fakultet', shortName: 'RITEH', merlinCategoryIds: [45], programmes: [{ id: 'p1', name: 'Računarstvo', courses: [
      set('riteh-dl', 'Digitalna logika', ['269913']),
      set('riteh-mat', 'Matematika 1'),
      set('riteh-mat-2', 'Matematika 1'),
    ] }] },
    { id: 'fmtu', name: 'FMTU', shortName: 'FMTU', merlinCategoryIds: [99], programmes: [{ id: 'p2', name: 'Poslovna informatika', courses: [
      set('fmtu-mat', 'Matematika 1'),
      set('fmtu-stat', 'Statistika'),
    ] }] },
    { id: 'old', name: 'Bez Merlin polja', shortName: 'OLD', programmes: [{ id: 'p3', name: 'X', courses: [set('old-1', 'Fizika')] }] },
  ],
};
const sc = (merlinId, name, isvu) => ({ merlinId, name, isvu, categoryId: 5941 });

test('normalizes case, diacritics, đ and punctuation', () => {
  assert.equal(normalizeName('  Đakovačka  Šuma, (1.dio)! '), 'dakovacka suma 1 dio');
  assert.equal(normalizeName('Matematika 1'), normalizeName('MATEMATIKA-1'));
});

test('ISVU code matches first, even in another institution', () => {
  const r = matchCourses({ facultyId: 45, courses: [sc(1, 'Digitalna logika R', '269913')] }, catalogue);
  assert.deepEqual(r.matched.map((m) => [m.study.merlinId, m.by, m.sets.map((s) => s.id)]), [[1, 'isvu', ['riteh-dl']]]);
  assert.deepEqual(r.unmatched, []);
  const other = matchCourses({ facultyId: 7, courses: [sc(1, 'x', '269913')] }, catalogue);
  assert.equal(other.matched[0].by, 'isvu');
});

test('name fallback only inside the student faculty, all sets of the subject', () => {
  const r = matchCourses({ facultyId: 45, courses: [sc(2, 'MATEMATIKA 1', '111111')] }, catalogue);
  assert.equal(r.matched[0].by, 'name');
  assert.deepEqual(r.matched[0].sets.map((s) => s.id), ['riteh-mat', 'riteh-mat-2']);
  const fmtu = matchCourses({ facultyId: 99, courses: [sc(2, 'Matematika 1', '111111')] }, catalogue);
  assert.deepEqual(fmtu.matched[0].sets.map((s) => s.id), ['fmtu-mat']);
});

test('no name match without a faculty id, outside the faculty, or in a catalogue without Merlin fields', () => {
  assert.equal(matchCourses({ facultyId: null, courses: [sc(3, 'Statistika', '222222')] }, catalogue).matched.length, 0);
  assert.equal(matchCourses({ facultyId: 45, courses: [sc(3, 'Statistika', '222222')] }, catalogue).unmatched.length, 1);
  assert.equal(matchCourses({ facultyId: 45, courses: [sc(4, 'Fizika', '333333')] }, catalogue).unmatched.length, 1);
});

test('courses without an ISVU code are in neither list; an empty catalogue leaves all unmatched', () => {
  const courses = [sc(5, 'Referada', null), sc(6, 'Digitalna logika', '269913')];
  const r = matchCourses({ facultyId: 45, courses }, catalogue);
  assert.deepEqual([r.matched.length, r.unmatched.length], [1, 0]);
  const none = matchCourses({ facultyId: 45, courses }, null);
  assert.deepEqual([none.matched.length, none.unmatched.map((c) => c.merlinId)], [0, [6]]);
});

test('matchedSetIds lists each set once', () => {
  const r = matchCourses({ facultyId: 45, courses: [sc(1, 'Digitalna logika', '269913'), sc(2, 'Digitalna logika B', '269913')] }, catalogue);
  assert.deepEqual(matchedSetIds(r), ['riteh-dl']);
});

test('study line: programme, faculty, university', () => {
  assert.equal(studyLine({ university: 'Sveučilište u Rijeci', faculty: 'Fakultet informatike i digitalnih tehnologija', programmePath: ['Prijediplomski', 'Informatika'] }), 'Informatika, Fakultet informatike i digitalnih tehnologija, Sveučilište u Rijeci');
  assert.equal(studyLine({ university: null, faculty: null, programmePath: [] }), null);
});
