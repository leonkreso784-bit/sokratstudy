/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Practice engine for Sokrat Study "Vježbaj" (primary-school practice), bundled as one ES module.
 * Source:   platform/packages/practice/src  (source hash c7feffda0e9cd240)
 * Rebuild:  cd platform && pnpm --filter @sokrat/practice build
 * Drift:    cd platform && pnpm --filter @sokrat/practice build:check   (also run by npm run check:practice)
 * Bundler:  esbuild 0.28.2
 * Committed like a vendored library because the site has no build step. */


// src/rng.ts
function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var rnd = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
var pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// src/numbers.ts
var U = ["", "jedan", "dva", "tri", "\u010Detiri", "pet", "\u0161est", "sedam", "osam", "devet"];
var UF = ["", "jedna", "dvije", "tri", "\u010Detiri", "pet", "\u0161est", "sedam", "osam", "devet"];
var TEEN = ["deset", "jedanaest", "dvanaest", "trinaest", "\u010Detrnaest", "petnaest", "\u0161esnaest", "sedamnaest", "osamnaest", "devetnaest"];
var TENS = ["", "", "dvadeset", "trideset", "\u010Detrdeset", "pedeset", "\u0161ezdeset", "sedamdeset", "osamdeset", "devedeset"];
var HUN = ["", "sto", "dvjesto", "tristo", "\u010Detiristo", "petsto", "\u0161esto", "sedamsto", "osamsto", "devetsto"];
function w999(n, fem) {
  const p = [];
  const h = Math.floor(n / 100), r = n % 100;
  if (h) p.push(HUN[h]);
  if (r >= 10 && r < 20) p.push(TEEN[r - 10]);
  else {
    const t = Math.floor(r / 10), u = r % 10;
    if (t) p.push(TENS[t]);
    if (u) p.push((fem ? UF : U)[u]);
  }
  return p;
}
function thousandNoun(th) {
  const l2 = th % 100, l = th % 10;
  if (l2 >= 11 && l2 <= 14) return "tisu\u0107a";
  if (l >= 2 && l <= 4) return "tisu\u0107e";
  return "tisu\u0107a";
}
function wordTokens(n) {
  if (n === 0) return ["nula"];
  if (n === 1e6) return ["milijun"];
  const th = Math.floor(n / 1e3), r = n % 1e3;
  const p = [];
  if (th === 1) p.push("tisu\u0107u");
  else if (th) {
    p.push(...w999(th, true));
    p.push(thousandNoun(th));
  }
  if (r) p.push(...w999(r, false));
  return p;
}
var words = (n) => wordTokens(n).join(" ");
var fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\xA0");
function parseNum(s) {
  const t = s.replace(/[\s.  ']/g, "");
  if (!/^\d+$/.test(t)) return null;
  return parseInt(t, 10);
}
var digitsOf = (n) => String(n).padStart(6, "0").split("").map(Number);
var fromDigits = (d) => parseInt(d.join(""), 10);
var PLACES = ["ST", "DT", "T", "S", "D", "J"];
var PLACE_NAMES = ["stotisu\u0107ica", "desettisu\u0107ica", "tisu\u0107ica", "stotica", "desetica", "jedinica"];
var PLACE_VAL = [1e5, 1e4, 1e3, 100, 10, 1];
function zeroy(rng, opts = {}) {
  const zp = opts.zp ?? 0.42;
  for (; ; ) {
    const d = [];
    for (let i = 0; i < 6; i++) d.push(rng() < zp ? 0 : rnd(rng, 1, 9));
    if (opts.five) d[0] = 0;
    if (!opts.five && d[0] === 0) d[0] = rnd(rng, 1, 9);
    if (d[1] === 0 && opts.five) d[1] = rnd(rng, 1, 9);
    const inner = d.slice(1, 5).filter((x) => x === 0).length;
    const nz = d.filter((x) => x).length;
    if (inner >= 1 && nz >= 2) return fromDigits(d);
  }
}

// src/written.ts
var COLN = ["jedinica", "desetica", "stotica", "tisu\u0107ica", "desettisu\u0107ica", "stotisu\u0107ica", "milijuna"];
var digitAt = (n, p) => Math.floor(n / 10 ** p) % 10;
var len = (n) => String(n).length;
function addCols(a, b, lost = []) {
  const out = [];
  let cin = 0;
  for (let p = 0; p < Math.max(len(a), len(b)); p++) {
    const x = p < len(a) ? digitAt(a, p) : null, y = p < len(b) ? digitAt(b, p) : null;
    const sum = (x ?? 0) + (y ?? 0) + cin;
    const cout = sum >= 10 ? 1 : 0;
    out.push({ p, x, y, cin, sum, r: sum % 10, cout });
    cin = lost.includes(p) ? 0 : cout;
  }
  return out;
}
function subCols(a, b, lost = []) {
  const out = [];
  let bin = 0;
  for (let p = 0; p < len(a); p++) {
    const t = digitAt(a, p), s = p < len(b) ? digitAt(b, p) : null;
    const eff = t - bin;
    const bout = eff < (s ?? 0) ? 1 : 0;
    out.push({ p, t, s, bin, eff, r: eff + 10 * bout - (s ?? 0), bout });
    bin = lost.includes(p) ? 0 : bout;
  }
  return out;
}
function fromCols(rs, top) {
  let v = 0;
  rs.forEach((r, p) => {
    v += r * 10 ** p;
  });
  return v + top * 10 ** rs.length;
}
var addValue = (a, b, lost = []) => {
  const c = addCols(a, b, lost);
  return fromCols(c.map((x) => x.r), lost.includes(c.length - 1) ? 0 : c[c.length - 1].cout);
};
var subValue = (a, b, lost = []) => fromCols(subCols(a, b, lost).map((x) => x.r), 0);
var carryCount = (a, b) => addCols(a, b).filter((c) => c.cout).length;
var borrowCount = (a, b) => subCols(a, b).filter((c) => c.bout).length;
function masks(n) {
  const all = [];
  for (let m = 1; m < 1 << n; m++) all.push([...Array(n).keys()].filter((i) => m & 1 << i));
  return all.sort((u, v) => u.length - v.length);
}
function lostCarry(op, a, b, k) {
  const n = op === "+" ? a + b : a - b;
  const L = len(a) > len(b) ? len(a) : len(b);
  for (const m of masks(L)) {
    const v = op === "+" ? addValue(a, b, m) : subValue(a, b, m);
    if (v !== k || v === n) continue;
    const cols = op === "+" ? addCols(a, b, m) : subCols(a, b, m);
    const real = m.filter((p2) => op === "+" ? cols[p2].cout : cols[p2].bout);
    if (!real.length) continue;
    const p = real[0], c = cols[p];
    return { column: p, sum: op === "+" ? c.sum : c.t, many: real.length > 1 };
  }
  return null;
}
function swappedDigits(a, b) {
  let v = 0, first = -1;
  for (let p = 0; p < len(a); p++) {
    const t = digitAt(a, p), s = p < len(b) ? digitAt(b, p) : 0;
    if (t < s && first < 0) first = p;
    v += Math.abs(t - s) * 10 ** p;
  }
  return first < 0 ? null : { value: v, column: first };
}
function walk(op, a, b) {
  const lines = [];
  if (op === "+") {
    const cols = addCols(a, b);
    for (const c of cols) {
      const terms = [c.x, c.y].filter((v) => v !== null).map(String);
      if (c.cin) terms.push("1");
      const head = `Stupac ${COLN[c.p]}: `;
      if (terms.length === 1) lines.push(`${head}ostaje ${c.r}. Pi\u0161i ${c.r}.`);
      else lines.push(`${head}${terms.join(" + ")} = ${c.sum}. Pi\u0161i ${c.r}${c.cout ? ", **prenosi 1**" : ""}.`);
    }
    if (cols[cols.length - 1].cout) lines.push("Na kraju je ostala prenesena 1. Pi\u0161i je ispred ostalih znamenaka.");
    return lines;
  }
  for (const c of subCols(a, b)) {
    const head = `Stupac ${COLN[c.p]}: `;
    const s = c.s;
    if (c.bout === 0) {
      if (s === null) lines.push(c.bin ? `${head}${c.t} \u2212 1 = ${c.eff}. Pi\u0161i ${c.r}.` : `${head}dolje nema znamenke. Pi\u0161i ${c.r}.`);
      else lines.push(`${head}${c.bin ? `${c.t} \u2212 1 = ${c.eff}, pa ` : ""}${c.eff} \u2212 ${s} = ${c.r}.`);
    } else if (c.t === 0 && c.bin) {
      lines.push(`${head}gore je 0, a prethodni stupac je posudio 1. **Posudi** 1 iz sljede\u0107eg stupca: 10 \u2212 1 = 9${s === null ? `. Pi\u0161i ${c.r}.` : `, pa 9 \u2212 ${s} = ${c.r}.`}`);
    } else {
      lines.push(`${head}${c.bin ? `${c.t} \u2212 1 = ${c.eff}, a to je` : `${c.t} je`} manje od ${s}. **Posudi** 1 iz sljede\u0107eg stupca: ${c.eff + 10} \u2212 ${s} = ${c.r}.`);
    }
  }
  return lines;
}
function checkText(op, a, b) {
  return op === "+" ? `${fmt(a + b)} \u2212 ${fmt(b)} = ${fmt(a)}` : `${fmt(a - b)} + ${fmt(b)} = ${fmt(a)}`;
}
function columnMarks(op, a, b, width) {
  const marks = Array(width).fill(null);
  if (op === "+") {
    for (const c of addCols(a, b)) if (c.cout && c.p + 1 < width) marks[c.p + 1] = 1;
  } else {
    for (const c of subCols(a, b)) if (c.bin && c.p < width) marks[c.p] = (c.t - 1 + 10) % 10;
  }
  return marks;
}
function columnWidth(a, b, answer) {
  return Math.max(len(a), len(b), len(answer));
}

// src/check.ts
function emptyResponse(q) {
  const b = q.body;
  switch (b.kind) {
    case "blanks":
      return { kind: "blanks", values: b.answers.map(() => "") };
    case "mc":
      return { kind: "mc", choice: null };
    case "tiles":
      return { kind: "tiles", picked: [] };
    case "order":
      return { kind: "order", picked: [] };
    case "pv":
      return { kind: "pv", cells: ["", "", "", "", "", ""] };
    case "column":
      return { kind: "column", digits: b.carries.map(() => ""), carries: b.carries.map(() => "") };
  }
}
var isDigit = (s) => typeof s === "string" && /^\d$/.test(s);
var colLen = (n) => String(n).length;
function columnCheck(q, r) {
  const b = q.body;
  if (b.kind !== "column" || r.kind !== "column") return { digits: [], carries: [], firstWrong: -1 };
  const w = b.carries.length, n = colLen(b.answer);
  const digits = [], carries = [];
  for (let p = 0; p < w; p++) {
    const d = r.digits[p];
    digits.push(p < n ? isDigit(d) && Number(d) === digitAt(b.answer, p) : d === void 0 || d === "" || d === "0");
    const c = r.carries[p], want = b.carries[p] ?? null;
    carries.push(c === void 0 || c === "" || c === "0" && want === null ? null : isDigit(c) && want !== null && Number(c) === want);
  }
  return { digits, carries, firstWrong: digits.indexOf(false) };
}
function columnComplete(b, r) {
  const w = b.carries.length, n = colLen(b.answer);
  if (r.digits.length !== w || r.carries.length !== w) return false;
  return r.digits.every((d, p) => p < n ? isDigit(d) : d === "" || isDigit(d));
}
var uniqueInRange = (idx, len3) => new Set(idx).size === idx.length && idx.every((i) => Number.isInteger(i) && i >= 0 && i < len3);
function isComplete(q, r) {
  const b = q.body;
  if (b.kind !== r.kind) return false;
  switch (b.kind) {
    case "blanks": {
      const v = r.values;
      return v.length === b.answers.length && v.every((s) => s.trim() !== "");
    }
    case "mc":
      return r.choice !== null;
    case "tiles":
      return r.picked.length > 0;
    case "order":
      return r.picked.length === b.items.length;
    case "pv": {
      const c = r.cells;
      const first = c.findIndex((s) => s !== "");
      return c.length === 6 && first >= 0 && c[5] !== "" && c.slice(first).every((s) => s !== "");
    }
    case "column":
      return columnComplete(b, r);
  }
}
function check(q, r) {
  if (!isComplete(q, r)) return false;
  const b = q.body;
  switch (b.kind) {
    case "blanks": {
      const v = r.values;
      return v.every((s, i) => parseNum(s) === b.answers[i]);
    }
    case "mc":
      return r.choice === b.correct;
    case "tiles": {
      const p = r.picked;
      if (!uniqueInRange(p, b.tiles.length) || p.length !== b.answer.length) return false;
      return p.every((i, k) => b.tiles[i] === b.answer[k]);
    }
    case "order": {
      const p = r.picked;
      if (!uniqueInRange(p, b.items.length)) return false;
      const vals = p.map((i) => b.items[i]);
      return vals.every((v, k) => k === 0 || (b.dir === "asc" ? vals[k - 1] < v : vals[k - 1] > v));
    }
    case "pv": {
      const c = r.cells;
      const d = digitsOf(b.answer);
      return c.every((s, i) => (s === "" ? 0 : Number(s)) === d[i] && (s === "" || /^\d$/.test(s)));
    }
    case "column":
      return columnCheck(q, r).digits.every(Boolean);
  }
}
function correctResponse(q) {
  const b = q.body;
  switch (b.kind) {
    case "blanks":
      return { kind: "blanks", values: b.answers.map(String) };
    case "mc":
      return { kind: "mc", choice: b.correct };
    case "tiles": {
      const used = /* @__PURE__ */ new Set();
      const picked = b.answer.map((w) => {
        const i = b.tiles.findIndex((t, k) => t === w && !used.has(k));
        used.add(i);
        return i;
      });
      return { kind: "tiles", picked };
    }
    case "order": {
      const idx = b.items.map((_, i) => i);
      idx.sort((x, y) => b.dir === "asc" ? b.items[x] - b.items[y] : b.items[y] - b.items[x]);
      return { kind: "order", picked: idx };
    }
    case "pv": {
      const d = digitsOf(b.answer);
      const first = d.findIndex((x) => x !== 0);
      return { kind: "pv", cells: d.map((x, i) => i < first ? "" : String(x)) };
    }
    case "column": {
      const n = colLen(b.answer);
      return { kind: "column", digits: b.carries.map((_, p) => p < n ? String(digitAt(b.answer, p)) : ""), carries: b.carries.map((c) => c === null ? "" : String(c)) };
    }
  }
}
var fmtTyped = (s) => {
  const n = parseNum(s);
  return n === null ? s.trim() : fmt(n);
};
function responseText(q, r) {
  const b = q.body;
  switch (r.kind) {
    case "blanks":
      return r.values.map(fmtTyped).join(", ");
    case "mc":
      return b.kind === "mc" && r.choice !== null ? b.options[r.choice] ?? "" : "";
    case "tiles":
      return b.kind === "tiles" ? r.picked.map((i) => b.tiles[i]).join(b.sep ?? " ") : "";
    case "order": {
      if (b.kind !== "order") return "";
      return r.picked.map((i) => fmt(b.items[i])).join(b.dir === "asc" ? " < " : " > ");
    }
    case "pv": {
      const s = r.cells.map((c) => c || "0").join("");
      return fmtTyped(s);
    }
    case "column": {
      const s = r.digits.slice().reverse().map((c) => isDigit(c) ? c : c === "" ? "" : "?").join("").replace(/^0+(?=.)/, "");
      return s.includes("?") ? s.replace(/\?/g, "_") : s === "" ? "" : fmtTyped(s);
    }
  }
}
function correctText(q) {
  const b = q.body;
  if (b.kind === "blanks") return b.answers.map(fmt).join(", ");
  if (b.kind === "pv" || b.kind === "column") return fmt(b.answer);
  return responseText(q, correctResponse(q));
}

// src/topics/common.ts
var gen = (name, make) => ({ name, make });
var fixedGens = (makers) => makers.map((m, i) => gen(`fixed-${i + 1}`, m));
function unitsTerms(n) {
  const t = [];
  digitsOf(n).forEach((x, i) => {
    if (x) t.push(`${x}\xA0${PLACES[i]}`);
  });
  return t;
}
var one = (answer) => ({ kind: "blanks", parts: [null], answers: [answer] });
var sol = (text, pvN, highlightZeros = true, tip) => ({
  text,
  ...pvN !== void 0 ? { pvTable: { n: pvN, highlightZeros } } : {},
  ...tip ? { tip } : {}
});

// src/topics/dek.ts
var dek = {
  id: "dek",
  title: "Dekadske jedinice",
  gens: [
    gen("unitsToNum", (rng) => {
      const n = zeroy(rng, { five: rng() < 0.25 });
      return {
        n,
        prompt: "Koji je to broj? Napi\u0161i ga znamenkama.",
        visual: { type: "big", text: shuffle(rng, unitsTerms(n)).join(" + ") },
        body: one(n),
        solution: sol(`**${fmt(n)}**. Gdje nema jedinica, pi\u0161emo **0**!`, n)
      };
    }),
    gen("multToNum", (rng) => {
      const n = zeroy(rng);
      const terms = [];
      digitsOf(n).forEach((x, i) => {
        if (x) terms.push(PLACE_VAL[i] === 1 ? `${x}` : `${x} \xB7 ${fmt(PLACE_VAL[i])}`);
      });
      return {
        n,
        src: "web",
        prompt: "Izra\u010Dunaj i napi\u0161i broj.",
        visual: { type: "big", text: terms.join(" + ") },
        body: one(n),
        solution: sol(`**${fmt(n)}**`, n)
      };
    }),
    gen("decompose", (rng) => {
      const n = zeroy(rng);
      const d = digitsOf(n);
      const correct = unitsTerms(n).join(" + ");
      const opts = /* @__PURE__ */ new Set([correct]);
      for (let guard = 0; opts.size < 4 && guard < 100; guard++) {
        const nz = d.map((x, i2) => x ? i2 : -1).filter((i2) => i2 >= 0);
        const i = pick(rng, nz), j = i + pick(rng, [-1, 1]);
        if (j < 0 || j > 5 || d[j]) continue;
        const e = d.slice();
        e[j] = e[i];
        e[i] = 0;
        opts.add(unitsTerms(fromDigits(e)).join(" + "));
      }
      for (let i = 0; opts.size < 4 && i < 6; i++) for (let j = 0; opts.size < 4 && j < 6; j++) {
        if (!d[i] || d[j]) continue;
        const e = d.slice();
        e[j] = e[i];
        e[i] = 0;
        opts.add(unitsTerms(fromDigits(e)).join(" + "));
      }
      const options = shuffle(rng, [...opts]);
      return {
        n,
        prompt: `Kako se rastavlja broj **${fmt(n)}** na dekadske jedinice?`,
        body: { kind: "mc", options, correct: options.indexOf(correct), layout: "wide" },
        solution: sol(`${fmt(n)} = **${correct}**`, n)
      };
    }),
    gen("unitsToTable", (rng) => {
      const n = zeroy(rng);
      return {
        n,
        prompt: "Upi\u0161i broj u tablicu mjesnih vrijednosti. Ne zaboravi nule!",
        visual: { type: "big", text: shuffle(rng, unitsTerms(n)).join(" + ") },
        body: { kind: "pv", answer: n },
        solution: sol(`**${fmt(n)}**`, n)
      };
    }),
    gen("cards", (rng) => {
      let n, cs;
      do {
        n = zeroy(rng, { zp: 0.5 });
        cs = [];
        digitsOf(n).forEach((x, i) => {
          for (let k = 0; k < x; k++) cs.push(PLACE_VAL[i]);
        });
      } while (cs.length > 16);
      return {
        n,
        src: "book",
        prompt: "Koji broj \u010Dine ove kartice?",
        visual: { type: "placeCards", values: cs },
        body: one(n),
        solution: sol(`Prebroji kartice svake vrste: **${unitsTerms(n).join(" + ")}** = **${fmt(n)}**`, n)
      };
    }),
    gen("fillUnits", (rng) => {
      const n = zeroy(rng);
      const parts = PLACES.flatMap((p, i) => [null, ` ${p}${i < 5 ? ", " : ""}`]);
      return {
        n,
        src: "web",
        prompt: `Koliko kojih jedinica ima broj **${fmt(n)}**?`,
        body: { kind: "blanks", parts, answers: digitsOf(n) },
        solution: sol(unitsTerms(n).join(" + "), n)
      };
    })
  ],
  fixed: fixedGens([
    () => ({
      src: "book",
      prompt: "Koji broj \u010Dine kartice?",
      visual: { type: "placeCards", values: [1e5, 1e5, 1e4, 1e4, 1e4, 1] },
      body: one(230001),
      solution: sol("2 ST + 3 DT + 1 J = **230\xA0001** (dvjesto trideset tisu\u0107a jedan)", 230001)
    }),
    () => ({
      src: "web",
      prompt: "Koji broj ima 7 ST, 5 S, 1 D i 3 J?",
      body: one(700513),
      solution: sol("Nema DT ni T, pa tamo pi\u0161emo 0: **700\xA0513**", 700513)
    }),
    () => ({
      src: "web",
      prompt: "Izra\u010Dunaj.",
      visual: { type: "big", text: "4 \xB7 100\xA0000 + 6 \xB7 10\xA0000 + 2" },
      body: one(460002),
      solution: sol("**460\xA0002**. Tri nule su skrivene!", 460002)
    })
  ])
};

// src/topics/rijeci.ts
function wordDistractors(n, rng) {
  const out = /* @__PURE__ */ new Set();
  const d = digitsOf(n);
  for (let i = 0; i < 5; i++) if (d[i] !== d[i + 1]) {
    const e = d.slice();
    [e[i], e[i + 1]] = [e[i + 1], e[i]];
    const m = fromDigits(e);
    if (m > 0 && m !== n) out.add(words(m));
  }
  for (let i = 0; i < 6; i++) if (d[i]) {
    for (const j of [i - 1, i + 1]) if (j >= 0 && j < 6 && !d[j]) {
      const e = d.slice();
      e[j] = e[i];
      e[i] = 0;
      const m = fromDigits(e);
      if (m > 0 && m !== n) out.add(words(m));
    }
  }
  const toks = wordTokens(n);
  const k = toks.findIndex((t) => t === "tisu\u0107a" || t === "tisu\u0107e");
  if (k >= 0) {
    const t2 = toks.slice();
    t2[k] = toks[k] === "tisu\u0107a" ? "tisu\u0107e" : "tisu\u0107a";
    out.add(t2.join(" "));
  }
  out.delete(words(n));
  return shuffle(rng, [...out]);
}
var FIXED = [
  [92030, "book", "Pazi: devedeset dvije tisu\u0107e su DT i T, a trideset su D. Na mjestu S je 0."],
  [307060, "book", "Tristo sedam tisu\u0107a je 307, \u0161ezdeset je 060. Ne 370\xA0060!"],
  [230001, "book", "Dvjesto trideset tisu\u0107a je 230, jedan je 001. \u201EDvjesto\u201D je 200, a \u201Edvadeset\u201D je 20."],
  [40040, "web", "\u010Cetrdeset tisu\u0107a je 40, \u010Detrdeset je 040."],
  [708003, "web", "Sedamsto osam tisu\u0107a je 708, tri je 003."],
  [509007, "web", "Petsto devet tisu\u0107a je 509, sedam je 007."]
];
var rijeci = {
  id: "rijeci",
  title: "Brojevne rije\u010Di",
  gens: [
    gen("wordsToNum", (rng) => {
      const n = zeroy(rng, { five: rng() < 0.3 });
      return {
        n,
        prompt: "Napi\u0161i broj znamenkama.",
        visual: { type: "big", text: words(n), words: true },
        body: one(n),
        solution: sol(`**${fmt(n)}**`, n)
      };
    }),
    gen("numToTiles", (rng) => {
      let n;
      do {
        n = zeroy(rng, { zp: 0.35 });
      } while (Math.floor(n / 1e3) === 1);
      const ans = wordTokens(n);
      const pool = /* @__PURE__ */ new Set();
      wordDistractors(n, rng).slice(0, 4).forEach((s) => s.split(" ").forEach((t) => {
        if (!ans.includes(t)) pool.add(t);
      }));
      const extra = shuffle(rng, [...pool]).slice(0, 3);
      return {
        n,
        prompt: `Slo\u017Ei brojevnu rije\u010D za broj **${fmt(n)}**. Dodiruj rije\u010Di redom.`,
        body: { kind: "tiles", tiles: shuffle(rng, [...ans, ...extra]), answer: ans },
        solution: sol(`**${words(n)}**`, n)
      };
    }),
    gen("pickWords", (rng) => {
      const n = zeroy(rng, { zp: 0.35 });
      const options = shuffle(rng, [words(n), ...wordDistractors(n, rng).slice(0, 3)]);
      return {
        n,
        prompt: `Koja je brojevna rije\u010D za broj **${fmt(n)}**?`,
        body: { kind: "mc", options, correct: options.indexOf(words(n)), layout: "wide" },
        solution: sol(`**${words(n)}**`, n)
      };
    }),
    gen("pickDigits", (rng) => {
      const n = zeroy(rng, { zp: 0.35 });
      const d = digitsOf(n), set = /* @__PURE__ */ new Set([n]);
      for (let g = 0; set.size < 4 && g < 60; g++) {
        const e = d.slice(), i = rnd(rng, 0, 4);
        if (rng() < 0.5) [e[i], e[i + 1]] = [e[i + 1], e[i]];
        else {
          const j = rnd(rng, 1, 5);
          e[j] = e[j] === 0 ? rnd(rng, 1, 9) : 0;
        }
        const m = fromDigits(e);
        if (m > 0) set.add(m);
      }
      const options = shuffle(rng, [...set]).map(fmt);
      return {
        n,
        prompt: "Koji broj je zapisan rije\u010Dima?",
        visual: { type: "big", text: words(n), words: true },
        body: { kind: "mc", options, correct: options.indexOf(fmt(n)) },
        solution: sol(`**${fmt(n)}**`, n)
      };
    })
  ],
  fixed: fixedGens(FIXED.map(([n, src, tip]) => () => ({
    n,
    src,
    prompt: "Napi\u0161i broj znamenkama.",
    visual: { type: "big", text: words(n), words: true },
    body: one(n),
    solution: sol(`**${fmt(n)}**`, n, true, tip)
  })))
};

// src/topics/mv.ts
var CONVERSIONS = [
  ["1 ST", "DT", 10],
  ["1 ST", "T", 100],
  ["1 ST", "S", 1e3],
  ["1 ST", "J", 1e5],
  ["1 DT", "T", 10],
  ["1 DT", "S", 100],
  ["1 DT", "J", 1e4],
  ["1 T", "D", 100],
  ["1 T", "J", 1e3],
  ["10 T", "DT", 1],
  ["10 DT", "ST", 1],
  ["5 ST", "T", 500],
  ["3 DT", "T", 30]
];
var MORE_LESS = [
  ["1 ST ve\u0107i od", 1e5],
  ["1 ST manji od", -1e5],
  ["1 DT ve\u0107i od", 1e4],
  ["1 DT manji od", -1e4],
  ["1 T ve\u0107i od", 1e3],
  ["1 S ve\u0107i od", 100],
  ["1 DT i 1 D ve\u0107i od", 10010],
  ["1 ST i 1 T manji od", -101e3],
  ["1 T manji od", -1e3]
];
var mv = {
  id: "mv",
  title: "Mjesna vrijednost",
  gens: [
    gen("digitValue", (rng) => {
      let n, i, dg;
      for (; ; ) {
        n = rnd(rng, 1e5, 999999);
        const d = digitsOf(n);
        i = rnd(rng, 0, 4);
        dg = d[i];
        if (dg && d.filter((x) => x === dg).length === 1) break;
      }
      const val = dg * PLACE_VAL[i];
      const others = PLACE_VAL.map((v) => dg * v).filter((v) => v !== val);
      const options = shuffle(rng, [val, ...shuffle(rng, others).slice(0, 3)]).map(fmt);
      return {
        n,
        prompt: `Koliko vrijedi znamenka **${dg}** u broju **${fmt(n)}**?`,
        body: { kind: "mc", options, correct: options.indexOf(fmt(val)) },
        solution: sol(`Znamenka ${dg} je na mjestu **${PLACE_NAMES[i]}**, pa vrijedi **${fmt(val)}**.`, n, false)
      };
    }),
    gen("digitAtPlace", (rng) => {
      const n = zeroy(rng, { zp: 0.25 }), i = rnd(rng, 0, 5);
      return {
        n,
        prompt: `Koja je znamenka na mjestu **${PLACE_NAMES[i]}** u broju **${fmt(n)}**?`,
        body: one(digitsOf(n)[i]),
        solution: sol(`${PLACES[i]} = **${digitsOf(n)[i]}**`, n, false)
      };
    }),
    gen("conversions", (rng) => {
      const [a, unit, v] = pick(rng, CONVERSIONS);
      return {
        src: "book",
        prompt: "Dopuni.",
        body: { kind: "blanks", parts: [`${a} = `, null, ` ${unit}`], answers: [v] },
        solution: sol(`${a} = **${fmt(v)} ${unit}**`, void 0, true, "Pomo\u0107: ST = 100\xA0000, DT = 10\xA0000, T = 1\xA0000, S = 100, D = 10, J = 1.")
      };
    }),
    gen("moreLess", (rng) => {
      const [txt, delta] = pick(rng, MORE_LESS);
      let n;
      do {
        n = rnd(rng, 11e4, 889999);
      } while (n + delta < 0 || n + delta > 999999);
      if (delta > 0 && rng() < 0.5) {
        const d = digitsOf(n);
        const k = PLACE_VAL.findIndex((v) => v === delta % 1e5 || v === delta);
        if (k > 0) {
          d[k] = 9;
          const m = fromDigits(d);
          n = m + delta > 999999 ? m - 1e5 : m;
        }
      }
      return {
        src: "web",
        prompt: `Napi\u0161i broj koji je za **${txt}** **${fmt(n)}**.`,
        body: one(n + delta),
        solution: sol(`${fmt(n)} ${delta > 0 ? "+" : "\u2212"} ${fmt(Math.abs(delta))} = **${fmt(n + delta)}**`)
      };
    })
  ],
  fixed: []
};

// src/topics/usp.ts
var CMP_TIP = "Prvo pogledaj koliko znamenaka imaju brojevi, pa uspore\u0111uj s lijeva: ST, DT, T\u2026";
function cmpQ(a, b, src, aLabel, bLabel) {
  const r = a < b ? "<" : a > b ? ">" : "=";
  const options = ["<", "=", ">"];
  const left = aLabel ?? fmt(a), right = bLabel ?? fmt(b);
  return {
    ...src ? { src } : {},
    prompt: "Usporedi brojeve.",
    visual: { type: "compare", left, right },
    body: { kind: "mc", options, correct: options.indexOf(r), layout: "cmp" },
    solution: sol(`${left} **${r}** ${right}`, void 0, true, CMP_TIP)
  };
}
function fromDigitsQ(rng, digits, biggest, src) {
  let ans;
  if (biggest) ans = fromDigits(digits.slice().sort((a, b) => b - a));
  else {
    const s = digits.slice().sort((a, b) => a - b);
    const k = s.findIndex((x) => x);
    const f = s.splice(k, 1)[0];
    ans = fromDigits([f, ...s]);
  }
  return {
    ...src ? { src } : {},
    prompt: `Napi\u0161i **${biggest ? "najve\u0107i" : "najmanji"}** \u0161esteroznamenkasti broj od ovih znamenaka (svaku upotrijebi jednom).`,
    visual: { type: "digitCards", digits },
    body: one(ans),
    solution: sol(`**${fmt(ans)}**. ${biggest ? "Najve\u0107e znamenke idu naprijed." : "Najmanja znamenka ide naprijed, ali ne 0, jer broj ne smije po\u010Deti nulom."}`)
  };
}
var usp = {
  id: "usp",
  title: "Uspore\u0111ivanje",
  gens: [
    gen("cmpSwap", (rng) => {
      for (; ; ) {
        const a = zeroy(rng, { zp: 0.25 });
        const d = digitsOf(a);
        const i = rnd(rng, 0, 4);
        if (d[i] === d[i + 1]) continue;
        [d[i], d[i + 1]] = [d[i + 1], d[i]];
        return cmpQ(a, fromDigits(d));
      }
    }),
    gen("cmpLen", (rng) => {
      const a = rnd(rng, 10, 99) * 1e3 + rnd(rng, 0, 9) * 100;
      const b = a * 10;
      return rng() < 0.5 ? cmpQ(a, b) : cmpQ(b, a);
    }),
    gen("cmpUnits", (rng) => {
      const n = zeroy(rng);
      const equal = rng() < 0.5;
      const m = equal ? n : n + pick(rng, [10, 100, 1e3, -10, -1e3]);
      return cmpQ(m, n, void 0, fmt(m), shuffle(rng, unitsTerms(n)).join(" + "));
    }),
    gen("cmpClose", (rng) => {
      const [a, b] = pick(rng, [[99999, 1e5], [300099, 300100], [8808, 8880], [999999, 1e6]]);
      return rng() < 0.5 ? cmpQ(a, b, "web") : cmpQ(b, a, "web");
    }),
    gen("order", (rng) => {
      const ds = shuffle(rng, [0, rnd(rng, 1, 3), rnd(rng, 4, 6), rnd(rng, 7, 9)]);
      const items = /* @__PURE__ */ new Set();
      while (items.size < 5) {
        const s = shuffle(rng, [...ds, pick(rng, ds), pick(rng, ds)]);
        if (s[0] === 0) continue;
        const v = fromDigits(s);
        items.add(rng() < 0.2 ? Math.floor(v / 10) : v);
      }
      const dir = rng() < 0.7 ? "asc" : "desc";
      const arr = [...items];
      const sorted = arr.slice().sort((x, y) => dir === "asc" ? x - y : y - x);
      return {
        prompt: `Dodiruj brojeve redom od **${dir === "asc" ? "najmanjeg do najve\u0107eg" : "najve\u0107eg do najmanjeg"}**.`,
        body: { kind: "order", items: arr, dir },
        solution: sol(sorted.map(fmt).join(dir === "asc" ? " < " : " > "))
      };
    }),
    gen("fromDigits", (rng) => {
      const ds = shuffle(rng, [0, ...shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5)]);
      return fromDigitsQ(rng, ds, rng() < 0.6, "book");
    }),
    gen("between", (rng) => {
      const a = rnd(rng, 100, 9800) * 100;
      const b = a + rnd(rng, 3, 9) * 100;
      const ok = rnd(rng, a + 1, b - 1);
      const opts = shuffle(rng, [ok, a - rnd(rng, 1, 90), b + rnd(rng, 1, 90), a]).map(fmt);
      return {
        src: "web",
        prompt: `Moj je broj **ve\u0107i od ${fmt(a)}**, a **manji od ${fmt(b)}**. Koji je to broj?`,
        body: { kind: "mc", options: opts, correct: opts.indexOf(fmt(ok)) },
        solution: sol(`**${fmt(ok)}**, jer ${fmt(a)} < ${fmt(ok)} < ${fmt(b)}`)
      };
    })
  ],
  fixed: fixedGens([
    () => cmpQ(465202, 456301, "book"),
    (rng) => ({ ...fromDigitsQ(rng, [0, 8, 3, 2, 4, 9], true, "book"), solution: sol("**984\xA0320**. 9 je ve\u0107e od 8, pa ide prvo!") })
  ])
};

// src/topics/niz.ts
function steps(k) {
  const l2 = k % 100, l = k % 10;
  if (l === 1 && l2 !== 11) return `je ${k} korak`;
  if (l >= 2 && l <= 4 && !(l2 >= 12 && l2 <= 14)) return `su ${k} koraka`;
  return `je ${k} koraka`;
}
function numberLineQ(c, src) {
  const ans = c.start + c.arrowAt * c.step;
  return {
    ...src ? { src } : {},
    prompt: "Koji broj pokazuje strelica?",
    visual: { type: "numberLine", start: c.start, step: c.step, arrowAt: c.arrowAt },
    body: one(ans),
    solution: sol(`Izme\u0111u susjednih crtica je **${fmt(c.step)}**. Od ${fmt(c.start)} do strelice ${steps(c.arrowAt)}: ${fmt(c.start)} + ${c.arrowAt} \xB7 ${fmt(c.step)} = **${fmt(ans)}**`)
  };
}
var niz = {
  id: "niz",
  title: "Nizovi i brojevni pravac",
  gens: [
    gen("sequence", (rng) => {
      for (; ; ) {
        const step = pick(rng, [1, 10, 100, 1e3, 1e4, 1e3, 100, 1e4]);
        const down = rng() < 0.3;
        let start;
        if (rng() < 0.5) {
          const base = rnd(rng, 1, 98) * 1e4 + rnd(rng, 0, 9) * step * 10;
          start = base + step * 100 - step * rnd(rng, 1, 3) - (down ? 0 : step * 2);
        } else start = zeroy(rng, { zp: 0.3 });
        start = Math.round(start / step) * step;
        if (!down && start + step * 6 > 1e6) start = 1e6 - step * 6;
        if (down && start - step * 6 < 0) start = step * 6;
        const seq = [0, 1, 2, 3, 4, 5].map((k) => start + (down ? -1 : 1) * k * step);
        if (seq.some((x) => x < 0 || x > 1e6)) continue;
        return {
          prompt: "Otkrij pravilo i nastavi niz.",
          body: { kind: "blanks", parts: [`${fmt(seq[0])}, ${fmt(seq[1])}, ${fmt(seq[2])}, `, null, ", ", null, ", ", null], answers: seq.slice(3) },
          solution: sol(`Pravilo: **${down ? "\u2212" : "+"} ${fmt(step)}**. ${seq.map(fmt).join(", ")}`)
        };
      }
    }),
    gen("neighbours", (rng) => {
      const n = pick(rng, [
        zeroy(rng),
        rnd(rng, 1, 99) * 1e4,
        rnd(rng, 1, 999) * 1e3,
        rnd(rng, 10, 999) * 1e3 - 1,
        rnd(rng, 1, 9) * 1e5,
        rnd(rng, 100, 999) * 1e3 + 999
      ]);
      return {
        prompt: "Napi\u0161i **prethodnik** i **sljedbenik** broja.",
        body: { kind: "blanks", parts: [null, ` \u2190 ${fmt(n)} \u2192 `, null], answers: [n - 1, n + 1] },
        solution: sol(`**${fmt(n - 1)}** \u2190 ${fmt(n)} \u2192 **${fmt(n + 1)}**`, void 0, true, "Prethodnik je za 1 manji, sljedbenik za 1 ve\u0107i.")
      };
    }),
    gen("numberLine", (rng) => {
      const step = pick(rng, [1, 10, 100, 1e3, 1e4, 100]);
      let start = step === 1e4 ? rnd(rng, 0, 9) * 1e5 : rnd(rng, 1, 99) * step * 100 + rnd(rng, 0, 9) * step * 10;
      if (start + step * 10 > 1e6) start = 1e6 - step * 10;
      return numberLineQ({ start, step, arrowAt: rnd(rng, 1, 9) });
    }),
    gen("countBack", (rng) => {
      for (; ; ) {
        const step = pick(rng, [1e3, 100, 1e4]);
        const n = rnd(rng, 20, 98) * 1e3 + rnd(rng, 1, 9) * 100 + rnd(rng, 0, 99);
        const seq = [0, 1, 2, 3].map((k) => n - k * step);
        if (seq[3] < 0) continue;
        return {
          src: "web",
          prompt: `Broji po **${fmt(step)}** unatrag.`,
          body: { kind: "blanks", parts: [`${fmt(seq[0])}, `, null, ", ", null, ", ", null], answers: seq.slice(1) },
          solution: sol(seq.map(fmt).join(", "))
        };
      }
    })
  ],
  fixed: fixedGens([
    (rng) => numberLineQ({ step: 1, start: 999990, arrowAt: pick(rng, [4, 6, 8]) }, "book"),
    () => numberLineQ({ step: 1e4, start: 5e5, arrowAt: 6 }, "book")
  ])
};

// src/topics/zadatci.ts
var calcValue = (c) => c.ops.reduce((acc, op, i) => op === "+" ? acc + c.nums[i + 1] : acc - c.nums[i + 1], c.nums[0]);
var calcText = (c) => c.nums.map((n, i) => i === 0 ? fmt(n) : `${c.ops[i - 1] === "+" ? "+" : "\u2212"} ${fmt(n)}`).join(" ");
var B = (n) => `**${fmt(n)}**`;
function rn(rng, lo2, hi2) {
  for (; ; ) {
    const n = rnd(rng, lo2, hi2), l = n % 10, l2 = n % 100;
    if (l === 0 || l >= 5 || l2 >= 11 && l2 <= 14) return n;
  }
}
function wp(story, question, c, answer) {
  const calc = { ...c, answer: "" };
  const v = calcValue(calc);
  calc.answer = answer(v);
  return {
    n: v,
    prompt: `${story} ${question}`,
    body: one(v),
    calc,
    solution: sol(`${calcText(calc)} = **${fmt(v)}**. ${calc.answer}`)
  };
}
var two = (rng, lo2, hi2) => {
  const a = rn(rng, lo2, hi2);
  let b = rn(rng, lo2, hi2);
  while (Math.abs(a - b) < (hi2 - lo2) / 20) b = rn(rng, lo2, hi2);
  return [a, b];
};
var zbr = {
  id: "zbr",
  title: "Zbrajanje u pri\u010Di",
  fixed: [],
  gens: [
    gen("gradovi", (rng) => {
      const [a, b] = two(rng, 12e3, 48e4);
      return wp(
        `U jednom gradu \u017Eivi ${B(a)} stanovnika, a u susjednom gradu ${B(b)} stanovnika.`,
        "Koliko stanovnika \u017Eivi u oba grada zajedno?",
        { nums: [a, b], ops: ["+"], keyword: "zajedno", facts: [`prvi grad ${fmt(a)}`, `drugi grad ${fmt(b)}`], asks: "koliko ih je zajedno" },
        (v) => `Stanovnika u oba grada ima ukupno ${fmt(v)}.`
      );
    }),
    gen("knjiznica", (rng) => {
      const a = rn(rng, 8e3, 95e3), b = rn(rng, 450, 9800);
      return wp(
        `Gradska knji\u017Enica imala je ${B(a)} knjiga. Ove godine kupila je jo\u0161 ${B(b)} knjiga.`,
        "Koliko knjiga knji\u017Enica ima sada?",
        { nums: [a, b], ops: ["+"], keyword: "jo\u0161", facts: [`imala je ${fmt(a)}`, `kupila je jo\u0161 ${fmt(b)}`], asks: "koliko knjiga ima sada" },
        (v) => `Knjiga u knji\u017Enici sada ima ${fmt(v)}.`
      );
    }),
    gen("kamion", (rng) => {
      const [a, b] = two(rng, 6e3, 19e3);
      return wp(
        `Kamion je u listopadu pre\u0161ao ${B(a)} km, a u studenom ${B(b)} km.`,
        "Koliko je kilometara pre\u0161ao ukupno?",
        { nums: [a, b], ops: ["+"], keyword: "ukupno", facts: [`listopad ${fmt(a)} km`, `studeni ${fmt(b)} km`], asks: "koliko kilometara ukupno" },
        (v) => `Kamion je pre\u0161ao ukupno ${fmt(v)} km.`
      );
    }),
    gen("sajam", (rng) => {
      const [a, b] = two(rng, 3e3, 48e3);
      return wp(
        `Na sajmu je u subotu bilo ${B(a)} posjetitelja, a u nedjelju ${B(b)} posjetitelja.`,
        "Koliko je posjetitelja bilo ukupno?",
        { nums: [a, b], ops: ["+"], keyword: "ukupno", facts: [`subota ${fmt(a)}`, `nedjelja ${fmt(b)}`], asks: "koliko posjetitelja ukupno" },
        (v) => `Posjetitelja je bilo ukupno ${fmt(v)}.`
      );
    })
  ]
};
var odu = {
  id: "odu",
  title: "Oduzimanje u pri\u010Di",
  fixed: [],
  gens: [
    gen("ulaznice", (rng) => {
      const a = rn(rng, 2e4, 9e4), b = rn(rng, 8e3, a - 1500);
      return wp(
        `Za koncert na stadionu pripremljeno je ${B(a)} ulaznica. Prodano je ${B(b)} ulaznica.`,
        "Koliko je ulaznica ostalo neprodano?",
        { nums: [a, b], ops: ["-"], keyword: "ostalo", facts: [`pripremljeno ${fmt(a)}`, `prodano ${fmt(b)}`], asks: "koliko je ostalo" },
        (v) => `Neprodanih ulaznica ima ${fmt(v)}.`
      );
    }),
    gen("kombi", (rng) => {
      const a = rn(rng, 4e4, 6e5), b = rn(rng, 18e3, Math.min(a - 1e3, 95e3));
      return wp(
        `Tvrtka je imala ${B(a)} eura. Za novi kombi platila je ${B(b)} eura.`,
        "Koliko joj je eura ostalo?",
        { nums: [a, b], ops: ["-"], keyword: "ostalo", facts: [`imala je ${fmt(a)} eura`, `platila je ${fmt(b)} eura`], asks: "koliko je ostalo" },
        (v) => `Tvrtki je ostalo ${fmt(v)} eura.`
      );
    }),
    gen("utrka", (rng) => {
      const a = rn(rng, 2e4, 15e4), b = rn(rng, 5e3, a - 2e3);
      return wp(
        `Biciklisti\u010Dka utrka duga je ${B(a)} metara. Natjecateljica je ve\u0107 pre\u0161la ${B(b)} metara.`,
        "Koliko joj je metara jo\u0161 preostalo?",
        { nums: [a, b], ops: ["-"], keyword: "preostalo", facts: [`utrka ${fmt(a)} m`, `pre\u0161la ${fmt(b)} m`], asks: "koliko je preostalo" },
        (v) => `Preostalo joj je jo\u0161 ${fmt(v)} m.`
      );
    }),
    gen("jabuke", (rng) => {
      const a = rn(rng, 12e3, 85e3), b = rn(rng, 3e3, a - 1e3);
      return wp(
        `Vo\u0107njak je dao ${B(a)} kg jabuka. Prodano je ${B(b)} kg.`,
        "Koliko je kilograma jabuka ostalo?",
        { nums: [a, b], ops: ["-"], keyword: "ostalo", facts: [`ubrano ${fmt(a)} kg`, `prodano ${fmt(b)} kg`], asks: "koliko je ostalo" },
        (v) => `Ostalo je ${fmt(v)} kg jabuka.`
      );
    })
  ]
};
var raz = {
  id: "raz",
  title: "Za koliko vi\u0161e, za koliko manje",
  fixed: [],
  gens: [
    gen("viseOd", (rng) => {
      let [a, b] = two(rng, 15e3, 42e4);
      if (a < b) [a, b] = [b, a];
      return wp(
        `Prvi grad ima ${B(a)} stanovnika, a drugi ${B(b)} stanovnika.`,
        "Za koliko stanovnika prvi grad ima vi\u0161e od drugoga?",
        { nums: [a, b], ops: ["-"], keyword: "za koliko vi\u0161e", facts: [`prvi ${fmt(a)}`, `drugi ${fmt(b)}`], asks: "razlika izme\u0111u njih" },
        (v) => `Prvi grad ima vi\u0161e stanovnika, i to za ${fmt(v)}.`
      );
    }),
    gen("vlakovi", (rng) => {
      let [a, b] = two(rng, 4e3, 6e4);
      if (a < b) [a, b] = [b, a];
      return wp(
        `Prvi vlak prevezao je ${B(a)} putnika, a drugi ${B(b)} putnika.`,
        "Za koliko je putnika drugi vlak prevezao manje?",
        { nums: [a, b], ops: ["-"], keyword: "za koliko manje", facts: [`prvi ${fmt(a)}`, `drugi ${fmt(b)}`], asks: "razlika izme\u0111u njih" },
        (v) => `Drugi vlak prevezao je manje putnika, i to za ${fmt(v)}.`
      );
    }),
    gen("bodovi", (rng) => {
      const a = rn(rng, 5e3, 4e5), b = rn(rng, 1e3, 9e4);
      return wp(
        `Ana je u igri skupila ${B(a)} bodova, a Marko ${B(b)} bodova vi\u0161e od nje.`,
        "Koliko bodova ima Marko?",
        { nums: [a, b], ops: ["+"], keyword: "vi\u0161e od", facts: [`Ana ${fmt(a)}`, `Marko ${fmt(b)} vi\u0161e od Ane`], asks: "koliko ima Marko" },
        (v) => `Broj Markovih bodova je ${fmt(v)}.`
      );
    }),
    gen("skole", (rng) => {
      const a = rn(rng, 6e3, 4e4), b = rn(rng, 500, a - 1e3);
      return wp(
        `Knji\u017Enica prve \u0161kole ima ${B(a)} knjiga, a knji\u017Enica druge \u0161kole ${B(b)} knjiga manje.`,
        "Koliko knjiga ima knji\u017Enica druge \u0161kole?",
        { nums: [a, b], ops: ["-"], keyword: "manje", facts: [`prva \u0161kola ${fmt(a)}`, `druga ${fmt(b)} manje`], asks: "koliko ima druga \u0161kola" },
        (v) => `Knjiga u knji\u017Enici druge \u0161kole ima ${fmt(v)}.`
      );
    })
  ]
};
var nep = {
  id: "nep",
  title: "\u0160to je bilo na po\u010Detku?",
  fixed: [],
  gens: [
    gen("farma", (rng) => {
      const b = rn(rng, 2e3, 4e4), c = rn(rng, 1e3, 6e4);
      return wp(
        `Farma je prodala ${B(b)} jaja i ostalo joj je ${B(c)} jaja.`,
        "Koliko je jaja farma imala na po\u010Detku?",
        { nums: [c, b], ops: ["+"], keyword: "na po\u010Detku", facts: [`prodano ${fmt(b)}`, `ostalo ${fmt(c)}`], asks: "koliko je bilo na po\u010Detku" },
        (v) => `Jaja je na po\u010Detku bilo ${fmt(v)}.`
      );
    }),
    gen("dodaj", (rng) => {
      const a = rn(rng, 1e4, 7e5), c = rn(rng, a + 1e3, Math.min(999999, a + 28e4));
      return wp(
        `Zamislila sam broj ${B(a)}.`,
        `Koliko mu jo\u0161 treba dodati da dobijem ${B(c)}?`,
        { nums: [c, a], ops: ["-"], keyword: "koliko jo\u0161 treba dodati", facts: [`po\u010Detni broj ${fmt(a)}`, `cilj ${fmt(c)}`], asks: "koliko nedostaje do cilja" },
        (v) => `Treba dodati ${fmt(v)}.`
      );
    }),
    gen("stednja", (rng) => {
      const b = rn(rng, 150, 900), c = rn(rng, b + 300, 4e3);
      return wp(
        `Luka je \u0161tedio za bicikl. Kad je dobio jo\u0161 ${B(b)} eura, imao je ${B(c)} eura.`,
        "Koliko je eura Luka imao prije?",
        { nums: [c, b], ops: ["-"], keyword: "prije", facts: [`dobio je ${fmt(b)} eura`, `onda je imao ${fmt(c)} eura`], asks: "koliko je imao prije" },
        (v) => `Luka je prije imao ${fmt(v)} eura.`
      );
    })
  ]
};
var dva = {
  id: "dva",
  title: "Zadatci u dva koraka",
  fixed: [],
  gens: [
    gen("skladiste", (rng) => {
      const a = rn(rng, 8e3, 7e4), b = rn(rng, 1e3, 3e4), c = rn(rng, 2e3, a + b - 1e3);
      return wp(
        `U skladi\u0161tu je bilo ${B(a)} kg bra\u0161na. Dovezli su jo\u0161 ${B(b)} kg, a zatim prodali ${B(c)} kg.`,
        "Koliko je kilograma bra\u0161na sada u skladi\u0161tu?",
        { nums: [a, b, c], ops: ["+", "-"], keyword: "dovezli jo\u0161, a zatim prodali", facts: [`bilo ${fmt(a)} kg`, `dovezli ${fmt(b)} kg`, `prodali ${fmt(c)} kg`], asks: "koliko je sada" },
        (v) => `U skladi\u0161tu je sada ${fmt(v)} kg bra\u0161na.`
      );
    }),
    gen("sajamDva", (rng) => {
      const a = rn(rng, 4e3, 2e5), b = rn(rng, 500, 6e4);
      return wp(
        `Na sajmu je prvi dan bilo ${B(a)} posjetitelja, a drugi dan ${B(b)} vi\u0161e nego prvi dan.`,
        "Koliko je posjetitelja bilo u oba dana ukupno?",
        { nums: [a, a, b], ops: ["+", "+"], keyword: "vi\u0161e nego prvi dan \u2026 ukupno", facts: [`prvi dan ${fmt(a)}`, `drugi dan ${fmt(b)} vi\u0161e nego prvi`], asks: "koliko u oba dana ukupno" },
        (v) => `Posjetitelja je u oba dana bilo ukupno ${fmt(v)}.`
      );
    }),
    gen("racuni", (rng) => {
      const a = rn(rng, 2e3, 9e3), b = rn(rng, 120, 900), c = rn(rng, 300, a - b - 100);
      return wp(
        `Obitelj je imala ${B(a)} eura. Platila je ra\u010Dun od ${B(b)} eura i kupila hladnjak za ${B(c)} eura.`,
        "Koliko joj je eura ostalo?",
        { nums: [a, b, c], ops: ["-", "-"], keyword: "platila \u2026 kupila \u2026 ostalo", facts: [`imala ${fmt(a)} eura`, `ra\u010Dun ${fmt(b)} eura`, `hladnjak ${fmt(c)} eura`], asks: "koliko je ostalo" },
        (v) => `Obitelji je ostalo ${fmt(v)} eura.`
      );
    })
  ]
};

// src/topics/pisano.ts
function until(make, ok) {
  for (let i = 0; i < 2e4; i++) {
    const t = make();
    if (ok(t)) return t;
  }
  throw new Error("generator found no valid draw");
}
var sign = (op) => op === "+" ? "+" : "\u2212";
var expr = (a, op, b) => `${fmt(a)} ${sign(op)} ${fmt(b)}`;
function writtenQ(op, a, b) {
  const v = op === "+" ? a + b : a - b;
  const width = columnWidth(a, b, v);
  if (width > 7 || v < 0 || v > 1e6) throw new Error(`written ${a} ${op} ${b} does not fit the grid`);
  return {
    n: v,
    prompt: op === "+" ? "Zbroji pisano." : "Oduzmi pisano.",
    body: { kind: "column", op, rows: [a, b], answer: v, carries: columnMarks(op, a, b, width) },
    written: { op, a, b },
    solution: sol(`${expr(a, op, b)} = **${fmt(v)}**`, void 0, true, `Provjera: ${checkText(op, a, b)}.`)
  };
}
function noCarryPair(rng, n, m) {
  let a = 0, b = 0;
  for (let p = n - 1; p >= 0; p--) {
    const lead = p === n - 1, hasB = p < m, bLead = p === m - 1;
    const x = rnd(rng, lead ? 1 : 0, hasB && bLead ? 8 : 9);
    const y = hasB ? rnd(rng, bLead ? 1 : 0, 9 - x) : 0;
    a = a * 10 + x;
    b = b * 10 + y;
  }
  return [a, b];
}
function noBorrowPair(rng, n, m) {
  return until(() => {
    let a = 0, b = 0;
    for (let p = n - 1; p >= 0; p--) {
      const x = rnd(rng, p === n - 1 ? 2 : p === m - 1 ? 1 : 0, 9);
      const y = p < m ? rnd(rng, p === m - 1 ? 1 : 0, x) : 0;
      a = a * 10 + x;
      b = b * 10 + y;
    }
    return [a, b];
  }, ([a, b]) => a > b && String(b).length === m);
}
var lo = (d) => 10 ** (d - 1);
var hi = (d) => 10 ** d - 1;
var sumPair = (rng, n, m, carries) => until(
  () => [rnd(rng, lo(n), hi(n)), rnd(rng, lo(m), hi(m))],
  ([a, b]) => a + b <= 999999 && carryCount(a, b) >= carries[0] && carryCount(a, b) <= carries[1] && (a % 10 !== 0 || b % 10 !== 0)
);
var diffPair = (rng, n, m, borrows) => until(
  () => [rnd(rng, lo(n), hi(n)), rnd(rng, lo(m), hi(m))],
  ([a, b]) => a > b && borrowCount(a, b) >= borrows[0] && borrowCount(a, b) <= borrows[1] && (a % 10 !== 0 || b % 10 !== 0)
);
function resultOptions(rng, op, a, b, extra = []) {
  const v = op === "+" ? a + b : a - b;
  const L = Math.max(String(a).length, String(b).length);
  const lost = /* @__PURE__ */ new Set();
  for (let p = 0; p < L; p++) {
    const w = op === "+" ? addValue(a, b, [p]) : subValue(a, b, [p]);
    if (w !== v) lost.add(w);
  }
  const sw = op === "-" ? swappedDigits(a, b) : null;
  if (sw && sw.value !== v && sw.value > 0) lost.add(sw.value);
  const wrong = new Set(extra.filter((w) => w > 0 && w <= 999999 && w !== v));
  for (const w of shuffle(rng, [...lost])) if (wrong.size < 3) wrong.add(w);
  for (let i = 0; wrong.size < 3 && i < 200; i++) {
    const w = v + pick(rng, [-1, 1]) * pick(rng, [10, 100, 1e3]) * (i > 100 ? 10 : 1);
    if (w > 0 && w <= 999999 && w !== v) wrong.add(w);
  }
  const all = shuffle(rng, [v, ...wrong]);
  return { options: all.map(fmt), correct: all.indexOf(v) };
}
function pickResult(rng, op, a, b) {
  const v = op === "+" ? a + b : a - b;
  const { options, correct } = resultOptions(rng, op, a, b);
  return {
    n: v,
    prompt: op === "+" ? "Koji je zbroj to\u010Dan?" : "Koja je razlika to\u010Dna?",
    visual: { type: "big", text: expr(a, op, b) },
    body: { kind: "mc", options, correct },
    written: { op, a, b },
    solution: sol(`${expr(a, op, b)} = **${fmt(v)}**`, void 0, true, `Provjera: ${checkText(op, a, b)}.`)
  };
}
var pzb = {
  id: "pzb",
  title: "Pisano zbrajanje",
  gens: [
    gen("noCarry4", (rng) => {
      const [a, b] = noCarryPair(rng, 4, 4);
      return writtenQ("+", a, b);
    }),
    gen("carry4", (rng) => {
      const [a, b] = sumPair(rng, 4, 4, [1, 3]);
      return writtenQ("+", a, b);
    }),
    gen("noCarryBig", (rng) => {
      const n = rnd(rng, 5, 6);
      const [a, b] = noCarryPair(rng, n, rnd(rng, 4, n));
      return writtenQ("+", a, b);
    }),
    gen("carryBig", (rng) => {
      const n = rnd(rng, 5, 6);
      const [a, b] = sumPair(rng, n, rnd(rng, 4, n), [2, 5]);
      return writtenQ("+", a, b);
    }),
    gen("chain", (rng) => {
      const k = rnd(rng, 2, 3), n = rnd(rng, 4, 6);
      const a = until(() => rnd(rng, lo(n - k), hi(n - k)) * 10 ** k + (10 ** k - 1), (a0) => digitAt(a0, k) !== 9);
      const b = until(() => rnd(rng, 10 ** (k - 1), Math.min(10 ** (k + 1) - 1, 999999 - a)), (b0) => b0 % 10 !== 0 && a + b0 <= 999999);
      return writtenQ("+", a, b);
    }),
    gen("pickSum", (rng) => {
      const [a, b] = sumPair(rng, rnd(rng, 4, 5), 4, [1, 4]);
      return pickResult(rng, "+", a, b);
    })
  ],
  fixed: fixedGens([
    () => writtenQ("+", 99999, 1),
    () => writtenQ("+", 457289, 342711),
    () => writtenQ("+", 9876, 1234)
  ])
};
var poo = {
  id: "poo",
  title: "Pisano oduzimanje",
  gens: [
    gen("noBorrow4", (rng) => {
      const [a, b] = noBorrowPair(rng, 4, 4);
      return writtenQ("-", a, b);
    }),
    gen("borrow4", (rng) => {
      const [a, b] = diffPair(rng, 4, 4, [1, 3]);
      return writtenQ("-", a, b);
    }),
    gen("noBorrowBig", (rng) => {
      const n = rnd(rng, 5, 6);
      const [a, b] = noBorrowPair(rng, n, rnd(rng, 4, n));
      return writtenQ("-", a, b);
    }),
    gen("borrowBig", (rng) => {
      const n = rnd(rng, 5, 6);
      const [a, b] = diffPair(rng, n, rnd(rng, 4, n), [2, 5]);
      return writtenQ("-", a, b);
    }),
    gen("zeros", (rng) => {
      const [a, b] = until(() => {
        const k = rnd(rng, 3, 5);
        const a0 = rnd(rng, 1, 9) * 10 ** k + (rng() < 0.5 ? 0 : rnd(rng, 1, 9) * 10 ** rnd(rng, 0, 1));
        return [a0, rnd(rng, 10 ** (k - 1), a0 - 1)];
      }, ([a0, b0]) => a0 > b0 && borrowCount(a0, b0) >= 2 && b0 % 10 !== 0);
      return writtenQ("-", a, b);
    }),
    gen("pickDiff", (rng) => {
      const [a, b] = diffPair(rng, rnd(rng, 4, 5), 4, [1, 4]);
      return pickResult(rng, "-", a, b);
    })
  ],
  fixed: fixedGens([
    () => writtenQ("-", 5e4, 23476),
    () => writtenQ("-", 7e5, 345678),
    () => writtenQ("-", 1e4, 1)
  ])
};
function subPair(rng) {
  return until(() => {
    const big = rng() < 0.6 ? rnd(rng, 2, 99) * 1e3 : rnd(rng, 2e3, 99999);
    return [big, rnd(rng, 500, big - 500)];
  }, ([a, b]) => a - b >= 500 && b % 10 !== 0 && (a - b) % 10 !== 0);
}
var blankQ = (parts, x, prompt, rel, text, tip) => ({
  n: x,
  prompt,
  body: { kind: "blanks", parts, answers: [x] },
  rel,
  solution: sol(text, void 0, true, tip)
});
var MISSING = "Koji broj nedostaje?";
var veza = {
  id: "veza",
  title: "Veza zbrajanja i oduzimanja",
  gens: [
    gen("addend", (rng) => {
      const [b, a] = subPair(rng), x = b - a;
      const left = rng() < 0.5;
      return blankQ(
        left ? [null, ` + ${fmt(a)} = ${fmt(b)}`] : [`${fmt(a)} + `, null, ` = ${fmt(b)}`],
        x,
        MISSING,
        { kind: "add", a, b },
        `Nepoznati pribrojnik je zbroj \u2212 poznati pribrojnik: ${fmt(b)} \u2212 ${fmt(a)} = **${fmt(x)}**.
Provjera: ${fmt(x)} + ${fmt(a)} = ${fmt(b)}.`
      );
    }),
    gen("minuend", (rng) => {
      const [bigger, a] = subPair(rng), b = bigger - a, x = a + b;
      return blankQ(
        [null, ` \u2212 ${fmt(a)} = ${fmt(b)}`],
        x,
        MISSING,
        { kind: "minuend", a, b },
        `Umanjenik je razlika + umanjitelj: ${fmt(b)} + ${fmt(a)} = **${fmt(x)}**.
Provjera: ${fmt(x)} \u2212 ${fmt(a)} = ${fmt(b)}.`
      );
    }),
    gen("subtrahend", (rng) => {
      const [a, x] = subPair(rng), b = a - x;
      return blankQ(
        [`${fmt(a)} \u2212 `, null, ` = ${fmt(b)}`],
        x,
        MISSING,
        { kind: "subtrahend", a, b },
        `Umanjitelj je umanjenik \u2212 razlika: ${fmt(a)} \u2212 ${fmt(b)} = **${fmt(x)}**.
Provjera: ${fmt(a)} \u2212 ${fmt(x)} = ${fmt(b)}.`
      );
    }),
    gen("checkSub", (rng) => {
      const [a, b] = subPair(rng), c = a - b;
      const good = rng() < 0.5 ? expr(c, "+", b) : expr(b, "+", c);
      const wrong = [expr(a, "+", b), expr(a, "+", c), expr(c, "-", b)];
      const options = shuffle(rng, [good, ...wrong]);
      return {
        prompt: "Oduzimanje provjeravamo zbrajanjem. Koji ra\u010Dun provjerava ovo oduzimanje?",
        visual: { type: "big", text: `${expr(a, "-", b)} = ${fmt(c)}` },
        body: { kind: "mc", options, correct: options.indexOf(good), layout: "wide" },
        solution: sol(`Razlika i umanjitelj zbrojeni daju umanjenik: ${good} = **${fmt(a)}**.`, void 0, true, "Provjera oduzimanja: razlika + umanjitelj = umanjenik.")
      };
    }),
    gen("checkAdd", (rng) => {
      const [c, a] = subPair(rng), b = c - a;
      const used = rng() < 0.5 ? a : b, other = used === a ? b : a;
      const good = expr(c, "-", used);
      const wrong = [expr(c, "+", a), expr(a, "-", b), expr(a, "+", c)];
      const options = shuffle(rng, [good, ...wrong]);
      return {
        prompt: "Zbrajanje provjeravamo oduzimanjem. Koji ra\u010Dun provjerava ovo zbrajanje?",
        visual: { type: "big", text: `${expr(a, "+", b)} = ${fmt(c)}` },
        body: { kind: "mc", options, correct: options.indexOf(good), layout: "wide" },
        solution: sol(`Od zbroja oduzmemo jedan pribrojnik i moramo dobiti drugi: ${good} = **${fmt(other)}**.`, void 0, true, "Provjera zbrajanja: zbroj \u2212 pribrojnik = drugi pribrojnik.")
      };
    }),
    gen("verdict", (rng) => {
      const [a, b] = subPair(rng), c = a - b;
      const right = rng() < 0.34;
      const shown = right ? c : until(() => c + pick(rng, [-1, 1]) * pick(rng, [10, 100, 1e3]), (w) => w > 0 && w !== c);
      const total = shown + b;
      const options = ["Ra\u010Dun je to\u010Dan.", "Ra\u010Dun nije to\u010Dan: razlika mora biti ve\u0107a.", "Ra\u010Dun nije to\u010Dan: razlika mora biti manja."];
      const correct = total === a ? 0 : total < a ? 1 : 2;
      const why = total === a ? `${fmt(shown)} + ${fmt(b)} = ${fmt(total)}, a to je umanjenik. Ra\u010Dun je **to\u010Dan**.` : `${fmt(shown)} + ${fmt(b)} = ${fmt(total)}, a umanjenik je ${fmt(a)}. Ra\u010Dun **nije to\u010Dan**: razlika mora biti ${total < a ? "ve\u0107a" : "manja"}. To\u010Dno je ${expr(a, "-", b)} = **${fmt(c)}**.`;
      return {
        prompt: "Je li oduzimanje to\u010Dno? Provjeri ga zbrajanjem.",
        visual: { type: "big", text: `${expr(a, "-", b)} = ${fmt(shown)}` },
        body: { kind: "mc", options, correct, layout: "wide" },
        solution: sol(why, void 0, true, "Ako razlika + umanjitelj nije umanjenik, negdje je pogre\u0161ka.")
      };
    })
  ],
  fixed: fixedGens([
    () => blankQ(
      [null, " + 3\xA0456 = 9\xA0000"],
      9e3 - 3456,
      MISSING,
      { kind: "add", a: 3456, b: 9e3 },
      `Nepoznati pribrojnik je zbroj \u2212 poznati pribrojnik: ${fmt(9e3)} \u2212 ${fmt(3456)} = **${fmt(9e3 - 3456)}**.
Provjera: ${fmt(9e3 - 3456)} + ${fmt(3456)} = ${fmt(9e3)}.`
    ),
    () => blankQ(
      [null, ` \u2212 ${fmt(2718)} = ${fmt(6282)}`],
      2718 + 6282,
      MISSING,
      { kind: "minuend", a: 2718, b: 6282 },
      `Umanjenik je razlika + umanjitelj: ${fmt(6282)} + ${fmt(2718)} = **${fmt(2718 + 6282)}**.
Provjera: ${fmt(2718 + 6282)} \u2212 ${fmt(2718)} = ${fmt(6282)}.`
    ),
    () => blankQ(
      [`${fmt(12e3)} \u2212 `, null, ` = ${fmt(4350)}`],
      12e3 - 4350,
      MISSING,
      { kind: "subtrahend", a: 12e3, b: 4350 },
      `Umanjitelj je umanjenik \u2212 razlika: ${fmt(12e3)} \u2212 ${fmt(4350)} = **${fmt(12e3 - 4350)}**.
Provjera: ${fmt(12e3)} \u2212 ${fmt(12e3 - 4350)} = ${fmt(4350)}.`
    )
  ])
};

// src/topics/jednakost.ts
var LETTERS = ["x", "y", "n", "m", "a", "b", "c"];
var letter = (rng) => pick(rng, LETTERS);
function equationQ(form, L, a, b, rhs, swap = false) {
  const x = form === "minuend" ? a + b : form === "subtrahend" ? a - b : b - a;
  const left = form === "add" ? `${L} + ${fmt(a)}` : form === "plusFirst" ? `${fmt(a)} + ${L}` : form === "minuend" ? `${L} \u2212 ${fmt(a)}` : `${fmt(a)} \u2212 ${L}`;
  const right = rhs ?? fmt(b);
  const text = swap ? `${right} = ${left}` : `${left} = ${right}`;
  const kind = form === "minuend" ? "minuend" : form === "subtrahend" ? "subtrahend" : "add";
  const how = form === "minuend" ? `Nepoznati umanjenik: ${fmt(b)} + ${fmt(a)} = **${fmt(x)}**.` : form === "subtrahend" ? `Nepoznati umanjitelj: ${fmt(a)} \u2212 ${fmt(b)} = **${fmt(x)}**.` : `Nepoznati pribrojnik: ${fmt(b)} \u2212 ${fmt(a)} = **${fmt(x)}**.`;
  const check2 = form === "minuend" ? `${fmt(x)} \u2212 ${fmt(a)}` : form === "subtrahend" ? `${fmt(a)} \u2212 ${fmt(x)}` : form === "add" ? `${fmt(x)} + ${fmt(a)}` : `${fmt(a)} + ${fmt(x)}`;
  return {
    n: x,
    prompt: `Slovo **${L}** zna\u010Di neki broj. Koliki je ${L}?`,
    visual: { type: "big", text },
    body: { kind: "blanks", parts: [`${L} = `, null], answers: [x] },
    rel: { kind, a, b },
    solution: sol(
      `${rhs ? `Desna strana: ${rhs} = ${fmt(b)}.
` : ""}${how}
Provjera: ${check2} = ${fmt(b)}.`,
      void 0,
      true,
      "Slovo je samo mjesto za broj. Kad ga zamijeni\u0161 brojem, jednakost mora biti to\u010Dna."
    )
  };
}
function rhsOf(rng, v) {
  if (rng() < 0.5) {
    const c = rnd(rng, 200, v - 200);
    return expr(c, "+", v - c);
  }
  const d = rnd(rng, 200, 9e3);
  return expr(v + d, "-", d);
}
function pickRoot(rng) {
  const L = letter(rng);
  const form = pick(rng, ["add", "minuend", "subtrahend"]);
  let a, b, x, r;
  if (form === "add") {
    [b, a] = subPair(rng);
    x = b - a;
    r = resultOptions(rng, "-", b, a, [a + b]);
  } else if (form === "minuend") {
    const [big, s] = subPair(rng);
    a = s;
    b = big - s;
    x = a + b;
    r = resultOptions(rng, "+", a, b, [Math.abs(a - b)]);
  } else {
    [a, x] = subPair(rng);
    b = a - x;
    r = resultOptions(rng, "-", a, b, [a + b]);
  }
  const q = equationQ(form, L, a, b);
  return {
    n: x,
    prompt: "Koji je od ovih brojeva rje\u0161enje jednakosti? Zamijeni slovo brojem i provjeri.",
    visual: q.visual,
    body: { kind: "mc", options: r.options, correct: r.correct },
    rel: q.rel,
    solution: q.solution
  };
}
var jed = {
  id: "jed",
  title: "Nepoznati broj u jednakosti",
  gens: [
    gen("xPlus", (rng) => {
      const [b, a] = subPair(rng);
      return equationQ("add", letter(rng), a, b);
    }),
    gen("plusX", (rng) => {
      const [b, a] = subPair(rng);
      return equationQ("plusFirst", letter(rng), a, b);
    }),
    gen("xMinus", (rng) => {
      const [big, a] = subPair(rng);
      return equationQ("minuend", letter(rng), a, big - a);
    }),
    gen("minusX", (rng) => {
      const [a, x] = subPair(rng);
      return equationQ("subtrahend", letter(rng), a, a - x);
    }),
    gen("bothSides", (rng) => {
      const [b, a] = until(() => subPair(rng), ([b0]) => b0 >= 2e3);
      const form = pick(rng, ["add", "minuend"]);
      if (form === "add") return equationQ("add", letter(rng), a, b, rhsOf(rng, b), rng() < 0.3);
      const v = until(() => rnd(rng, 1e3, 6e4), (w) => w % 10 !== 0 && w > 0);
      return equationQ("minuend", letter(rng), a, v, rhsOf(rng, v), rng() < 0.3);
    }),
    gen("pickRoot", pickRoot)
  ],
  fixed: fixedGens([
    () => equationQ("add", "x", 1250, 4e3),
    () => equationQ("subtrahend", "n", 7600, 2950),
    () => equationQ("minuend", "y", 3500, 6500)
  ])
};
function ineq(kind, a, b) {
  const plus = kind.startsWith("plus"), dir = kind.endsWith("Less") ? "<" : ">";
  const left = (x) => plus ? x + a : x - a;
  return {
    plus,
    dir,
    a,
    b,
    g: plus ? b - a : a + b,
    lo: plus ? 1 : a,
    left,
    holds: (x) => dir === "<" ? left(x) < b : left(x) > b,
    text: (L) => `${L} ${plus ? "+" : "\u2212"} ${fmt(a)} ${dir} ${fmt(b)}`
  };
}
function ineqParams(rng, kind) {
  if (kind.startsWith("plus")) {
    const b = rng() < 0.6 ? rnd(rng, 2, 99) * 1e3 : rnd(rng, 2e3, 99999);
    return [until(() => rnd(rng, 300, b - 300), (a) => a % 10 !== 0 || rng() < 0.3), b];
  }
  return [rnd(rng, 500, 6e4), rnd(rng, 300, 4e4)];
}
var IKINDS = ["plusLess", "plusMore", "minusMore", "minusLess"];
var boundaryCalc = (q) => q.plus ? expr(q.b, "-", q.a) : expr(q.a, "+", q.b);
var moreLess = (q) => q.dir === "<" ? "manji" : "ve\u0107i";
function pickIneq(rng, q, L) {
  const { holds, g, lo: lo2 } = q;
  const opts = until(() => {
    const ok = q.dir === "<" ? rnd(rng, Math.max(lo2, g - 4e3), g - 1) : rnd(rng, g + 1, g + 4e3);
    const wrongs = /* @__PURE__ */ new Set([g]);
    for (let i = 0; i < 40 && wrongs.size < 3; i++) wrongs.add(q.dir === "<" ? g + rnd(rng, 1, 4e3) : g - rnd(rng, 1, Math.min(4e3, g - lo2)));
    return { ok, all: shuffle(rng, [ok, ...wrongs]) };
  }, ({ ok, all }) => new Set(all).size === all.length && all.length === 4 && all.every((v) => v >= lo2 && v >= 1 && v <= 999999) && all.filter(holds).length === 1 && holds(ok));
  const rel = { kind: q.dir === "<" ? "max" : "min", a: q.a, b: q.g };
  return {
    n: opts.ok,
    prompt: "Za koji od ovih brojeva vrijedi nejednakost? Zamijeni slovo brojem.",
    visual: { type: "big", text: q.text(L) },
    body: { kind: "mc", options: opts.all.map(fmt), correct: opts.all.indexOf(opts.ok) },
    rel,
    solution: sol(
      `Granica je ${boundaryCalc(q)} = ${fmt(g)}: ${L} mora biti ${moreLess(q)} od ${fmt(g)}.
Od ponu\u0111enih brojeva to vrijedi samo za **${fmt(opts.ok)}**. Broj ${fmt(g)} nije rje\u0161enje.`,
      void 0,
      true,
      "Znak < ili > ne uklju\u010Duje granicu."
    )
  };
}
function extremeQ(q, L) {
  const min = q.dir === ">";
  const x = min ? q.g + 1 : q.g - 1;
  return {
    n: x,
    prompt: `Koji je **${min ? "najmanji" : "najve\u0107i"} prirodni broj** ${L} za koji vrijedi ova nejednakost?`,
    visual: { type: "big", text: q.text(L) },
    body: { kind: "blanks", parts: [`${L} = `, null], answers: [x] },
    rel: { kind: min ? "min" : "max", a: q.a, b: q.g },
    solution: sol(
      `Granica je ${boundaryCalc(q)} = ${fmt(q.g)}: ${L} mora biti ${moreLess(q)} od ${fmt(q.g)}.
${min ? "Najmanji" : "Najve\u0107i"} prirodni broj ${moreLess(q)} od ${fmt(q.g)} je **${fmt(x)}**.`,
      void 0,
      true,
      `Sam broj ${fmt(q.g)} nije rje\u0161enje: ${q.plus ? expr(q.g, "+", q.a) : expr(q.g, "-", q.a)} = ${fmt(q.left(q.g))}, a to nije ${min ? "ve\u0107e" : "manje"} od ${fmt(q.b)}.`
    )
  };
}
function exprOf(rng, v) {
  if (v >= 2e3 && rng() < 0.5) {
    const c = rnd(rng, 300, v - 300);
    return expr(c, "+", v - c);
  }
  const d = rnd(rng, 100, 9e3);
  return expr(v + d, "-", d);
}
function cmpExprQ(left, right) {
  const r = left.v < right.v ? "<" : left.v > right.v ? ">" : "=";
  const options = ["<", "=", ">"];
  const plain = (t) => /^[\d ]+$/.test(t);
  const shown = [left, right].filter((e) => !plain(e.text));
  const calc = shown.map((e) => `${e.text} = ${fmt(e.v)}`).join("\n");
  return {
    prompt: "Usporedi izraze.",
    visual: { type: "compare", left: left.text, right: right.text },
    body: { kind: "mc", options, correct: options.indexOf(r), layout: "cmp" },
    solution: sol(
      `Prvo izra\u010Dunaj ${shown.length === 2 ? "oba izraza" : "izraz"}:
${calc}
${fmt(left.v)} ${r} ${fmt(right.v)}, zato je ${left.text} **${r}** ${right.text}.`,
      void 0,
      true,
      "Prvo izra\u010Dunaj svaki izraz, pa tek onda usporedi."
    )
  };
}
var nej = {
  id: "nej",
  title: "Nejednakosti",
  gens: [
    gen("cmpExpr", (rng) => {
      const mode = rng();
      const v = rnd(rng, 3e3, 8e4);
      const near = pick(rng, [1, 10, 100, 1e3, rnd(rng, 2, 99)]);
      const w = mode < 0.3 ? v : mode < 0.8 ? v + pick(rng, [-1, 1]) * near : rnd(rng, 3e3, 8e4);
      const lt = exprOf(rng, v);
      const rt = rng() < 0.2 ? fmt(w) : exprOf(rng, w);
      return lt === rt ? cmpExprQ({ text: lt, v }, { text: fmt(w), v: w }) : cmpExprQ({ text: lt, v }, { text: rt, v: w });
    }),
    gen("pickIneq", (rng) => {
      const k = pick(rng, IKINDS);
      return pickIneq(rng, ineq(k, ...ineqParams(rng, k)), letter(rng));
    }),
    gen("smallest", (rng) => {
      const k = pick(rng, ["plusMore", "minusMore"]);
      return extremeQ(ineq(k, ...ineqParams(rng, k)), letter(rng));
    }),
    gen("largest", (rng) => {
      const k = pick(rng, ["plusLess", "minusLess"]);
      return extremeQ(ineq(k, ...ineqParams(rng, k)), letter(rng));
    }),
    gen("howMany", (rng) => {
      const L = letter(rng), m = rnd(rng, 3, 9);
      const a = rnd(rng, 2, 99) * 1e3 - rnd(rng, 1, m), b = a + m + 1;
      const list = Array.from({ length: m }, (_, i) => fmt(a + 1 + i)).join(", ");
      return {
        n: m,
        prompt: `Koliko ima prirodnih brojeva ${L} za koje vrijedi ova nejednakost?`,
        visual: { type: "big", text: `${fmt(a)} < ${L} < ${fmt(b)}` },
        body: one(m),
        solution: sol(`To su brojevi ${list}.
Ukupno ih je **${m}**.`, void 0, true, `Ni ${fmt(a)} ni ${fmt(b)} nisu me\u0111u njima: znak < ne uklju\u010Duje granicu.`)
      };
    })
  ],
  fixed: fixedGens([
    () => cmpExprQ({ text: expr(3999, "+", 1), v: 4e3 }, { text: expr(4001, "-", 2), v: 3999 }),
    () => extremeQ(ineq("plusMore", 4500, 1e4), "x"),
    () => extremeQ(ineq("plusLess", 3800, 9e3), "x")
  ])
};

// src/topics/podatci.ts
var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var THEMES = [
  {
    title: "Posjetitelji muzeja",
    head: ["Mjesec", "Broj posjetitelja"],
    bothWord: "zajedno",
    items: [["rujan", "u rujnu"], ["listopad", "u listopadu"], ["studeni", "u studenome"], ["prosinac", "u prosincu"], ["sije\u010Danj", "u sije\u010Dnju"]],
    read: (f) => `Koliko je posjetitelja bilo **${f}**?`,
    most: (w) => `U kojem je mjesecu bilo **${w}** posjetitelja?`,
    diff: (a, b) => `Koliko je **vi\u0161e** posjetitelja bilo ${a} nego ${b}?`,
    both: (a, b) => `Koliko je posjetitelja bilo ${a} i ${b} **zajedno**?`,
    more: (a, b) => `${cap(a)} je bilo vi\u0161e posjetitelja nego ${b}.`
  },
  {
    title: "Posu\u0111ene knjige",
    head: ["Mjesec", "Broj knjiga"],
    bothWord: "zajedno",
    items: [["o\u017Eujak", "u o\u017Eujku"], ["travanj", "u travnju"], ["svibanj", "u svibnju"], ["lipanj", "u lipnju"], ["srpanj", "u srpnju"]],
    read: (f) => `Koliko je knjiga posu\u0111eno **${f}**?`,
    most: (w) => `U kojem je mjesecu posu\u0111eno **${w}** knjiga?`,
    diff: (a, b) => `Koliko je **vi\u0161e** knjiga posu\u0111eno ${a} nego ${b}?`,
    both: (a, b) => `Koliko je knjiga posu\u0111eno ${a} i ${b} **zajedno**?`,
    more: (a, b) => `${cap(a)} je posu\u0111eno vi\u0161e knjiga nego ${b}.`
  },
  {
    title: "Omiljeni sport u\u010Denika",
    head: ["Sport", "Broj u\u010Denika"],
    bothWord: "ukupno",
    items: [["nogomet", "nogomet"], ["ko\u0161arka", "ko\u0161arku"], ["rukomet", "rukomet"], ["plivanje", "plivanje"], ["atletika", "atletiku"]],
    read: (f) => `Koliko je u\u010Denika odabralo **${f}**?`,
    most: (w) => `Koji je sport odabralo **${w}** u\u010Denika?`,
    diff: (a, b) => `Koliko je **vi\u0161e** u\u010Denika odabralo ${a} nego ${b}?`,
    both: (a, b) => `Svaki je u\u010Denik odabrao jedan sport. Koliko je u\u010Denika **ukupno** odabralo ${a} ili ${b}?`,
    more: (a, b) => `Vi\u0161e je u\u010Denika odabralo ${a} nego ${b}.`
  },
  {
    title: "Posa\u0111ena stabla",
    head: ["Vrsta", "Broj stabala"],
    bothWord: "zajedno",
    items: [["hrast", "hrastova"], ["bor", "borova"], ["lipa", "lipa"], ["javor", "javora"], ["kesten", "kestena"]],
    read: (f) => `Koliko je **${f}** posa\u0111eno?`,
    most: (w) => `Koje je vrste posa\u0111eno **${w}** stabala?`,
    diff: (a, b) => `Koliko je **vi\u0161e** posa\u0111eno ${a} nego ${b}?`,
    both: (a, b) => `Koliko je ${a} i ${b} posa\u0111eno **zajedno**?`,
    more: (a, b) => `Posa\u0111eno je vi\u0161e ${a} nego ${b}.`
  },
  {
    title: "Prodano vo\u0107e",
    head: ["Vo\u0107e", "Kilogrami"],
    bothWord: "zajedno",
    items: [["jabuke", "jabuka"], ["kru\u0161ke", "kru\u0161aka"], ["naran\u010De", "naran\u010Di"], ["banane", "banana"], ["\u0161ljive", "\u0161ljiva"]],
    read: (f) => `Koliko je kilograma **${f}** prodano?`,
    most: (w) => `Kojeg je vo\u0107a prodano **${w}** kilograma?`,
    diff: (a, b) => `Koliko je **vi\u0161e** kilograma prodano ${a} nego ${b}?`,
    both: (a, b) => `Koliko je kilograma ${a} i ${b} prodano **zajedno**?`,
    more: (a, b) => `Prodano je vi\u0161e kilograma ${a} nego ${b}.`
  }
];
function data(rng, n, values) {
  const theme = pick(rng, THEMES);
  const from = rnd(rng, 0, theme.items.length - n);
  return { theme, rows: theme.items.slice(from, from + n).map(([label, form], i) => ({ label, form, value: values[i] })) };
}
function spread(rng, n, lo2, hi2) {
  const out = [];
  while (out.length < n) {
    const v = rnd(rng, lo2, hi2);
    if (out.every((x) => Math.abs(x - v) >= 5)) out.push(v);
  }
  return out;
}
var tableData = (rng, n = 4) => data(rng, n, spread(rng, n, 24, 480));
var table = ({ theme, rows }, hide = -1) => ({
  type: "dataTable",
  title: theme.title,
  head: theme.head,
  rows: rows.map((r, i) => ({ label: r.label, value: i === hide ? null : r.value }))
});
function chart(rng, half = false) {
  const step = pick(rng, half ? [2, 10, 20, 100] : [2, 5, 10, 20, 50, 100]);
  const ks = shuffle(rng, [1, 2, 3, 4, 5, 6]).slice(0, 4);
  const halfAt = half ? rnd(rng, 0, 3) : -1;
  if (half) ks[halfAt] -= 0.5;
  const d = data(rng, 4, ks.map((k) => k * step));
  return { d, halfAt, v: { type: "bars", title: d.theme.title, step, steps: 6, bars: d.rows.map((r) => ({ label: r.label, value: r.value })) } };
}
var pair = (rng, rows) => {
  const [a, b] = shuffle(rng, rows);
  return a.value > b.value ? [a, b] : [b, a];
};
var fact = (r) => `${r.label} ${fmt(r.value)}`;
function calcQ(prompt, visual, c) {
  const v = calcValue(c);
  return { n: v, prompt, visual, body: one(v), calc: c, solution: sol(`${calcText(c)} = **${fmt(v)}**. ${c.answer}`) };
}
function diffQ(rng, { theme, rows }, visual) {
  const [a, b] = pair(rng, rows);
  return calcQ(theme.diff(a.form, b.form), visual, {
    nums: [a.value, b.value],
    ops: ["-"],
    keyword: "vi\u0161e nego",
    facts: [fact(a), fact(b)],
    asks: "za koliko je prvi broj ve\u0107i",
    answer: `Razlika je ${fmt(a.value - b.value)}.`
  });
}
function sentenceQ(rng, { theme, rows }, visual) {
  const pairs = shuffle(rng, rows.flatMap((r, i) => rows.slice(i + 1).map((s) => r.value > s.value ? [r, s] : [s, r]))).slice(0, 3);
  const [hi2, lo2] = pairs[0];
  const good = theme.more(hi2.form, lo2.form);
  const options = shuffle(rng, [good, ...pairs.slice(1).map(([x, y]) => theme.more(y.form, x.form))]);
  return {
    prompt: "Koja je re\u010Denica **to\u010Dna**?",
    visual,
    body: { kind: "mc", options, correct: options.indexOf(good), layout: "wide" },
    solution: sol(`${good}
${fmt(hi2.value)} **>** ${fmt(lo2.value)}`, void 0, true, "Za svaku re\u010Denicu prona\u0111i oba broja, pa ih usporedi.")
  };
}
function rankQ(rng, { rows }, visual) {
  const sorted = rows.slice().sort((x, y) => y.value - x.value);
  return {
    prompt: "Poredaj podatke od **najve\u0107eg do najmanjeg** broja.",
    visual,
    body: { kind: "tiles", tiles: shuffle(rng, rows.map((r) => r.label)), answer: sorted.map((r) => r.label), sep: " \u2192 " },
    solution: sol(sorted.map((r) => `${r.label} (${fmt(r.value)})`).join(" \u2192 "))
  };
}
var tab = {
  id: "tab",
  title: "Tablice",
  fixed: [],
  gens: [
    gen("read", (rng) => {
      const d = tableData(rng), look = rnd(rng, 0, 3), r = d.rows[look];
      return { n: r.value, look, prompt: d.theme.read(r.form), visual: table(d), body: one(r.value), solution: sol(`U retku \u201E${r.label}\u201D pi\u0161e **${fmt(r.value)}**.`) };
    }),
    gen("extreme", (rng) => {
      const d = tableData(rng), most = rng() < 0.5;
      const r = d.rows.reduce((x, y) => (most ? y.value > x.value : y.value < x.value) ? y : x);
      const options = d.rows.map((x) => x.label);
      return {
        prompt: d.theme.most(most ? "najvi\u0161e" : "najmanje"),
        visual: table(d),
        body: { kind: "mc", options, correct: options.indexOf(r.label) },
        solution: sol(`${most ? "Najve\u0107i" : "Najmanji"} broj u tablici je ${fmt(r.value)}, a stoji u retku **${r.label}**.`)
      };
    }),
    gen("diff", (rng) => {
      const d = tableData(rng);
      return diffQ(rng, d, table(d));
    }),
    gen("both", (rng) => {
      const d = tableData(rng), [a, b] = shuffle(rng, d.rows), v = a.value + b.value;
      return calcQ(d.theme.both(a.form, b.form), table(d), {
        nums: [a.value, b.value],
        ops: ["+"],
        keyword: d.theme.bothWord,
        facts: [fact(a), fact(b)],
        asks: "koliko je to zajedno",
        answer: `Zajedno je to ${fmt(v)}.`
      });
    }),
    gen("missing", (rng) => {
      const d = tableData(rng, 3), hide = rnd(rng, 0, 2), total = d.rows.reduce((s, r) => s + r.value, 0);
      const known = d.rows.filter((_, i) => i !== hide), x = d.rows[hide];
      return calcQ(`Zbroj svih brojeva u tablici je **${fmt(total)}**. Koji broj nedostaje?`, table(d, hide), {
        nums: [total, ...known.map((r) => r.value)],
        ops: ["-", "-"],
        keyword: "zbroj svih brojeva",
        facts: [`zbroj je ${fmt(total)}`, ...known.map(fact)],
        asks: `broj u retku \u201E${x.label}\u201D`,
        answer: `U retku \u201E${x.label}\u201D nedostaje ${fmt(x.value)}.`
      });
    }),
    gen("rank", (rng) => {
      const d = tableData(rng);
      return rankQ(rng, d, table(d));
    }),
    gen("sentence", (rng) => {
      const d = tableData(rng);
      return sentenceQ(rng, d, table(d));
    })
  ]
};
var TOP_TIP = "Od vrha stupca pogledaj ravno ulijevo, do brojeva na osi.";
var gra = {
  id: "gra",
  title: "Stup\u010Dasti grafikoni",
  fixed: [],
  gens: [
    gen("read", (rng) => {
      const { d, v } = chart(rng), look = rnd(rng, 0, 3), r = d.rows[look], k = r.value / v.step;
      return {
        n: r.value,
        look,
        prompt: d.theme.read(r.form),
        visual: v,
        body: one(r.value),
        solution: sol(`Jedan razmak vrijedi ${fmt(v.step)}. Stupac \u201E${r.label}\u201D visok je ${k}\xA0${k === 1 ? "razmak" : "razmaka"}, pa je to ${k} \xB7 ${fmt(v.step)} = **${fmt(r.value)}**.`, void 0, true, TOP_TIP)
      };
    }),
    gen("readHalf", (rng) => {
      const { d, v, halfAt } = chart(rng, true), r = d.rows[halfAt], lo2 = r.value - v.step / 2;
      return {
        n: r.value,
        look: halfAt,
        prompt: d.theme.read(r.form),
        visual: v,
        body: one(r.value),
        solution: sol(`Stupac \u201E${r.label}\u201D zavr\u0161ava na pola puta izme\u0111u ${fmt(lo2)} i ${fmt(lo2 + v.step)}. To je **${fmt(r.value)}**.`, void 0, true, TOP_TIP)
      };
    }),
    gen("scale", (rng) => {
      const { v } = chart(rng);
      return {
        n: v.step,
        prompt: "Koliko vrijedi **jedan razmak** izme\u0111u dviju susjednih crta?",
        visual: v,
        body: one(v.step),
        solution: sol(`Od 0 do ${fmt(2 * v.step)} su 2 razmaka, pa jedan vrijedi ${fmt(2 * v.step)} : 2 = **${fmt(v.step)}**.`)
      };
    }),
    gen("diff", (rng) => {
      const { d, v } = chart(rng);
      return diffQ(rng, d, v);
    }),
    gen("rank", (rng) => {
      const { d, v } = chart(rng);
      return rankQ(rng, d, v);
    }),
    gen("sentence", (rng) => {
      const { d, v } = chart(rng);
      return sentenceQ(rng, d, v);
    })
  ]
};

// src/topics/vjerojatnost.ts
var BALLS = {
  crvena: { acc: "crvenu", few: "crvene", many: "crvenih" },
  plava: { acc: "plavu", few: "plave", many: "plavih" },
  zelena: { acc: "zelenu", few: "zelene", many: "zelenih" },
  \u017Euta: { acc: "\u017Eutu", few: "\u017Eute", many: "\u017Eutih" }
};
var COLORS = Object.keys(BALLS);
var ballText = (c, n) => `${n} ${n === 1 ? c : n >= 2 && n <= 4 ? BALLS[c].few : BALLS[c].many}`;
var bag = (balls) => ({ type: "bag", balls: balls.map(([color, count]) => ({ color, count })) });
var inBag = (balls) => `U vre\u0107ici: ${balls.map(([c, n]) => ballText(c, n)).join(", ")}.`;
var cap2 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var CERTAIN = ["Sigurno", "Mogu\u0107e, ali nije sigurno", "Nemogu\u0107e"];
var CERTAIN_TIP = "**Sigurno** = mora se dogoditi. **Nemogu\u0107e** = ne mo\u017Ee se dogoditi. Sve izme\u0111u je mogu\u0107e, ali nije sigurno.";
var classQ = (prompt, visual, cls, why) => ({
  prompt,
  visual,
  body: { kind: "mc", options: [...CERTAIN], correct: cls, layout: "wide" },
  solution: sol(`${why} **${CERTAIN[cls]}.**`, void 0, true, CERTAIN_TIP)
});
var DIE = [
  ["broj manji od 7", (n) => n < 7],
  ["broj ve\u0107i od 0", (n) => n > 0],
  ["jednoznamenkasti broj", (n) => n < 10],
  ["broj ve\u0107i od 6", (n) => n > 6],
  ["broj 7", (n) => n === 7],
  ["broj 0", (n) => n === 0],
  ["dvoznamenkasti broj", (n) => n > 9],
  ["paran broj", (n) => n % 2 === 0],
  ["neparan broj", (n) => n % 2 === 1],
  ["broj 6", (n) => n === 6],
  ["broj 1", (n) => n === 1],
  ["broj ve\u0107i od 4", (n) => n > 4],
  ["broj manji od 3", (n) => n < 3],
  ["broj ve\u0107i od 1", (n) => n > 1],
  ["broj manji od 5", (n) => n < 5]
];
var faces = (test) => [1, 2, 3, 4, 5, 6].filter(test);
var dieClass = (test) => {
  const k = faces(test).length;
  return k === 6 ? 0 : k === 0 ? 2 : 1;
};
var THROW = "Baca\u0161 igra\u0107u kocku s brojevima od 1 do 6.";
var will = (e) => `Past \u0107e ${e}.`;
var dieWhy = (test) => {
  const f = faces(test);
  return f.length === 6 ? "To vrijedi za svaki broj na kocki." : f.length === 0 ? "Takvog broja na kocki nema." : `To ${f.length === 1 ? "je samo" : "su"} ${f.join(", ")}. Mo\u017Ee pasti i neki drugi broj.`;
};
var LIFE = [
  ["Dan nakon ponedjeljka bit \u0107e utorak.", 0, "Dani u tjednu uvijek idu istim redom."],
  ["Mjesec nakon sije\u010Dnja bit \u0107e velja\u010Da.", 0, "Mjeseci u godini uvijek idu istim redom."],
  ["Sljede\u0107a \u0107e godina imati 12 mjeseci.", 0, "Svaka godina ima 12 mjeseci."],
  ["Sljede\u0107i \u0107e tjedan imati 7 dana.", 0, "Svaki tjedan ima 7 dana."],
  ["Sutra \u0107e padati ki\u0161a.", 1, "Ki\u0161a mo\u017Ee padati, a mo\u017Ee biti i suho."],
  ["Na sljede\u0107oj utakmici past \u0107e gol.", 1, "Utakmica mo\u017Ee zavr\u0161iti i bez golova."],
  ["Bacit \u0107u nov\u010Di\u0107 i past \u0107e glava.", 1, "Mo\u017Ee pasti glava, a mo\u017Ee i pismo."],
  ["Autobus \u0107e sutra zakasniti.", 1, "Autobus mo\u017Ee zakasniti, a mo\u017Ee do\u0107i i na vrijeme."],
  ["Sljede\u0107a \u0107e velja\u010Da imati 31 dan.", 2, "Velja\u010Da ima 28 ili 29 dana."],
  ["Dan nakon petka bit \u0107e \u010Detvrtak.", 2, "Nakon petka uvijek dolazi subota."],
  ["Sljede\u0107i \u0107e tjedan imati dvije subote.", 2, "Svaki dan dolazi u tjednu jednom."],
  ["Sutra \u0107e dan trajati 30 sati.", 2, "Dan ima 24 sata."]
];
function differentBag(rng, k) {
  const counts = shuffle(rng, [1, 2, 3, 4, 5, 6]).slice(0, k);
  return shuffle(rng, COLORS).slice(0, k).map((c, i) => [c, counts[i]]);
}
var DRAW = "Izvla\u010Di\u0161 jednu kuglicu bez gledanja.";
var vje = {
  id: "vje",
  title: "Sigurno, mogu\u0107e, nemogu\u0107e",
  fixed: [],
  gens: [
    gen("bag", (rng) => {
      const cls = rnd(rng, 0, 2);
      const two2 = rng() < 0.5;
      const [a, b, c, d] = shuffle(rng, COLORS);
      const named = two2 ? [a, b] : [a];
      const inside = cls === 0 ? named : cls === 2 ? two2 ? [c, d] : [b, c] : two2 ? [a, c] : [a, b];
      const balls = shuffle(rng, inside).map((x) => [x, rnd(rng, 1, 6)]);
      const event = named.map((x) => BALLS[x].acc).join(" ili ");
      const why = cls === 0 ? "Drugih boja u vre\u0107ici nema." : cls === 2 ? "Takve kuglice u vre\u0107ici nema." : "Takva kuglica je u vre\u0107ici, ali ima i drugih.";
      return classQ(`${DRAW} Izvu\u0107i \u0107e\u0161 **${event}** kuglicu. Kakav je to doga\u0111aj?`, bag(balls), cls, `${inBag(balls)} ${why}`);
    }),
    gen("die", (rng) => {
      const cls = rnd(rng, 0, 2);
      const [event, test] = pick(rng, DIE.filter((e) => dieClass(e[1]) === cls));
      return classQ(`${THROW} Kakav je ovo doga\u0111aj?`, { type: "big", text: will(event), words: true }, dieClass(test), dieWhy(test));
    }),
    gen("life", (rng) => {
      const cls = rnd(rng, 0, 2);
      const [event, c, why] = pick(rng, LIFE.filter((e) => e[1] === cls));
      return classQ("Kakav je ovo doga\u0111aj?", { type: "big", text: event, words: true }, c, why);
    }),
    gen("pickEvent", (rng) => {
      const cls = rng() < 0.5 ? 0 : 2;
      const [event, test] = pick(rng, DIE.filter((e) => dieClass(e[1]) === cls));
      const rest = shuffle(rng, DIE.filter((e) => dieClass(e[1]) !== cls)).slice(0, 3);
      const options = shuffle(rng, [will(event), ...rest.map((e) => will(e[0]))]);
      return {
        prompt: `${THROW} Koji je doga\u0111aj **${cls === 0 ? "siguran" : "nemogu\u0107"}**?`,
        body: { kind: "mc", options, correct: options.indexOf(will(event)), layout: "wide" },
        solution: sol(`**${will(event)}** ${dieWhy(test)}`, void 0, true, CERTAIN_TIP)
      };
    })
  ]
};
var COUNT_TIP = "\u010Cega ima vi\u0161e, to je vjerojatnije. \u010Cega ima jednako, jednako je vjerojatno.";
function extremeBag(rng, most) {
  const balls = differentBag(rng, 3);
  const [color] = balls.reduce((x, y) => (most ? y[1] > x[1] : y[1] < x[1]) ? y : x);
  const options = balls.map(([c]) => cap2(BALLS[c].acc));
  return {
    prompt: `${DRAW} Koju \u0107e\u0161 boju **${most ? "najvjerojatnije" : "najmanje vjerojatno"}** izvu\u0107i?`,
    visual: bag(balls),
    body: { kind: "mc", options, correct: options.indexOf(cap2(BALLS[color].acc)) },
    solution: sol(`${inBag(balls)} ${most ? "Najvi\u0161e" : "Najmanje"} je **${BALLS[color].many}**.`, void 0, true, COUNT_TIP)
  };
}
var vrj = {
  id: "vrj",
  title: "\u0160to je vjerojatnije?",
  fixed: [],
  gens: [
    gen("mostLikely", (rng) => extremeBag(rng, true)),
    gen("leastLikely", (rng) => extremeBag(rng, false)),
    gen("compareBag", (rng) => {
      const [a, b, c] = shuffle(rng, COLORS), na = rnd(rng, 1, 6);
      let nb = na;
      if (rng() >= 0.34) while (nb === na) nb = rnd(rng, 1, 6);
      const balls = [[a, na], [b, nb], [c, rnd(rng, 1, 4)]];
      const options = [cap2(BALLS[a].acc), cap2(BALLS[b].acc), "Jednako je vjerojatno"];
      const correct = na > nb ? 0 : na < nb ? 1 : 2;
      return {
        prompt: `${DRAW} \u0160to je vjerojatnije: izvu\u0107i **${BALLS[a].acc}** ili **${BALLS[b].acc}**?`,
        visual: bag(shuffle(rng, balls)),
        body: { kind: "mc", options, correct, layout: "wide" },
        solution: sol(`U vre\u0107ici: ${ballText(a, na)}, ${ballText(b, nb)}. ${correct === 2 ? "**Jednako je vjerojatno**" : `Vjerojatnije je izvu\u0107i **${BALLS[correct ? b : a].acc}**`}.`, void 0, true, COUNT_TIP)
      };
    }),
    gen("compareDie", (rng) => {
      const open = shuffle(rng, DIE.filter((e) => dieClass(e[1]) === 1));
      const a = open[0];
      const same = open.slice(1).filter((e) => faces(e[1]).length === faces(a[1]).length);
      const other = open.slice(1).filter((e) => faces(e[1]).length !== faces(a[1]).length);
      const b = same.length && rng() < 0.34 ? same[0] : other[0];
      const fa = faces(a[1]), fb = faces(b[1]);
      const line = (e, f) => `${cap2(e)}: ${f.join(", ")} (${f.length} od 6).`;
      const correct = fa.length > fb.length ? 0 : fa.length < fb.length ? 1 : 2;
      const options = [will(a[0]), will(b[0]), "Jednako je vjerojatno."];
      return {
        prompt: `${THROW} \u0160to je **vjerojatnije**?`,
        body: { kind: "mc", options, correct, layout: "wide" },
        solution: sol(`${line(a[0], fa)}
${line(b[0], fb)}
**${options[correct]}**`, void 0, true, "Prebroji koliko brojeva na kocki odgovara svakom doga\u0111aju.")
      };
    }),
    gen("addBalls", (rng) => {
      const [a, b] = shuffle(rng, COLORS), x = rnd(rng, 1, 6), nb = rnd(rng, 1, 3), na = nb + x;
      const balls = shuffle(rng, [[a, na], [b, nb]]);
      return {
        n: x,
        prompt: `Koliko **${BALLS[b].many}** kuglica treba dodati da bude **jednako vjerojatno** izvu\u0107i ${BALLS[a].acc} i ${BALLS[b].acc}?`,
        visual: bag(balls),
        body: one(x),
        solution: sol(`${inBag(balls)} Treba ih biti jednako mnogo: ${na} \u2212 ${nb} = **${x}**.`, void 0, true, COUNT_TIP)
      };
    })
  ]
};

// src/geo.ts
var kindOf = (deg) => deg === 90 ? "pravi" : deg < 90 ? "\u0161iljasti" : "tupi";
var KIND_WHY = {
  \u0161iljasti: "manji je od pravog kuta",
  pravi: "jednak je uglu lista papira",
  tupi: "ve\u0107i je od pravog kuta"
};
var UPPER = ["A", "B", "C"];
var LOWER = ["a", "b", "c"];
var ends = (i) => [0, 1, 2].filter((j) => j !== i).map((j) => UPPER[j]).join(" i ");
function circlePlace(p) {
  const d = Math.hypot(p.x, p.y);
  return Math.abs(d - 1) < 0.01 ? "on" : d < 1 ? "in" : "out";
}
var PLACE_TEXT = { in: "unutar kru\u017Enice", on: "na kru\u017Enici", out: "izvan kru\u017Enice" };
var inAngle = (deg, rot, p) => {
  const at = (Math.atan2(p.y, p.x) * 180 / Math.PI - rot + 720) % 360;
  return at <= deg;
};
function geoText(v) {
  if (v.type === "angles") {
    const one3 = v.angles.length === 1;
    return [
      ...v.angles.map((a, i) => `${one3 ? "Kut" : `Kut ${i + 1}`}, otvor ${a.deg} stupnjeva`),
      ...v.names ? ["vrh je ozna\u010Den slovom V, a krakovi slovima a i b"] : [],
      ...(v.points ?? []).map((p) => `to\u010Dka ${p.label} je ${inAngle(v.angles[0].deg, v.angles[0].rot, p) ? "izme\u0111u krakova" : "izvan krakova"}`)
    ].join("; ");
  }
  if (v.type === "circle") return [
    v.fill ? "Zaobljena crta, obojena i iznutra" : "Zaobljena crta, iznutra prazna",
    ...v.center ? ["sredi\u0161te je ozna\u010Deno slovom S"] : [],
    ...v.spoke ? ["nacrtana je du\u017Eina od S do T"] : [],
    ...v.radius ? [`mre\u017Ea kvadrati\u0107a sa stranicom 1 cm, od sredi\u0161ta do kru\u017Enice ${v.radius} kvadrati\u0107a`] : [],
    ...(v.points ?? []).map((p) => `to\u010Dka ${p.label} je ${PLACE_TEXT[circlePlace(p)]}`)
  ].join("; ");
  const part = v.mark && { vertex: `to\u010Dka ${UPPER[v.mark.i]}`, side: `crta izme\u0111u ${ends(v.mark.i)}`, angle: `prostor izme\u0111u dviju crta kod ${UPPER[v.mark.i]}` }[v.mark.part];
  return [
    "Trokut ABC",
    ...v.sides ? v.sides.map((s, i) => s === LOWER[i] ? `${s} je izme\u0111u ${ends(i)}` : `izme\u0111u ${ends(i)}: ${s}`) : [],
    ...!v.sides && !v.mark ? v.pts.map((_, i) => `kod ${UPPER[i]} ${Math.round(angleAt(v.pts, i))} stupnjeva`) : [],
    ...part ? [`istaknuto: ${part}`] : []
  ].join("; ");
}
function angleAt(pts, i) {
  const [p, q, r] = [pts[i], pts[(i + 1) % 3], pts[(i + 2) % 3]];
  const u = [q[0] - p[0], q[1] - p[1]], w = [r[0] - p[0], r[1] - p[1]];
  return Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(w[0], w[1]))) * 180 / Math.PI;
}
function geoMistake(q, r) {
  const b = q.body, v = q.visual, name = q.skill.split(":")[1];
  const out = (id, title, text) => ({ id, title, text, marks: [] });
  if (b.kind === "blanks" && r.kind === "blanks") {
    const k = parseNum(r.values[0] ?? ""), n = b.answers[0];
    if (k === null || k === n) return null;
    if (q.topic === "kru" && name === "radiusGrid" && k === 2 * n) return out(
      "acrossCircle",
      "Izmjeren je cijeli krug.",
      `${k}\xA0cm je s jednog kraja kruga na drugi. Polumjer ide samo od **sredi\u0161ta** do kru\u017Enice: **${n}\xA0cm**.`
    );
    if (q.topic === "ops" && q.calc) {
      const [x, y, z] = q.calc.nums;
      if (q.calc.ops[0] === "+" && [x + y, x + z, y + z].includes(k)) return out(
        "missingSide",
        "Jedna stranica nedostaje.",
        `Tvoj odgovor ${k} zbroj je samo dviju stranica. Opseg je zbroj **svih triju**: ${x} + ${y} + ${z} = **${n}**.`
      );
      if (q.calc.ops[0] === "-" && [x - y, x - z].includes(k)) return out(
        "missingSide",
        "Oduzeta je samo jedna stranica.",
        `Od opsega treba oduzeti **obje** poznate stranice: ${x} \u2212 ${y} \u2212 ${z} = **${n}**.`
      );
    }
    return null;
  }
  if (b.kind !== "mc" || r.kind !== "mc" || r.choice === null || r.choice === b.correct || !v) return null;
  if (v.type === "angles" && name === "kind") {
    const kind = kindOf(v.angles[0].deg);
    return out("angleKind", "Usporedi s pravim kutom.", `Prisloni ugao papira uz kut. Ovaj kut ${KIND_WHY[kind]}, pa je **${kind}**.`);
  }
  if (v.type === "angles" && name === "pick") {
    const kind = kindOf(v.angles[r.choice].deg), want = kindOf(v.angles[b.correct].deg);
    return out("angleKind", `Kut ${r.choice + 1} je ${kind}.`, `Kut ${r.choice + 1} ${KIND_WHY[kind]}. Tra\u017Ei se ${want}, a to je kut **${b.correct + 1}**.`);
  }
  if (v.type === "angles" && name === "inside") return out(
    "pointPlace",
    `To\u010Dka ${b.options[r.choice]} je izvan kuta.`,
    `Kut je prostor **izme\u0111u krakova**. Izme\u0111u krakova je to\u010Dka **${b.options[b.correct]}**.`
  );
  if (v.type === "circle" && name === "pointOn") {
    const p = circlePlace(v.points[r.choice]);
    return out("pointPlace", `To\u010Dka ${b.options[r.choice]} nije na kru\u017Enici.`, `Ona je ${PLACE_TEXT[p]}. Na samoj crti je to\u010Dka **${b.options[b.correct]}**.`);
  }
  if (v.type === "circle" && name === "discOrLine") return out(
    "discLine",
    "Krug ili kru\u017Enica?",
    v.fill ? "Obojeno je i sve unutar crte, pa je to **krug**. Kru\u017Enica je samo crta." : "Nacrtana je samo crta, pa je to **kru\u017Enica**. Krug ima i sve unutar nje."
  );
  if (v.type === "triangle" && (name === "opposite" || name === "joins")) {
    const i = r.choice, c = b.correct;
    return out("triangleSide", `Stranica ${LOWER[i]} spaja ${ends(i)}.`, name === "opposite" ? `Zato dodiruje vrh ${UPPER[c]}. Nasuprot vrhu ${UPPER[c]} je stranica koja ga **ne dodiruje**: **${LOWER[c]}**.` : `Vrhove ${ends(c)} spaja stranica **${LOWER[c]}**.`);
  }
  return null;
}
function geoSteps(q) {
  const v = q.visual, name = q.skill.split(":")[1], b = q.body;
  if (v?.type === "angles" && (name === "kind" || name === "pick" || name === "order")) return [
    { title: "Sjeti se pravog kuta.", text: "Pravi kut je kao ugao lista papira. Ozna\u010Dava se **lukom i to\u010Dkom**.", visual: { type: "angles", angles: [{ deg: 90, rot: 0, legs: [90, 90], right: true }] } },
    { title: "Usporedi.", text: q.solution.text, visual: v }
  ];
  if (v?.type === "circle" && v.radius) return [{ title: "Kreni od sredi\u0161ta.", text: q.solution.text, visual: { ...v, spoke: true, points: [{ label: "T", x: 1, y: 0 }] } }];
  if (v?.type === "circle" || v?.type === "angles") return [{ title: "Pogledaj sliku.", text: q.solution.text, visual: v }];
  if (v?.type === "triangle" && !q.calc) {
    const part = name === "opposite" || name === "joins" ? "side" : name === "oppositeVertex" ? "vertex" : name === "angleAt" ? "angle" : null;
    return [{
      title: "Pogledaj sliku.",
      text: q.solution.text,
      visual: part && b.kind === "mc" ? { ...v, ...part === "angle" ? {} : { sides: [...LOWER] }, mark: { part, i: b.correct } } : v
    }];
  }
  return null;
}

