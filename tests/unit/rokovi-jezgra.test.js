/* eslint-disable no-console */
// ===== ROKOVI / MOJ STUDIJ / MERLIN — čista jezgra (js/rokovi-jezgra.js) =====
// Pokreni: node tests/unit/rokovi-jezgra.test.js
//
// ZAŠTO: grupiranje rokova (Danas / Ovaj tjedan / Kasnije), zagrebačko vrijeme i provjera odgovora
// launch.php prijave su ono što korisnik ne može sam provjeriti. Krivo grupiranje ne pukne glasno:
// rok jednostavno završi u krivom retku. Provjera odgovora brani da se zalijepi tuđa prijava.

const R = require('../../js/rokovi-jezgra.js');

let failed = 0;
let ukupno = 0;
const tvrdi = (uvjet, ime) => {
  ukupno++;
  if (uvjet) console.log('  ✅ ' + ime);
  else { failed++; console.log('  ❌ ' + ime); }
};
const jednako = (a, b, ime) => tvrdi(JSON.stringify(a) === JSON.stringify(b), ime + (JSON.stringify(a) === JSON.stringify(b) ? '' : '  → ' + JSON.stringify(a)));

const d = (id, dueAt) => ({ id, title: id, course: 'Kolegij', dueAt, url: '', kind: 'assign' });
// Srijeda 16. 12. 2026., 10:00 po zagrebačkom vremenu (UTC+1).
const SAD = Date.parse('2026-12-16T09:00:00Z');

console.log('\n=== rokovi: grupiranje ===\n');
{
  const g = R.groupDeadlines([
    d('kasnije', '2026-12-21T10:00:00Z'),
    d('nedjelja', '2026-12-20T22:00:00Z'),
    d('cetvrtak', '2026-12-17T08:00:00Z'),
    d('danas-kasno', '2026-12-16T22:59:00Z'),
    d('danas-rano', '2026-12-16T05:00:00Z')
  ], SAD);
  jednako(g.today.map((x) => x.id), ['danas-rano', 'danas-kasno'], 'Danas: i ranije danas, složeno po roku');
  jednako(g.week.map((x) => x.id), ['cetvrtak', 'nedjelja'], 'Ovaj tjedan: do nedjelje 23:00 uključivo');
  jednako(g.later.map((x) => x.id), ['kasnije'], 'Kasnije: od ponedjeljka');
}
jednako(R.groupDeadlines([d('x', '2026-12-16T23:30:00Z')], SAD).today, [], 'zagrebački datum, ne UTC: 00:30 sutra nije danas');
jednako(R.groupDeadlines([d('x', '2026-12-16T23:30:00Z')], SAD).week.length, 1, '... nego Ovaj tjedan');
{
  const nedjelja = Date.parse('2026-12-20T09:00:00Z');
  const g = R.groupDeadlines([d('prosli', '2026-12-19T10:00:00Z'), d('pon', '2026-12-21T10:00:00Z')], nedjelja);
  jednako([g.today.length, g.week.length, g.later.map((x) => x.id)], [0, 0, ['pon']], 'nedjelja je kraj tjedna; raniji dani otpadaju');
}
jednako(R.groupDeadlines([], SAD), { today: [], week: [], later: [] }, 'prazan popis');
jednako(R.weekEnd('2026-12-16'), '2026-12-20', 'kraj tjedna za srijedu je nedjelja');
jednako(R.weekEnd('2026-12-20'), '2026-12-20', 'nedjelja je sama sebi kraj tjedna');
jednako(R.zagrebDay(Date.parse('2026-12-31T23:30:00Z')), '2027-01-01', 'zagrebački dan prelazi godinu prije UTC-a');
jednako(R.zagrebDay(Date.parse('2026-07-01T22:30:00Z')), '2026-07-02', 'ljetno vrijeme (UTC+2)');

