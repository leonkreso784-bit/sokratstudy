/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Practice engine for Sokrat Study "Vježbaj" (primary-school practice), bundled as one ES module.
 * Source:   platform/packages/practice/src  (source hash a78b437cf73430e5)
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
  }
}
var uniqueInRange = (idx, len) => new Set(idx).size === idx.length && idx.every((i) => Number.isInteger(i) && i >= 0 && i < len);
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
      return b.kind === "tiles" ? r.picked.map((i) => b.tiles[i]).join(" ") : "";
    case "order": {
      if (b.kind !== "order") return "";
      return r.picked.map((i) => fmt(b.items[i])).join(b.dir === "asc" ? " < " : " > ");
    }
    case "pv": {
      const s = r.cells.map((c) => c || "0").join("");
      return fmtTyped(s);
    }
  }
}
function correctText(q) {
  const b = q.body;
  if (b.kind === "blanks") return b.answers.map(fmt).join(", ");
  if (b.kind === "pv") return fmt(b.answer);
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
function rn(rng, lo, hi) {
  for (; ; ) {
    const n = rnd(rng, lo, hi), l = n % 10, l2 = n % 100;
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
var two = (rng, lo, hi) => {
  const a = rn(rng, lo, hi);
  let b = rn(rng, lo, hi);
  while (Math.abs(a - b) < (hi - lo) / 20) b = rn(rng, lo, hi);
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

// src/units.ts
var UNITS = [
  { id: "brojevi-do-milijun", grade: 4, title: "Brojevi do milijun", topics: [dek, rijeci, mv, usp, niz] },
  { id: "zadatci-rijecima", grade: 4, title: "Zadatci rije\u010Dima", topics: [zbr, odu, raz, nep, dva] }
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
  if (b.kind === "pv") return b.answer;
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
  if (q.calc && b.kind === "blanks" && r.kind === "blanks") {
    const k2 = parseNum(r.values[0] ?? "");
    return k2 === null ? null : calcMistake(q.calc, b.answers[0], k2);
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
  return n !== null && k !== null ? numberMistake(q, n, k) : null;
}
var opWord = (op) => op === "+" ? "zbrojiti" : "oduzeti";
function calcMistake(c, n, k) {
  if (k === n) return null;
  for (let i = 0; i < c.ops.length; i++) {
    const ops = c.ops.slice();
    ops[i] = ops[i] === "+" ? "-" : "+";
    const alt = { ...c, ops };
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
  "niz:fixed-2": "pravac"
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
  const table = {
    title: toWords ? "Podijeli broj na tisu\u0107e i ostatak." : "Upi\u0161i u tablicu. Prazno mjesto dobiva 0.",
    text: toWords ? `Zadnje tri znamenke su ostatak (${pad3(n)}), a sve lijevo od njih su tisu\u0107e (${Math.floor(n / 1e3)}).` : `\u201E${s.left}\u201D = ${fmt(Math.floor(n / 1e3))}, \u201E${s.right || "ni\u0161ta"}\u201D = ${pad3(n)}. Zajedno: **${fmt(n)}**.`,
    visual: pv(n)
  };
  return toWords ? [table, split] : [split, table];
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
Pazi na \u201E${c.keyword}\u201D: ovdje se ${doing}.`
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
  if (hs) {
  } else if (q.topic === "rijeci" && n !== null) hs = wordsSteps(n, name === "numToTiles" || name === "pickWords");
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
    hs = [{ title: "Ovako se rje\u0161ava.", text: q.solution.text, ...t ? { visual: pv(t.n, t.highlightZeros) } : {} }];
  }
  return hs.map((h, i) => ({ kind: "how", label: `Pravi na\u010Din \xB7 korak ${i + 1} od ${hs.length}`, ...h }));
}
var sameTask = (a, b) => a.n !== void 0 && a.n === b.n || JSON.stringify([a.body, a.visual]) === JSON.stringify([b.body, b.visual]);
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
  return {
    steps: [
      { kind: "mistake", prompt: q.prompt, ...q.visual ? { visual: q.visual } : {}, your: responseText(q, r), correct: correctText(q), marks: diagnosis?.marks ?? [], diagnosis },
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
  buildLesson,
  buildRound,
  calcText,
  calcValue,
  check,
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
/* body hash 091ac219c0ff8d11 */