// src/topics/geometrija.ts
var round = (x) => Math.round(x * 100) / 100;
var polar = (deg, r) => ({ x: round(r * Math.cos(deg * Math.PI / 180)), y: round(r * Math.sin(deg * Math.PI / 180)) });
var cap3 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var mc = (options, good, wide = false) => ({ kind: "mc", options, correct: options.indexOf(good), ...wide ? { layout: "wide" } : {} });
var withUnit = (answer, unit) => ({ kind: "blanks", parts: [null, `\xA0${unit}`], answers: [answer] });
var verdict = (rng, list) => {
  const ok = rng() < 0.5, [text, , why] = pick(rng, list.filter((x) => x[1] === ok));
  return {
    prompt: "Je li ova re\u010Denica to\u010Dna?",
    visual: { type: "big", text, words: true },
    body: { kind: "mc", options: ["To\u010Dno", "Neto\u010Dno"], correct: ok ? 0 : 1 },
    solution: sol(`**${ok ? "To\u010Dno" : "Neto\u010Dno"}.** ${why}`)
  };
};
var KINDS = ["\u0161iljasti", "pravi", "tupi"];
var degOf = (rng, k) => k === "pravi" ? 90 : k === "\u0161iljasti" ? rnd(rng, 5, 14) * 5 : rnd(rng, 22, 31) * 5;
var angle = (rng, deg) => ({ deg, rot: rnd(rng, 0, 23) * 15, legs: [rnd(rng, 60, 100), rnd(rng, 60, 100)] });
var LEGS_TIP = "Duljina krakova nije va\u017Ena. Gleda se samo koliko su krakovi razmaknuti.";
var kut = {
  id: "kut",
  title: "Kutovi",
  fixed: [],
  gens: [
    gen("kind", (rng) => {
      const k = pick(rng, KINDS), a = angle(rng, degOf(rng, k));
      return { prompt: "Koja je ovo vrsta kuta?", visual: { type: "angles", angles: [a] }, body: mc(KINDS.map((x) => `${cap3(x)} kut`), `${cap3(k)} kut`), solution: sol(`Ovaj kut ${KIND_WHY[k]}. To je **${k} kut**.`, void 0, true, LEGS_TIP) };
    }),
    gen("pick", (rng) => {
      const kinds = shuffle(rng, KINDS), i = rnd(rng, 0, 2);
      return {
        prompt: `Koji je kut **${kinds[i]}**?`,
        visual: { type: "angles", angles: kinds.map((k) => angle(rng, degOf(rng, k))) },
        body: { kind: "mc", options: ["Kut 1", "Kut 2", "Kut 3"], correct: i },
        solution: sol(kinds.map((k, j) => j === i ? `Kut ${j + 1}: **${k}**.` : `Kut ${j + 1}: ${k}.`).join("\n"), void 0, true, LEGS_TIP)
      };
    }),
    gen("order", (rng) => {
      const from = rnd(rng, 5, 9), degs = [from, from + rnd(rng, 6, 9), from + rnd(rng, 15, 20)].map((x) => x * 5);
      const shown = shuffle(rng, degs), names = ["Kut 1", "Kut 2", "Kut 3"];
      const answer = degs.map((d) => names[shown.indexOf(d)]);
      return {
        prompt: "Poredaj kutove od **najmanjeg do najve\u0107eg**.",
        visual: { type: "angles", angles: shown.map((d) => angle(rng, d)) },
        body: { kind: "tiles", tiles: names, answer, sep: " \u2192 " },
        solution: sol(`\u0160to su krakovi vi\u0161e razmaknuti, kut je ve\u0107i: **${answer.join(" \u2192 ")}**.`, void 0, true, LEGS_TIP)
      };
    }),
    gen("inside", (rng) => {
      const a = angle(rng, rnd(rng, 10, 26) * 5), [x, y, z] = shuffle(rng, [0, 1, 2]);
      const at = (i, rel) => ({ label: UPPER[i], ...polar(a.rot + rel, rnd(rng, 48, 62)) });
      const points = [at(x, a.deg * (0.4 + 0.2 * rng())), at(y, -rnd(rng, 35, 60)), at(z, a.deg + rnd(rng, 35, 60))].sort((p, q) => p.label < q.label ? -1 : 1);
      return {
        prompt: "Koja to\u010Dka **pripada kutu**?",
        visual: { type: "angles", angles: [a], points },
        body: mc([...UPPER], UPPER[x]),
        solution: sol(`Kut je prostor izme\u0111u krakova. Izme\u0111u krakova je to\u010Dka **${UPPER[x]}**.`)
      };
    }),
    gen("parts", (rng) => {
      const vertex = rng() < 0.5, leg = pick(rng, ["a", "b"]), good = vertex ? "Vrh kuta" : "Krak kuta";
      return {
        prompt: vertex ? "Kako se zove to\u010Dka **V**?" : `Kako se zove dio kuta ozna\u010Den slovom **${leg}**?`,
        visual: { type: "angles", angles: [angle(rng, rnd(rng, 9, 24) * 5)], names: true },
        body: mc(shuffle(rng, ["Vrh kuta", "Krak kuta", "Sredi\u0161te", "Polumjer"]), good),
        solution: sol(vertex ? "To\u010Dka u kojoj se krakovi spajaju zove se **vrh kuta**." : `Kut ima dva kraka, a i b. Zato je ${leg} **krak kuta**.`)
      };
    }),
    gen("verdict", (rng) => verdict(rng, [
      ["Tupi kut je ve\u0107i od pravog kuta.", true, "Krakovi tupog kuta razmaknuti su vi\u0161e nego krakovi pravog kuta."],
      ["\u0160iljasti kut je manji od pravog kuta.", true, "Krakovi \u0161iljastog kuta razmaknuti su manje nego krakovi pravog kuta."],
      ["Svi pravi kutovi jednako su veliki.", true, "Svaki pravi kut odgovara uglu lista papira."],
      ["Kut ima jedan vrh i dva kraka.", true, "Krakovi izlaze iz vrha."],
      ["\u0160iljasti kut je ve\u0107i od tupog kuta.", false, "\u0160iljasti je manji od pravog, a tupi ve\u0107i od pravog."],
      ["Pravi kut je ve\u0107i od tupog kuta.", false, "Tupi kut je ve\u0107i od pravog kuta."],
      ["Kut s dulje nacrtanim krakovima uvijek je ve\u0107i.", false, "Va\u017Eno je samo koliko su krakovi razmaknuti."],
      ["Kut ima dva vrha i jedan krak.", false, "Obrnuto je: jedan vrh i dva kraka."]
    ]))
  ]
};
var spot = (rng, label, where, dir) => {
  const r = where === "on" ? 1 : where === "in" ? rnd(rng, 45, 65) / 100 : rnd(rng, 130, 140) / 100;
  const t = dir * Math.PI / 180;
  return { label, x: r * Math.cos(t), y: r * Math.sin(t) };
};
var BELONGS = ["Samo krugu", "I krugu i kru\u017Enici", "Ni krugu ni kru\u017Enici"];
var kru = {
  id: "kru",
  title: "Krug i kru\u017Enica",
  fixed: [],
  gens: [
    gen("discOrLine", (rng) => {
      const fill = rng() < 0.5;
      return {
        prompt: "\u0160to je na slici?",
        visual: { type: "circle", fill, center: rng() < 0.5 },
        body: mc(shuffle(rng, ["Krug", "Kru\u017Enica", "Polumjer"]), fill ? "Krug" : "Kru\u017Enica"),
        solution: sol(fill ? "Obojeno je i sve unutar crte, pa je to **krug**." : "Nacrtana je samo zaobljena crta, pa je to **kru\u017Enica**.")
      };
    }),
    gen("parts", (rng) => {
      const center = rng() < 0.5;
      const v = { type: "circle", fill: false, center: true, spoke: true, points: [spot(rng, "T", "on", rnd(rng, 0, 23) * 15)] };
      return {
        prompt: center ? "Kako se zove to\u010Dka **S**?" : "Kako se zove du\u017Eina od **S** do **T**?",
        visual: v,
        body: mc(shuffle(rng, ["Sredi\u0161te", "Polumjer", "Kru\u017Enica", "Vrh"]), center ? "Sredi\u0161te" : "Polumjer"),
        solution: sol(center ? "To\u010Dka u sredini kru\u017Enice zove se **sredi\u0161te**." : "Du\u017Eina od sredi\u0161ta do to\u010Dke na kru\u017Enici zove se **polumjer**.")
      };
    }),
    gen("pointOn", (rng) => {
      const where = shuffle(rng, ["in", "on", "out"]), dir = rnd(rng, 0, 23) * 15, i = where.indexOf("on");
      return {
        prompt: "Koja to\u010Dka **pripada kru\u017Enici**?",
        visual: { type: "circle", fill: false, center: true, points: where.map((w, j) => spot(rng, UPPER[j], w, dir + j * 120)) },
        body: mc([...UPPER], UPPER[i]),
        solution: sol(`Kru\u017Enica je samo crta. Na crti je to\u010Dka **${UPPER[i]}**.`)
      };
    }),
    gen("belongs", (rng) => {
      const i = rnd(rng, 0, 2), where = ["in", "on", "out"][i];
      const why = ["To\u010Dka T je unutar kru\u017Enice, ali nije na crti.", "To\u010Dka T je na crti, a crta je dio kruga.", "To\u010Dka T je izvan crte."][i];
      return {
        prompt: "Kojemu liku pripada to\u010Dka **T**?",
        visual: { type: "circle", fill: true, center: true, points: [spot(rng, "T", where, rnd(rng, 0, 23) * 15)] },
        body: { kind: "mc", options: BELONGS, correct: i, layout: "wide" },
        solution: sol(`${why} Pripada: **${BELONGS[i].charAt(0).toLowerCase()}${BELONGS[i].slice(1)}**.`)
      };
    }),
    gen("radiusGrid", (rng) => {
      const r = rnd(rng, 2, 6);
      return {
        n: r,
        prompt: "Stranica svakog kvadrati\u0107a duga je 1\xA0cm. Koliko je dug **polumjer**?",
        visual: { type: "circle", fill: false, center: true, radius: r },
        body: withUnit(r, "cm"),
        solution: sol(`Od sredi\u0161ta S ravno do kru\u017Enice ima ${r}\xA0kvadrati\u0107a. Polumjer je **${r}\xA0cm**.`, void 0, true, "Broji od sredi\u0161ta, a ne s jednog kraja na drugi.")
      };
    }),
    gen("distance", (rng) => {
      const r = rnd(rng, 3, 60), d = rnd(rng, 0, 23) * 15;
      return {
        n: r,
        prompt: `To\u010Dke T i U pripadaju kru\u017Enici sa sredi\u0161tem S. Od S do T je **${r}\xA0cm**. Koliko je od S do U?`,
        visual: { type: "circle", fill: false, center: true, spoke: true, points: [spot(rng, "T", "on", d), spot(rng, "U", "on", d + rnd(rng, 5, 19) * 15)] },
        body: withUnit(r, "cm"),
        solution: sol(`Sve to\u010Dke kru\u017Enice jednako su udaljene od sredi\u0161ta. Zato je i od S do U **${r}\xA0cm**.`)
      };
    }),
    gen("verdict", (rng) => verdict(rng, [
      ["Sve to\u010Dke kru\u017Enice jednako su udaljene od sredi\u0161ta.", true, "Ta udaljenost je polumjer."],
      ["Sredi\u0161te pripada krugu.", true, "Krug je kru\u017Enica sa svime unutar nje, pa i sa sredi\u0161tem."],
      ["Svi polumjeri iste kru\u017Enice jednako su dugi.", true, "Svaki ide od sredi\u0161ta do kru\u017Enice."],
      ["Krug s duljim polumjerom je ve\u0107i.", true, "\u0160to je polumjer dulji, kru\u017Enica je dalje od sredi\u0161ta."],
      ["Sredi\u0161te pripada kru\u017Enici.", false, "Kru\u017Enica je samo crta, a sredi\u0161te nije na crti."],
      ["Krug i kru\u017Enica su isto.", false, "Kru\u017Enica je crta, a krug je crta sa svime unutar nje."],
      ["Polumjer ide s jednog kraja kruga na drugi.", false, "Polumjer ide od sredi\u0161ta do kru\u017Enice."],
      ["To\u010Dka izvan kru\u017Enice pripada krugu.", false, "Krugu pripada samo ono \u0161to je unutar kru\u017Enice ili na njoj."]
    ]))
  ]
};
function triangle(angles, rot) {
  const [a, , c] = angles;
  const raw = [rot, rot + 2 * c, rot + 2 * c + 2 * a].map((d) => polar(d, 100));
  const xs = raw.map((p) => p.x), ys = raw.map((p) => p.y), k = 200 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  return raw.map((p) => [round((p.x - Math.min(...xs)) * k), round((p.y - Math.min(...ys)) * k)]);
}
var turn = (rng) => rnd(rng, 0, 23) * 15;
function anyTriangle(rng) {
  const a = rnd(rng, 7, 16) * 5, b = rnd(rng, 7, 20 - (a > 70 ? 7 : 3)) * 5;
  return 180 - a - b >= 35 ? triangle([a, b, 180 - a - b], turn(rng)) : anyTriangle(rng);
}
var PARTS = [["vertex", "Vrh"], ["side", "Stranica"], ["angle", "Kut"]];
var tro = {
  id: "tro",
  title: "Trokut",
  fixed: [],
  gens: [
    gen("parts", (rng) => {
      const [part, good] = pick(rng, PARTS), i = rnd(rng, 0, 2);
      const why = { vertex: `To\u010Dka ${UPPER[i]} je **vrh** trokuta.`, side: `Du\u017Eina koja spaja vrhove ${ends(i)} je **stranica** trokuta.`, angle: `Prostor izme\u0111u dviju stranica kod vrha ${UPPER[i]} je **kut** trokuta.` }[part];
      return { prompt: "Koji je dio trokuta **istaknut**?", visual: { type: "triangle", pts: anyTriangle(rng), mark: { part, i } }, body: mc(PARTS.map((p) => p[1]), good), solution: sol(why) };
    }),
    gen("opposite", (rng) => {
      const i = rnd(rng, 0, 2);
      return {
        prompt: `Kojim slovom ozna\u010Davamo stranicu **nasuprot** vrhu **${UPPER[i]}**?`,
        visual: { type: "triangle", pts: anyTriangle(rng) },
        body: { kind: "mc", options: [...LOWER], correct: i },
        solution: sol(`Nasuprot vrhu ${UPPER[i]} je stranica koja spaja ${ends(i)}. Ima isto slovo, ali malo: **${LOWER[i]}**.`)
      };
    }),
    gen("oppositeVertex", (rng) => {
      const i = rnd(rng, 0, 2);
      return {
        prompt: `Koji je vrh **nasuprot** stranici **${LOWER[i]}**?`,
        visual: { type: "triangle", pts: anyTriangle(rng), sides: [...LOWER] },
        body: { kind: "mc", options: [...UPPER], correct: i },
        solution: sol(`Stranica ${LOWER[i]} spaja ${ends(i)}. Preostali vrh je **${UPPER[i]}**.`)
      };
    }),
    gen("joins", (rng) => {
      const i = rnd(rng, 0, 2);
      return {
        prompt: `Koja stranica spaja vrhove **${ends(i)}**?`,
        visual: { type: "triangle", pts: anyTriangle(rng), sides: [...LOWER] },
        body: { kind: "mc", options: [...LOWER], correct: i },
        solution: sol(`Vrhove ${ends(i)} spaja stranica **${LOWER[i]}**. Ona je nasuprot vrhu ${UPPER[i]}.`)
      };
    }),
    gen("angleAt", (rng) => {
      const right = rng() < 0.5, big = right ? 90 : rnd(rng, 22, 24) * 5, i = rnd(rng, 0, 2), x = right ? rnd(rng, 7, 11) * 5 : Math.round((180 - big) / 2);
      const angles = [0, 0, 0];
      angles[i] = big;
      angles[(i + 1) % 3] = x;
      angles[(i + 2) % 3] = 180 - big - x;
      const k = kindOf(big);
      return {
        prompt: `Kod kojeg je vrha **${k} kut**?`,
        visual: { type: "triangle", pts: triangle(angles, turn(rng)) },
        body: { kind: "mc", options: [...UPPER], correct: i },
        solution: sol(`Kut kod vrha ${UPPER[i]} ${KIND_WHY[k]}, pa je ${k}. Druga dva kuta su \u0161iljasta. Odgovor: **${UPPER[i]}**.`)
      };
    }),
    gen("verdict", (rng) => verdict(rng, [
      ["Trokut ima 3 vrha, 3 stranice i 3 kuta.", true, "Svega ima po tri, zato se i zove trokut."],
      ["Svaka stranica trokuta spaja dva vrha.", true, "Stranica je du\u017Eina od jednog vrha do drugog."],
      ["Stranica a nalazi se nasuprot vrhu A.", true, "Stranica i vrh nasuprot nje imaju isto slovo."],
      ["Stranica b spaja vrhove A i C.", true, "Stranica b je nasuprot vrhu B, pa spaja druga dva vrha."],
      ["Stranica c spaja vrhove A i C.", false, "Stranica c je nasuprot vrhu C, pa spaja vrhove A i B."],
      ["Stranica a dodiruje vrh A.", false, "Stranica a je nasuprot vrhu A."],
      ["Vrhove trokuta ozna\u010Davamo malim slovima.", false, "Vrhovi su A, B i C, a stranice a, b i c."],
      ["Stranica trokuta spaja tri vrha.", false, "Svaka stranica spaja dva vrha."]
    ]))
  ]
};
function sides(rng, lo2, hi2) {
  for (; ; ) {
    const s = [rnd(rng, lo2, hi2), rnd(rng, lo2, hi2), rnd(rng, lo2, hi2)];
    const [a, b, c] = s;
    const at = (x, y, z) => Math.acos((y * y + z * z - x * x) / (2 * y * z)) * 180 / Math.PI;
    const angles = [at(a, b, c), at(b, a, c), at(c, a, b)];
    if (new Set(s).size === 3 && angles.every((x) => x >= 32)) return { s, angles };
  }
}
var len2 = (n, unit = "cm") => `${n}\xA0${unit}`;
function calcQ2(prompt, visual, c, unit) {
  const v = calcValue(c);
  return { n: v, prompt, ...visual ? { visual } : {}, body: withUnit(v, unit), calc: c, solution: sol(`${calcText(c)} = **${v}**. ${c.answer}`) };
}
var sumCalc = (s, unit, keyword, answer) => ({
  nums: s,
  ops: ["+", "+"],
  keyword,
  facts: s.map((x, i) => `${LOWER[i]} = ${len2(x, unit)}`),
  asks: "zbroj duljina svih triju stranica",
  answer: answer(s[0] + s[1] + s[2])
});
var STORIES = [
  [(a, b, c) => `Vrt ima oblik trokuta. Stranice su mu duge ${a}, ${b} i ${c}. Koliko je metara ograde potrebno za **cijeli rub** vrta?`, "cijeli rub", "m", (v) => `Potrebno je ${len2(v, "m")} ograde.`],
  [(a, b, c) => `Park ima oblik trokuta sa stranicama ${a}, ${b} i ${c}. Staza vodi **uz cijeli rub** parka. Koliko je metara duga?`, "uz cijeli rub", "m", (v) => `Staza je duga ${len2(v, "m")}.`],
  [(a, b, c) => `Marama ima oblik trokuta sa stranicama ${a}, ${b} i ${c}. Koliko centimetara trake treba za **cijeli rub**?`, "cijeli rub", "cm", (v) => `Treba ${len2(v)} trake.`],
  [(a, b, c) => `Od \u017Eice se savija trokut sa stranicama ${a}, ${b} i ${c}. Koliko je centimetara \u017Eice potrebno **ukupno**?`, "ukupno", "cm", (v) => `Potrebno je ${len2(v)} \u017Eice.`]
];
var ops = {
  id: "ops",
  title: "Opseg trokuta",
  fixed: [],
  gens: [
    gen("sum", (rng) => {
      const { s, angles } = sides(rng, 3, 30);
      return calcQ2(
        "Izra\u010Dunaj **opseg** trokuta.",
        { type: "triangle", pts: triangle(angles, turn(rng)), sides: s.map((x) => len2(x)) },
        sumCalc(s, "cm", "opseg", (v) => `Opseg trokuta je ${len2(v)}.`),
        "cm"
      );
    }),
    gen("missing", (rng) => {
      const { s, angles } = sides(rng, 3, 30), i = rnd(rng, 0, 2), known = [0, 1, 2].filter((j) => j !== i), p = s[0] + s[1] + s[2];
      return calcQ2(
        `Opseg trokuta je **${len2(p)}**. Koliko je duga stranica **${LOWER[i]}**?`,
        { type: "triangle", pts: triangle(angles, turn(rng)), sides: s.map((x, j) => j === i ? `${LOWER[i]} = ?` : len2(x)) },
        { nums: [p, s[known[0]], s[known[1]]], ops: ["-", "-"], keyword: "opseg", facts: [`opseg je ${len2(p)}`, ...known.map((j) => `${LOWER[j]} = ${len2(s[j])}`)], asks: `duljina stranice ${LOWER[i]}`, answer: `Stranica ${LOWER[i]} duga je ${len2(s[i])}.` },
        "cm"
      );
    }),
    gen("equal", (rng) => {
      const x = rnd(rng, 3, 40);
      return calcQ2(
        `Sve tri stranice trokuta duge su po **${len2(x)}**. Koliki je **opseg** trokuta?`,
        { type: "triangle", pts: triangle([60, 60, 60], turn(rng)), sides: [len2(x), len2(x), len2(x)] },
        sumCalc([x, x, x], "cm", "opseg", (v) => `Opseg trokuta je ${len2(v)}.`),
        "cm"
      );
    }),
    gen("story", (rng) => {
      const [text, keyword, unit, answer] = pick(rng, STORIES), { s } = sides(rng, 20, 95);
      return calcQ2(text(...s.map((x) => len2(x, unit))), void 0, sumCalc(s, unit, keyword, answer), unit);
    }),
    gen("formula", (rng) => {
      const missing = rng() < 0.5, i = rnd(rng, 0, 2), [x, y] = [0, 1, 2].filter((j) => j !== i).map((j) => LOWER[j]);
      const good = missing ? `Od opsega oduzmi ${x}, pa oduzmi i ${y}.` : "a + b + c";
      const options = missing ? [good, `Od opsega oduzmi samo ${x}.`, `Opsegu dodaj ${x} i ${y}.`] : [good, "a + b", "a \xB7 b \xB7 c"];
      return {
        prompt: missing ? `Zna\u0161 opseg trokuta i stranice ${x} i ${y}. Kako \u0107e\u0161 dobiti stranicu **${LOWER[i]}**?` : "Stranice trokuta su a, b i c. Kako se ra\u010Duna **opseg**?",
        body: mc(shuffle(rng, options), good, missing),
        solution: sol(missing ? `Opseg je zbroj svih triju stranica. Kad se oduzmu obje poznate, ostaje ${LOWER[i]}. **${good}**` : "Opseg je zbroj svih triju stranica: **a + b + c**.")
      };
    })
  ]
};