console.log('\n=== rokovi: zagrebačko vrijeme ===\n');
jednako(R.formatClock('2026-12-16T22:59:00Z', 'hr'), '23:59', 'sat 23:59 u zimu');
jednako(R.formatClock('2026-07-01T10:05:00Z', 'en'), '12:05', 'sat u ljeto je UTC+2, i na engleskom');
jednako(R.formatClock('nije vrijeme', 'hr'), '', 'neispravno vrijeme daje prazno');
{
  const p = R.dueParts('2026-12-16T22:59:00Z', 'hr');
  jednako([p.day, p.month, p.time], ['16', '12', '23:59'], 'dijelovi roka: dan, mjesec, sat');
  tvrdi(typeof p.weekday === 'string' && p.weekday.length > 0, 'dijelovi roka nose dan u tjednu');
}
jednako(R.dueParts('x', 'hr'), null, 'dijelovi roka bez vremena = null');
jednako(R.shortDateParts('2026-11-28T09:00:00Z', 'hr'), { day: '28', month: '11' }, 'kratki datum');
{
  const sad = Date.parse('2026-12-16T12:00:00Z');
  jednako(R.agoParts('2026-12-16T11:59:40Z', sad), { unit: 'now', n: 0 }, 'prije manje od minute');
  jednako(R.agoParts('2026-12-16T11:55:00Z', sad), { unit: 'min', n: 5 }, 'prije 5 minuta');
  jednako(R.agoParts('2026-12-16T10:00:00Z', sad), { unit: 'h', n: 2 }, 'prije 2 sata');
  jednako(R.agoParts('2026-12-13T12:00:00Z', sad), { unit: 'd', n: 3 }, 'prije 3 dana');
  jednako(R.agoParts(null, sad), null, 'bez vremena = null');
}

console.log('\n=== rokovi: normalizacija odgovora API-ja ===\n');
{
  const a = R.normalizeDeadline({ uid: 'u1', title: 'Zadaća', course: 'Fizika', due_at: '2026-12-17T10:00:00Z', url: 'https://moodle.srce.hr/2026-2027/mod/assign/view.php?id=1', kind: 'assign' });
  tvrdi(a && a.id === 'u1' && a.course === 'Fizika' && a.dueAt === '2026-12-17T10:00:00Z', 'čita snake_case');
  jednako(R.normalizeDeadline({ title: 'x', dueAt: '2026-12-17T10:00:00Z', url: 'javascript:alert(1)' }).url, '', 'adresa izvan Merlina otpada (javascript:)');
  jednako(R.normalizeDeadline({ title: 'x', dueAt: '2026-12-17T10:00:00Z', url: 'https://evil.example/x' }).url, '', 'adresa izvan Merlina otpada (tuđi https)');
  jednako(R.normalizeDeadline({ title: 'x', dueAt: 'nope' }), null, 'redak bez valjanog vremena otpada');
  jednako(R.normalizeDeadline(null), null, 'null otpada');
}
{
  const dvije = R.normalizeDeadline({ uid: 'm:1', title: 'Kolokvij', dueAt: '2026-12-01T11:00:00.000Z', groups: [{ group: 'G1', dueAt: '2026-12-01T11:00:00.000Z' }, { group: 'G2', dueAt: '2026-12-01T12:05:00.000Z' }] });
  jednako(dvije.groups.map((g) => g.group), ['G1', 'G2'], 'dvije grupe ili više se čuvaju');
  jednako(R.normalizeDeadline({ uid: 'x', title: 't', dueAt: '2026-12-01T11:00:00.000Z', groups: [{ group: 'G1', dueAt: '2026-12-01T11:00:00.000Z' }] }).groups, undefined, 'jedna grupa nije podjela po grupama');
}
{
  const baza = { uid: 'u1', title: 'Kolokvij', course: 'Fizika', dueAt: '2026-12-17T10:00:00Z', url: '', kind: 'quiz' };
  const n = R.normalizeDeadline(Object.assign({}, baza, { sitting: { group: 'G3', from: '11:20', to: '12:40', room: 'O-366', fileName: 'l.pdf', postedAt: '2026-11-28T09:00:00Z' } }));
  jednako(n.sitting, { kind: 'own', group: 'G3', from: '11:20', to: '12:40', room: 'O-366', postedAt: '2026-11-28T09:00:00Z' }, 'vlastiti termin; naziv datoteke se ne prenosi');
  const popis = R.normalizeDeadline(Object.assign({}, baza, { sitting: { listPosted: true, url: 'https://moodle.srce.hr/2026-2027/mod/resource/view.php?id=9' } }));
  jednako(popis.sitting, { kind: 'listed', url: 'https://moodle.srce.hr/2026-2027/mod/resource/view.php?id=9' }, 'popis grupa objavljen');
  jednako(R.normalizeDeadline(Object.assign({}, baza, { sitting: { listPosted: true, url: 'https://evil.example/x' } })).sitting, undefined, 'popis s tuđom adresom otpada');
  [null, 'x', {}, { group: '', from: 'soon' }].forEach((s) => {
    jednako(R.normalizeDeadline(Object.assign({}, baza, { sitting: s })).sitting, undefined, 'prazan ili kriv termin otpada: ' + JSON.stringify(s));
  });
}
{
  const m = R.normalizeMerlin({
    links: [{ kind: 'calendar', year: '2026-2027', status: 'ok', lastSyncAt: '2026-12-16T08:00:00Z' }, { kind: 'drugo', year: 'x' }, { kind: 'token', year: '2026-2027', status: 'relogin', last_sync_at: null }],
    deadlines: [{ uid: 'a', title: 'A', dueAt: '2026-12-17T10:00:00Z' }, { title: 'bez roka' }],
    studies: { university: 'Sveučilište u Rijeci', faculty: 'Fakultet', programmePath: ['Preddiplomski', 'Informatika'], courses: [{ name: 'Fizika', isvu: '211959' }, { name: '' }, { name: 'Mat', catalogueId: 'math1' }] }
  });
  jednako(m.links.map((l) => l.kind), ['calendar', 'token'], 'nepoznata vrsta veze otpada');
  jednako(m.deadlines.length, 1, 'rok bez vremena otpada');
  jednako(m.studies.programme, ['Preddiplomski', 'Informatika'], 'put studija (programmePath)');
  jednako(m.studies.courses.map((c) => [c.name, c.hasSet]), [['Fizika', false], ['Mat', true]], 'kolegiji: prazan naziv otpada, set samo uz oznaku kataloga');
  jednako(R.normalizeMerlin(null), { links: [], deadlines: [], studies: null }, 'smeće daje prazno stanje');
  jednako(R.normalizeMerlin({ studies: null }).studies, null, 'bez studija = null');
}

