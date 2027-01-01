// Čitanje SQL-a i usporedba baza za `npm run mreza:spremnost`.
const test = require('node:test');
const assert = require('node:assert/strict');
const { stvara, usporedi, raspored } = require('../../scripts/lib/mreza-spremnost');

const SQL = `-- create function public.iz_komentara()
create table if not exists public.a (id int);
alter table public.nodes add column if not exists x int, add column if not exists y int;
create or replace function public.f(p int) returns int language sql as $$ select 1 $$;
create or replace function public._tajna() returns int language sql as $$ select 1 $$;`;

test('čita tablice, više stupaca u jednoj naredbi i funkcije, a komentare ne', () => {
  assert.deepEqual(stvara(SQL), { rpc: ['_tajna', 'f'], tablice: ['a'], stupci: ['nodes.x', 'nodes.y'] });
});

test('fali samo ono što uzor ima; nevidljiva funkcija nije nedostatak, a tablica bez uzora jest upozorenje', () => {
  const uzor = { rpc: { f: [] }, tablice: { nodes: ['x', 'y'] } };
  const cilj = { rpc: {}, tablice: { nodes: ['x'] } };
  assert.deepEqual(usporedi(stvara(SQL), cilj, uzor), { ima: 1, fali: ['nodes.y', 'f()'], nevidljivo: 1, niUzor: ['a'] });
});

test('popis poslova u rasporedu čita se iz SQL-a, bez komentara i gašenja', () => {
  const sql = "-- select cron.schedule('stari', '* * * * *', 'x');\nselect cron.unschedule('a');\nselect cron.schedule('a', '*/5 * * * *', 'select 1');";
  assert.deepEqual(raspored(sql), ['a']);
});