// src/topics/facts.ts
var fact2 = (name, variants) => gen(name, (rng) => {
  const i = rnd(rng, 0, variants.length - 1);
  return { ...variants[i](rng), variant: i };
});
var choose = (prompt, right, wrong, why, tip) => (rng) => {
  const options = shuffle(rng, [right, ...shuffle(rng, wrong).slice(0, Math.min(3, wrong.length))]);
  const wide = options.some((o) => o.length > 14);
  return { prompt, body: { kind: "mc", options, correct: options.indexOf(right), ...wide ? { layout: "wide" } : {} }, solution: sol(why, void 0, true, tip) };
};
var TRUE_FALSE = ["To\u010Dno", "Neto\u010Dno"];
var trueFalse = (sentence, isTrue, why) => () => ({
  prompt: `To\u010Dno ili neto\u010Dno? \u201E${sentence}\u201D`,
  body: { kind: "mc", options: [...TRUE_FALSE], correct: isTrue ? 0 : 1 },
  solution: sol(why)
});
var inOrder = (prompt, items, why) => (rng) => {
  let tiles = shuffle(rng, items);
  while (tiles.every((t, i) => t === items[i])) tiles = shuffle(rng, items);
  return { prompt, body: { kind: "tiles", tiles, answer: items, sep: " \u2192 " }, solution: sol(why) };
};
var number = (prompt, parts, answer, why) => () => ({ prompt, body: { kind: "blanks", parts, answers: [answer] }, solution: sol(why) });

