import { dayToDate, zagrebDay } from './day';
import { planExam, todayQueue, type DayTarget, type PlanCard } from './planner';
import { getPlanCards, introducedToday, listCourses, type SqlDb } from './store';

export type CourseSummary = {
  courseId: string;
  /**
   * Stable across a session: newCount, reviewCount, total, minutes. `done` = distinct cards graded today;
   * `remaining` = sessionQueue length (what the Počni button shows; includes learning-step reappearances).
   */
  today: { newCount: number; reviewCount: number; total: number; minutes: number; done: number; remaining: number };
  exam: null | { at: string; daysLeft: number; past: boolean };
  /** [] without an exam, when the exam is today, or when it is past */
  plan: DayTarget[];
  /** cards with reps > 0 / all cards */
  seen: number;
  total: number;
  /** cards due before today (Zagreb) */
  backlog: number;
  /** plan[1] total, or the no-exam queue size as of tomorrow 00:00 Zagreb */
  tomorrow: number;
};

const isUnseen = (c: PlanCard) => !c.state || c.state.reps === 0;

/** The instant of 00:00 Zagreb on a day number. */
function zagrebMidnight(day: number): Date {
  const utc = Date.parse(`${dayToDate(day)}T00:00:00Z`);
  const summer = new Date(utc - 7_200_000);
  return zagrebDay(summer.getTime()) === day ? summer : new Date(utc - 3_600_000);
}

type Setup = { cards: PlanCard[]; today: number; examAt: string | null; examDay: number | null; active: Date | null; introduced: number };

function setup(db: SqlDb, courseId: string, now: Date): Setup {
  const cards = getPlanCards(db, courseId);
  const today = zagrebDay(now.getTime());
  const examAt = listCourses(db).find((c) => c.id === courseId)?.examAt ?? null;
  const examDay = examAt ? zagrebDay(Date.parse(examAt)) : null;
  // An exam today or earlier gives the planner nothing to plan: fall back to free study (no-exam queue).
  const active = examAt && examDay! > today ? new Date(examAt) : null;
  return { cards, today, examAt, examDay, active, introduced: introducedToday(db, courseId, now) };
}

/** What Uči shows for one course. Everything is derived from `now` and the store on every call; nothing is cached. */
export function courseSummary(db: SqlDb, courseId: string, now: Date): CourseSummary {
  const s = setup(db, courseId, now);
  const options = { introducedToday: s.introduced };
  const queue = todayQueue({ cards: s.cards, now, exam: s.active, options });
  const byId = new Map(s.cards.map((c) => [c.id, c]));

  // Per card, from the review log: first and last review day. Introduced today = first review today;
  // reviewed old = first review before today and a review today.
  const introducedSet = new Set<string>();
  const reviewedOld = new Set<string>();
  for (const r of db.all<{ id: string; first: string; last: string }>(
    `SELECT l.card_id AS id, MIN(l.at) AS first, MAX(l.at) AS last FROM review_log l JOIN card c ON c.id = l.card_id
     WHERE c.course_id = ? GROUP BY l.card_id`,
    [courseId],
  )) {
    if (zagrebDay(Date.parse(r.last)) !== s.today) continue;
    if (zagrebDay(Date.parse(r.first)) === s.today) introducedSet.add(r.id);
    else reviewedOld.add(r.id);
  }
  let queuedNew = 0;
  let queuedReview = 0;
  for (const id of queue) {
    if (isUnseen(byId.get(id)!)) queuedNew++;
    else if (!introducedSet.has(id) && !reviewedOld.has(id)) queuedReview++;
  }
  // Cards introduced today that reappear in learning steps are already part of newCount.
  const newCount = introducedSet.size + queuedNew;
  const reviewCount = reviewedOld.size + queuedReview;
  const total = newCount + reviewCount;

  const plan = s.active ? planExam({ cards: s.cards, now, exam: s.active, options }).days : [];
  let tomorrow: number;
  if (s.active) {
    const d = plan[1];
    tomorrow = d ? d.newCount + d.reviewCount : 0;
  } else {
    tomorrow = todayQueue({ cards: s.cards, now: zagrebMidnight(s.today + 1), exam: null }).length;
  }

  return {
    courseId,
    today: {
      newCount, reviewCount, total, minutes: Math.ceil(total * 0.5),
      done: introducedSet.size + reviewedOld.size, remaining: queue.length,
    },
    exam: s.examAt ? { at: s.examAt, daysLeft: s.examDay! - s.today, past: Date.parse(s.examAt) <= now.getTime() } : null,
    plan,
    seen: s.cards.filter((c) => !isUnseen(c)).length,
    total: s.cards.length,
    backlog: s.cards.filter((c) => !isUnseen(c) && zagrebDay(Date.parse(c.state!.due)) < s.today).length,
    tomorrow,
  };
}

/** Remaining card ids for the session, in order. Rebuilt from the store each call, so a killed app resumes where it was. */
export function sessionQueue(db: SqlDb, courseId: string, now: Date): string[] {
  const s = setup(db, courseId, now);
  return todayQueue({ cards: s.cards, now, exam: s.active, options: { introducedToday: s.introduced } });
}
