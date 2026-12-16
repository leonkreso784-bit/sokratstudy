// Pure helpers for importing a student's own file. No imports, so the node test runner can load it.

export const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
export const UNREADABLE_MESSAGE = 'Datoteka nije ispravna: nije čitljiva.';
export const FALLBACK_NAME = 'Moj predmet';

/** Stable id for a private file: the same text always maps to the same course, so a re-import updates it. */
export function privateCourseId(text: string, hash: (s: string) => number): string {
  return `file-${hash(text).toString(36)}`;
}

/** A file name without its folder and extension: "midterm-1.js" gives "midterm-1". */
export function nameFromFile(fileName: string): string {
  const base = fileName.split(/[\\/]/).pop() ?? '';
  return base.replace(/\.[^.]*$/, '').trim();
}

/** Prefill for the name field: the deck title, else the file name without extension. */
export function defaultCourseName(title: string | undefined, fileName: string): string {
  return title?.trim() || nameFromFile(fileName);
}

/** What the student typed, trimmed; an empty name becomes "Moj predmet". */
export function resolveCourseName(input: string): string {
  return input.trim() || FALLBACK_NAME;
}

export function privateCourseMeta(id: string, name: string, version: string) {
  return { id, name: resolveCourseName(name), source: 'file' as const, visibility: 'private' as const, version };
}

/** True when the decoded text is plausibly UTF-8 (no replacement characters) and the file is within the size limit. */
export function isReadable(text: string, byteSize: number): boolean {
  return byteSize <= MAX_IMPORT_BYTES && !text.includes('�');
}

type Issue = { path: string; message: string };

const FIELD: Record<string, string> = { question: 'pitanje', answer: 'odgovor', sentence: 'rečenica', explanation: 'objašnjenje', hint: 'nagovještaj' };
const CATEGORY_LIST: Record<string, string> = { flashcards: 'kartice', quiz: 'pitanja s ponuđenim odgovorima', fillBlanks: 'nadopunjavanje' };
const KIND: Record<string, string> = { flashcards: 'Kartica', quiz: 'Pitanje', fillBlanks: 'Dopuni' };

/** One validator issue in Croatian. The importer's messages are English and stable, so they are matched by pattern. */
export function issueToCroatian(issue: Issue): string {
  const { path, message } = issue;
  const fallback = `Neispravan zapis (${path || 'datoteka'}).`;
  if (path === '') {
    return message === 'subject must be an object of categories' ? 'Datoteka nema kategorije.' : 'Datoteka nije ispravan JSON ni JS zapis.';
  }
  const item = /^(.+?)\.(flashcards|quiz|fillBlanks)\[(\d+)\](?:\.(.+))?$/.exec(path);
  if (item) {
    const [, cat, kind, idx, rest] = item;
    const where = `${KIND[kind!]} ${Number(idx) + 1} u kategoriji ${cat}`;
    const field = rest?.split('.')[0];
    const name = field ? FIELD[field] : undefined;
    if (!rest) return `${where}: neispravan zapis.`;
    if (name && /required text is missing|must not be empty/.test(message)) return `${where}: nedostaje ${name}.`;
    if (name && message === 'must be a string') return `${where}: ${name} mora biti tekst.`;
    if (name && message.startsWith('too long')) return `${where}: ${name} je predugačak.`;
    if (field === 'id') return `${where}: id je neispravan ili se ponavlja.`;
    if (field === 'src') return `${where}: izvor je neispravan.`;
    if (field === 'options') return `${where}: opcije su neispravne.`;
    if (field === 'correct') return `${where}: točan odgovor nije ispravan.`;
    if (field === 'sentence' && message.startsWith('sentence needs a blank')) return `${where}: rečenica treba prazninu (___).`;
    if (field === 'answers') return `${where}: odgovori su neispravni.`;
    return fallback;
  }
  const cat = /^([^.]+)\.(title|learn|flashcards|quiz|fillBlanks)$/.exec(path);
  if (cat) {
    if (cat[2] === 'title') return `Kategorija ${cat[1]}: nedostaje naziv.`;
    if (cat[2] === 'learn') return `Kategorija ${cat[1]}: bilješka je neispravna.`;
    return `Kategorija ${cat[1]}: za ${CATEGORY_LIST[cat[2]!]} treba popis.`;
  }
  if (!path.includes('.') && message === 'category must be an object') return `Kategorija ${path} je neispravna.`;
  return fallback;
}

/**
 * "Datoteka nije ispravna: 5 grešaka." and then up to three issues in Croatian, one per line.
 * `count` is the inflection helper (countHr), injected so this module stays import-free.
 */
export function importErrorMessage(errors: Issue[], count: (n: number, forms: readonly [string, string, string]) => string): string {
  const head = `Datoteka nije ispravna: ${count(errors.length, ['greška', 'greške', 'grešaka'])}.`;
  return [head, ...errors.slice(0, 3).map(issueToCroatian)].join('\n');
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** An out-of-range or surrogate code point stays as the literal entity instead of throwing. */
function codePoint(n: number, literal: string): string {
  return n > 0 && n <= 0x10ffff && !(n >= 0xd800 && n <= 0xdfff) ? String.fromCodePoint(n) : literal;
}

/** Learn notes are authored as HTML; this keeps the text and the paragraph structure and drops the markup. */
export function noteToText(html: string): string {
  return html
    .replace(/<\s*(script|style)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\s*li[^>]*>/gi, '• ')
    .replace(/<\s*\/\s*(p|div|h[1-6]|ul|ol|tr|table|blockquote)\s*>/gi, '\n\n')
    .replace(/<\s*\/\s*li\s*>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&#(\d+);/g, (m, n) => codePoint(Number(n), m))
    .replace(/&#x([0-9a-f]+);/gi, (m, n) => codePoint(parseInt(n, 16), m))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