// src/topics/proslost.ts
var dom = {
  id: "dom",
  title: "Hrvati u novoj domovini",
  gens: [
    fact2("doseljenje", [
      number("U kojem su se stolje\u0107u Hrvati doselili u novu domovinu?", ["U ", null, ". stolje\u0107u."], 7, "Hrvati su se doselili u **7. stolje\u0107u**."),
      choose("Kada su se Hrvati doselili u novu domovinu?", "u 7. stolje\u0107u", ["u 10. stolje\u0107u", "u 12. stolje\u0107u", "u 15. stolje\u0107u"], "Hrvati su se doselili u **7. stolje\u0107u**.")
    ]),
    fact2("odakle", [
      choose("Odakle su Hrvati do\u0161li u novu domovinu?", "iz Bijele Hrvatske", ["iz Italije", "iz Ugarske", "iz Venecije"], "Hrvati su do\u0161li iz **Bijele Hrvatske** i naselili se u **Dalmaciji**."),
      choose("Gdje su se Hrvati naselili kad su stigli u novu domovinu?", "u Dalmaciji", ["u Istri", "u Ugarskoj", "u Italiji"], "Iz Bijele Hrvatske Hrvati su do\u0161li u **Dalmaciju**.")
    ]),
    fact2("knez", [
      choose("Tko je bio na \u010Delu kne\u017Eevine?", "knez", ["kralj", "ban", "papa"], "Prve hrvatske dr\u017Eave zovemo **kne\u017Eevine** jer su na njihovu \u010Delu bili **knezovi**."),
      trueFalse("Na \u010Delu prvih hrvatskih dr\u017Eava bili su knezovi.", true, "To\u010Dno. Zato te dr\u017Eave zovemo **kne\u017Eevine**.")
    ]),
    fact2("triKnezevine", [
      choose("Koja od ovih NIJE bila hrvatska kne\u017Eevina?", "Bijela Hrvatska", ["kne\u017Eevina Hrvatska", "Donja Panonija", "Neretvanska kne\u017Eevina"], "Tri hrvatske kne\u017Eevine bile su **Hrvatska**, **Donja Panonija** i **Neretvanska kne\u017Eevina**. Bijela Hrvatska je kraj iz kojeg su Hrvati do\u0161li."),
      choose("Koliko je bilo hrvatskih kne\u017Eevina?", "tri", ["dvije", "\u010Detiri", "pet"], "Bile su **tri**: Hrvatska, Donja Panonija i Neretvanska kne\u017Eevina.")
    ]),
    fact2("najveca", [
      choose("Koja je hrvatska kne\u017Eevina bila najve\u0107a?", "kne\u017Eevina Hrvatska", ["Donja Panonija", "Neretvanska kne\u017Eevina"], "Najve\u0107a je bila **kne\u017Eevina Hrvatska**, od Jadranskog mora do rijeke Kupe, sa sredi\u0161tem u Dalmaciji."),
      trueFalse("Neretvanska kne\u017Eevina bila je najve\u0107a hrvatska kne\u017Eevina.", false, "Neto\u010Dno. Najve\u0107a je bila **kne\u017Eevina Hrvatska**. Neretvanska je bila na jugu, uz rijeku Neretvu.")
    ]),
    fact2("panonija", [
      choose(
        "Izme\u0111u kojih se rijeka prostirala Donja Panonija?",
        "izme\u0111u Kupe i Drave",
        ["izme\u0111u Neretve i Cetine", "izme\u0111u Save i Dunava", "izme\u0111u Krke i Zrmanje"],
        "**Donja Panonija** bila je izme\u0111u rijeka **Kupe i Drave**."
      ),
      trueFalse("Kne\u017Eevinu Hrvatsku i Donju Panoniju dijelila je rijeka Kupa.", true, "To\u010Dno. Kne\u017Eevina Hrvatska i\u0161la je do Kupe, a iza Kupe, do Drave, bila je **Donja Panonija**."),
      trueFalse("Neretvanska kne\u017Eevina grani\u010Dila je s kne\u017Eevinom Hrvatskom na rijeci Kupi.", false, "Neto\u010Dno. Kupa je dijelila kne\u017Eevinu Hrvatsku i **Donju Panoniju**. Neretvanska kne\u017Eevina bila je na jugu.")
    ]),
    fact2("neretva", [
      choose("Gdje je bila Neretvanska kne\u017Eevina?", "na jugu, uz rijeku Neretvu", ["na sjeveru, uz Dravu", "u Istri", "oko Zagreba"], "**Neretvanska kne\u017Eevina** bila je na jugu dana\u0161nje Hrvatske, uz rijeku **Neretvu**."),
      choose("Koja se kne\u017Eevina prostirala uz rijeku Neretvu?", "Neretvanska kne\u017Eevina", ["Donja Panonija", "kne\u017Eevina Hrvatska", "Bijela Hrvatska"], "Na jugu, uz rijeku **Neretvu**, bila je **Neretvanska kne\u017Eevina**. Ime je dobila po rijeci.")
    ]),
    fact2("krscanstvo", [
      choose("Gdje su Hrvati upoznali kr\u0161\u0107anstvo?", "u Dalmaciji", ["u Bijeloj Hrvatskoj", "u Ugarskoj", "u Donjoj Panoniji"], "Hrvati su kr\u0161\u0107anstvo upoznali u **Dalmaciji**."),
      trueFalse("Hrvati su kr\u0161\u0107anstvo prihvatili u jednoj godini.", false, "Neto\u010Dno. Hrvati su kr\u0161\u0107ani postajali polako, **kroz nekoliko stolje\u0107a**. Do kraja 9. stolje\u0107a bila ih je kr\u0161\u0107ana ve\u0107ina."),
      choose("\u0160to se \u0161irilo zajedno s kr\u0161\u0107anstvom?", "pismenost, umjetnost i kulturu", ["ratove i bolesti", "igre na sre\u0107u", "turske obi\u010Daje"], "Zajedno s novom vjerom ljudi su u\u010Dili \u010Ditati i pisati, a stizale su i nova **umjetnost i kultura**.")
    ]),
    fact2("krstionica", [
      choose("Po kome je dobila ime Vi\u0161eslavova krstionica?", "po knezu Vi\u0161eslavu", ["po kralju Tomislavu", "po banu Zrinskom", "po papi"], "Ime je dobila po **knezu Vi\u0161eslavu** jer je napravljena u njegovo vrijeme, po\u010Detkom 9. stolje\u0107a."),
      choose("Za\u0161to su krstionice nekad bile tako velike?", "krstili su se odrasli ljudi", ["krstilo se vi\u0161e djece odjednom", "bile su ukras crkve", "u njima se \u010Duvala voda za grad"], "Kad su se Hrvati pokr\u0161tavali, krstili su se **odrasli**, pa je u krstionicu morala stati odrasla osoba.")
    ])
  ],
  fixed: []
};
var kra = {
  id: "kra",
  title: "Doba knezova i kraljeva",
  gens: [
    fact2("trpimir", [
      choose("Po kojem su knezu hrvatski vladari nazvani Trpimirovi\u0107i?", "po Trpimiru", ["po Branimiru", "po Vi\u0161eslavu", "po Zvonimiru"], "Vladarska obitelj **Trpimirovi\u0107i** nazvana je po **knezu Trpimiru** iz 9. stolje\u0107a."),
      choose("Kako se zvala obitelj hrvatskih vladara nazvana po knezu Trpimiru?", "Trpimirovi\u0107i", ["Habsburgovci", "Zrinski", "Frankopani"], "Po knezu Trpimiru ta se obitelj zove **Trpimirovi\u0107i**.")
    ]),
    fact2("branimir", [
      choose("Kojeg je kneza papa priznao kao samostalnog vladara?", "Branimira", ["Trpimira", "Vi\u0161eslava", "Kolomana"], "Papa je priznao **kneza Branimira** kao samostalnog vladara i nazvao ga \u201Edragim sinom\u201D. Tako se Hrvatska **prvi put osamostalila**."),
      trueFalse("Papa je kneza Branimira nazvao \u201Edragim sinom\u201D.", true, "To\u010Dno. Papa je blagoslovio Branimira, hrvatski narod i dr\u017Eavu i priznao Branimira kao **samostalnog vladara**.")
    ]),
    fact2("kamen", [
      choose("Na natpisu kojeg je kneza hrvatsko ime prvi put uklesano u kamen?", "kneza Branimira", ["kneza Trpimira", "kralja Tomislava", "kralja Zvonimira"], "Na natpisu **kneza Branimira** (\u201EBranimir, knez Hrvata\u201D) hrvatsko je ime prvi put uklesano u kamen."),
      choose("\u0160to pi\u0161e na kamenom natpisu kneza Branimira?", "Branimir, knez Hrvata", ["Zvonimir, kralj hrvatski", "Tomislav, prvi kralj", "Kre\u0161imirov grad"], "Pi\u0161e **\u201EBranimir, knez Hrvata\u201D**. Tu je hrvatsko ime prvi put uklesano u kamen.")
    ]),
    fact2("nin", [
      choose("Gdje je bilo sjedi\u0161te prvog hrvatskog biskupa?", "u Ninu", ["u Kninu", "u Zagrebu", "u Splitu"], "Prvi hrvatski biskup imao je sjedi\u0161te u **Ninu**."),
      choose("Koji su ljudi iz Italije do\u0161li u Hrvatsku i gradili crkve?", "redovnici", ["vitezovi", "trgovci", "vojnici"], "Iz Italije su do\u0161li **redovnici**. \u017Divjeli su u samostanima, gradili crkve i \u0161irili kulturu, umjetnost i pismenost.")
    ]),
    fact2("tomislav", [
      choose("Tko je bio prvi hrvatski kralj?", "Tomislav", ["Zvonimir", "Branimir", "Petar Kre\u0161imir IV."], "Prvi hrvatski kralj bio je **Tomislav**, u 10. stolje\u0107u."),
      number("U kojem je stolje\u0107u Hrvatska postala kraljevstvo?", ["U ", null, ". stolje\u0107u."], 10, "Hrvatska je postala kraljevstvo u **10. stolje\u0107u**, a prvi kralj bio je **Tomislav**."),
      choose("\u010Cije je napade odbio kralj Tomislav?", "Ma\u0111ara i Bugara", ["Turaka i Venecije", "Austrijanaca i \u010Ceha", "Franaka i Rimljana"], "Sa svojom jakom vojskom Tomislav se obranio od **Ma\u0111ara i Bugara** i spojio ve\u0107inu hrvatskih krajeva, od Jadrana sve do Drave, u jednu dr\u017Eavu.")
    ]),
    fact2("vrhunac", [
      number("U kojem je stolje\u0107u Hrvatsko Kraljevstvo bilo na vrhuncu mo\u0107i?", ["U ", null, ". stolje\u0107u."], 11, "Na vrhuncu mo\u0107i bilo je u **11. stolje\u0107u**, za kraljeva **Petra Kre\u0161imira IV.** i **Zvonimira**."),
      choose("Za koja je dva kralja Hrvatska bila na vrhuncu mo\u0107i?", "Petar Kre\u0161imir IV. i Zvonimir", ["Tomislav i Branimir", "Trpimir i Vi\u0161eslav", "Koloman i Ladislav"], "U 11. stolje\u0107u vladali su **Petar Kre\u0161imir IV.** i njegov nasljednik **Zvonimir**.")
    ]),
    fact2("gradovi", [
      choose("Koji grad \u010Desto zovemo \u201EKre\u0161imirov grad\u201D?", "\u0160ibenik", ["Knin", "Nin", "Zadar"], "U vrijeme Petra Kre\u0161imira IV. osnovani su Biograd i **\u0160ibenik**, pa \u0160ibenik zovemo \u201EKre\u0161imirov grad\u201D."),
      choose("Koji grad zovemo \u201EZvonimirov grad\u201D?", "Knin", ["\u0160ibenik", "Biograd", "Split"], "Kralj Zvonimir imao je dvor u **Kninu**, pa Knin zovemo \u201EZvonimirov grad\u201D.")
    ]),
    fact2("pisma", [
      choose("Koje se pismo NIJE koristilo u Hrvatskoj u srednjem vijeku?", "arapsko pismo", ["glagoljica", "latinica", "\u0107irilica"], "U Hrvatskoj su se pisala tri pisma: **latinica**, **glagoljica** i, kasnije na jugu Dalmacije, **\u0107irilica**."),
      choose("Kojim su se pismima pisali Hrvati u srednjem vijeku?", "latinicom, glagoljicom i \u0107irilicom", ["samo latinicom", "arapskim pismom i gr\u010Dkim", "samo \u0107irilicom"], "Prvo **latinicom i glagoljicom**, a kasnije se na jugu Dalmacije pisalo i **\u0107irilicom**.")
    ]),
    fact2("bascanska", [
      choose("Kojim je pismom napisana Ba\u0161\u0107anska plo\u010Da?", "glagoljicom", ["latinicom", "\u0107irilicom"], "Ba\u0161\u0107anska plo\u010Da napisana je **glagoljicom**, na hrvatskom jeziku."),
      choose("Na kojem je otoku prona\u0111ena Ba\u0161\u0107anska plo\u010Da?", "na Krku", ["na Bra\u010Du", "na Rabu", "na Pagu"], "Prona\u0111ena je u Jurandvoru kod Ba\u0161ke, na otoku **Krku**."),
      choose("O \u010Demu govori Ba\u0161\u0107anska plo\u010Da?", "kralj Zvonimir darovao je zemlju za crkvu", ["krunidba kralja Tomislava", "bitka s Turcima", "doseljenje Hrvata"], "Plo\u010Da govori o daru: **kralj Zvonimir** dao je zemlju na kojoj je podignuta crkva sv. Lucije."),
      choose("\u010Cije se ime i titula prvi put spominju na hrvatskom jeziku na Ba\u0161\u0107anskoj plo\u010Di?", "Zvonimir, kralj hrvatski", ["Branimir, knez Hrvata", "Tomislav, prvi kralj", "Stjepan, kralj Dalmacije"], "Na Ba\u0161\u0107anskoj plo\u010Di prvi put na hrvatskom jeziku pi\u0161e ime i titula vladara: **\u201EZvonimir, kralj hrvatski\u201D**.")
    ]),
    fact2("crkve", [
      choose("U kojem se gradu nalazi crkva sv. Donata?", "u Zadru", ["u Ninu", "u Kninu", "u Splitu"], "Crkva **sv. Donata** nalazi se u **Zadru**. Sagra\u0111ena je po\u010Detkom 9. stolje\u0107a."),
      choose("Koja je crkva u Ninu slu\u017Eila kao dvorska crkva hrvatskih vladara?", "crkva Sv. Kri\u017Ea", ["crkva sv. Donata", "crkva sv. Lucije", "zagreba\u010Dka katedrala"], "U Ninu je **crkva Sv. Kri\u017Ea**, dvorska crkva hrvatskih vladara.")
    ]),
    fact2("redKnezKralj", [
      inOrder("Slo\u017Ei redom, od najstarijeg prema najmla\u0111em.", ["knez Trpimir", "knez Branimir", "kralj Tomislav", "kralj Zvonimir"], "Trpimir i Branimir bili su **knezovi u 9. stolje\u0107u**, Tomislav je **prvi kralj u 10. stolje\u0107u**, a Zvonimir je vladao u **11. stolje\u0107u**."),
      inOrder("Slo\u017Ei redom kako se doga\u0111alo.", ["Hrvatska se osamostaljuje", "Hrvatska postaje kraljevstvo", "Hrvatska na vrhuncu mo\u0107i"], "U 9. stolje\u0107u Branimir je osamostalio Hrvatsku, u 10. stolje\u0107u postala je **kraljevstvo**, a u 11. stolje\u0107u bila je **na vrhuncu mo\u0107i**.")
    ])
  ],
  fixed: []
};
var eur = {
  id: "eur",
  title: "Hrvatska u europskom okru\u017Eenju",
  gens: [
    fact2("madjari", [
      choose("Tko je zavladao Hrvatskom po\u010Detkom 12. stolje\u0107a, nakon Zvonimira?", "ma\u0111arski kraljevi", ["Habsburgovci", "Turci", "Venecija"], "Zvonimir je umro bez sina nasljednika, a njegova \u017Eena Jelena Lijepa potjecala je iz ma\u0111arske kraljevske obitelji. Tako je po\u010Detkom 12. stolje\u0107a krunu preuzeo **ma\u0111arski kralj**."),
      choose("Kako zovemo zajedni\u010Dku dr\u017Eavu Hrvata i Ma\u0111ara?", "Ugarsko-Hrvatsko Kraljevstvo", ["Habsbur\u0161ka Monarhija", "Neretvanska kne\u017Eevina", "Mleta\u010Dka Republika"], "Ta se zajedni\u010Dka dr\u017Eava zove **Ugarsko-Hrvatsko Kraljevstvo**. Ma\u0111arski kraljevi vladali su do 16. stolje\u0107a."),
      trueFalse("Nakon Zvonimira na prijestolje je sjeo njegov sin.", false, "Neto\u010Dno. Zvonimir **nije ostavio sina nasljednika**, pa su vlast preuzeli ma\u0111arski kraljevi.")
    ]),
    fact2("koloman", [
      choose("Tko je bio prvi ma\u0111arski kralj na hrvatskom prijestolju?", "Koloman", ["Tomislav", "Zvonimir", "Petar Sva\u010Di\u0107"], "Prvi ma\u0111arski kralj na hrvatskom prijestolju bio je **Koloman**."),
      choose("Koji se hrvatski kralj borio protiv ma\u0111arskog kralja Kolomana?", "Petar Sva\u010Di\u0107", ["Tomislav", "Branimir", "Nikola \u0160ubi\u0107 Zrinski"], "Kralj **Petar Sva\u010Di\u0107** borio se protiv Kolomanove vojske. Poginuo je, a mjesto njegove pogibije zove se **Petrova gora**.")
    ]),
    fact2("habsburgovci", [
      choose("Koje su kraljeve Hrvati izabrali u 16. stolje\u0107u?", "Habsburgovce", ["ma\u0111arske kraljeve", "turske sultane", "mleta\u010Dke du\u017Edeve"], "U 16. stolje\u0107u Hrvati su izabrali **Habsburgovce**, austrijsku vladarsku obitelj."),
      choose("Kako se zvala dr\u017Eava kojom su vladali Habsburgovci?", "Habsbur\u0161ka Monarhija", ["Osmansko Carstvo", "Bijela Hrvatska", "Mleta\u010Dka Republika"], "Po Habsburgovcima ta se dr\u017Eava zvala **Habsbur\u0161ka Monarhija**. U njoj su uz Hrvate \u017Eivjeli Austrijanci, Ma\u0111ari, Slovenci, \u010Cesi, Slovaci i drugi."),
      choose("Za\u0161to su Hrvati u 16. stolje\u0107u izabrali nove kraljeve?", "zbog turskih osvajanja", ["zbog velike poplave", "zbog gladi", "zbog smrti kralja Tomislava"], "Turci su osvajali i Ugarsku i Hrvatsku, pa su Hrvati **zbog turskih osvajanja** izabrali **Habsburgovce** da im pomognu.")
    ]),
    fact2("razdoblja", [
      inOrder("Tko je vladao Hrvatskom? Slo\u017Ei redom, od najranijeg.", ["hrvatski knezovi i kraljevi", "ma\u0111arski kraljevi", "Habsburgovci"], "Prvo su vladali **hrvatski knezovi i kraljevi**, od 12. stolje\u0107a Hrvatska je u **zajednici s Ma\u0111arima**, a od 16. stolje\u0107a u **zajednici s Habsburgovcima**."),
      inOrder("Slo\u017Ei doga\u0111aje redom, od najranijeg.", ["1102. zajednica s Ma\u0111arima", "1493. Krbavska bitka", "1527. dolaze Habsburgovci", "1593. pobjeda kod Siska"], "**1102.** Ugarsko-Hrvatsko Kraljevstvo, **1493.** Krbavska bitka, **1527.** Hrvatska ulazi u Habsbur\u0161ku Monarhiju, **1593.** pobjeda kod Siska.")
    ]),
    fact2("venecija", [
      choose("Tko je po\u010Detkom 15. stolje\u0107a zavladao Istrom i Dalmacijom?", "Venecija", ["Habsburgovci", "Turci", "Dubrovnik"], "Po\u010Detkom 15. stolje\u0107a vlast u Istri i Dalmaciji preuzeli su Mle\u010Dani, odnosno **Venecija**."),
      choose("Koji je grad bio samostalna dr\u017Eava sve do po\u010Detka 19. stolje\u0107a?", "Dubrovnik", ["Split", "Zadar", "\u0160ibenik"], "**Dubrovnik** je stolje\u0107ima bio slobodan i ostao je svoja dr\u017Eava sve do po\u010Detka 1800-ih.")
    ]),
    fact2("ban", [
      choose("Tko je bio ban?", "kraljev zamjenik u Hrvatskoj", ["papin izaslanik", "turski zapovjednik", "gradona\u010Delnik Zagreba"], "**Ban** je bio kraljev zamjenik. Upravljao je Hrvatskom, zapovijedao vojskom i predsjedao Saborom."),
      choose("Koja NIJE bila banova du\u017Enost?", "biranje pape", ["zapovijedanje hrvatskom vojskom", "predsjedanje Saborom", "upravljanje Hrvatskom"], "Ban je **upravljao Hrvatskom**, bio **vrhovni zapovjednik vojske** i **predsjedao Saborom**. Papu nije birao.")
    ]),
    fact2("sabor", [
      choose("\u0160to je bio Sabor?", "sastanak plemi\u0107a koji su odlu\u010Divali o va\u017Enim stvarima", ["kraljeva vojska", "tvr\u0111ava na brdu", "crkva u Ninu"], "Na **Saboru** su se okupljali plemi\u0107i i dogovarali o va\u017Enim stvarima za cijelu zemlju. Vodio ga je ban."),
      trueFalse("Saborom je predsjedao ban.", true, "To\u010Dno. **Ban** je predsjedao Saborom i zapovijedao vojskom.")
    ]),
    fact2("obitelji", [
      choose("Koje su dvije hrvatske plemi\u0107ke obitelji bile najmo\u0107nije?", "Zrinski i Frankopani", ["Arpadovi\u0107i i Habsburgovci", "Turci i Mle\u010Dani", "Ma\u0111ari i Bugari"], "Najmo\u0107nije plemi\u0107ke obitelji bile su **Zrinski i Frankopani**. Imale su mnoge jake utvrde."),
      choose("Koja je od ovih bila mo\u0107na hrvatska plemi\u0107ka obitelj?", "Frankopani", ["Habsburgovci", "Arpadovi\u0107i", "Mle\u010Dani"], "**Frankopani** i **Zrinski** bili su najmo\u0107nije hrvatske plemi\u0107ke obitelji.")
    ]),
    fact2("turci", [
      choose("Gdje su Hrvati 1493. te\u0161ko pora\u017Eeni od Turaka?", "na Krbavskom polju", ["kod Siska", "kod Sigeta", "na Petrovoj gori"], "Na **Krbavskom polju** u Lici Turci su **1493.** pobijedili hrvatsku vojsku. Tada po\u010Dinje stogodi\u0161nji rat s Turcima."),
      choose("Gdje su Hrvati 1593. pobijedili Turke i zaustavili njihova osvajanja?", "kod Siska", ["na Krbavskom polju", "kod Knina", "u Dubrovniku"], "Kad su Hrvati **1593.** pobijedili **kod Siska**, Turci vi\u0161e nisu mogli dalje osvajati."),
      number("Koliko je otprilike godina trajao rat s Turcima, od Krbave do Siska?", ["Oko ", null, " godina."], 100, "Od 1493. do 1593. pro\u0161lo je **100 godina**, zato ga zovemo **stogodi\u0161nji rat**.")
    ]),
    fact2("zrinski", [
      choose("Tko je branio Siget od Turaka 1566.?", "Nikola \u0160ubi\u0107 Zrinski", ["Petar Zrinski", "Fran Krsto Frankopan", "kralj Zvonimir"], "**Nikola \u0160ubi\u0107 Zrinski** branio je Siget od velike turske vojske. Kad su ostali bez hrane, poveo je posljednji juri\u0161 i poginuo, 1566."),
      choose("Koja se dvojica plemi\u0107a u 17. stolje\u0107u suprotstavila Habsburgovcima?", "Petar Zrinski i Fran Krsto Frankopan", ["Nikola \u0160ubi\u0107 Zrinski i ban Jela\u010Di\u0107", "Trpimir i Branimir", "Koloman i Petar Sva\u010Di\u0107"], "**Petar Zrinski i Fran Krsto Frankopan** smatrali su da Habsburgovci lo\u0161e vladaju Hrvatskom. Vladar ih je dao smaknuti, a pokopani su u zagreba\u010Dkoj katedrali.")
    ])
  ],
  fixed: []
};
var svj = {
  id: "svj",
  title: "\u017Divot u srednjem vijeku",
  gens: [
    fact2("srednjiVijek", [
      choose("Izme\u0111u kojih je razdoblja srednji vijek?", "izme\u0111u antike i modernog doba", ["izme\u0111u kamenog doba i antike", "prije antike", "nakon modernog doba"], "**Srednji vijek** dolazi nakon **antike**, a prije **modernog doba**."),
      choose("Gdje su u srednjem vijeku \u017Eivjeli vladari?", "u utvrdama i dvorcima", ["u seoskim ku\u0107ama", "u samostanima", "u \u0161atorima"], "Dom vladara bio je u **utvrdi ili dvorcu**.")
    ]),
    fact2("seljaciHrana", [
      choose("\u0160to su seljaci naj\u010De\u0161\u0107e jeli?", "povr\u0107e i \u017Eitarice, kao ka\u0161u ili varivo", ["meso svaki dan", "ribu i vo\u0107e", "kruh iz du\u0107ana"], "Na stolu su naj\u010De\u0161\u0107e bili **ka\u0161a ili varivo** od **povr\u0107a i \u017Eitarica**. Meso se jelo samo ponekad."),
      choose("Za\u0161to je kod seljaka \u010Desto bilo gladi?", "urodi su bili mali, a alat lo\u0161", ["nisu htjeli raditi", "sve su prodavali u gradu", "zemlja je bila zabranjena"], "Alat nije bio dobar, pa su **urodi bili mali**. Kad bi urod bio slab, izbijala je **glad**."),
      trueFalse("Seljaci su u srednjem vijeku meso jeli rijetko.", true, "To\u010Dno. Jeli su uglavnom povr\u0107e i \u017Eitarice, a meso **rijetko**.")
    ]),
    fact2("seoskaKuca", [
      choose("Za \u0161to su slu\u017Eile dvije prostorije seoske ku\u0107e?", "jedna za ljude, druga za stoku", ["jedna za kuhanje, druga za goste", "obje za spavanje", "jedna za \u0161kolu, druga za crkvu"], "U jednoj prostoriji \u017Eivjela je obitelj, a u drugoj **stoka**. Tako su ljudi i \u017Eivotinje bili pod istim krovom."),
      choose("Od \u010Dega su naj\u010De\u0161\u0107e bile gra\u0111ene seoske ku\u0107e?", "od drva", ["od opeke", "od stakla", "od mramora"], "Seoske ku\u0107e naj\u010De\u0161\u0107e su bile **drvene**, a pod je bio od nabijene gline."),
      choose("\u010Cemu je slu\u017Eilo ognji\u0161te u sredini ku\u0107e?", "za kuhanje i grijanje", ["za ukras", "za spremanje \u017Eita", "za pranje rublja"], "Na **ognji\u0161tu** se pripremala hrana, a ono je i **grijalo** ku\u0107u."),
      choose("Na \u010Demu su seljaci spavali?", "na madracima od slame", ["na svilenim jastucima", "na tepisima", "na stolu"], "Spavali su na **madracima od slame**, naj\u010De\u0161\u0107e na podu.")
    ]),
    fact2("selo", [
      choose("Gdje su seljaci od \u017Eita dobivali bra\u0161no?", "u mlinu", ["u kova\u010Dnici", "u crkvi", "na pa\u0161njaku"], "\u017Dito se nosilo u **mlin**, gdje se mljelo u bra\u0161no."),
      choose("Gdje su seljaci mogli napraviti ili popraviti alat?", "u kova\u010Dnici", ["u mlinu", "na groblju", "u vrtu"], "Alat se radio i popravljao u **seoskoj kova\u010Dnici**."),
      choose("Koja se od ovih \u017Eitarica NIJE sijala u srednjovjekovnom selu?", "kukuruz", ["ra\u017E", "p\u0161enica", "zob"], "Najvi\u0161e su se sijali **ra\u017E, p\u0161enica, je\u010Dam i zob**. Kukuruz je u Europu stigao tek kasnije, iz Amerike.")
    ]),
    fact2("gradBolesti", [
      choose("Za\u0161to su u srednjovjekovnim gradovima \u010Desto izbijale zarazne bolesti?", "ulice su bile prljave, a otpad je tekao sredinom ulice", ["ljudi su jeli previ\u0161e mesa", "gradovi su bili na brdima", "nije bilo crkava"], "U blatu i otpadu na ulicama lako su se mno\u017Eile klice, pa su se brzo \u0161irile **zarazne bolesti**."),
      trueFalse("\u017Divot u srednjovjekovnom gradu bio je ugodniji nego danas.", false, "Neto\u010Dno. Ulice su bile blatne i prljave, a \u010Deste su bile **zarazne bolesti** i **po\u017Eari**.")
    ]),
    fact2("gradPozar", [
      choose("Za\u0161to bi vatra u srednjovjekovnom gradu lako zahvatila cijelu ulicu?", "ku\u0107e su bile drvene i zbijene jedna uz drugu", ["nije bilo ki\u0161e", "ljudi su palili vatre na ulici", "ku\u0107e su bile od kamena"], "Ku\u0107e su bile **od drva** i **zbijene jedna uz drugu**, pa se vatra brzo \u0161irila cijelim gradom."),
      trueFalse("Mnoge ku\u0107e u srednjovjekovnim gradovima bile su od drva.", true, "To\u010Dno. Drvene ku\u0107e zbijene jedna uz drugu lako su gorjele, pa su **po\u017Eari** bili velik problem.")
    ]),
    fact2("gradjani", [
      choose("\u010Cime su se gra\u0111ani naj\u010De\u0161\u0107e bavili?", "trgovinom i obrtom", ["lovom i gozbama", "ratovanjem", "uzgojem stoke"], "Gra\u0111ani su se bavili **trgovinom i obrtom**."),
      choose("\u0160to se nalazilo u prizemlju ku\u0107e srednjovjekovnog gra\u0111anina?", "radnja ili du\u0107an", ["\u0161tala za stoku", "kapelica", "zatvor"], "Dolje je bio **du\u0107an ili radionica**, a gore, **na katu**, stanovala je obitelj.")
    ]),
    fact2("plemici", [
      choose("\u010Cime su se plemi\u0107i bavili u slobodno vrijeme?", "lovom i gozbama", ["radom u polju", "trgovinom na tr\u017Enici", "popravljanjem alata"], "Za zabavu su plemi\u0107i i\u0161li u **lov** i prire\u0111ivali velike **gozbe**."),
      choose("Tko je plemi\u0107e zabavljao na gozbama?", "putuju\u0107i zabavlja\u010Di", ["seljaci iz polja", "redovnici", "turski vojnici"], "Na gozbe su dolazili **putuju\u0107i zabavlja\u010Di** koji su pjevali pjesme o ljubavi i juna\u010Dkim djelima."),
      choose("Kakav je bio odnos plemi\u0107a i vladara?", "dobar, zajedno su upravljali dr\u017Eavom", ["vladar ih nije poznavao", "stalno su se borili protiv njega", "nisu smjeli s njim razgovarati"], "Plemi\u0107i su bili **bliski s vladarom** i zajedno s njim upravljali dr\u017Eavom.")
    ]),
    fact2("utvrda", [
      choose("Gdje su plemi\u0107i obi\u010Dno \u017Eivjeli?", "u utvrdama na vrhu brda", ["u seoskim ku\u0107ama", "u gradskim du\u0107anima", "u mlinovima"], "Plemi\u0107i su \u017Eivjeli u **utvrdama na vrhu brda**, a obitelj je stanovala u glavnoj kuli."),
      choose("Za\u0161to su prostorije u utvrdi bile tamne i hladne?", "kroz male prozore ulazilo je malo svjetla, a kamina jo\u0161 nije bilo", ["zidovi su bili od drva", "nisu imali vrata", "utvrde su bile pod zemljom"], "Kroz **male prozore** ulazilo je malo svjetla, a toplinu su **kamini** po\u010Deli davati tek kasnije."),
      choose("Za \u0161to je slu\u017Eila glavna dvorana u plemi\u0107evu stanu?", "za gozbe, zabave, primanje gostiju i sastanke", ["za spremanje \u017Eita", "za dr\u017Eanje stoke", "za kovanje alata"], "**Glavna dvorana** bila je mjesto za gozbe i zabave, za do\u010Deke gostiju, a tu su se plemi\u0107i i sastajali.")
    ]),
    fact2("rat", [
      choose("Koja je bila jedna od glavnih obveza plemi\u0107a?", "pomo\u0107i vladaru u ratu", ["obra\u0111ivati polje", "graditi seoske ku\u0107e", "prodavati na tr\u017Enici"], "Kad bi vladar ratovao, plemi\u0107 je morao i\u0107i s njim u boj. Zato mu je trebala dobra i skupa **ratna oprema**."),
      choose("Za\u0161to je plemi\u0107 morao imati skupu i kvalitetnu ratnu opremu?", "da bude za\u0161ti\u0107en kad poma\u017Ee vladaru u ratu", ["da lak\u0161e ja\u0161e konja", "da ga seljaci ne prepoznaju", "jer ju je dobio od Turaka"], "Plemi\u0107 je morao **pomagati vladaru u ratu**, pa mu je trebala dobra oprema da bude \u0161to bolje **za\u0161ti\u0107en** u borbi.")
    ]),
    fact2("usporedi", [
      choose("\u0160to je bio najve\u0107i problem seljaka?", "glad", ["po\u017Eari u gradu", "previ\u0161e gozbi", "skupa ratna oprema"], "Na selu je zbog malih uroda nedostajalo hrane, pa je bilo **gladi**. U gradu su problem bile **zarazne bolesti**."),
      choose("\u0160to je bio veliki problem u srednjovjekovnim gradovima?", "zarazne bolesti", ["glad zbog slabog uroda", "premalo crkava", "previ\u0161e lova"], "U gradovima su se zbog prljav\u0161tine \u0161irile **zarazne bolesti**, a drvene ku\u0107e \u010Desto su gorjele.")
    ])
  ],
  fixed: []
};

