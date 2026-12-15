import { matchFill } from './fill';
import type { Rating } from './scheduler';
import type { Card, CardKind } from './types';

/** Quiz: `input` is the chosen option index. Fill: `input` is the typed text. Flash is self-graded, so never auto-checked. */
export function checkAnswer(card: Card, input: string | number): boolean {
  if (card.kind === 'quiz') return typeof input === 'number' && input === card.correct;
  if (card.kind === 'fill') {
    return typeof input === 'string' && matchFill(input, { answer: card.answer, ...(card.answers ? { answers: card.answers } : {}) });
  }
  return false;
}

/**
 * Only a highlight for the grade bar, never an auto-grade. A right answer reached with the hint is suggested as Teško (2):
 * recall needed help, so the card should come back sooner (docs/research/08, generation effect).
 */
export function suggestRating(kind: CardKind, correct: boolean | null, usedHint = false): Rating | null {
  if (kind === 'flash' || correct === null) return null;
  if (!correct) return 1;
  return usedHint ? 2 : 3;
}

/**
 * Local session list after grading `graded`. `ahead` = ids still waiting in the list (graded card removed), `fresh` =
 * a new sessionQueue. Ids no longer queued drop out, new ids (e.g. a card graded Opet) go to the END, and the card
 * just graded is never shown straight away while another one is available.
 */
export function nextQueue(ahead: readonly string[], fresh: readonly string[], graded: string): string[] {
  const inFresh = new Set(fresh);
  const kept = ahead.filter((id) => inFresh.has(id));
  const have = new Set(kept);
  const out = [...kept, ...fresh.filter((id) => !have.has(id))];
  if (out.length > 1 && out[0] === graded) [out[0], out[1]] = [out[1]!, out[0]!];
  return out;
}