console.log('\n=== rokovi: stanje veze i nazivi ===\n');
{
  const sad = Date.parse('2026-12-16T12:00:00Z');
  jednako(R.linkStatus({ status: 'relogin' }, sad), { tone: 'warn', key: 'relogin', ago: null }, 'relogin');
  jednako(R.linkStatus({ status: 'ok', lastSyncAt: '2026-12-16T10:00:00Z' }, sad), { tone: 'ok', key: 'ok', ago: { unit: 'h', n: 2 } }, 'povezano, osvježeno prije 2 sata');
  jednako(R.linkStatus({ status: 'ok', lastSyncAt: null }, sad).key, 'never', 'povezano, još nije osvježeno');
  jednako(R.linkStatus({ status: 'error' }, sad).key, 'failed', 'ostalo = osvježavanje nije uspjelo');
}
tvrdi(R.looksLikeCalendarLink('https://moodle.srce.hr/2026-2027/calendar/export_execute.php?userid=1&authtoken=x'), 'link kalendara prolazi');
tvrdi(!R.looksLikeCalendarLink('http://moodle.srce.hr/calendar/export_execute.php'), 'http ne prolazi');
tvrdi(!R.looksLikeCalendarLink('https://evil.example/calendar/export_execute.php'), 'tuđa domena ne prolazi');
tvrdi(!R.looksLikeCalendarLink('nije link'), 'smeće ne prolazi');
{
  const studij = { courses: [{ name: 'Fizika', isvu: '211959' }] };
  jednako(R.courseLabel('2627-211959-5945', studij), 'Fizika', 'kratica Merlina daje naziv po ISVU šifri');
  jednako(R.courseLabel('2627-999999-1', studij), '', 'nepoznata šifra ne pokazuje ništa');
  jednako(R.courseLabel('2627-211959-5945', null), '', 'bez studija ne pokazuje ništa');
  jednako(R.courseLabel('Matematika 1', studij), 'Matematika 1', 'pravi naziv ostaje');
}

console.log('\n=== prijava u Merlin: odgovor launch.php ===\n');
const ORIGIN = 'https://moodle.srce.hr';
const TOKEN = '0123456789abcdef0123456789abcdef';
const odgovor = (godina, passport, token, shema) =>
  (shema || 'merlin-token') + '://token=' + Buffer.from(R.md5(ORIGIN + '/' + godina + passport) + ':::' + (token || TOKEN) + ':::privatni').toString('base64');