// src/units.ts
var UNITS = [
  { id: "brojevi-do-milijun", grade: 4, title: "Brojevi do milijun", topics: [dek, rijeci, mv, usp, niz] },
  { id: "zadatci-rijecima", grade: 4, title: "Zadatci rije\u010Dima", topics: [zbr, odu, raz, nep, dva] },
  { id: "pisano-zbrajanje-oduzimanje", grade: 4, title: "Pisano zbrajanje i oduzimanje", topics: [pzb, poo, veza, jed, nej] },
  { id: "podatci-i-vjerojatnost", grade: 4, title: "Podatci i vjerojatnost", topics: [tab, gra, vje, vrj] },
  // Priroda i društvo
  { id: "proslost-moje-domovine", grade: 4, title: "Pro\u0161lost moje domovine", topics: [dom, kra, eur, svj] },
  // Matematika (added at the end: the tests address units by index)
  { id: "kut-krug-trokut", grade: 4, title: "Kut, krug i trokut", topics: [kut, kru, tro, ops] }
];

// src/round.ts
var FIXED_CHANCE = 0.25;
var NEXT_LOCK_MS = 600;
function buildRound(unit, n, rng, review = []) {
  const order = shuffle(rng, unit.topics);
  const out = review.slice(0, Math.min(2, n));
  for (let k = 0; out.length < n; k++) {
    const topic = order[k % order.length];
    const useFixed = topic.fixed.length > 0 && rng() < FIXED_CHANCE;
    const g = pick(rng, useFixed ? topic.fixed : topic.gens);
    out.push({ ...g.make(rng), skill: `${topic.id}:${g.name}`, topic: topic.id });
  }
  return out;
}
function startRound(questions) {
  return { questions, index: 0, response: emptyResponse(questions[0]), results: [], phase: "answering" };
}
function roundReducer(s, a) {
  const q = s.questions[s.index];
  switch (a.type) {
    case "respond":
      if (s.phase !== "answering") return s;
      return { ...s, response: a.response };
    case "submit":
      if (s.phase !== "answering" || !isComplete(q, s.response)) return s;
      return { ...s, phase: "feedback", submittedAt: a.at, results: [...s.results, { q, r: s.response, correct: check(q, s.response) }] };
    case "next": {
      if (s.phase !== "feedback") return s;
      if (a.at !== void 0 && s.submittedAt !== void 0 && a.at - s.submittedAt < NEXT_LOCK_MS) return s;
      const index = s.index + 1;
      if (index >= s.questions.length) return { ...s, phase: "done" };
      return { ...s, index, response: emptyResponse(s.questions[index]), phase: "answering" };
    }
  }
}
function score(s) {
  const total = s.results.length;
  const correct = s.results.filter((r) => r.correct).length;
  const stars = total ? Math.round(5 * correct / total) : 0;
  return { correct, total, stars };
}

