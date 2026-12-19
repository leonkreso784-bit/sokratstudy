/**
 * "Tvoj termin" sync (docs/plan/EXAM-SITTING.md): for the student's exam-like deadlines, find the course's group-list PDF,
 * read page 1 in memory and keep only the student's own group, time and room. Full-access (token) links only.
 *
 * What is kept: { group, from, to, room, fileName, postedAt, deadlineUid }, or { listPosted, url, ... } when the list is a
 * scan or does not name the student. The PDF bytes, its text and every other name are never stored, cached or logged:
 * the bytes live inside readOne() and are gone when it returns. Errors are logged by class name only.
 */
import {
  examFiles, isExamTitle, keepSitting, readSitting, type SittingRead, sittingFileKey, zagrebIsoDate, MAX_PDF_BYTES,
  type ExamFile, type Sitting, type StoredSitting, type Student,
} from '@sokrat/connectors/src/exam-sitting';
import type { Deadline } from '@sokrat/connectors/src/merlin';
import type { Db } from './db';

/** Downloads per account per sync. */
export const SITTING_MAX_DOWNLOADS = 4;
/** Merlin requests the whole slice may spend per account per sync (contents, update checks and downloads). */
export const SITTING_MAX_REQUESTS = 10;
/** The slice only starts when the run has this many subrequests left (up to 10 Merlin requests plus 2 queries). */
export const SITTING_MIN_SPARE = 12;
/** Exams further away than this are not looked at yet. */
export const EXAM_WINDOW_DAYS = 21;

type Fetch = (url: string, init: RequestInit) => Promise<Response>;

export interface SittingClient {
  courseContents(courseId: number): Promise<unknown>;
  courseChanged(courseId: number, since: number): Promise<boolean>;
}

export interface SittingArgs {
  db: Db;
  accountId: string;
  year: string;
  origin: string;
  token: string;
  /** The student's name from Merlin, held in memory for the match only. */
  student: Student | null;
  client: SittingClient;
  /** Counting, capped, redirect-refusing fetch (the caller enforces SITTING_MAX_REQUESTS). */
  fetch: Fetch;
  deadlines: Deadline[];
  now: Date;
  /** True once the caller's request cap was hit (the slice then stops). */
  capped?: () => boolean;
  /** Subrequests the run still has; the slice is skipped when low. Omitted for a manual sync. */
  spare?: () => number;
  /** Reads the PDF somewhere else (the Railway pdf-reader) instead of in this Worker. Defaults to readSitting here. */
  read?: (bytes: Uint8Array, student: Student) => Promise<SittingRead>;
}

interface Row { deadline_uid: string; data: StoredSitting; file_key: string; updated_at: unknown }

