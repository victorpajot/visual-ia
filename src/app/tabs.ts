/**
 * Les onglets d'une leçon, dans l'ordre pédagogique. « Formule » et « Python » n'existent que pour les leçons qui en ont
 * un, « Quiz » que pour celles dont les questions sont écrites (src/quiz/content). Un complément n'a ni Idée ni
 * Cas pratiques : il n'écrit ni puces ni cas.
 */
import type { LessonModule, Tab } from '../lessons/types';
import { quizOf } from './quiz/content';

/** L'onglet sur lequel s'ouvre une leçon : l'Histoire, avant l'Idée (Victor, 2026-12-29). */
export const FIRST_TAB: Tab = 'history';

export const TAB_KEYS = { concept: 'tabConcept', formula: 'tabFormula', practice: 'tabPractice', code: 'tabCode', history: 'tabHistory', quiz: 'tabQuiz' } as const;

export function tabsOf(lesson: LessonModule): Tab[] {
  const tx = lesson.texts.fr;
  const has: Record<Tab, boolean> = { history: true, concept: tx.ideas.length > 0, formula: !!tx.formulaSection, practice: tx.cases.length > 0 || !!tx.demo, code: !!lesson.python, quiz: !!quizOf(lesson.id) };
  return (['history', 'concept', 'formula', 'practice', 'code', 'quiz'] as Tab[]).filter((k) => has[k]);
}

/** L'onglet nommé par l'ancre de l'adresse (`#tab-practice`) : le bilan du quiz y renvoie comme source. */
export function tabFromHash(hash: string): Tab | undefined {
  const name = /^#tab-(\w+)$/.exec(hash)?.[1];
  return name && name in TAB_KEYS ? (name as Tab) : undefined;
}