// src/diagnose.ts
var MAX = 999999;
var nDigits = (n) => String(n).length;
var znamenaka = (k) => k >= 2 && k <= 4 ? `${k}\xA0znamenke` : `${k}\xA0znamenaka`;
var differing = (a, b) => {
  if (a > MAX || b > MAX) return [];
  const x = digitsOf(a), y = digitsOf(b);
  return x.map((_, i) => i).filter((i) => x[i] !== y[i]);
};
function swaps(n) {
  const d = digitsOf(n), out = [];
  for (let i = 0; i < 5; i++) if (d[i] !== d[i + 1]) {
    const e = d.slice();
    [e[i], e[i + 1]] = [e[i + 1], e[i]];
    out.push([Number(e.join("")), i]);
  }
  return out;
}
function shifts(n) {
  const d = digitsOf(n), out = [];
  for (let i = 0; i < 6; i++) if (d[i]) {
    for (const j of [i - 1, i + 1]) if (j >= 0 && j < 6 && !d[j]) {
      const e = d.slice();
      e[j] = e[i];
      e[i] = 0;
      out.push([Number(e.join("")), i, j]);
    }
  }
  return out;
}
function zerosDropped(n, k) {
  const a = String(n), b = String(k);
  if (b.length >= a.length || a[a.length - 1] !== b[b.length - 1]) return false;
  let j = 0;
  for (let i = 0; i < a.length; i++) {
    if (j < b.length && a[i] === b[j]) j++;
    else if (a[i] !== "0") return false;
  }
  return j === b.length;
}
function rightNumber(q) {
  const b = q.body;
  if (b.kind === "blanks" && b.answers.length === 1) return b.answers[0];
  if (b.kind === "pv" || b.kind === "column") return b.answer;
  if (b.kind === "mc" && b.layout !== "cmp") return parseNum(b.options[b.correct]) ?? q.n ?? null;
  return null;
}
function kidNumber(q, r) {
  const b = q.body;
  if (b.kind === "blanks" && r.kind === "blanks" && b.answers.length === 1) return parseNum(r.values[0] ?? "");
  if (b.kind === "pv" && r.kind === "pv") {
    if (!r.cells.some((c) => c !== "")) return null;
    return parseNum(r.cells.map((c) => c === "" ? "0" : c).join(""));
  }
  if (b.kind === "column" && r.kind === "column") {
    const ds = r.digits.slice().reverse(), first = ds.findIndex((c) => c !== "");
    if (first < 0) return null;
    const rest = ds.slice(first);
    return rest.every((c) => /^\d$/.test(c)) ? Number(rest.join("")) : null;
  }
  if (b.kind === "mc" && r.kind === "mc" && b.layout !== "cmp" && r.choice !== null) {
    const opt = b.options[r.choice];
    const v = parseNum(opt);
    if (v !== null) return v;
    if (q.n === void 0) return null;
    if (opt === words(q.n)) return q.n;
    for (const [m] of [...swaps(q.n), ...shifts(q.n).map(([m2]) => [m2])]) if (m > 0 && words(m) === opt) return m;
  }
  return null;
}
function numberMistake(q, n, k) {
  if (k === n) return null;
  const marks = differing(n, k);
  if (q.skill === "mv:digitValue") {
    const i = PLACE_VAL.findIndex((v) => n % v === 0 && n / v < 10);
    const dg = n / PLACE_VAL[i];
    if (k === dg) return {
      id: "digitNotValue",
      title: "Napisana je znamenka, a ne njezina vrijednost.",
      marks: [],
      text: `Znamenka ${dg} je na mjestu **${PLACE_NAMES[i]}**, pa ne vrijedi samo ${dg}, nego **${fmt(n)}**.`
    };
    const j = PLACE_VAL.findIndex((v) => k % v === 0 && k / v === dg);
    if (j >= 0) return {
      id: "valueOffTen",
      title: "Znamenka je na drugom mjestu.",
      marks: [],
      text: `U broju ${fmt(q.n ?? n)} znamenka ${dg} stoji na mjestu **${PLACE_NAMES[i]}**, pa vrijedi **${fmt(n)}**. Na mjestu ${PLACE_NAMES[j]} vrijedila bi ${fmt(k)}.`
    };
  }
  const placePatterns = q.skill !== "mv:conversions";
  if (placePatterns && zerosDropped(n, k)) return {
    id: "zeroMissing",
    title: "Nedostaje nula koja \u010Duva mjesto.",
    marks,
    text: `Broj ${fmt(n)} ima ${znamenaka(nDigits(n))}. Gdje neke jedinice nema, pi\u0161e se **0**. Bez nule se znamenke pomaknu i ispadne ${fmt(k)}, sasvim drugi broj.`
  };
  if (placePatterns) {
    for (const [m, i] of swaps(n)) if (m === k) {
      const kd = digitsOf(k);
      return {
        id: "swap",
        title: "Dvije znamenke su zamijenile mjesta.",
        marks: [i, i + 1],
        text: `U tvom broju ${kd[i]} stoji na mjestu **${PLACES[i]}**, a ${kd[i + 1]} na mjestu **${PLACES[i + 1]}**. To\u010Dno je obrnuto: ${kd[i + 1]} ide u ${PLACES[i]}, a ${kd[i]} u ${PLACES[i + 1]}.`
      };
    }
  }
  if (placePatterns) {
    for (const [m, i, j] of shifts(n)) if (m === k) {
      const d = digitsOf(n)[i];
      return {
        id: "zeroShift",
        title: "Znamenka je na krivom mjestu.",
        marks: [i, j],
        text: `Znamenka ${d} treba biti na mjestu **${PLACES[i]}**, a u tvom broju je na mjestu **${PLACES[j]}**. Na ${PLACES[j]} ide 0.`
      };
    }
  }
  if (q.topic === "niz") {
    const b = q.body;
    const step = q.visual?.type === "numberLine" ? q.visual.step : q.skill === "niz:neighbours" ? 1 : b.kind === "blanks" && b.answers.length > 1 ? Math.abs(b.answers[1] - b.answers[0]) : 0;
    if (step && Math.abs(k - n) === step) return {
      id: "offByStep",
      title: `Jedan korak ${k > n ? "previ\u0161e" : "premalo"}.`,
      marks,
      text: `Tvoj broj ${fmt(k)} je za ${fmt(step)} ${k > n ? "ve\u0107i" : "manji"} od to\u010Dnog. Jedan korak je **${fmt(step)}**. Broji korake polako, jedan po jedan, od po\u010Detnog broja.`
    };
  }
  const ratio = k > n ? k / n : n / k;
  if (n > 0 && k > 0 && [10, 100, 1e3, 1e4, 1e5].includes(ratio)) return {
    id: "valueOffTen",
    title: `Broj je ${fmt(ratio)} puta ${k > n ? "ve\u0107i" : "manji"}.`,
    marks: [],
    text: `Znamenke su dobre, ali su na krivim mjestima. Tvoj broj ${fmt(k)} je ${fmt(ratio)} puta ${k > n ? "ve\u0107i" : "manji"} od ${fmt(n)}.`
  };
  return null;
}
function diagnose(q, r) {
  const b = q.body;
  if (b.kind === "column") return r.kind === "column" ? columnMistake(q, r) : null;
  const geo = geoMistake(q, r);
  if (geo) return geo;
  if (q.calc && b.kind === "blanks" && r.kind === "blanks") {
    const k2 = parseNum(r.values[0] ?? "");
    return k2 === null ? null : calcMistake(q.calc, b.answers[0], k2);
  }
  if ((q.written || q.rel) && b.kind === "mc" && r.kind === "mc" && r.choice !== null && r.choice !== b.correct) {
    const n0 = rightNumber(q), k0 = kidNumber(q, r);
    const d = n0 !== null && k0 !== null ? q.written ? writtenMistake(q.written, n0, k0) : relMistake(q.rel, n0, k0) : null;
    if (d) return d;
  }
  if (b.kind === "mc" && r.kind === "mc" && r.choice !== null && r.choice !== b.correct) {
    if (b.layout === "cmp" && q.visual?.type === "compare") {
      const a = parseNum(q.visual.left), c = parseNum(q.visual.right);
      if (a === null || c === null || a === c) return null;
      const sym = a < c ? "<" : ">";
      if (nDigits(a) !== nDigits(c)) return {
        id: "cmpLength",
        title: "Prvo prebroji znamenke.",
        marks: [],
        text: `${fmt(a)} ima ${znamenaka(nDigits(a))}, a ${fmt(c)} ima ${znamenaka(nDigits(c))}. Broj s vi\u0161e znamenaka je ve\u0107i, pa je ${fmt(a)} **${sym}** ${fmt(c)}.`
      };
      const da = digitsOf(a), dc = digitsOf(c);
      const i = da.findIndex((x, j) => x !== dc[j]);
      const lead = 6 - nDigits(a);
      return {
        id: "cmpFromEnd",
        title: "Uspore\u0111uje se s lijeva.",
        marks: [i],
        text: `${i > lead ? "Znamenke s lijeva su iste sve do mjesta" : "Ve\u0107 na prvom mjestu,"} **${PLACES[i]}**${i > lead ? ". Tamo" : ","} je ${da[i]} ${sym} ${dc[i]}. To odlu\u010Duje: ${fmt(a)} **${sym}** ${fmt(c)}. Ostale znamenke vi\u0161e ne odlu\u010Duju.`
      };
    }
    if (q.n !== void 0 && b.options[r.choice] !== words(q.n)) {
      const right = wordTokens(q.n), chosen = b.options[r.choice].split(" ");
      const diff = right.map((t, i) => t !== chosen[i] ? i : -1).filter((i) => i >= 0);
      if (right.length === chosen.length && diff.length === 1 && /^tisuć[ae]$/.test(right[diff[0]]) && /^tisuć[ae]$/.test(chosen[diff[0]])) return {
        id: "tisuca",
        title: "Tisu\u0107a ili tisu\u0107e?",
        marks: [],
        text: `Odlu\u010Duje zadnja rije\u010D ispred: kad je to dvije, tri ili \u010Detiri, ka\u017Ee se **tisu\u0107e** (dvadeset dvije tisu\u0107e). Ina\u010De se ka\u017Ee **tisu\u0107a** (pet tisu\u0107a, dvanaest tisu\u0107a, dvadeset jedna tisu\u0107a). Ovdje je to\u010Dno \u201E${right.slice(0, diff[0] + 1).join(" ")}\u201D.`
      };
    }
  }
  if (b.kind === "order" && r.kind === "order" && r.picked.length === b.items.length) {
    const sorted = b.items.map((_, i) => i).sort((x, y) => b.dir === "asc" ? b.items[x] - b.items[y] : b.items[y] - b.items[x]);
    if (r.picked.every((p, i) => p === sorted[sorted.length - 1 - i])) return {
      id: "wrongDirection",
      title: "Redoslijed je obrnut.",
      marks: [],
      text: `Tra\u017Ei se redom **${b.dir === "asc" ? "od najmanjeg do najve\u0107eg" : "od najve\u0107eg do najmanjeg"}**, a tvoj red ide obrnuto. Pro\u010Ditaj zadatak jo\u0161 jednom prije prvog dodira.`
    };
  }
  if (b.kind === "blanks" && r.kind === "blanks" && b.answers.length > 1 && q.topic === "niz") {
    const i = b.answers.findIndex((a, j) => parseNum(r.values[j] ?? "") !== a);
    const k2 = i >= 0 ? parseNum(r.values[i] ?? "") : null;
    return i >= 0 && k2 !== null ? numberMistake(q, b.answers[i], k2) : null;
  }
  const n = rightNumber(q), k = kidNumber(q, r);
  if ((q.written || q.rel) && n !== null && k !== null) {
    const d = q.written ? writtenMistake(q.written, n, k) : relMistake(q.rel, n, k);
    if (d) return d;
  }
  if (n !== null && k !== null) return dataMistake(q, n, k) ?? numberMistake(q, n, k);
  return null;
}
function dataMistake(q, n, k) {
  const v = q.visual;
  if (k === n || v?.type !== "dataTable" && v?.type !== "bars") return null;
  const out = (id, title, text) => ({ id, title, text, marks: [] });
  if (v.type === "bars" && q.look === void 0) return k === 2 * n ? out("betweenLines", "Izme\u0111u dva broja su dva razmaka.", `Brojevi na osi stoje uz svaku drugu crtu. Od 0 do ${fmt(k)} su **2 razmaka**, pa jedan vrijedi **${fmt(n)}**.`) : null;
  if (q.look === void 0) return null;
  const items = v.type === "bars" ? v.bars : v.rows;
  const want = items[q.look].label;
  const other = items.find((x, i) => i !== q.look && x.value === k);
  if (other) return out("otherRow", "Pro\u010Ditan je drugi podatak.", `Broj ${fmt(k)} pripada podatku \u201E${other.label}\u201D, a tra\u017Ei se \u201E${want}\u201D. Ondje je **${fmt(n)}**.`);
  if (v.type !== "bars") return null;
  if (v.step > 1 && k === n / v.step) return out("countedGaps", "Izbrojeni su razmaci.", `Stupac \u201E${want}\u201D visok je ${k}\xA0${k === 1 ? "razmak" : "razmaka"}, ali jedan razmak ne vrijedi 1, nego **${fmt(v.step)}**. Zato je to ${fmt(n)}.`);
  if (Math.abs(k - n) <= v.step) return out("betweenLines", "Vrh stupca je na drugom mjestu.", `Stupac \u201E${want}\u201D zavr\u0161ava ${n % v.step ? `na pola puta izme\u0111u ${fmt(n - v.step / 2)} i ${fmt(n + v.step / 2)}` : `to\u010Dno na crti ${fmt(n)}`}. Jedan razmak vrijedi ${fmt(v.step)}.`);
  return null;
}
var opWord = (op) => op === "+" ? "zbrojiti" : "oduzeti";
function calcMistake(c, n, k) {
  if (k === n) return null;
  for (let i = 0; i < c.ops.length; i++) {
    const ops2 = c.ops.slice();
    ops2[i] = ops2[i] === "+" ? "-" : "+";
    const alt = { ...c, ops: ops2 };
    if (calcValue(alt) === k) return {
      id: "wrongOperation",
      title: `Ovdje je trebalo ${opWord(c.ops[i])}.`,
      marks: [],
      text: `Tvoj odgovor ${fmt(k)} dobije se ra\u010Dunom ${calcText(alt)}. Pazi na \u201E${c.keyword}\u201D: ovdje treba ${opWord(c.ops[i])}. ${calcText(c)} = **${fmt(n)}**.`
    };
  }
  const marks = differing(n, k);
  const diff = Math.abs(k - n);
  const p = [10, 100, 1e3, 1e4, 1e5].indexOf(diff);
  if (p >= 0 && c.ops.length === 1) {
    const place = PLACES[4 - p];
    if (c.ops[0] === "+" && k < n) return {
      id: "carry",
      title: "Zaboravljen je prijenos.",
      marks,
      text: `Tvoj zbroj je za ${fmt(diff)} premalen. Kad je zbroj u stupcu 10 ili vi\u0161e, 1 se **prenosi** u sljede\u0107i stupac. Ovdje je trebao do\u0107i u stupac **${place}**.`
    };
    if (c.ops[0] === "-" && k > n) return {
      id: "carry",
      title: "Zaboravljeno je posu\u0111ivanje.",
      marks,
      text: `Tvoja razlika je za ${fmt(diff)} prevelika. Kad se posudi 1 iz susjednog stupca, taj stupac postane **za 1 manji**. Ovdje je to stupac **${place}**.`
    };
  }
  if (marks.length === 1) return {
    id: "columnSlip",
    title: "Gre\u0161ka u jednom stupcu.",
    marks,
    text: `Sve je dobro osim stupca **${PLACES[marks[0]]}**. Izra\u010Dunaj taj stupac jo\u0161 jednom, zajedno s prijenosom ili posudbom.`
  };
  return null;
}
var cell = (p) => p >= 0 && p <= 5 ? [5 - p] : [];
function writtenMistake(w, n, k) {
  if (k === n) return null;
  const { op, a, b } = w;
  const lost = lostCarry(op, a, b, k);
  if (lost) {
    const p = lost.column, next = COLN[p + 1];
    const more = lost.many ? " (i jo\u0161 jedan koji je izostao)" : "";
    if (op === "+") return {
      id: "carry",
      title: "Zaboravljen je prijenos.",
      marks: cell(p + 1),
      text: `U stupcu ${COLN[p]} zbroj je ${lost.sum}. To je 10 ili vi\u0161e, pa se 1 **prenosi** u stupac ${next}. U tvom ra\u010Dunu taj prijenos nedostaje${more}, zato je tvoj zbroj ${fmt(k)}, a to\u010Dan je ${fmt(n)}.`
    };
    if (digitAt(a, p + 1) === 0) return {
      id: "zeroBorrow",
      title: "Posu\u0111ivanje preko nule.",
      marks: cell(p + 1),
      text: `U stupcu ${COLN[p]} gornja znamenka je premala, pa treba posuditi. U stupcu ${next} gore je 0, a iz nule se ne mo\u017Ee posuditi. Posudi iz prvog stupca slijeva koji nije 0: on postane za 1 manji, nule izme\u0111u postanu **9**. U tvom ra\u010Dunu to je izostalo${more}, zato je tvoja razlika ${fmt(k)}, a to\u010Dna je ${fmt(n)}.`
    };
    return {
      id: "borrow",
      title: "Zaboravljeno je posu\u0111ivanje.",
      marks: cell(p + 1),
      text: `U stupcu ${COLN[p]} gornja znamenka (${lost.sum}) je premala, pa se posudi 1 iz stupca ${next}. Taj stupac zato postane **za 1 manji**. U tvom ra\u010Dunu to je izostalo${more}, zato je tvoja razlika ${fmt(k)}, a to\u010Dna je ${fmt(n)}.`
    };
  }
  if (op === "-") {
    const sw = swappedDigits(a, b);
    if (sw && sw.value === k) {
      const t = digitAt(a, sw.column), s = digitAt(b, sw.column);
      return {
        id: "subSwap",
        title: "Manja znamenka je oduzeta od ve\u0107e.",
        marks: cell(sw.column),
        text: `U stupcu ${COLN[sw.column]} gore je ${t}, a dolje ${s}. Gornja znamenka je manja, pa se ne ra\u010Duna ${s} \u2212 ${t}. Treba posuditi 1 iz sljede\u0107eg stupca: ${t + 10} \u2212 ${s} = **${t + 10 - s}**.`
      };
    }
  }
  const marks = differing(n, k);
  if (marks.length === 1) return {
    id: "columnSlip",
    title: "Gre\u0161ka u jednom stupcu.",
    marks,
    text: `Sve je dobro osim stupca **${COLN[5 - marks[0]]}**. Izra\u010Dunaj taj stupac jo\u0161 jednom, zajedno s prijenosom ili posudbom.`
  };
  return null;
}
function relMistake(r, n, k) {
  if (k === n) return null;
  const { kind, a, b } = r;
  if (kind === "add" && k === a + b) return {
    id: "wrongOperation",
    title: "Ovdje treba oduzeti.",
    marks: [],
    text: `Tvoj odgovor ${fmt(k)} dobije se zbrajanjem ${fmt(b)} + ${fmt(a)}. Ovdje je poznat zbroj ${fmt(b)}, a tra\u017Ei se jedan pribrojnik, pa se **oduzima**: ${fmt(b)} \u2212 ${fmt(a)} = **${fmt(n)}**.`
  };
  if (kind === "minuend" && k === Math.abs(b - a)) return {
    id: "wrongOperation",
    title: "Ovdje treba zbrojiti.",
    marks: [],
    text: `Nepoznati umanjenik je ve\u0107i od razlike. Razlika ${fmt(b)} i umanjitelj ${fmt(a)} se **zbrajaju**: ${fmt(b)} + ${fmt(a)} = **${fmt(n)}**.`
  };
  if (kind === "subtrahend" && k === a + b) return {
    id: "wrongOperation",
    title: "Ovdje treba oduzeti.",
    marks: [],
    text: `Tvoj odgovor ${fmt(k)} dobije se zbrajanjem ${fmt(a)} + ${fmt(b)}. Umanjitelj se dobije oduzimanjem: umanjenik \u2212 razlika, ${fmt(a)} \u2212 ${fmt(b)} = **${fmt(n)}**.`
  };
  if ((kind === "min" || kind === "max") && k === b) return {
    id: "boundary",
    title: "Granica nije rje\u0161enje.",
    marks: [],
    text: `Broj ${fmt(k)} je granica: za njega se dobije jednakost, a ne nejednakost. Znak ${kind === "min" ? ">" : "<"} granicu ne uklju\u010Duje. ${kind === "min" ? "Najmanji prirodni broj ve\u0107i od" : "Najve\u0107i prirodni broj manji od"} ${fmt(b)} je **${fmt(n)}**.`
  };
  return null;
}
function columnMistake(q, r) {
  const b = q.body;
  if (b.kind !== "column") return null;
  const cc = columnCheck(q, r), p = cc.firstWrong;
  if (p < 0) return null;
  const place = p < COLN.length ? COLN[p] : `${p + 1}. mjesta`;
  const kid = r.digits[p] !== void 0 && /^\d$/.test(r.digits[p]) ? Number(r.digits[p]) : null;
  const want = digitAt(b.answer, p);
  const marks = p <= 5 ? [5 - p] : [];
  const out = (d2) => ({ ...d2, marks, column: p });
  const w = q.written ?? { op: b.op, a: b.rows[0], b: b.rows[1] };
  const written = r.carries[p] !== void 0 && /^\d$/.test(r.carries[p]);
  if (kid !== null && p >= 1) {
    const before = COLN[p - 1];
    if (b.op === "+") {
      if (b.carries[p] === 1 && kid === (want + 9) % 10) return out(written && r.carries[p] === "1" ? { id: "carry", title: "Prijenos je napisan, ali nije zbrojen.", text: `Iznad stupca ${place} stoji prijenos 1. Treba ga **zbrojiti** s ostalim znamenkama tog stupca, a ti si ga presko\u010Dio. To\u010Dna znamenka ovdje je **${want}**.` } : { id: "carry", title: "Zaboravljen je prijenos.", text: `Zbroj u stupcu ${before} je 10 ili vi\u0161e, pa se 1 **prenosi** u stupac ${place}. U tvom ra\u010Dunu taj prijenos nedostaje. To\u010Dna znamenka u stupcu ${place} je **${want}**.` });
      if (b.carries[p] === null && kid === (want + 1) % 10) return out({
        id: "carryExtra",
        title: "Prijenos bez potrebe.",
        text: `Zbroj u stupcu ${before} je manji od 10, pa se ni\u0161ta **ne prenosi**. U stupcu ${place} se zbrajaju samo znamenke tog stupca, a to\u010Dna znamenka je **${want}**.`
      });
    } else if (b.carries[p] === null && kid === (want + 9) % 10) return out({
      id: "carryExtra",
      title: "Posu\u0111eno je bez potrebe.",
      text: `U stupcu ${before} gornja znamenka nije manja od donje, pa se **ne posu\u0111uje**. Stupac ${place} ostaje kakav jest, a to\u010Dna znamenka je **${want}**.`
    });
  }
  const k = kidNumber(q, r);
  const d = k !== null ? writtenMistake(w, b.answer, k) : null;
  if (d) return { ...d, marks, column: p };
  return out({
    id: "columnSlip",
    title: `Gre\u0161ka je u stupcu ${place}.`,
    text: `Ra\u010Dunaj stupac po stupac, zdesna. Prva gre\u0161ka je u stupcu **${place}**. Izra\u010Dunaj taj stupac jo\u0161 jednom, zajedno s prijenosom ili posudbom.`
  });
}