/** One file: bytes in, the student's result out. 'failed' means try again next sync (nothing is stored for it). */
async function readOne(a: SittingArgs, file: ExamFile): Promise<Sitting | { notListed: true } | { unreadable: true } | 'failed'> {
  let u: URL;
  try {
    u = new URL(file.fileUrl);
  } catch {
    return 'failed';
  }
  // Only this year's Merlin web service file endpoint ever gets the token. Never a redirect, never another host.
  if (u.origin !== a.origin || !u.pathname.startsWith(`/${a.year}/webservice/pluginfile.php/`)) return 'failed';
  let res: Response;
  try {
    res = await a.fetch(`${u.origin}${u.pathname}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ token: a.token }).toString(),
    });
  } catch {
    return 'failed';
  }
  if (!res.ok) return 'failed';
  const declared = Number(res.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > MAX_PDF_BYTES) return { unreadable: true };
  let bytes: Uint8Array | null = new Uint8Array(await res.arrayBuffer());
  if (bytes.length > MAX_PDF_BYTES) return { unreadable: true };
  // A Moodle error page or JSON answer is not a list: try again later instead of remembering "unreadable".
  if (!(bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46)) return 'failed';
  const result = await (a.read ?? readSitting)(bytes, a.student!);
  bytes = null;
  return result;
}

const publicData = (f: ExamFile, uid: string): Pick<StoredSitting, 'fileName' | 'postedAt' | 'deadlineUid'> => ({
  fileName: f.fileName, postedAt: new Date(f.modified * 1000).toISOString(), deadlineUid: uid,
});

export async function syncSittings(a: SittingArgs): Promise<void> {
  if (!a.student) return;
  const nowMs = a.now.getTime();
  const exams = a.deadlines.filter((d) => {
    const due = Date.parse(d.dueAt);
    return typeof d.courseId === 'number' && isExamTitle(d.title) && due > nowMs && due <= nowMs + EXAM_WINDOW_DAYS * 86_400_000;
  });
  if (exams.length === 0) return;
  if (a.spare && a.spare() < SITTING_MIN_SPARE) return; // the run is nearly out of subrequests: tomorrow

  const rows = await a.db.query<Row>(
    `SELECT deadline_uid, data, file_key, updated_at FROM merlin_sitting
     WHERE account_id = $1::uuid AND year = $2 AND deadline_uid IN (SELECT jsonb_array_elements_text($3::jsonb))`,
    [a.accountId, a.year, JSON.stringify(exams.map((d) => d.id))]);
  const have = new Map(rows.map((r) => [r.deadline_uid, r]));

  // Per-group copies of one activity ("Kolokvij - G1", "- G2") share one list: read it once for all of them.
  const groups = new Map<string, Deadline[]>();
  for (const d of exams) {
    const key = `${d.courseId}|${zagrebIsoDate(Date.parse(d.dueAt))}`;
    groups.set(key, [...(groups.get(key) ?? []), d]);
  }

  const contents = new Map<number, Promise<unknown>>();
  const changed = new Map<string, Promise<boolean>>();
  const writes: { uid: string; data: StoredSitting; file_key: string }[] = [];
  let downloads = 0;
  let stop = false;

  for (const [key, group] of groups) {
    if (stop) break;
    try {
      const courseId = group[0]!.courseId!;
      const date = key.split('|')[1]!;
      // Cheap first: when every deadline of the group already has a reading, ask whether the course changed since.
      if (group.every((d) => have.has(d.id))) {
        const since = Math.floor(Math.min(...group.map((d) => new Date(have.get(d.id)!.updated_at as string).getTime())) / 1000);
        const k = `${courseId}|${since}`;
        if (!changed.has(k)) changed.set(k, a.client.courseChanged(courseId, since));
        if (!(await changed.get(k)!)) continue;
      }
      if (!contents.has(courseId)) contents.set(courseId, a.client.courseContents(courseId));
      const files = examFiles(await contents.get(courseId)!, date, a.year);
      const newest = files[0];
      if (!newest) continue;
      const keys = new Map<string, string>();
      for (const d of group) keys.set(d.id, await sittingFileKey(d.id, newest.fileUrl, newest.modified));
      if (group.every((d) => have.get(d.id)?.file_key === keys.get(d.id))) continue; // this version was read already

      let found: { file: ExamFile; sitting: Sitting } | null = null;
      let posted: ExamFile | null = null; // a list exists but gave no sitting
      for (const f of files) {
        if (!f.isPdf) { posted ??= f; continue; }
        if (downloads >= SITTING_MAX_DOWNLOADS) break;
        downloads++;
        const r = await readOne(a, f);
        if (r === 'failed') { stop = true; break; }
        if ('notListed' in r || 'unreadable' in r) { posted ??= f; continue; }
        found = { file: f, sitting: r };
        break;
      }
      const fallbackUrl = `${a.origin}/${a.year}/course/view.php?id=${courseId}`;
      for (const d of group) {
        const incoming: StoredSitting | null = found
          ? { ...found.sitting, ...publicData(found.file, d.id) }
          : posted ? { listPosted: true, url: posted.moduleUrl || fallbackUrl, ...publicData(posted, d.id) } : null;
        if (!incoming) continue;
        writes.push({ uid: d.id, data: keepSitting(have.get(d.id)?.data ?? null, incoming), file_key: keys.get(d.id)! });
      }
    } catch (e) {
      // Class name only: a message could carry a url or a name.
      console.error('merlin sitting failed', e instanceof Error ? e.name : 'error');
      if (a.capped?.()) stop = true;
    }
  }

  if (writes.length === 0) return;
  await a.db.query(
    `INSERT INTO merlin_sitting (account_id, year, deadline_uid, data, file_key, updated_at)
     SELECT $1::uuid, $2, x.uid, x.data, x.file_key, now() FROM jsonb_to_recordset($3::jsonb) AS x(uid text, data jsonb, file_key text)
     -- Only while the link still exists: a sync that began before the student erased their data writes nothing.
     WHERE EXISTS (SELECT 1 FROM merlin_link WHERE account_id = $1::uuid AND kind = 'token' AND year = $2)
     ON CONFLICT (account_id, year, deadline_uid) DO UPDATE SET data = EXCLUDED.data, file_key = EXCLUDED.file_key, updated_at = now()`,
    [a.accountId, a.year, JSON.stringify(writes)]);
}
