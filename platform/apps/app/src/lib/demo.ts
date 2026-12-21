// Labelled sample data for demo mode (App Review without an AAI account, store screenshots). Pure: no runtime imports,
// so the node test runner can load it. Nothing here is ever written to the real cache (DESIGN.md Do 14: PRIMJER on
// every screen that shows it). The hooks that swap it in live in xica-store.ts and merlin.ts.
import type { Deadline, IsspSummary, Receipt } from '@sokrat/connectors';

export const DEMO_ON = '1';

export interface DemoXica { summary: IsspSummary; at: Date }

export const buildDemoXica = (now: Date): DemoXica => ({
  summary: { level: 'Pravo na prehranu (primjer)', hasMealRight: true, balance: 23.45, spentToday: 3.1, dailySubsidy: 2.0 },
  at: now,
});

/** Zagreb calendar day (yyyy-mm-dd) `back` days before `now`. */
function dayIso(now: Date, back: number): string {
  const d = new Date(now.getTime() - back * 86_400_000);
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zagreb', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
  return p;
}

/** Three sample receipts, newest first, on today, yesterday and two days ago. */
export function buildDemoReceipts(now: Date): Receipt[] {
  const r = (back: number, restaurant: string, time: string, total: number, subsidy: number, auth: string): Receipt => ({
    restaurant, date: dayIso(now, back), time, total, subsidy, currency: 'EUR', auth, detailPath: null,
  });
  return [
    r(0, 'Restoran Index', '12:41', 3.1, 2.0, 'DEMO0001'),
    r(1, 'Restoran Kampus', '13:05', 4.2, 2.0, 'DEMO0002'),
    r(2, 'Bistro Mul', '11:58', 2.85, 2.0, 'DEMO0003'),
  ];
}

/** Sample Merlin deadlines in the shape the connector stores, relative to `now`. Also used by the dev Mjerenje screen. */
export function buildDemoDeadlines(now: Date): Deadline[] {
  const at = (h: number) => new Date(now.getTime() + h * 3_600_000).toISOString();
  const site = 'https://moodle.srce.hr/2026-2027/mod';
  return [
    { id: 'merlin:9003', courseShort: 'PK-DEMO', courseName: 'Primjer kolegija', title: 'Kolokvij 1', kind: 'quiz', dueAt: at(20), url: `${site}/quiz/view.php?id=7003`, actionable: true },
    { id: 'merlin:9001', courseShort: 'PK-DEMO', courseName: 'Primjer kolegija', title: 'Zadaća 1', kind: 'assign', dueAt: at(50), url: `${site}/assign/view.php?id=7001`, actionable: true },
    { id: 'merlin:9002', courseShort: 'PK-DEMO2', courseName: 'Drugi primjer kolegija', title: 'Radionica 2', kind: 'other', dueAt: at(26 * 5), url: `${site}/workshop/view.php?id=7002`, actionable: false },
  ];
}

/** `sokrat://demo/on` and `sokrat://demo/off`: the route param to the new pref value, or null for anything else. */
export const demoPrefFromParam = (p: unknown): '0' | '1' | null => (p === 'on' ? '1' : p === 'off' ? '0' : null);
