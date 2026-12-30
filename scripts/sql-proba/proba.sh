#!/usr/bin/env bash
# ===== sql-proba — PROLAZI LI SQL MREŽE REDOM NA BAZI KAKVA JE PRODUKCIJA =====
#
# Pokreni: npm run mreza:proba     (treba lokalni PostgreSQL ≥ 16: initdb, pg_ctl, psql; oko 5 s)
#
# Digne PRIVREMENU bazu (samo utičnica, bez mreže), primijeni datoteke koje produkcija već ima (OSNOVA), pa REDOM iz
# scripts/mreza-spremnost.js, pa REDOM još jednom (ponovljivost). Stane na prvoj grešci. Živih baza ne dira.
# ZAŠTO: na STAGING su datoteke ulazile postupno, pa redoslijed od nule nikad nije bio izmjeren.
# NE VIDI: podatke (baza je prazna; nad pravima ide `npm run mreza:proba:podaci`), prava proširenja (zamjene su u supabase-zamjena.sql), Edge, Vault i bucket.
# Poslije promjene na produkciji dopuni OSNOVU, inače proba mjeri krivu polaznu bazu.
set -u
OVDJE="$(cd "$(dirname "$0")" && pwd)"; KORIJEN="$(cd "$OVDJE/../.." && pwd)"
OSNOVA="schema f4-admin f4-content-write u4-publish-rpc f1-nodes a1-grants-indexes c3-rls-initplan h1-edited-by-set-null u8.7-storage-bucket v1-video-audio f4-node-images f2-profile-identity f2-profile-images f2-mail-log f2-temelj-mreze f6-mcp-inventar f6-mcp-brava f6-nacrt f6-sadrzaj f6-prihvat g2-igra-tezina g3-igra-izazov g3b-igra-napredak g3c-igra-naslovnica g4-igra-lige g4b-igra-dvoboj g4s-igra-pocetni g4h-igra-odrzavanje"
REDOM="$(sed -n "s/^const REDOM = \[\(.*\)\];.*/\1/p" "$KORIJEN/scripts/mreza-spremnost.js" | tr -d "',")"
[ -n "$REDOM" ] || { echo "❌ REDOM se ne čita iz mreza-spremnost.js"; exit 2; }
for a in initdb pg_ctl psql; do command -v "$a" >/dev/null || { echo "❌ nema $a (brew install postgresql@16)"; exit 2; }; done
D="$(mktemp -d /tmp/sqlproba.XXXXXX)"; export LC_ALL=en_US.UTF-8
trap 'pg_ctl -D "$D/data" -m immediate stop >/dev/null 2>&1; rm -rf "$D"' EXIT
initdb -D "$D/data" -U postgres -A trust --locale=en_US.UTF-8 -E UTF8 >/dev/null 2>&1 || { echo "❌ initdb nije uspio"; exit 2; }
pg_ctl -D "$D/data" -o "-p 5499 -k $D -c listen_addresses=''" -l "$D/log" -w start >/dev/null || { cat "$D/log"; exit 2; }
X=(psql -h "$D" -p 5499 -U postgres -v ON_ERROR_STOP=1 -q)
"${X[@]}" -d postgres -c 'create database proba' && "${X[@]}" -d proba -c 'alter database proba set search_path = public, extensions' \
  && "${X[@]}" -d proba -f "$OVDJE/supabase-zamjena.sql" || { echo "❌ zamjena za Supabase nije primijenjena"; exit 2; }
primijeni() { # $1 = naziv kruga, ostalo = datoteke; svaka u jednoj transakciji
  local krug="$1" n=0 f o; shift
  for f in "$@"; do
    sed -E 's/^( *)create extension.*;/\1-- &/I' "$KORIJEN/supabase/$f.sql" > "$D/f.sql" || exit 2
    if ! o="$("${X[@]}" -d proba -1 -f "$D/f.sql" 2>&1)"; then echo "❌ $krug · $f.sql"; echo "$o" | grep -E 'ERROR|LINE|DETAIL' | head -5; exit 1; fi
    n=$((n + 1))
  done
  echo "✅ $krug: $n datoteka"
}
primijeni 'osnova (produkcija)' $OSNOVA
u_bazi() { PGHOST="$D" PGPORT=5499 PGUSER=postgres PGDATABASE=proba "$@"; }
# `kopija-proba.js --prije-mreze`: podaci iz kopije uđu PRIJE mreže, pa se poslije nje usporede.
if [ -n "${PROBA_PRIJE:-}" ]; then u_bazi "$@" --upisi || exit 1; fi
primijeni 'mreža, redom' $REDOM
primijeni 'mreža, ponovno' $REDOM
# Nastavak nad istom privremenom bazom (npr. scripts/kopija-proba.js), dok je još živa.
if [ -n "${PROBA_PRIJE:-}" ]; then u_bazi "$@" --usporedi; elif [ $# -gt 0 ]; then u_bazi "$@"; fi
