import type { MyStudies, StudyCourse } from '@sokrat/connectors';

import type { Catalogue, CatalogueCourse } from './catalogue';

/**
 * Pure matching of a student's Merlin courses against the Sokrat catalogue. It lives in the app, not in packages/study:
 * the study package is about decks and scheduling and has no link to Merlin, while the app already owns the catalogue
 * types and is where the daily sync will call it. Nothing here touches the network, prefs or the database.
 */

/** Lowercase, diacritics folded (also đ), punctuation dropped, spaces collapsed. */
export function normalizeName(s: string): string {
  return s
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export interface MatchedCourse {
  study: StudyCourse;
  /** Every catalogue set of that subject (a subject can have several lessons). */
  sets: CatalogueCourse[];
  by: 'isvu' | 'name';
}

export interface MatchResult {
  matched: MatchedCourse[];
  unmatched: StudyCourse[];
}

type Studies = Pick<MyStudies, 'courses'> & { facultyId: number | null };

/**
 * ISVU code first, anywhere in the catalogue (the code is stable across years and faculties). Then the subject name,
 * normalized, but only inside institutions whose `merlinCategoryIds` has the student's faculty. Courses without an
 * ISVU code are not study courses and appear in neither list.
 */
export function matchCourses(studies: Studies, catalogue: Catalogue | null | undefined): MatchResult {
  const matched: MatchedCourse[] = [];
  const unmatched: StudyCourse[] = [];
  const all = (catalogue?.institutions ?? []).flatMap((i) => i.programmes.flatMap((p) => p.courses.map((c) => ({ inst: i, course: c }))));
  const own = all.filter((x) => studies.facultyId !== null && x.inst.merlinCategoryIds?.includes(studies.facultyId));
  const uniqueSets = (list: { course: CatalogueCourse }[]) => [...new Map(list.map((x) => [x.course.id, x.course])).values()];

  for (const study of studies.courses) {
    if (study.isvu === null) continue;
    const byCode = uniqueSets(all.filter((x) => x.course.isvu?.includes(study.isvu!)));
    if (byCode.length) {
      matched.push({ study, sets: byCode, by: 'isvu' });
      continue;
    }
    const key = normalizeName(study.name);
    const byName = key ? uniqueSets(own.filter((x) => normalizeName(x.course.subject) === key)) : [];
    if (byName.length) matched.push({ study, sets: byName, by: 'name' });
    else unmatched.push(study);
  }
  return { matched, unmatched };
}

/** Catalogue course ids of every matched set, once each. */
export const matchedSetIds = (r: MatchResult): string[] => [...new Set(r.matched.flatMap((m) => m.sets.map((s) => s.id)))];

/** "Informatika, Fakultet informatike i digitalnih tehnologija, Sveučilište u Rijeci"; null when nothing was read. */
export function studyLine(s: Pick<MyStudies, 'university' | 'faculty' | 'programmePath'>): string | null {
  const parts = [s.programmePath[s.programmePath.length - 1], s.faculty, s.university].filter((x): x is string => !!x);
  return parts.length ? parts.join(', ') : null;
}