jednako(R.md5(''), 'd41d8cd98f00b204e9800998ecf8427e', 'md5 prazan niz');
jednako(R.md5('abc'), '900150983cd24fb0d6963f7d28e17f72', 'md5 "abc"');
jednako(R.md5('čćž'), require('crypto').createHash('md5').update('čćž', 'utf8').digest('hex'), 'md5 UTF-8 = Node crypto');
jednako(R.md5('x'.repeat(200)), require('crypto').createHash('md5').update('x'.repeat(200)).digest('hex'), 'md5 duži od jednog bloka = Node crypto');
tvrdi(R.isOwnLaunchAnswer(odgovor('2026-2027', 'abc123'), '2026-2027', 'abc123'), 'prihvaća odgovor vlastite prijave');
tvrdi(R.isOwnLaunchAnswer(odgovor('2026-2027', 'abc123', TOKEN, 'web+sokrat'), '2026-2027', 'abc123'), '... uz bilo koju shemu');
tvrdi(R.isOwnLaunchAnswer('  ' + odgovor('2026-2027', 'abc123') + '  ', '2026-2027', 'abc123'), '... uz razmake oko njega');
tvrdi(R.isOwnLaunchAnswer(odgovor('2026-2027', 'abc123').replace(/=+$/, (m) => encodeURIComponent(m)), '2026-2027', 'abc123'), '... i uz URL-kodiran base64');
tvrdi(!R.isOwnLaunchAnswer(odgovor('2026-2027', 'drugi'), '2026-2027', 'abc123'), 'odbija tuđi passport');
tvrdi(!R.isOwnLaunchAnswer(odgovor('2025-2026', 'abc123'), '2026-2027', 'abc123'), 'odbija drugu godinu');
tvrdi(!R.isOwnLaunchAnswer('', '2026-2027', 'abc123'), 'odbija prazno');
tvrdi(!R.isOwnLaunchAnswer('pozdrav', '2026-2027', 'abc123'), 'odbija smeće');
tvrdi(!R.isOwnLaunchAnswer('merlin-token://token=%%%', '2026-2027', 'abc123'), 'odbija krivo kodiran dio');
tvrdi(!R.isOwnLaunchAnswer(odgovor('2026-2027', 'abc123', 'abcd'), '2026-2027', 'abc123'), 'odbija prekratak token');
tvrdi(!R.isOwnLaunchAnswer(odgovor('2026-2027', ''), '2026-2027', ''), 'odbija prazan passport');
jednako(R.launchUrl('2026-2027', 'p1', 'merlin-token'),
  'https://moodle.srce.hr/2026-2027/admin/tool/mobile/launch.php?service=moodle_mobile_app&passport=p1&urlscheme=merlin-token', 'adresa prijave');
jednako(R.currentYear(new Date(2026, 7, 31)), '2025-2026', 'akademska godina do kraja kolovoza');
jednako(R.currentYear(new Date(2026, 8, 1)), '2026-2027', 'i od rujna');
jednako(R.yearOptions(new Date(2026, 11, 15)), ['2026-2027', '2025-2026', '2024-2025'], 'tri ponuđene godine');
{
  const p = { year: '2026-2027', passport: 'x', at: 1000 };
  tvrdi(R.pendingFresh(p, 1000 + 14 * 60000) === p, 'prijava na čekanju vrijedi 14 minuta');
  jednako(R.pendingFresh(p, 1000 + 16 * 60000), null, '... a 16 više ne');
  jednako(R.pendingFresh(null), null, 'bez zapisa = null');
}
{
  const kes = { token: 'sa1.a.b', expiresAt: 1000000 };
  tvrdi(R.sessionUsable(kes, 1000000 - 61000), 'API token vrijedi dok ima više od 60 s');
  tvrdi(!R.sessionUsable(kes, 1000000 - 59000), '... a s manje od 60 s se mijenja');
  tvrdi(!R.sessionUsable(kes, 1000000 + 1), '... istekao se ne koristi');
  tvrdi(!R.sessionUsable(null, 0) && !R.sessionUsable({ token: '', expiresAt: 9e12 }, 0) && !R.sessionUsable({ token: 'sa1.x.y' }, 0), 'prazan ili nepotpun kes se ne koristi');
  jednako(R.parseSession({ token: 'sa1.a.b', expiresAt: 5, x: 1 }), { token: 'sa1.a.b', expiresAt: 5 }, 'odgovor /v1/session se čita');
  jednako(R.parseSession({ token: 'eyJ.a.b', expiresAt: 5 }), null, 'token bez sa1. prefiksa se odbija');
  jednako(R.parseSession({ token: 'sa1.a.b' }), null, 'bez expiresAt se odbija');
  jednako(R.parseSession(null), null, 'null se odbija');
}

console.log('\n' + (ukupno - failed) + '/' + ukupno + ' prošlo');
process.exit(failed ? 1 : 0);
