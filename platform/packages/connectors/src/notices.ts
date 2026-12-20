import { parseDocument, DomUtils } from 'htmlparser2';
import type { Element } from 'domhandler';
import { undash, zagrebParts } from '@sokrat/core';

/** Public notice feeds. Fetched from the phone, parsed here. All URLs answered 200 on 18 Nov 2026. */
export interface Notice {
  id: string;
  sourceId: string;
  title: string;
  /** ISO instant (UTC). */
  date: string;
  url: string;
  excerpt: string;
}

export interface NoticeSource {
  id: string;
  name: string;
  /** 'drupal': a Drupal Views table page (date + title link per row), for sites without a feed. */
  kind: 'rss' | 'wp' | 'drupal';
  url: string;
  group: 'uniri' | 'faculty' | 'srce' | 'student';
  /** Short faculty code, e.g. 'fmtu'. Only on group 'faculty'. */
  faculty?: string;
}

const fac = (faculty: string, name: string, kind: NoticeSource['kind'], url: string): NoticeSource =>
  ({ id: faculty, name, kind, url, group: 'faculty', faculty });

export const NOTICE_SOURCES: NoticeSource[] = [
  { id: 'uniri', name: 'Sveučilište u Rijeci', kind: 'wp', url: 'https://uniri.hr/wp-json/wp/v2/vijesti', group: 'uniri' },
  fac('fidit', 'FIDIT', 'rss', 'https://www.inf.uniri.hr/novosti?format=feed&type=rss'),
  fac('fmtu', 'FMTU Opatija', 'wp', 'https://fthm.uniri.hr/wp-json/wp/v2/posts'),
  fac('riteh', 'RiTeh', 'wp', 'https://riteh.uniri.hr/wp-json/wp/v2/posts'),
  fac('efri', 'EFRI', 'wp', 'https://efri.uniri.hr/wp-json/wp/v2/posts'),
  fac('pravri', 'Pravni fakultet', 'wp', 'https://pravri.uniri.hr/wp-json/wp/v2/posts'),
  fac('ffri', 'Filozofski fakultet', 'wp', 'https://ffri.uniri.hr/wp-json/wp/v2/posts'),
  fac('medri', 'Medicinski fakultet', 'wp', 'https://medri.uniri.hr/wp-json/wp/v2/posts'),
  fac('fzsri', 'Fakultet zdravstvenih studija', 'wp', 'https://fzsri.uniri.hr/wp-json/wp/v2/posts'),
  // No feed; the notices page is a Drupal table. Its TLS chain lacks the GEANT intermediate (Android: network security config).
  fac('veleri', 'Veleučilište u Rijeci', 'drupal', 'https://www.veleri.hr/hr/novosti'),
  { id: 'srce', name: 'Srce', kind: 'rss', url: 'https://www.srce.unizg.hr/rss2.xml', group: 'srce' },
  { id: 'svjetionik', name: 'Svjetionik', kind: 'wp', url: 'https://svjetionik.scri.hr/wp-json/wp/v2/posts', group: 'student' },
  { id: 'svkri', name: 'Sveučilišna knjižnica', kind: 'rss', url: 'https://svkri.uniri.hr/feed/', group: 'uniri' },
];

export const FACULTIES: { code: string; name: string }[] = NOTICE_SOURCES
  .filter((s) => s.group === 'faculty' && s.faculty)
  .map((s) => ({ code: s.faculty!, name: s.name }));

export const wpRequestUrl = (s: NoticeSource) => `${s.url}?per_page=10&_fields=id,date_gmt,date,link,title,excerpt`;

const MAX_EXCERPT = 200;

/** Markup in, plain text out. The HTML parser decodes entities (&hellip;, &#8211;, &amp;). */
function htmlToText(html: string, preferBody = false): string {
  const doc = parseDocument(html);
  // Srce wraps the article in a Drupal field: use it, not the title/date/image fields around it.
  const body = preferBody
    ? DomUtils.findOne((e) => (e.attribs['class'] ?? '').includes('field--name-body'), doc.children, true)
    : null;
  return undash(DomUtils.textContent(body ?? doc).replace(/\s+/g, ' ').trim());
}

function excerptOf(html: string): string {
  const t = htmlToText(html, true);
  if (t.length <= MAX_EXCERPT) return t;
  const cut = t.slice(0, MAX_EXCERPT - 1);
  const sp = cut.lastIndexOf(' ');
  return `${(sp > 0 ? cut.slice(0, sp) : cut).replace(/[\s.,;:!?-]+$/, '')}…`;
}

const isHttps = (u: string) => /^https:\/\/[^\s]+$/.test(u);

function make(sourceId: string, title: string, url: string, date: Date, excerptHtml: string): Notice | null {
  const t = htmlToText(title);
  if (!t || !isHttps(url) || Number.isNaN(date.getTime())) return null;
  return { id: `${sourceId}:${url}`, sourceId, title: t, date: date.toISOString(), url, excerpt: excerptOf(excerptHtml) };
}

