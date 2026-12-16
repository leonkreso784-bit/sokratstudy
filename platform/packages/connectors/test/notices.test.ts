import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  FACULTIES, NOTICE_SOURCES, mergeNotices, parseDrupalTable, parseRss, parseWp, wpRequestUrl, type Notice,
} from '../src/notices';

const dir = join(import.meta.dirname, 'fixtures/notices');
const load = (f: string) => readFileSync(join(dir, f), 'utf8');

const rssIds = NOTICE_SOURCES.filter((s) => s.kind === 'rss').map((s) => s.id);
const wpIds = NOTICE_SOURCES.filter((s) => s.kind === 'wp').map((s) => s.id);
const drupalIds = NOTICE_SOURCES.filter((s) => s.kind === 'drupal').map((s) => s.id);
const parseFixture = (id: string) => {
  const s = NOTICE_SOURCES.find((x) => x.id === id)!;
  if (s.kind === 'rss') return parseRss(load(`${id}.xml`), id);
  if (s.kind === 'drupal') return parseDrupalTable(load(`${id}.html`), id, s.url);
  return parseWp(load(`${id}.json`), id);
};

describe('source list', () => {
  it('has unique ids, https urls and a fixture for each source', () => {
    expect(new Set(NOTICE_SOURCES.map((s) => s.id)).size).toBe(NOTICE_SOURCES.length);
    for (const s of NOTICE_SOURCES) expect(s.url).toMatch(/^https:\/\//);
    expect([...rssIds, ...wpIds, ...drupalIds].sort()).toEqual(NOTICE_SOURCES.map((s) => s.id).sort());
  });
  it('FACULTIES comes from the faculty sources', () => {
    const codes = NOTICE_SOURCES.filter((s) => s.group === 'faculty').map((s) => s.faculty);
    expect(FACULTIES.map((f) => f.code)).toEqual(codes);
    expect(FACULTIES.find((f) => f.code === 'fmtu')?.name).toBe('FMTU Opatija');
    expect(FACULTIES.every((f) => f.name.length > 0)).toBe(true);
  });
  it('wpRequestUrl adds the field filter', () => {
    const s = NOTICE_SOURCES.find((x) => x.kind === 'wp')!;
    expect(wpRequestUrl(s)).toBe(`${s.url}?per_page=10&_fields=id,date_gmt,date,link,title,excerpt`);
  });
});

describe.each(NOTICE_SOURCES.map((s) => s.id))('fixture %s', (id) => {
  const items = parseFixture(id);
  it('parses to 1 to 10 clean notices', () => {
    expect(items.length).toBeGreaterThanOrEqual(1);
    expect(items.length).toBeLessThanOrEqual(10);
    for (const n of items) {
      expect(n.sourceId).toBe(id);
      expect(n.title.length).toBeGreaterThan(0);
      expect(new Date(n.date).toISOString()).toBe(n.date);
      expect(n.url).toMatch(/^https:\/\//);
      expect(n.id).toBe(`${id}:${n.url}`);
      expect(`${n.title} ${n.excerpt}`).not.toMatch(/<[a-z/][^>]*>|&[a-z]+;|&#\d+;/i);
      expect(n.excerpt.length).toBeLessThanOrEqual(200);
    }
  });
});

describe('text cleaning', () => {
  it('decodes entities and strips tags in WordPress items', () => {
    const [n] = parseWp(load('ffri.json'), 'ffri');
    expect(n!.title).toBe('Održana predavanja „Fleksibilni i digitalni oblici rada, budućnost tržišta rada“:');
    expect(n!.excerpt).toContain('“Promjene na tržištu rada”');
  });
  it('decodes &amp; and &#8211; in a title', () => {
    const json = JSON.stringify([{
      id: 1, date_gmt: '2026-11-17T11:00:00', link: 'https://x.hr/a',
      title: { rendered: 'Tečaj &amp; &scaron;kola &#8211; <em>nova</em>' }, excerpt: { rendered: '<p>Tekst</p>' },
    }]);
    expect(parseWp(json, 'x')[0]!.title).toBe('Tečaj & škola, nova');
  });
  it('cuts long excerpts on a word within 200 chars', () => {
    const words = Array.from({ length: 80 }, (_, i) => `riječ${i}`).join(' ');
    const json = JSON.stringify([{
      id: 1, date_gmt: '2026-11-17T11:00:00', link: 'https://x.hr/a', title: { rendered: 'T' }, excerpt: { rendered: `<p>${words}</p>` },
    }]);
    const ex = parseWp(json, 'x')[0]!.excerpt;
    expect(ex.length).toBeLessThanOrEqual(200);
    expect(ex.endsWith('…')).toBe(true);
    expect(words.startsWith(ex.slice(0, -1).trimEnd())).toBe(true);
    expect(words[ex.slice(0, -1).trimEnd().length]).toBe(' ');
  });
  it('reads Srce descriptions (escaped HTML) as the body text, not the markup', () => {
    const [first] = parseRss(load('srce.xml'), 'srce');
    expect(first!.excerpt.startsWith('Kako bi se istraživačima približila važnost')).toBe(true);
  });
  it('parses Atom entries', () => {
    const xml = `<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Vijest &amp;amp; više</title>
      <link rel="alternate" href="https://x.hr/v1"/><updated>2026-11-17T10:00:00+01:00</updated>
      <summary type="html">&lt;p&gt;Sažetak&lt;/p&gt;</summary></entry></feed>`;
    expect(parseRss(xml, 'x')).toEqual([{
      id: 'x:https://x.hr/v1', sourceId: 'x', title: 'Vijest & više', date: '2026-11-17T09:00:00.000Z', url: 'https://x.hr/v1', excerpt: 'Sažetak',
    }]);
  });
});

describe('dates', () => {
  const one = (o: object) => parseWp(JSON.stringify([{ id: 1, link: 'https://x.hr/a', title: { rendered: 'T' }, excerpt: { rendered: '' }, ...o }]), 'x')[0]!;
  it('uses date_gmt as UTC when present', () => {
    expect(one({ date_gmt: '2026-11-17T11:09:53', date: '2026-11-17T13:09:53' }).date).toBe('2026-11-17T11:09:53.000Z');
  });
  it('reads a zoneless date as Europe/Zagreb when date_gmt is missing (winter and summer)', () => {
    expect(one({ date: '2026-11-17T13:09:53' }).date).toBe('2026-11-17T12:09:53.000Z');
    expect(one({ date: '2026-07-01T12:00:00' }).date).toBe('2026-07-01T10:00:00.000Z');
  });
  it('parses RSS pubDate to an ISO instant', () => {
    const xml = `<rss><channel><item><title>A</title><link>https://x.hr/a</link><pubDate>Tue, 17 Nov 2026 12:03:22 +0000</pubDate></item></channel></rss>`;
    expect(parseRss(xml, 'x')[0]!.date).toBe('2026-11-17T12:03:22.000Z');
  });
});

describe('broken input', () => {
  it('truncated XML throws a short English Error', () => {
    expect(() => parseRss(load('broken.xml'), 'x')).toThrow(Error);
    expect(() => parseRss(load('broken.xml'), 'x')).toThrow(/feed/i);
  });
  it('HTML instead of a feed throws', () => {
    expect(() => parseRss('<html><body>Moved</body></html>', 'x')).toThrow(/feed/i);
  });
  it('WordPress error object throws with its code', () => {
    expect(() => parseWp(load('broken.json'), 'x')).toThrow(/rest_no_route/);
  });
  it('invalid JSON throws', () => {
    expect(() => parseWp('<html>', 'x')).toThrow(/JSON/);
  });
  it('one bad item does not drop the good ones', () => {
    const json = JSON.stringify([
      { id: 1, title: { rendered: 'bez linka' } },
      { id: 2, date_gmt: '2026-11-17T11:00:00', link: 'https://x.hr/ok', title: { rendered: 'Dobar' }, excerpt: { rendered: '' } },
    ]);
    expect(parseWp(json, 'x').map((n) => n.title)).toEqual(['Dobar']);
  });
});

describe('mergeNotices', () => {
  const n = (url: string, date: string, sourceId = 'a'): Notice => ({ id: `${sourceId}:${url}`, sourceId, title: url, date, url, excerpt: '' });
  it('dedupes by url and sorts newest first', () => {
    const out = mergeNotices([
      [n('https://x/1', '2026-11-01T10:00:00.000Z'), n('https://x/2', '2026-11-03T10:00:00.000Z')],
      [n('https://x/1', '2026-11-01T10:00:00.000Z', 'b'), n('https://x/3', '2026-11-02T10:00:00.000Z', 'b')],
    ]);
    expect(out.map((x) => x.url)).toEqual(['https://x/2', 'https://x/3', 'https://x/1']);
    expect(out.find((x) => x.url === 'https://x/1')!.sourceId).toBe('a');
  });
  it('caps at max', () => {
    const list = Array.from({ length: 70 }, (_, i) => n(`https://x/${i}`, new Date(Date.UTC(2026, 10, 1, 0, i)).toISOString()));
    expect(mergeNotices([list])).toHaveLength(60);
    expect(mergeNotices([list], 5)).toHaveLength(5);
  });
});

describe('parseDrupalTable (veleri.hr/hr/novosti)', () => {
  const src = NOTICE_SOURCES.find((s) => s.id === 'veleri')!;
  const out = parseDrupalTable(load('veleri.html'), 'veleri', src.url);
  it('reads the newest 10 rows with absolute links and real dates', () => {
    expect(out).toHaveLength(10);
    expect(out[0]!.title).toBe('Radno vrijeme Studentske referade u petak 30. listopada 2026. godine');
    expect(out[0]!.url).toBe('https://www.veleri.hr/hr/novosti/radno-vrijeme-studentske-referade-u-petak-30-listopada-2026-godine');
    expect(out[0]!.date).toBe('2026-10-29T00:00:00.000Z'.slice(0, 10) + out[0]!.date.slice(10));
    expect(new Date(out[0]!.date).getTime()).toBeGreaterThan(new Date(out[9]!.date).getTime());
    for (const n of out) expect(n.url).toMatch(/^https:\/\/www\.veleri\.hr\/hr\/novosti\//);
  });
  it('skips procurement calls', () => {
    expect(out.some((n) => /dostavu ponude/i.test(n.title))).toBe(false);
  });
  it('throws on a page without rows', () => {
    expect(() => parseDrupalTable('<html><body><p>Nema</p></body></html>', 'veleri', src.url)).toThrow();
  });
  it('drupal sources are faculties with a name', () => {
    expect(src.group).toBe('faculty');
    expect(FACULTIES.find((f) => f.code === 'veleri')?.name).toBe('Veleučilište u Rijeci');
  });
});

describe('dashes in notice text', () => {
  it('titles never show em or en dashes', () => {
    for (const id of [...rssIds, ...wpIds, ...drupalIds]) {
      for (const n of parseFixture(id)) {
        expect(n.title).not.toMatch(/[\u2013\u2014]/);
        expect(n.excerpt).not.toMatch(/[\u2013\u2014]/);
      }
    }
  });
});