// src/theory.ts
var REMINDERS = [
  {
    id: "nule",
    topic: "dek",
    title: "Nula \u010Duva mjesto",
    rule: "\u0160esteroznamenkasti broj ima **6 mjesta**: ST, DT, T, S, D, J. Ako neke jedinice **nema**, na njezino mjesto pi\u0161e se **0**. Ina\u010De se sve znamenke pomaknu i broj postane drugi.",
    example: "4\xA0ST + 2\xA0T + 7\xA0J = **402\xA0007**, a ne 427",
    tip: "Prvo nacrtaj tablicu ST \xB7 DT \xB7 T \xB7 S \xB7 D \xB7 J, upi\u0161i \u0161to ima\u0161, a u prazna mjesta stavi 0."
  },
  {
    id: "rastavi",
    topic: "dek",
    title: "Rastavljanje broja",
    rule: "Za **svaku znamenku** koja nije 0 napi\u0161e se koliko je ima i **na kojem je mjestu**. Nule se ne pi\u0161u u rastavu, ali one odre\u0111uju mjesto ostalih znamenaka.",
    example: "703\xA0050 = **7\xA0ST + 3\xA0T + 5\xA0D**",
    tip: "Mjesta se broje s desna: J, D, S, T, DT, ST."
  },
  {
    id: "rijeci",
    topic: "rijeci",
    title: "Kako \u010Ditamo velike brojeve",
    rule: "Veliki broj se dijeli na **dva dijela**: zadnje tri znamenke su ostatak, a sve lijevo od njih su **tisu\u0107e**. Svaki dio se \u010Dita kao obi\u010Dno.\nIza dvije, tri ili \u010Detiri ka\u017Ee se **tisu\u0107e** (\u0161ezdeset tri tisu\u0107e). Ina\u010De se ka\u017Ee **tisu\u0107a** (pet tisu\u0107a, dvanaest tisu\u0107a, dvadeset jedna tisu\u0107a).",
    example: "307\xA0060 \u2192 **tristo sedam tisu\u0107a** | **\u0161ezdeset**",
    pairs: [["dvjesto", "200"], ["dvadeset", "20"], ["tristo", "300"], ["trideset", "30"]]
  },
  {
    id: "vrijednost",
    topic: "mv",
    title: "Mjesto odre\u0111uje vrijednost",
    rule: "Ista znamenka vrijedi razli\u010Dito, ovisno o tome **na kojem je mjestu**.",
    example: "5 u J = 5 \xB7 u D = 50 \xB7 u S = 500 \xB7 u T = 5\xA0000 \xB7 u DT = 50\xA0000 \xB7 u ST = **500\xA0000**",
    tip: "Vrijednost je znamenka, a iza nje onoliko nula koliko je mjesta desno od nje."
  },
  {
    id: "pretvaranje",
    topic: "mv",
    title: "Ljestve dekadskih jedinica",
    rule: "Svaka jedinica je **10 puta ve\u0107a** od one desno od nje. Jedna stepenica je jedna nula vi\u0161e.",
    example: "1\xA0ST = 10\xA0DT = 100\xA0T = 1\xA0000\xA0S = 10\xA0000\xA0D = **100\xA0000\xA0J**",
    tip: "ST je 5 stepenica iznad J, pa je 1\xA0ST = 1 i pet nula = 100\xA0000\xA0J."
  },
  {
    id: "zaJedan",
    topic: "mv",
    title: "Za 1 DT ve\u0107i, za 1 ST manji",
    rule: "\u201EZa 1\xA0DT ve\u0107i\u201D zna\u010Di: dodaj **10\xA0000**. Mijenja se samo znamenka na mjestu DT. Ako je ondje 9, postaje 0, a mjesto lijevo dobije 1 vi\u0161e.",
    example: "593\xA0678 + 1\xA0DT + 1\xA0D = **603\xA0688**",
    tip: "Prvo na\u0111i mjesto, pa promijeni samo njega."
  },
  {
    id: "usporedi",
    topic: "usp",
    title: "Kako uspore\u0111ujemo brojeve",
    rule: "1. **Prebroji znamenke.** Broj s vi\u0161e znamenaka je ve\u0107i.\n2. Ako ih je jednako, uspore\u0111uj **s lijeva**: ST, pa DT, pa T\u2026\n3. Prvo mjesto na kojem se razlikuju **odlu\u010Duje**.",
    example: "4**6**5\xA0202 > 4**5**6\xA0301, jer je 6\xA0DT > 5\xA0DT",
    tip: "Otvorena strana znaka > uvijek gleda prema ve\u0107em broju, kao gladni krokodil."
  },
  {
    id: "poredaj",
    topic: "usp",
    title: "Poredaj brojeve",
    rule: "Prvo na\u0111i **najmanji** broj (najmanje znamenaka, pa najmanja prva znamenka), zapi\u0161i ga i prekri\u017Ei. Onda ponovi s ostalima.",
    example: "45\xA0504 < 405\xA0450 < 450\xA0045 < 450\xA0450",
    tip: "\u201EVe\u0107i od a, a manji od b\u201D zna\u010Di da je broj **izme\u0111u**, ne smije biti jednak ni a ni b."
  },
  {
    id: "znamenke",
    topic: "usp",
    title: "Najve\u0107i i najmanji broj od znamenaka",
    rule: "**Najve\u0107i:** znamenke od najve\u0107e prema najmanjoj. **Najmanji:** od najmanje, ali broj ne smije po\u010Deti nulom, pa prvo ide najmanja znamenka koja nije 0, a odmah iza nje 0.",
    example: "0, 8, 3, 2, 4, 9 \u2192 najve\u0107i **984\xA0320**, najmanji **203\xA0489**"
  },
  {
    id: "niz",
    topic: "niz",
    title: "Nizovi po pravilu",
    rule: "1. Oduzmi dva susjedna broja, to je **korak**.\n2. Provjeri korak i na sljede\u0107em paru.\n3. Dodaj ili oduzmi korak, a pazi na prijelaz preko 9.",
    example: "274\xA0998 \u2192 274\xA0999 \u2192 **275\xA0000** \u2192 275\xA0001",
    tip: "Kod koraka 1\xA0000 mijenja se mjesto T, kod koraka 10\xA0000 mjesto DT. Ostala mjesta ostaju ista."
  },
  {
    id: "susjedi",
    topic: "niz",
    title: "Prethodnik i sljedbenik",
    rule: "**Prethodnik** je za 1 manji, stoji ispred. **Sljedbenik** je za 1 ve\u0107i, stoji iza.",
    example: "**399\xA0999** \u2190 400\xA0000 \u2192 **400\xA0001**",
    tip: "Kad se od broja s nulama na kraju oduzme 1, nule postanu devetke: 70\xA0000 \u2212 1 = 69\xA0999."
  },
  {
    id: "pravac",
    topic: "niz",
    title: "Brojevni pravac",
    rule: "1. Pogledaj prvi i zadnji broj.\n2. Izra\u010Dunaj koliko vrijedi **jedan razmak**: razlika podijeljena brojem razmaka.\n3. Broji crtice od po\u010Detka do strelice.",
    example: "999\xA0990 \u2026 1\xA0000\xA0000, 10 razmaka \u2192 1 razmak = 1, pa je 4 razmaka nakon 999\xA0990 broj **999\xA0994**",
    tip: "999\xA0994 ima 6 znamenaka kao i susjedi na pravcu, a ne 5."
  },
  {
    id: "pisanoZbrajanje",
    topic: "zbr",
    title: "Pisano zbrajanje",
    rule: "Brojeve potpi\u0161i tako da su **jedinice ispod jedinica**, desetice ispod desetica i tako dalje. Zbraja se **zdesna**. Ako je zbroj u stupcu 10 ili vi\u0161e, zapi\u0161i jedinice, a **1 prenesi** u sljede\u0107i stupac.\nRije\u010Di **ukupno, zajedno, jo\u0161** obi\u010Dno zna\u010De zbrajanje.",
    example: "4\xA0835 + 2\xA0678 = **7\xA0513**",
    tip: "Provjeri oduzimanjem: 7\xA0513 \u2212 2\xA0678 = 4\xA0835."
  },
  {
    id: "pisanoOduzimanje",
    topic: "odu",
    title: "Pisano oduzimanje",
    rule: "Ve\u0107i broj ide gore, manji ispod, jedinice ispod jedinica. Oduzima se **zdesna**. Ako je gornja znamenka manja, **posudi** 1 od susjednog stupca: gornja dobije 10 vi\u0161e, a susjedna postane za 1 manja.\nRije\u010Di **ostalo, preostalo, prodano, platila** obi\u010Dno zna\u010De oduzimanje.",
    example: "500\xA0000 \u2212 123\xA0456 = **376\xA0544**",
    tip: "Provjeri zbrajanjem: 376\xA0544 + 123\xA0456 = 500\xA0000."
  },
  {
    id: "zaKoliko",
    topic: "raz",
    title: "Za koliko vi\u0161e, za koliko manje",
    rule: "**Za koliko** je jedan broj ve\u0107i ili manji od drugoga, dobiva se **oduzimanjem**: ve\u0107i \u2212 manji.\nPazi: \u201Eb **vi\u0161e od** a\u201D zna\u010Di a + b, a \u201Eb **manje od** a\u201D zna\u010Di a \u2212 b.",
    example: "Ana 12\xA0400, Marko 3\xA0100 vi\u0161e \u2192 Marko ima 12\xA0400 + 3\xA0100 = **15\xA0500**"
  },
  {
    id: "pocetak",
    topic: "nep",
    title: "Kad se tra\u017Ei po\u010Detak",
    rule: "Ako je ne\u0161to **oduzeto** (prodano, potro\u0161eno) i znamo koliko je ostalo, po\u010Detak se dobiva **zbrajanjem**: ostalo + oduzeto.\nAko je ne\u0161to **dodano** i znamo koliko je bilo na kraju, po\u010Detak se dobiva **oduzimanjem**: kraj \u2212 dodano.",
    example: "Prodano 3\xA0200, ostalo 5\xA0800 \u2192 na po\u010Detku 5\xA0800 + 3\xA0200 = **9\xA0000**",
    tip: "Provjeri tako da pri\u010Du ispri\u010Da\u0161 od po\u010Detka s dobivenim brojem."
  },
  {
    id: "dvaKoraka",
    topic: "dva",
    title: "Zadatak u dva koraka",
    rule: "Rastavi pri\u010Du na **dva dijela** i ra\u010Dunaj redom: prvo ono \u0161to se dogodilo prvo, pa ono drugo. Svaki me\u0111urezultat zapi\u0161i.",
    example: "8\xA0000 kg + 1\xA0500 kg = 9\xA0500 kg, pa 9\xA0500 kg \u2212 2\xA0700 kg = **6\xA0800 kg**"
  },
  {
    id: "zbrojStupci",
    topic: "pzb",
    title: "Pisano zbrajanje po stupcima",
    rule: "Brojeve potpi\u0161i tako da su **jedinice ispod jedinica**, desetice ispod desetica i tako dalje. Zbrajaj **zdesna**. Ako je zbroj u stupcu 10 ili vi\u0161e, napi\u0161i samo jedinice, a **1 prenesi** u sljede\u0107i stupac i ondje je pribroji.",
    example: `${fmt(4835)} + ${fmt(2678)} = **${fmt(7513)}**`,
    tip: "Prenesenu 1 ne zaboravi: u stupcu desetica ovdje je 3 + 7 + 1 = 11."
  },
  {
    id: "zbrojDevetke",
    topic: "pzb",
    title: "Prijenos kroz devetke",
    rule: "Kad je u brojevima mnogo devetki, prijenos putuje **dalje, stupac po stupac**: 9 + 1 = 10, napi\u0161i 0, a 1 opet prenesi. Zato se kraj broja \u010Desto pretvori u nule.",
    example: `${fmt(48999)} + ${fmt(1347)} = **${fmt(50346)}**`,
    tip: `Provjeri oduzimanjem: ${fmt(50346)} \u2212 ${fmt(1347)} = ${fmt(48999)}.`
  },
  {
    id: "razlikaStupci",
    topic: "poo",
    title: "Pisano oduzimanje po stupcima",
    rule: "Ve\u0107i broj ide gore, manji ispod, **jedinice ispod jedinica**. Oduzimaj **zdesna**. Ako je gornja znamenka manja od donje, **posudi** 1 iz sljede\u0107eg stupca: gornja znamenka dobije 10 vi\u0161e, a sljede\u0107i stupac postane **za 1 manji**.",
    example: `${fmt(7513)} \u2212 ${fmt(2678)} = **${fmt(4835)}**`,
    tip: `Provjeri zbrajanjem: ${fmt(4835)} + ${fmt(2678)} = ${fmt(7513)}.`
  },
  {
    id: "razlikaNule",
    topic: "poo",
    title: "Posu\u0111ivanje preko nule",
    rule: "Iz nule se ne mo\u017Ee posuditi. Posudi iz **prvog stupca slijeva koji nije 0**: on postane za 1 manji, nule izme\u0111u njega i tvog stupca postanu **9**, a tvoj stupac dobije 10.\nU broju 50\xA0000 prva znamenka 5 postane 4, tri nule postanu 9, a zadnja nula postane 10.",
    example: `${fmt(5e4)} \u2212 ${fmt(23476)} = **${fmt(26524)}**`,
    tip: `Provjeri zbrajanjem: ${fmt(26524)} + ${fmt(23476)} = ${fmt(5e4)}.`
  },
  {
    id: "nepoznatiClan",
    topic: "veza",
    title: "Nepoznati pribrojnik, umanjenik i umanjitelj",
    rule: "**Pribrojnik** = zbroj \u2212 poznati pribrojnik.\n**Umanjenik** = razlika + umanjitelj.\n**Umanjitelj** = umanjenik \u2212 razlika.",
    example: `\u25A1 + ${fmt(3456)} = ${fmt(9e3)}, pa je \u25A1 = ${fmt(9e3)} \u2212 ${fmt(3456)} = **${fmt(5544)}**`,
    tip: "Upi\u0161i broj na mjesto kvadrati\u0107a i provjeri je li jednakost to\u010Dna."
  },
  {
    id: "provjera",
    topic: "veza",
    title: "Provjera zbrajanjem i oduzimanjem",
    rule: "Zbrajanje i oduzimanje su **obrnute radnje**.\nOduzimanje provjeravamo zbrajanjem: **razlika + umanjitelj = umanjenik**.\nZbrajanje provjeravamo oduzimanjem: **zbroj \u2212 pribrojnik = drugi pribrojnik**.",
    example: `${fmt(9e3)} \u2212 ${fmt(3456)} = ${fmt(5544)}, jer je ${fmt(5544)} + ${fmt(3456)} = **${fmt(9e3)}**`,
    tip: "Ako provjera ne vrati prvi broj, negdje je pogre\u0161ka."
  },
  {
    id: "slovoBroj",
    topic: "jed",
    title: "Slovo je broj",
    rule: "U jednakosti **slovo** (x, n, a \u2026) zna\u010Di broj koji tra\u017Eimo. Rje\u0161ava se kao zadatak s kvadrati\u0107em: odlu\u010Di koja je radnja potrebna, pa izra\u010Dunaj. Obje strane jednakosti moraju imati **istu vrijednost**.",
    example: `x + ${fmt(1250)} = ${fmt(4e3)}, pa je x = ${fmt(4e3)} \u2212 ${fmt(1250)} = **${fmt(2750)}**`,
    tip: `Zamijeni slovo brojem: ${fmt(2750)} + ${fmt(1250)} = ${fmt(4e3)}. To\u010Dno!`
  },
  {
    id: "objeStrane",
    topic: "jed",
    title: "Prvo izra\u010Dunaj stranu s ra\u010Dunom",
    rule: "Ako je s jedne strane jednakosti **ra\u010Dun**, prvo ga izra\u010Dunaj. To je vrijednost cijele strane. Zatim tra\u017Ei nepoznati broj kao i prije.",
    example: `x + ${fmt(1250)} = ${fmt(3e3)} + ${fmt(1e3)}, ${fmt(3e3)} + ${fmt(1e3)} = ${fmt(4e3)}, pa je x = ${fmt(4e3)} \u2212 ${fmt(1250)} = **${fmt(2750)}**`
  },
  {
    id: "usporediIzraze",
    topic: "nej",
    title: "Usporedi izraze",
    rule: "Prvo **izra\u010Dunaj** svaki izraz, pa usporedi dobivene brojeve. Znak <, = ili > stavlja se tek na kraju.",
    example: `${fmt(4500)} + ${fmt(3200)} < ${fmt(9e3)} \u2212 ${fmt(1e3)}, jer je ${fmt(7700)} < ${fmt(8e3)}`,
    tip: "Otvorena strana znaka uvijek gleda prema ve\u0107em broju."
  },
  {
    id: "nejednadzba",
    topic: "nej",
    title: "Najmanji i najve\u0107i broj u nejednakosti",
    rule: "Izra\u010Dunaj **granicu**. Znak < ili > granicu **ne uklju\u010Duje**. Prirodni brojevi su 1, 2, 3 \u2026\nKad x mora biti **ve\u0107i** od granice g, najmanji je **g + 1**. Kad mora biti **manji** od g, najve\u0107i je **g \u2212 1**.",
    example: `x + ${fmt(2300)} > ${fmt(5e3)}, granica je ${fmt(2700)}, pa je najmanji x = **${fmt(2701)}**`,
    tip: `Sam broj ${fmt(2700)} nije rje\u0161enje: ${fmt(2700)} + ${fmt(2300)} = ${fmt(5e3)}, a to nije ve\u0107e od ${fmt(5e3)}.`
  },
  {
    id: "tablica",
    topic: "tab",
    title: "Kako \u010Ditamo tablicu",
    rule: "Prvo pro\u010Ditaj **naslov** i **zaglavlje**: govore \u0161to brojevi zna\u010De. Zatim na\u0111i **redak** koji se tra\u017Ei i pro\u010Ditaj broj u njemu.",
    example: "Posu\u0111ene knjige: travanj **86**, svibanj **124**. U svibnju su posu\u0111ene **124** knjige.",
    tip: "Prstom prati redak slijeva nadesno, da oko ne sko\u010Di u susjedni."
  },
  {
    id: "tablicaRacun",
    topic: "tab",
    title: "Ra\u010Dunanje s podatcima",
    rule: "**Koliko vi\u0161e?** Oduzmi manji broj od ve\u0107eg. **Koliko zajedno?** Zbroji. Ako nedostaje jedan broj, od **zbroja svih** oduzmi brojeve koje zna\u0161.",
    example: `Travanj ${86}, svibanj ${124}: u svibnju je ${124} \u2212 ${86} = **${124 - 86}** vi\u0161e`,
    tip: "Rije\u010D \u201Evi\u0161e\u201D u pitanju \u201Ekoliko vi\u0161e\u201D zna\u010Di oduzimanje, ne zbrajanje."
  },
  {
    id: "grafikon",
    topic: "gra",
    title: "Kako \u010Ditamo stup\u010Dasti grafikon",
    rule: "\u0160to je **stupac vi\u0161i**, to je broj ve\u0107i. Od **vrha stupca** pogledaj ravno ulijevo, do osi s brojevima. Prvo odredi koliko vrijedi **jedan razmak**.",
    example: "Na osi pi\u0161e 0, 20, 40, a izme\u0111u su po 2 razmaka. Jedan razmak vrijedi 20 : 2 = **10**.",
    tip: "Ako stupac zavr\u0161i na pola razmaka, uzmi broj to\u010Dno u sredini."
  },
  {
    id: "sigurno",
    topic: "vje",
    title: "Sigurno, mogu\u0107e ili nemogu\u0107e",
    rule: "**Siguran** doga\u0111aj mora se dogoditi. **Nemogu\u0107** doga\u0111aj ne mo\u017Ee se dogoditi. Ako se mo\u017Ee dogoditi, ali i ne mora, doga\u0111aj je **mogu\u0107, ali nije siguran**.",
    example: "Igra\u0107a kocka (1 do 6): broj manji od 7 je **sigurno**, broj 4 je **mogu\u0107e**, broj 9 je **nemogu\u0107e**.",
    tip: "Pitaj se: mora li se dogoditi? Ako ne mora, mo\u017Ee li se uop\u0107e dogoditi?"
  },
  {
    id: "vjerojatnije",
    topic: "vrj",
    title: "\u0160to je vjerojatnije?",
    rule: "**Prebroji**. Ono \u010Dega ima vi\u0161e, **vjerojatnije** je izvu\u0107i. Ono \u010Dega ima manje, **manje je vjerojatno**. Ako ih je jednako, **jednako je vjerojatno**.",
    example: "U vre\u0107ici: 5 crvenih i 2 plave. **Vjerojatnije** je izvu\u0107i crvenu.",
    tip: "Vjerojatnije ne zna\u010Di sigurno: i dalje mo\u017Ee\u0161 izvu\u0107i plavu."
  },
  {
    id: "vrsteKutova",
    topic: "kut",
    title: "Pravi, \u0161iljasti i tupi kut",
    rule: "**Pravi kut** je kao ugao lista papira. **\u0160iljasti kut** je manji od pravog. **Tupi kut** je ve\u0107i od pravog.",
    example: "Prisloni ugao papira uz kut. Krak je unutar papira: **\u0161iljasti**. Krak viri izvan papira: **tupi**.",
    tip: "Duljina krakova ne mijenja kut. Gleda se samo koliko su krakovi razmaknuti."
  },
  {
    id: "dijeloviKuta",
    topic: "kut",
    title: "Dijelovi kuta",
    rule: "Kut ima jedan **vrh** i dva **kraka**. To\u010Dka **pripada kutu** ako je izme\u0111u krakova ili na kraku.",
    example: "Kut s vrhom **V** i krakovima **a** i **b**."
  },
  {
    id: "krugKruznica",
    topic: "kru",
    title: "Krug i kru\u017Enica",
    rule: "**Kru\u017Enica** je samo zaobljena crta. **Krug** je ta crta zajedno sa svime \u0161to je unutar nje.",
    example: "Obru\u010D je kao **kru\u017Enica**, a nov\u010Di\u0107 je kao **krug**.",
    tip: "To\u010Dka na kru\u017Enici pripada i krugu. Sredi\u0161te pripada krugu, ali ne i kru\u017Enici."
  },
  {
    id: "polumjer",
    topic: "kru",
    title: "Sredi\u0161te i polumjer",
    rule: "**Polumjer** je du\u017Eina od **sredi\u0161ta** do bilo koje to\u010Dke kru\u017Enice. Svi polumjeri iste kru\u017Enice **jednako su dugi**.",
    example: "Od sredi\u0161ta S do to\u010Dke T na kru\u017Enici je 4 cm. Polumjer je **4 cm**.",
    tip: "Mjeri od sredi\u0161ta, a ne s jednog kraja kruga na drugi."
  },
  {
    id: "dijeloviTrokuta",
    topic: "tro",
    title: "Vrhovi, stranice i kutovi trokuta",
    rule: "Trokut ima **3 vrha** (A, B, C), **3 stranice** (a, b, c) i **3 kuta**. Stranica a je **nasuprot** vrhu A, b nasuprot vrhu B, a c nasuprot vrhu C.",
    example: "Stranica **a** spaja vrhove **B i C**, zato ne dodiruje vrh **A**.",
    tip: "U imenu stranice i vrhova koje ona spaja pojave se sva tri slova: a, B, C."
  },
  {
    id: "opsegTrokuta",
    topic: "ops",
    title: "Opseg trokuta",
    rule: "**Opseg** je zbroj duljina svih triju stranica: **a + b + c**. Ako zna\u0161 opseg i dvije stranice, tre\u0107u dobije\u0161 tako da od opsega **oduzme\u0161 obje** poznate.",
    example: "a = 5 cm, b = 7 cm, c = 8 cm. Opseg je 5 + 7 + 8 = **20 cm**.",
    tip: "Zamisli da hoda\u0161 uz rub trokuta jedan cijeli krug i zbroji\u0161 put."
  },
  // Priroda i društvo: Prošlost moje domovine (one card per big idea of each lesson).
  {
    id: "pid-doseljenje",
    topic: "dom",
    title: "Hrvati dolaze u novu domovinu",
    rule: "Hrvati su se u **7. stolje\u0107u** doselili iz **Bijele Hrvatske** u **Dalmaciju**. Do po\u010Detka 9. stolje\u0107a osnovali su prve dr\u017Eave, **kne\u017Eevine**, a na njihovu \u010Delu bili su **knezovi**.",
    example: "Tri kne\u017Eevine: **Hrvatska** (najve\u0107a, od mora do Kupe), **Donja Panonija** (izme\u0111u Kupe i Drave) i **Neretvanska** (na jugu, uz Neretvu).",
    tip: "Kupa dijeli Hrvatsku i Donju Panoniju. Neretvanska je uz Neretvu, kako joj i ime ka\u017Ee."
  },
  {
    id: "pid-krscanstvo",
    topic: "dom",
    title: "Hrvati postaju kr\u0161\u0107ani",
    rule: "Hrvati su kr\u0161\u0107anstvo upoznali u **Dalmaciji**. Prelazak je trajao **nekoliko stolje\u0107a**, a ve\u0107ina ga je prihvatila do kraja 9. stolje\u0107a. S kr\u0161\u0107anstvom su do\u0161li pismenost, umjetnost i kultura.",
    example: "**Vi\u0161eslavova krstionica** (po\u010Detak 9. stolje\u0107a) toliko je velika jer su se krstili odrasli."
  },
  {
    id: "pid-knezovi",
    topic: "kra",
    title: "Knezovi i prvi kralj",
    rule: "U 9. stolje\u0107u vladali su **knez Trpimir** (po njemu **Trpimirovi\u0107i**) i **knez Branimir**, kojeg je papa priznao kao samostalnog vladara. U **10. stolje\u0107u** Hrvatska postaje **kraljevstvo**, a prvi kralj je **Tomislav**.",
    example: "Natpis \u201E**Branimir, knez Hrvata**\u201D: hrvatsko ime prvi put uklesano u kamen.",
    tip: "Redom: knez Trpimir, knez Branimir, kralj Tomislav, kralj Zvonimir."
  },
  {
    id: "pid-vrhunac",
    topic: "kra",
    title: "Vrhunac mo\u0107i i Ba\u0161\u0107anska plo\u010Da",
    rule: "U **11. stolje\u0107u** Hrvatska je na vrhuncu mo\u0107i za **Petra Kre\u0161imira IV.** (\u0160ibenik je \u201EKre\u0161imirov grad\u201D) i **Zvonimira** (Knin je \u201EZvonimirov grad\u201D). Pisalo se **latinicom, glagoljicom i \u0107irilicom**.",
    example: "**Ba\u0161\u0107anska plo\u010Da**, otok Krk: glagoljica, hrvatski jezik, \u201E**Zvonimir, kralj hrvatski**\u201D."
  },
  {
    id: "pid-zajednice",
    topic: "eur",
    title: "Hrvatska u zajednici s drugima",
    rule: "Zvonimir nije ostavio sina nasljednika, pa po\u010Detkom 12. stolje\u0107a vlast preuzimaju **ma\u0111arski kraljevi** (**Ugarsko-Hrvatsko Kraljevstvo**). U 16. stolje\u0107u Hrvati biraju **Habsburgovce** (**Habsbur\u0161ka Monarhija**). Istrom i Dalmacijom vlada **Venecija**, a **Dubrovnik** je samostalan.",
    example: "Redom: hrvatski vladari, Ugarsko-Hrvatsko Kraljevstvo, Habsbur\u0161ka Monarhija.",
    tip: "Godine: 1102. s Ma\u0111arima, 1527. s Habsburgovcima."
  },
  {
    id: "pid-ban",
    topic: "eur",
    title: "Ban, Sabor i plemi\u0107i",
    rule: "**Ban** je kraljev zamjenik: upravlja Hrvatskom, zapovijeda vojskom i predsjeda **Saborom**. Sabor je skup plemi\u0107a koji raspravlja o va\u017Enim pitanjima. Najmo\u0107nije obitelji su **Zrinski i Frankopani**.",
    example: "Ban = kraljev zamjenik + zapovjednik vojske + predsjednik Sabora."
  },
  {
    id: "pid-turci",
    topic: "eur",
    title: "Stogodi\u0161nji rat s Turcima",
    rule: "Turci sti\u017Eu sredinom 15. stolje\u0107a. **1493.** Hrvati su pora\u017Eeni na **Krbavskom polju**, a **1593.** pobje\u0111uju **kod Siska** i zaustavljaju turska osvajanja.",
    example: "**Nikola \u0160ubi\u0107 Zrinski** branio je **Siget** 1566. **Petar Zrinski i Fran Krsto Frankopan** u 17. stolje\u0107u suprotstavili su se Habsburgovcima.",
    tip: "Od 1493. do 1593. je 100 godina, zato \u201Estogodi\u0161nji rat\u201D."
  },
  {
    id: "pid-selo",
    topic: "svj",
    title: "\u017Divot na selu",
    rule: "Seljaci rade u polju s lo\u0161im alatom, urodi su mali i \u010Desto je **glad**. Jedu **povr\u0107e i \u017Eitarice** (ka\u0161a, varivo), meso rijetko. Ku\u0107a je **drvena**, s **dvije prostorije**: za ljude i za stoku, a u sredini je **ognji\u0161te**.",
    example: "U selu: imanje gospodara, crkva s grobljem, **kova\u010Dnica**, pa\u0161njaci, **mlin** za bra\u0161no."
  },
  {
    id: "pid-grad",
    topic: "svj",
    title: "\u017Divot u gradu i \u017Eivot plemi\u0107a",
    rule: "U gradu su ulice blatne, a kanalizacija te\u010De ulicom, pa se \u0161ire **zarazne bolesti**. Drvene, zbijene ku\u0107e \u010Desto **gore**. Gra\u0111ani se bave **trgovinom i obrtom**. **Plemi\u0107i** su bliski s vladarom, \u017Eive u **utvrdama na brdu**, a slobodno vrijeme provode u **lovu i gozbama**.",
    example: "Selo: glad. Grad: bolesti i po\u017Eari. Plemi\u0107i: lov, gozbe, zabave."
  }
];
var SKILL_REMINDER = {
  "dek:unitsToNum": "nule",
  "dek:multToNum": "nule",
  "dek:unitsToTable": "nule",
  "dek:cards": "nule",
  "dek:decompose": "rastavi",
  "dek:fillUnits": "rastavi",
  "mv:digitValue": "vrijednost",
  "mv:digitAtPlace": "vrijednost",
  "mv:conversions": "pretvaranje",
  "mv:moreLess": "zaJedan",
  "usp:cmpSwap": "usporedi",
  "usp:cmpLen": "usporedi",
  "usp:cmpUnits": "usporedi",
  "usp:cmpClose": "usporedi",
  "usp:fixed-1": "usporedi",
  "usp:order": "poredaj",
  "usp:between": "poredaj",
  "usp:fromDigits": "znamenke",
  "usp:fixed-2": "znamenke",
  "niz:sequence": "niz",
  "niz:countBack": "niz",
  "niz:neighbours": "susjedi",
  "niz:numberLine": "pravac",
  "niz:fixed-1": "pravac",
  "niz:fixed-2": "pravac",
  "pzb:noCarry4": "zbrojStupci",
  "pzb:carry4": "zbrojStupci",
  "pzb:noCarryBig": "zbrojStupci",
  "pzb:carryBig": "zbrojStupci",
  "pzb:pickSum": "zbrojStupci",
  "pzb:chain": "zbrojDevetke",
  "pzb:fixed-1": "zbrojDevetke",
  "pzb:fixed-2": "zbrojStupci",
  "pzb:fixed-3": "zbrojStupci",
  "poo:noBorrow4": "razlikaStupci",
  "poo:borrow4": "razlikaStupci",
  "poo:noBorrowBig": "razlikaStupci",
  "poo:borrowBig": "razlikaStupci",
  "poo:pickDiff": "razlikaStupci",
  "poo:zeros": "razlikaNule",
  "poo:fixed-1": "razlikaNule",
  "poo:fixed-2": "razlikaStupci",
  "poo:fixed-3": "razlikaNule",
  "veza:addend": "nepoznatiClan",
  "veza:minuend": "nepoznatiClan",
  "veza:subtrahend": "nepoznatiClan",
  "veza:fixed-1": "nepoznatiClan",
  "veza:fixed-2": "nepoznatiClan",
  "veza:fixed-3": "nepoznatiClan",
  "veza:checkSub": "provjera",
  "veza:checkAdd": "provjera",
  "veza:verdict": "provjera",
  "jed:xPlus": "slovoBroj",
  "jed:plusX": "slovoBroj",
  "jed:xMinus": "slovoBroj",
  "jed:minusX": "slovoBroj",
  "jed:pickRoot": "slovoBroj",
  "jed:fixed-1": "slovoBroj",
  "jed:fixed-2": "slovoBroj",
  "jed:fixed-3": "slovoBroj",
  "jed:bothSides": "objeStrane",
  "tab:read": "tablica",
  "tab:extreme": "tablica",
  "tab:rank": "tablica",
  "tab:sentence": "tablica",
  "tab:diff": "tablicaRacun",
  "tab:both": "tablicaRacun",
  "tab:missing": "tablicaRacun",
  "kut:parts": "dijeloviKuta",
  "kut:inside": "dijeloviKuta",
  "kru:radiusGrid": "polumjer",
  "kru:distance": "polumjer",
  "kru:parts": "polumjer",
  "nej:cmpExpr": "usporediIzraze",
  "nej:fixed-1": "usporediIzraze",
  "nej:pickIneq": "nejednadzba",
  "nej:smallest": "nejednadzba",
  "nej:largest": "nejednadzba",
  "nej:howMany": "nejednadzba",
  "nej:fixed-2": "nejednadzba",
  "nej:fixed-3": "nejednadzba"
};
var theoryFor = (topic) => REMINDERS.filter((r) => r.topic === topic);
function reminderFor(skill) {
  const id = SKILL_REMINDER[skill];
  const hit = id && REMINDERS.find((r) => r.id === id);
  if (hit) return hit;
  const topic = skill.split(":")[0];
  return theoryFor(topic)[0] ?? REMINDERS[0];
}

