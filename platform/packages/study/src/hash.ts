/** cyrb53: small, dependency-free, 53-bit string hash. Not cryptographic; used for stable card ids. */
export function hash53(str: string, seed = 0): number {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

const norm = (s: string) => s.normalize('NFC').trim().replace(/\s+/g, ' ');

/** Deterministic id for a card without an authored `id`: same course+category+kind+question gives the same id. */
export function deriveCardId(courseId: string, category: string, kind: string, question: string): string {
  const key = [courseId, category, kind, norm(question)].join('\u0001');
  return 'h' + hash53(key).toString(36).padStart(11, '0');
}

/**
 * Bump when the importer changes what it stores from the same file (2: no em or en dashes in display text).
 * Bundled, catalogue and file decks all use deckVersion, so a bump re-imports every course once; progress is kept by card id.
 */
export const IMPORT_REVISION = 2;

/** Version of a deck file as the app stores it: changes when the file or the importer's output changes. */
export function deckVersion(text: string): string {
  return hash53(`r${IMPORT_REVISION}\u0001${text}`).toString(36);
}
