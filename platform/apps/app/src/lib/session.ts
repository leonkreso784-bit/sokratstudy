import { useCallback, useMemo, useRef, useState } from 'react';
import { courseSummary, getCards, getCategories, nextQueue, sessionQueue, type Card, type Rating } from '@sokrat/study';

import { db } from './db';
import { nowMs, recordReview } from './study';

/** Dev only: ms from the grade tap to the first commit of the next card. */
export const speedLog: number[] = [];
let gradeT0 = 0;
export function markNextCardRendered() {
  if (!__DEV__ || gradeT0 === 0) return;
  const ms = performance.now() - gradeT0;
  gradeT0 = 0;
  speedLog.push(ms);
  console.log(`[session] grade to next card: ${ms.toFixed(1)} ms (#${speedLog.length})`);
}

export type SessionState = {
  card: Card | null;
  /** 1-based position and total, "{i} / {n}" */
  i: number;
  n: number;
  /** "{category title}" for the source line (course name is added by the caller) */
  categoryTitle: (card: Card) => string;
  grade: (rating: Rating) => void;
  /** changes with every grade; use it as the key of per-card UI state */
  seq: number;
};

/**
 * One study session. The queue is taken at open and rebuilt from the store after every grade (so the Zagreb day is
 * never cached), merged with `nextQueue`: a card graded Opet comes back later, never immediately. Each grade is
 * committed before the next card shows, so a killed app resumes with the remaining queue.
 */
export function useSession(courseId: string): SessionState {
  const init = useMemo(() => {
    const d = db();
    const now = new Date(nowMs());
    const cards = new Map(getCards(d, courseId).map((c) => [c.id, c]));
    const titles = new Map(getCategories(d, courseId).map((k) => [k.key, k.title]));
    return { cards, titles, done: courseSummary(d, courseId, now).today.done, queue: sessionQueue(d, courseId, now) };
  }, [courseId]);
  const [s, setS] = useState({ queue: init.queue, graded: 0, shownAt: nowMs() });
  const guard = useRef(-1);

  const head = s.queue[0];
  const card = (head && init.cards.get(head)) || null;

  const grade = useCallback(
    (rating: Rating) => {
      if (!head || guard.current === s.graded) return; // a double tap on the same card grades once
      guard.current = s.graded;
      if (__DEV__) gradeT0 = performance.now();
      const t = nowMs();
      recordReview(head, rating, t - s.shownAt, new Date(t));
      const fresh = sessionQueue(db(), courseId, new Date(nowMs()));
      setS((p) => ({ queue: nextQueue(p.queue.slice(1), fresh, head), graded: p.graded + 1, shownAt: nowMs() }));
    },
    [head, s.graded, s.shownAt, courseId],
  );

  const i = init.done + s.graded + 1;
  return {
    card,
    i,
    n: init.done + s.graded + s.queue.length,
    categoryTitle: (c) => init.titles.get(c.category) ?? c.category,
    grade,
    seq: s.graded,
  };
}
