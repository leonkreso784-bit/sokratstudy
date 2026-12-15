/**
 * Builds the public catalogue for the Worker's static assets from the repo's own data/ folder (catalog.js and json/**):
 *   public/v1/catalogue.json        institutions > programmes > courses
 *   public/v1/courses/<id>.json     one lesson file each, minified, exactly as the app imports it
 * Every lesson is validated with the app's importer; failures are skipped and listed. Exit code 1 if any failed.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deckVersion, hash53, importDeck } from '@sokrat/study';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../../../../data');
const out = join(here, '../public/v1');

type Lesson = { id: string; name: string };
type Subject = { id: string; name: string; isvu?: string[]; lessons: Lesson[]; content?: { resolve?: Record<string, string> } };
type Program = { id: string; name: string; lang?: string };
const { SOKRAT_CATALOG: C, SokratCatalog: S } = createRequire(import.meta.url)(join(root, 'catalog.js')) as {
  SOKRAT_CATALOG: { faculties: { id: string; name: string; shortName?: string; merlinCategoryIds?: number[]; programs: Program[] }[]; subjects: Subject[] };
  SokratCatalog: { yearsOf(p: string): number[]; subjectsOf(p: string, y: number): (Subject & { semester?: number })[] };
};

/** Courses already bundled with the app keep their ids, so progress on a bundled course is the same course here. */
const ALIAS: Record<string, string> = {
  'business-informatics-hr/businessInformaticsHrM1': 'fmtu-pi-m1',
  'business-informatics-hr/businessInformaticsHrM2': 'fmtu-pi-m2',
  'business-informatics-hr/businessInformaticsHrFinal': 'fmtu-pi-final',
};

/**
 * Merlin links, optional. They come from the source catalogue when it has them (`isvu` on a subject, `merlinCategoryIds`
 * on a faculty) and otherwise from merlin-map.json, so the vendored content never has to change. Keys are subject ids
 * and faculty ids. Both fields are left out when empty, so existing clients and the catalogue version are unaffected.
 */
const MAP = JSON.parse(readFileSync(join(here, 'merlin-map.json'), 'utf8')) as { isvu: Record<string, string[]>; categories: Record<string, number[]> };
const isvuOf = (s: Subject): string[] => [...new Set([...(s.isvu ?? []), ...(MAP.isvu[s.id] ?? [])].map(String))].sort();
const categoriesOf = (f: { id: string; merlinCategoryIds?: number[] }): number[] => [...new Set([...(f.merlinCategoryIds ?? []), ...(MAP.categories[f.id] ?? [])])].sort((a, b) => a - b);

const kindOf = (varName: string) => (/M1$/.test(varName) ? 'm1' : /M2$/.test(varName) ? 'm2' : /Final$/.test(varName) ? 'final' : varName.toLowerCase());

export type CatalogueCourse = { id: string; name: string; subject: string; lesson: string; year: number; semester: number | null; cards: number; version: string; lang: string; isvu?: string[] };
export type Catalogue = {
  version: string;
  institutions: { id: string; name: string; shortName: string; merlinCategoryIds?: number[]; programmes: { id: string; name: string; courses: CatalogueCourse[] }[] }[];
};

export function build(): { catalogue: Catalogue; files: Map<string, string>; failures: string[] } {
  const files = new Map<string, string>();
  const failures: string[] = [];
  const built = new Map<string, CatalogueCourse>();
  const courseFor = (s: Subject, l: Lesson, year: number, semester: number | null, lang: string): CatalogueCourse | null => {
    const v = s.content?.resolve?.[l.id] ?? s.content?.resolve?.['*'];
    if (!v) return null;
    const rel = `${s.id}/${v}`;
    const id = ALIAS[rel] ?? `fmtu-${s.id}-${kindOf(v)}`;
    const hit = built.get(id);
    if (hit) return hit;
    const text = JSON.stringify(JSON.parse(readFileSync(join(root, 'json', `${rel}.json`), 'utf8')));
    const res = importDeck(text, { courseId: id, format: 'json' });
    if (!res.ok || !res.deck) {
      failures.push(`${id}: ${res.errors.slice(0, 2).join('; ')}`);
      return null;
    }
    const c: CatalogueCourse = {
      id, name: `${s.name}, ${l.name}`, subject: s.name, lesson: l.name, year, semester, cards: res.deck.cards.length,
      version: deckVersion(text), lang,
    };
    const isvu = isvuOf(s);
    if (isvu.length) c.isvu = isvu;
    files.set(id, text);
    built.set(id, c);
    return c;
  };
  const institutions = C.faculties.map((f) => ({
    id: f.id,
    // Sokrat copy has no dashes (DESIGN.md): "FMTU – Fakultet ..." becomes "FMTU, Fakultet ...".
    name: f.name.replace(/\s+[\u2013\u2014-]\s+/g, ', '),
    shortName: f.shortName ?? f.id.toUpperCase(),
    ...(categoriesOf(f).length ? { merlinCategoryIds: categoriesOf(f) } : {}),
    programmes: f.programs.map((p) => {
      const courses: CatalogueCourse[] = [];
      for (const y of S.yearsOf(p.id)) {
        for (const s of S.subjectsOf(p.id, y)) {
          for (const l of s.lessons) {
            const c = courseFor(s, l, y, s.semester ?? null, p.lang ?? 'en');
            if (c) courses.push(c);
          }
        }
      }
      return { id: p.id, name: p.name, courses };
    }),
  }));
  const version = hash53(JSON.stringify(institutions)).toString(36);
  return { catalogue: { version, institutions }, files, failures };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { catalogue, files, failures } = build();
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, 'courses'), { recursive: true });
  writeFileSync(join(out, 'catalogue.json'), JSON.stringify(catalogue));
  for (const [id, text] of files) writeFileSync(join(out, 'courses', `${id}.json`), text);
  const n = catalogue.institutions.flatMap((i) => i.programmes).reduce((a, p) => a + p.courses.length, 0);
  console.log(`catalogue ${catalogue.version}: ${files.size} course files, ${n} listings`);
  if (failures.length) {
    console.error(`failed (${failures.length}):\n${failures.join('\n')}`);
    process.exit(1);
  }
}
