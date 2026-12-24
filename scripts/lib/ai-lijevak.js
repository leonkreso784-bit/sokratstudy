// ai-lijevak.js — čista logika brojanja za `npm run ai:lijevak` (MREŽA 1/2). Bez mreže.
'use strict';

/** Ima li materijal ijednu stavku: bilo koja neprazna lista u lekciji ili jednu razinu niže (learn.blocks). */
function neprazan(payload) {
  if (!payload || typeof payload !== 'object') return false;
  const puna = (v) => Array.isArray(v) && v.length > 0;
  return Object.values(payload).some((lekcija) => !!lekcija && typeof lekcija === 'object'
    && Object.values(lekcija).some((v) => puna(v) || (!!v && typeof v === 'object' && !Array.isArray(v) && Object.values(v).some(puna))));
}

/**
 * @param {{profiles: object[], seed: object[], upisi: object[], nacrti: object[], predani: object[], cvorovi: object[], sadrzaj: object[]}} t
 * @returns {{iskljuceno: {admini: number, pocetni: number, ukupno: number}, koraci: object, predaje: object}}  samo brojevi
 */
function broji(t) {
  const admini = new Set(t.profiles.filter((p) => p.role === 'admin').map((p) => p.user_id));
  const pocetni = new Set(t.seed.map((s) => s.user_id));
  const van = new Set([...admini, ...pocetni]);
  const vrijedi = (id) => !!id && !van.has(id);
  const korisnika = (ids) => new Set(ids.filter(vrijedi)).size;

  const zivi = new Map(t.cvorovi.filter((n) => n.kind === 'study' && !n.deleted_at).map((n) => [n.id, n]));
  const puni = new Set(t.sadrzaj.filter((s) => neprazan(s.payload)).map((s) => s.node_id));
  // Nov materijal iz nacrta: čvor i bilješka nastaju u ISTOJ transakciji (isti `now()`). Izmjena postojećeg
  // materijala ima stariji čvor — ne broji se kao „materijal nastao iz nacrta".
  const izNacrta = t.predani.filter((p) => zivi.has(p.node_id) && zivi.get(p.node_id).created_at === p.created_at);

  return {
    iskljuceno: { admini: admini.size, pocetni: pocetni.size, ukupno: van.size },
    koraci: {
      nacrt: korisnika([...t.upisi, ...t.nacrti, ...t.predani].map((r) => r.owner_id)),
      materijalIzNacrta: korisnika(izNacrta.map((p) => p.owner_id)),
      nepraznIzNacrta: korisnika(izNacrta.filter((p) => puni.has(p.node_id)).map((p) => p.owner_id)),
      nepraznBiloKoji: korisnika([...zivi.values()].filter((n) => puni.has(n.id)).map((n) => n.owner_id))
    },
    predaje: { redaka: t.predani.length, novih: izNacrta.length }
  };
}

module.exports = { neprazan, broji };
