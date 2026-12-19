/**
 * A tiny PDF writer for tests: one page per call entry, Helvetica text placed at exact positions (PDF points, origin
 * at the top left like the layouts in exam_watch's tests). Latin-1 plus s and z with caron only.
 */
const CP1252: Record<string, number> = { 'š': 0x9a, 'Š': 0x8a, 'ž': 0x9e, 'Ž': 0x8e };

export interface Placed { x: number; y: number; t: string }

function pdfString(s: string): string {
  let out = '';
  for (const ch of s) {
    const code = CP1252[ch] ?? ch.charCodeAt(0);
    if (code > 255) throw new Error(`test pdf: unsupported character ${JSON.stringify(ch)}`);
    out += code === 0x28 || code === 0x29 || code === 0x5c ? `\\${ch}` : code < 32 || code > 126 ? `\\${code.toString(8).padStart(3, '0')}` : ch;
  }
  return out;
}

export function makePdf(pages: Placed[][], height = 842, width = 900, rotate = false): Uint8Array {
  const objs: string[] = [];
  const add = (body: string) => objs.push(body) && objs.length;
  const catalog = add('<< /Type /Catalog /Pages 2 0 R >>');
  const kids = pages.map((_, i) => `${4 + i * 2} 0 R`).join(' ');
  add(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`);
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  pages.forEach((items, i) => {
    add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${rotate ? height : width} ${rotate ? width : height}]${rotate ? ' /Rotate 90' : ''} /Resources << /Font << /F1 3 0 R >> >> /Contents ${5 + i * 2} 0 R >>`);
    // rotate: a page stored sideways with /Rotate 90 and text written along its y axis, so it displays upright (landscape lists).
    const stream = items.map((it) => (rotate
      ? `BT /F1 10 Tf 0 1 -1 0 ${height - it.y} ${it.x} Tm (${pdfString(it.t)}) Tj ET`
      : `BT /F1 10 Tf ${it.x} ${height - it.y} Td (${pdfString(it.t)}) Tj ET`)).join('\n');
    add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  });
  let out = '%PDF-1.4\n';
  const offsets: number[] = [];
  objs.forEach((body, i) => {
    offsets.push(out.length);
    out += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`;
  out += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Uint8Array.from(out, (c) => c.charCodeAt(0));
}
