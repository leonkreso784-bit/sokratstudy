/**
 * Display text without em or en dashes (DESIGN.md Do 18): number ranges get a hyphen, a dash at the start of a line
 * goes, any other dash becomes a comma. Used for study content and public notices; never for ids.
 */
export function undash(s: string): string {
  if (!/[–—]/.test(s)) return s;
  return s
    .replace(/(\d)[ \t]*[–—][ \t]*(\d)/g, '$1-$2')
    .replace(/(^|\n)[ \t]*[–—]+[ \t]*/g, '$1')
    .replace(/[ \t]*[–—]+[ \t]*/g, ', ')
    .replace(/,[ \t]*,/g, ',')
    .replace(/,[ \t]*([.;:!?)\n]|$)/g, '$1');
}
