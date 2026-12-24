// mreza-zajednice.js (lib) — čista logika za `scripts/mreza-zajednice.js`: koji id-evi iz kataloga
// postaju zajednice. Bez mreže i bez diska, da ju mjeri `tests/unit/mreza-zajednice.test.js`.
'use strict';

/** Isti izraz kao CHECK na `community_subjects.subject_id` (supabase/m2-objave.sql). */
const FORMAT = /^[a-z0-9][a-z0-9-]{1,59}$/;

/**
 * @param {{ all: () => Array<{id:string}> }} katalog `SokratCatalog` iz data/catalog.js.
 *   `all()` = predmeti svih programa; dijeljeni (placement) predmet je jedan red. Predmeti škola
 *   (`schools[]`) su vježbe bez materijala i nisu zajednice.
 * @returns {{ valjani: string[], nevaljani: string[] }} bez duplikata, poredano.
 */
function idZajednica(katalog) {
  const svi = [...new Set(katalog.all().map((s) => String(s.id)))].sort();
  return { valjani: svi.filter((id) => FORMAT.test(id)), nevaljani: svi.filter((id) => !FORMAT.test(id)) };
}

module.exports = { FORMAT, idZajednica };