// src/lesson.ts
var THOUSAND = /^tisuć[aeu]$/;
var pad3 = (n) => String(n % 1e3).padStart(3, "0");
var znamenaka2 = (k) => k >= 2 && k <= 4 ? `${k}\xA0znamenke` : `${k}\xA0znamenaka`;
var mjesta = (k) => k === 1 ? "je 1\xA0mjesto" : k >= 2 && k <= 4 ? `su ${k}\xA0mjesta` : `je ${k}\xA0mjesta`;
var pv = (n, highlightZeros = true) => ({ type: "pvCells", n, highlightZeros });
function termsValue(s) {
  const plain = parseNum(s);
  if (plain !== null) return plain;
  let sum = 0;
  for (const t of s.split(" + ")) {
    const m = /^(\d+)\s(ST|DT|T|S|D|J)$/.exec(t.trim());
    if (!m) return null;
    sum += Number(m[1]) * PLACE_VAL[PLACES.indexOf(m[2])];
  }
  return sum;
}
function wordSplit(n) {
  const t = wordTokens(n);
  const k = t.findIndex((x) => THOUSAND.test(x));
  return k < 0 ? null : { left: t.slice(0, k + 1).join(" "), right: t.slice(k + 1).join(" ") };
}
function wordsSteps(n, toWords) {
  const s = wordSplit(n);
  if (!s) return [{ title: "Pro\u010Ditaj broj.", text: `${fmt(n)} = **${words(n)}**`, visual: pv(n) }];
  const split = {
    title: toWords ? "Pro\u010Ditaj svaki dio." : "Podijeli broj na dva dijela.",
    text: toWords ? `Tisu\u0107e (${Math.floor(n / 1e3)}) \u010Ditaju se \u201E${s.left}\u201D${s.right ? `, a ostatak (${pad3(n)}) \u201E${s.right}\u201D` : ""}. Zajedno: **${words(n)}**.` : `Rije\u010D \u201E${wordTokens(n).find((x) => THOUSAND.test(x))}\u201D je granica. Lijevo su tisu\u0107e, desno je ostatak.`,
    visual: { type: "wordSplit", ...s }
  };
  const table2 = {
    title: toWords ? "Podijeli broj na tisu\u0107e i ostatak." : "Upi\u0161i u tablicu. Prazno mjesto dobiva 0.",
    text: toWords ? `Zadnje tri znamenke su ostatak (${pad3(n)}), a sve lijevo od njih su tisu\u0107e (${Math.floor(n / 1e3)}).` : `\u201E${s.left}\u201D = ${fmt(Math.floor(n / 1e3))}, \u201E${s.right || "ni\u0161ta"}\u201D = ${pad3(n)}. Zajedno: **${fmt(n)}**.`,
    visual: pv(n)
  };
  return toWords ? [table2, split] : [split, table2];
}
function compareSteps(q) {
  if (q.visual?.type !== "compare") return null;
  const a = termsValue(q.visual.left), b = termsValue(q.visual.right);
  if (a === null || b === null) return null;
  const sym = a < b ? "<" : a > b ? ">" : "=";
  const out = [];
  if (parseNum(q.visual.right) === null) out.push({ title: "Pretvori rastav u broj.", text: `${q.visual.right} = **${fmt(b)}**`, visual: pv(b) });
  const la = String(a).length, lb = String(b).length;
  const da = digitsOf(a), db = digitsOf(b), i = da.findIndex((x, j) => x !== db[j]);
  const fromLeft = i < 0 ? { title: "Usporedi s lijeva.", text: `Sve znamenke su iste, pa je ${fmt(a)} **=** ${fmt(b)}.` } : { title: "Usporedi s lijeva.", text: `${la === lb ? `Oba broja imaju ${znamenaka2(la)}. ` : ""}Prvo mjesto na kojem se razlikuju je **${PLACES[i]}**: ${da[i]} ${sym} ${db[i]}. Zato je ${fmt(a)} **${sym}** ${fmt(b)}.` };
  if (la !== lb) out.push({
    title: "Prvo prebroji znamenke.",
    text: `${fmt(a)} ima ${znamenaka2(la)}, a ${fmt(b)} ima ${znamenaka2(lb)}. Vi\u0161e znamenaka ima ${fmt(Math.max(a, b))}, pa je on ve\u0107i: ${fmt(a)} **${sym}** ${fmt(b)}.`
  });
  else if (out.length) out.push(fromLeft);
  else out.push({ title: "Prvo prebroji znamenke.", text: `${fmt(a)} ima ${znamenaka2(la)}, a ${fmt(b)} ima ${znamenaka2(lb)}. Jednako je, pa se gleda dalje.` }, fromLeft);
  return out;
}
function howSteps(q) {
  const name = q.skill.split(":")[1] ?? "";
  const n = rightNumber(q) ?? q.n ?? null;
  const b = q.body;
  let hs = null;
  if (q.calc) {
    const c = q.calc;
    const doing = c.ops.length > 1 ? "ra\u010Duna u dva koraka" : c.ops[0] === "+" ? "**zbraja**" : "**oduzima**";
    const know = {
      title: "\u0160to znamo, a \u0161to se tra\u017Ei?",
      text: `Znamo: ${c.facts.join("; ")}.
Tra\u017Ei se: ${c.asks}.
Pazi na \u201E${c.keyword}\u201D: ovdje se ${doing}.`,
      ...q.visual?.type === "triangle" ? { visual: q.visual } : {}
    };
    let calcStep;
    if (c.ops.length === 1) {
      const v = calcValue(c);
      calcStep = { title: "Izra\u010Dunaj pisano.", text: `${calcText(c)} = **${fmt(v)}**
${c.answer}`, visual: { type: "column", top: c.nums[0], bottom: c.nums[1], op: c.ops[0], result: v } };
    } else {
      const mid = calcValue({ ...c, nums: c.nums.slice(0, 2), ops: c.ops.slice(0, 1) });
      const v = calcValue(c);
      const s2 = { ...c, nums: [mid, c.nums[2]], ops: c.ops.slice(1, 2) };
      calcStep = {
        title: "Izra\u010Dunaj korak po korak.",
        text: `1. korak: ${calcText({ ...c, nums: c.nums.slice(0, 2), ops: c.ops.slice(0, 1) })} = ${fmt(mid)}
2. korak: ${calcText(s2)} = **${fmt(v)}**
${c.answer}`,
        visual: { type: "column", top: mid, bottom: c.nums[2], op: c.ops[1], result: v }
      };
    }
    hs = [know, calcStep];
  }
  if (!hs && q.written) {
    const { op, a, b: bb } = q.written, v = op === "+" ? a + bb : a - bb;
    hs = [
      {
        title: `Potpi\u0161i brojeve i ${op === "+" ? "zbrajaj" : "oduzimaj"} zdesna.`,
        text: `Jedinice idu ispod jedinica, desetice ispod desetica.
${walk(op, a, bb).join("\n")}`
      },
      {
        title: "Pro\u010Ditaj rezultat i provjeri.",
        text: `${fmt(a)} ${op === "+" ? "+" : "\u2212"} ${fmt(bb)} = **${fmt(v)}**
Provjera: ${checkText(op, a, bb)}.`,
        visual: { type: "column", top: a, bottom: bb, op, result: v }
      }
    ];
  }
  hs ?? (hs = geoSteps(q));
  if (hs) {
  } else if (q.visual?.type === "dataTable" && q.look !== void 0) hs = [
    { title: "Na\u0111i pravi redak.", text: `Tra\u017Ei se podatak za \u201E${q.visual.rows[q.look].label}\u201D.`, visual: { ...q.visual, mark: q.look } },
    { title: "Pro\u010Ditaj broj u tom retku.", text: q.solution.text }
  ];
  else if (q.visual?.type === "bars" && q.look !== void 0) hs = [
    { title: "Koliko vrijedi jedan razmak?", text: `Od 0 do ${fmt(2 * q.visual.step)} su 2 razmaka, pa jedan razmak vrijedi **${fmt(q.visual.step)}**.` },
    { title: "Pogledaj gdje zavr\u0161ava stupac.", text: q.solution.text, visual: { ...q.visual, mark: q.look } }
  ];
  else if (q.visual?.type === "bag") hs = [{ title: "Prebroji kuglice svake boje.", text: q.solution.text, visual: q.visual }];
  else if (q.topic === "rijeci" && n !== null) hs = wordsSteps(n, name === "numToTiles" || name === "pickWords");
  else if (q.topic === "dek" && n !== null && name !== "decompose" && name !== "fillUnits")
    hs = [
      { title: "Upi\u0161i svaku jedinicu na njezino mjesto.", text: `${unitsTerms(n).join(" + ")}. Gdje nema ni\u010Dega, pi\u0161e se **0**.`, visual: pv(n) },
      { title: "Pro\u010Ditaj broj.", text: `Iz tablice: **${fmt(n)}**.` }
    ];
  else if (q.topic === "dek" && q.n !== void 0)
    hs = [
      { title: "Pogledaj gdje je koja znamenka.", text: "Svaka znamenka koja nije 0 daje jedan dio rastava.", visual: pv(q.n) },
      { title: "Zapi\u0161i dijelove.", text: `${fmt(q.n)} = **${unitsTerms(q.n).join(" + ")}**` }
    ];
  else if (name === "digitValue" && q.n !== void 0 && n !== null) {
    const i = PLACE_VAL.findIndex((v) => n % v === 0 && n / v < 10), dg = n / PLACE_VAL[i];
    hs = [
      { title: `Na\u0111i znamenku ${dg} u tablici.`, text: `Stoji na mjestu **${PLACE_NAMES[i]}** (${PLACES[i]}).`, visual: pv(q.n, false) },
      { title: "Dodaj nule za mjesta desno od nje.", text: `Desno od nje ${mjesta(5 - i)}, pa ${dg} vrijedi **${fmt(n)}**.` }
    ];
  } else if (name === "digitAtPlace" && q.n !== void 0 && n !== null) {
    const i = PLACE_NAMES.findIndex((p) => q.prompt.includes(`**${p}**`));
    if (i >= 0) hs = [
      { title: `Na\u0111i mjesto ${PLACE_NAMES[i]}.`, text: `To je **${PLACES[i]}**, ${6 - i}. mjesto zdesna.`, visual: pv(q.n, false) },
      { title: "Pro\u010Ditaj znamenku.", text: `Na mjestu ${PLACES[i]} je **${n}**.` }
    ];
  } else if (q.topic === "usp" && b.kind === "mc" && b.layout === "cmp") hs = compareSteps(q);
  else if (q.visual?.type === "numberLine") {
    const v = q.visual;
    hs = [
      { title: "Koliko vrijedi jedan razmak?", text: `Od ${fmt(v.start)} do ${fmt(v.start + 10 * v.step)} je 10 razmaka, pa je jedan razmak **${fmt(v.step)}**.`, visual: v },
      { title: "Broji korake do strelice.", text: q.solution.text }
    ];
  } else if (name === "neighbours" && b.kind === "blanks") {
    const m = b.answers[0] + 1;
    hs = [
      { title: "Prethodnik je za 1 manji.", text: `${fmt(m)} \u2212 1 = **${fmt(m - 1)}**` },
      { title: "Sljedbenik je za 1 ve\u0107i.", text: `${fmt(m)} + 1 = **${fmt(m + 1)}**` }
    ];
  } else if ((name === "sequence" || name === "countBack") && b.kind === "blanks") {
    const step = b.answers[1] - b.answers[0];
    hs = [
      { title: "Na\u0111i korak.", text: `Razlika susjednih brojeva je **${fmt(Math.abs(step))}**${step < 0 ? ", a niz ide unatrag" : ""}.` },
      { title: "Nastavi niz korak po korak.", text: q.solution.text }
    ];
  }
  if (!hs) {
    const t = q.solution.pvTable;
    hs = [{ title: q.variant !== void 0 ? "Zapamti." : "Ovako se rje\u0161ava.", text: q.solution.text, ...t ? { visual: pv(t.n, t.highlightZeros) } : {} }];
  }
  return hs.map((h, i) => ({ kind: "how", label: `Pravi na\u010Din \xB7 korak ${i + 1} od ${hs.length}`, ...h }));
}
var sameTask = (a, b) => a.n !== void 0 && a.n === b.n || a.variant !== void 0 && a.variant === b.variant || JSON.stringify([a.body, a.visual]) === JSON.stringify([b.body, b.visual]);
function similar(q, rng) {
  const topic = UNITS.flatMap((u) => u.topics).find((t) => t.id === q.topic);
  if (!topic) throw new Error(`unknown topic ${q.topic}`);
  const name = q.skill.split(":")[1] ?? "";
  let g = topic.gens.find((x) => x.name === name);
  if (!g) {
    g = topic.gens.find((x) => {
      const m2 = x.make(createRng(1));
      return m2.body.kind === q.body.kind && m2.prompt === q.prompt;
    }) ?? topic.gens[0];
  }
  let m = g.make(rng);
  for (let i = 0; i < 30 && sameTask(q, m); i++) m = g.make(rng);
  return { ...m, skill: `${topic.id}:${g.name}`, topic: topic.id };
}
function buildLesson(q, r, rng) {
  const diagnosis = diagnose(q, r);
  const column = diagnosis?.column ?? (q.body.kind === "column" ? columnCheck(q, r).firstWrong : -1);
  return {
    steps: [
      { kind: "mistake", prompt: q.prompt, ...q.visual ? { visual: q.visual } : {}, your: responseText(q, r), correct: correctText(q), marks: diagnosis?.marks ?? [], diagnosis, ...column >= 0 ? { column } : {} },
      ...howSteps(q),
      { kind: "reminder", reminder: reminderFor(q.skill) }
    ],
    tryIt: similar(q, rng)
  };
}

// src/progress.ts
var DAY = 864e5;
var MAX_MISTAKES = 100;
var MAX_ROUNDS = 365;
var emptyProgress = Object.freeze({ version: 1, rounds: [], skills: {}, mistakes: [] });
var mistakeId = (q) => `${q.skill}|${q.n ?? JSON.stringify([q.body, q.visual ?? null])}`;
var recordIdFor = (q, p) => q.review && p.mistakes.some((m) => m.id === q.review) ? q.review : mistakeId(q);
var isNum = (x) => typeof x === "number" && Number.isFinite(x);
var isStr = (x) => typeof x === "string";
var allOf = (x, f) => Array.isArray(x) && x.every(f);
var obj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
function validBody(b, r) {
  if (!obj(b) || !obj(r) || b.kind !== r.kind) return false;
  switch (b.kind) {
    case "blanks":
      return allOf(b.parts, (v) => v === null || isStr(v)) && allOf(b.answers, isNum) && allOf(r.values, isStr);
    case "mc":
      return allOf(b.options, isStr) && isNum(b.correct) && (r.choice === null || isNum(r.choice));
    case "tiles":
      return allOf(b.tiles, isStr) && allOf(b.answer, isStr) && allOf(r.picked, isNum);
    case "order":
      return allOf(b.items, isNum) && (b.dir === "asc" || b.dir === "desc") && allOf(r.picked, isNum);
    case "pv":
      return isNum(b.answer) && allOf(r.cells, isStr);
    case "column":
      return (b.op === "+" || b.op === "-") && allOf(b.rows, isNum) && b.rows.length === 2 && isNum(b.answer) && allOf(b.carries, (v) => v === null || isNum(v)) && allOf(r.digits, isStr) && allOf(r.carries, isStr) && r.digits.length === b.carries.length && r.carries.length === b.carries.length;
    default:
      return false;
  }
}
function validMistake(m) {
  if (!obj(m) || !isStr(m.id) || !isNum(m.at) || !isNum(m.dueAt)) return false;
  if (m.state !== "new" && m.state !== "tried" && m.state !== "learned") return false;
  const q = m.q;
  return obj(q) && isStr(q.skill) && isStr(q.topic) && isStr(q.prompt) && obj(q.solution) && validBody(q.body, m.r);
}
function parseProgress(json) {
  if (!json) return emptyProgress;
  try {
    const p = JSON.parse(json);
    const ok = p && typeof p === "object" && p.version === 1 && Array.isArray(p.rounds) && Array.isArray(p.mistakes) && p.skills && typeof p.skills === "object" && !Array.isArray(p.skills);
    if (!ok) return emptyProgress;
    return { ...p, mistakes: p.mistakes.filter(validMistake) };
  } catch {
    return emptyProgress;
  }
}
function recordRound(p, unitId, results, at) {
  const skills = { ...p.skills };
  let mistakes = p.mistakes.slice();
  for (const { q, r, correct: correct2 } of results) {
    const s = skills[q.skill] ?? { seen: 0, right: 0 };
    skills[q.skill] = { seen: s.seen + 1, right: s.right + (correct2 ? 1 : 0) };
    if (correct2 && q.review) mistakes = mistakes.filter((m) => m.id !== q.review);
    if (!correct2) {
      const { review: _drop, ...plain } = q;
      const old = q.review ? mistakes.find((m) => m.id === q.review) : void 0;
      if (old) {
        mistakes = mistakes.map((m) => m === old ? { ...m, at, q: plain, r, state: "tried", dueAt: at + DAY } : m);
      } else {
        const id = mistakeId(q);
        mistakes = mistakes.filter((m) => m.id !== id);
        mistakes.push({ id, at, q: plain, r, state: "new", dueAt: at });
      }
    }
  }
  mistakes.sort((a, b) => a.at - b.at);
  const correct = results.filter((x) => x.correct).length;
  return {
    version: 1,
    rounds: [...p.rounds, { at, unit: unitId, correct, total: results.length }].slice(-MAX_ROUNDS),
    skills,
    mistakes: mistakes.slice(-MAX_MISTAKES)
  };
}
function lessonDone(p, id, tryItCorrect, at) {
  return {
    ...p,
    mistakes: p.mistakes.map((m) => m.id !== id ? m : { ...m, state: tryItCorrect ? "learned" : "tried", dueAt: at + (tryItCorrect ? 3 : 1) * DAY })
  };
}
var dueMistakes = (p, now) => p.mistakes.filter((m) => m.dueAt <= now).sort((a, b) => a.at - b.at);
export {
  NEXT_LOCK_MS,
  PLACES,
  PLACE_NAMES,
  PLACE_VAL,
  REMINDERS,
  UNITS,
  ballText,
  buildLesson,
  buildRound,
  calcText,
  calcValue,
  check,
  columnCheck,
  correctResponse,
  correctText,
  createRng,
  diagnose,
  digitsOf,
  dueMistakes,
  emptyProgress,
  emptyResponse,
  fmt,
  fromDigits,
  geoText,
  howSteps,
  isComplete,
  kidNumber,
  lessonDone,
  mistakeId,
  parseNum,
  parseProgress,
  pick,
  recordIdFor,
  recordRound,
  reminderFor,
  responseText,
  rightNumber,
  rnd,
  roundReducer,
  score,
  shuffle,
  similar,
  startRound,
  theoryFor,
  wordTokens,
  words,
  zeroy
};
/* body hash 6e8c5b5108f3c0c2 */