/** Wall-clock time in Europe/Zagreb (no zone given) to an instant. */
function zagrebWallToDate(iso: string): Date {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/);
  if (!m) return new Date(NaN);
  const [y, mo, d, h, mi, s] = m.slice(1).map((x) => Number(x ?? 0)) as [number, number, number, number, number, number];
  const wall = Date.UTC(y, mo - 1, d, h, mi, s);
  let guess = wall;
  for (let i = 0; i < 2; i++) {
    const p = zagrebParts(new Date(guess));
    guess -= Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(wall / 60_000) * 60_000;
  }
  return new Date(guess);
}

const child = (e: Element, ...names: string[]) =>
  e.children.find((c): c is Element => c.type === 'tag' && names.includes((c as Element).name));
const childText = (e: Element, ...names: string[]) => {
  const c = child(e, ...names);
  return c ? DomUtils.textContent(c).trim() : '';
};

/** RSS 2.0 `item` and Atom `entry`. Throws an Error with a short English message if nothing readable is found. */
export function parseRss(xml: string, sourceId: string): Notice[] {
  const doc = parseDocument(xml, { xmlMode: true });
  if (!DomUtils.findOne((e) => e.name === 'rss' || e.name === 'feed', doc.children, true)) {
    throw new Error('Not an RSS or Atom feed');
  }
  const out: Notice[] = [];
  for (const it of DomUtils.findAll((e) => e.name === 'item' || e.name === 'entry', doc.children)) {
    let url = childText(it, 'link');
    if (!url) {
      const links = it.children.filter((c): c is Element => c.type === 'tag' && (c as Element).name === 'link');
      url = (links.find((l) => !l.attribs['rel'] || l.attribs['rel'] === 'alternate') ?? links[0])?.attribs['href'] ?? '';
    }
    const dateText = childText(it, 'pubDate', 'published', 'updated', 'dc:date');
    const n = make(sourceId, childText(it, 'title'), url, new Date(dateText), childText(it, 'description', 'summary', 'content', 'content:encoded'));
    if (n) out.push(n);
  }
  if (out.length === 0) throw new Error('Feed has no readable items');
  return out;
}

interface WpPost {
  date_gmt?: unknown; date?: unknown; link?: unknown;
  title?: { rendered?: unknown }; excerpt?: { rendered?: unknown };
}

export function parseWp(json: string, sourceId: string): Notice[] {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    throw new Error('Invalid JSON');
  }
  if (!Array.isArray(data)) {
    const code = (data as { code?: unknown } | null)?.code;
    throw new Error(`WordPress error: ${typeof code === 'string' ? code : 'unexpected response'}`);
  }
  const out: Notice[] = [];
  for (const p of data as WpPost[]) {
    if (!p || typeof p !== 'object') continue;
    const gmt = typeof p.date_gmt === 'string' && p.date_gmt ? new Date(`${p.date_gmt}Z`) : null;
    const date = gmt ?? zagrebWallToDate(typeof p.date === 'string' ? p.date : '');
    const str = (v: unknown) => (typeof v === 'string' ? v : '');
    const n = make(sourceId, str(p.title?.rendered), str(p.link), date, str(p.excerpt?.rendered));
    if (n) out.push(n);
  }
  return out;
}

/** Dedupe by url (first list wins), newest first, at most `max`. */
export function mergeNotices(lists: Notice[][], max = 60): Notice[] {
  const seen = new Set<string>();
  const all: Notice[] = [];
  for (const n of lists.flat()) {
    if (seen.has(n.url)) continue;
    seen.add(n.url);
    all.push(n);
  }
  return all.sort((a, b) => b.date.localeCompare(a.date)).slice(0, max);
}

/** Procurement calls share the notices page but are not for students. */
const NOT_FOR_STUDENTS = /^(poziv na dostavu ponude|javni poziv za|obavijest o nabavi)/i;

/**
 * A Drupal Views table: each row has `<time datetime>` and a title link (veleri.hr/hr/novosti). Relative links are
 * resolved against `pageUrl`. Newest 10 rows for students. Throws if no row is readable.
 */
export function parseDrupalTable(html: string, sourceId: string, pageUrl: string): Notice[] {
  const doc = parseDocument(html);
  const out: Notice[] = [];
  for (const tr of DomUtils.findAll((e) => e.name === 'tr', doc.children)) {
    const time = DomUtils.findOne((e) => e.name === 'time' && !!e.attribs['datetime'], tr.children, true);
    const link = DomUtils.findOne((e) => e.name === 'a' && !!e.attribs['href'], tr.children, true);
    if (!time || !link) continue;
    const title = DomUtils.textContent(link).replace(/\s+/g, ' ').trim();
    if (NOT_FOR_STUDENTS.test(title)) continue;
    let url: string;
    try {
      url = new URL(link.attribs['href']!, pageUrl).toString();
    } catch {
      continue;
    }
    const n = make(sourceId, title, url, new Date(time.attribs['datetime']!), '');
    if (n) out.push(n);
    if (out.length >= 10) break;
  }
  if (out.length === 0) throw new Error('No readable rows');
  return out;
}
