import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hash53 } from '../../../packages/study/src/hash.ts';
import { issueToCroatian, defaultCourseName, importErrorMessage, isReadable, noteToText, privateCourseId, privateCourseMeta, resolveCourseName } from '../src/lib/import-meta.ts';

// countHr from @sokrat/core, inlined as a stand-in (the real one is the same Croatian CLDR rule).
const count = (n, f) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? f[0] : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? f[1] : f[2]}`;
const issues = (n) => Array.from({ length: n }, (_, i) => ({ path: `a.b[${i}]`, message: `problem ${i + 1}` }));

test('error message for one error', () => {
  assert.equal(importErrorMessage(issues(1), count), 'Datoteka nije ispravna: 1 greška.\nNeispravan zapis (a.b[0]).');
});
test('error message for five errors shows three issues', () => {
  const lines = importErrorMessage(issues(5), count).split('\n');
  assert.equal(lines[0], 'Datoteka nije ispravna: 5 grešaka.');
  assert.deepEqual(lines.slice(1), ['Neispravan zapis (a.b[0]).', 'Neispravan zapis (a.b[1]).', 'Neispravan zapis (a.b[2]).']);
});
test('error message for two errors and for a path-less issue', () => {
  assert.equal(importErrorMessage([{ path: '', message: 'bad' }, ...issues(1)], count).split('\n')[0], 'Datoteka nije ispravna: 2 greške.');
  assert.equal(importErrorMessage([{ path: '', message: 'bad' }], count).split('\n')[1], 'Datoteka nije ispravan JSON ni JS zapis.');
});
test('course id is stable for the same text and differs for other text', () => {
  const a = privateCourseId('window.x = {a:1}', (s) => hash53(s));
  assert.match(a, /^file-[0-9a-z]+$/);
  assert.equal(a, privateCourseId('window.x = {a:1}', (s) => hash53(s)));
  assert.notEqual(a, privateCourseId('window.x = {a:2}', (s) => hash53(s)));
  assert.ok(!a.includes('::'));
});
test('name falls back from title to file name to "Moj predmet"', () => {
  assert.equal(defaultCourseName('Anatomija', 'midterm-1.js'), 'Anatomija');
  assert.equal(defaultCourseName(undefined, 'midterm-1.js'), 'midterm-1');
  assert.equal(defaultCourseName('  ', 'a.b.json'), 'a.b');
  assert.equal(defaultCourseName(undefined, 'content://x/Download/moj%20set.json'), 'moj%20set');
  assert.equal(resolveCourseName('   '), 'Moj predmet');
  assert.equal(resolveCourseName(' Fizika '), 'Fizika');
});
test('meta is a private file course', () => {
  assert.deepEqual(privateCourseMeta('file-x', '', 'v'), { id: 'file-x', name: 'Moj predmet', source: 'file', visibility: 'private', version: 'v' });
});
test('readable: no replacement characters, at most 5 MB', () => {
  assert.equal(isReadable('ok', 10), true);
  assert.equal(isReadable('bad �', 10), false);
  assert.equal(isReadable('ok', 5 * 1024 * 1024 + 1), false);
});
test('noteToText keeps structure and drops markup', () => {
  assert.equal(noteToText('<h3>Naslov</h3><p>A &amp; B<br>drugi red</p><ul><li>jedan</li><li>dva</li></ul>'), 'Naslov\n\nA & B\ndrugi red\n\n• jedan\n• dva');
});

test('issues map to Croatian', () => {
  assert.equal(issueToCroatian({ path: 'poduzece.flashcards[11].answer', message: 'required text is missing' }), 'Kartica 12 u kategoriji poduzece: nedostaje odgovor.');
  assert.equal(issueToCroatian({ path: 'a.quiz[0].correct', message: 'correct must be an integer index 0..3' }), 'Pitanje 1 u kategoriji a: točan odgovor nije ispravan.');
  assert.equal(issueToCroatian({ path: 'a.fillBlanks[2].sentence', message: 'sentence needs a blank (___)' }), 'Dopuni 3 u kategoriji a: rečenica treba prazninu (___).');
  assert.equal(issueToCroatian({ path: 'a.title', message: 'category needs a title (or name)' }), 'Kategorija a: nedostaje naziv.');
});
test('unmapped issue and parse failures', () => {
  assert.equal(issueToCroatian({ path: 'a.flashcards[0].weird', message: 'something new' }), 'Neispravan zapis (a.flashcards[0].weird).');
  assert.equal(issueToCroatian({ path: '', message: 'unterminated string' }), 'Datoteka nije ispravan JSON ni JS zapis.');
  assert.equal(issueToCroatian({ path: '', message: 'invalid JSON: x' }), 'Datoteka nije ispravan JSON ni JS zapis.');
});
test('noteToText survives out-of-range entities', () => {
  assert.equal(noteToText('<p>a &#99999999; b &#x110000; c &#65;</p>'), 'a &#99999999; b &#x110000; c A');
});

test('category list errors name the kind in Croatian', () => {
  assert.equal(issueToCroatian({ path: 'a.flashcards', message: 'must be an array' }), 'Kategorija a: za kartice treba popis.');
  assert.equal(issueToCroatian({ path: 'a.quiz', message: 'must be an array' }), 'Kategorija a: za pitanja s ponuđenim odgovorima treba popis.');
  assert.equal(issueToCroatian({ path: 'a.fillBlanks', message: 'must be an array' }), 'Kategorija a: za nadopunjavanje treba popis.');
});
