/**
 * Les onglets d'une leçon, dans l'ordre pédagogique. « Formule » et « Python » n'existent que pour les leçons qui en ont
 * un, « Quiz » que pour celles dont les questions sont écrites (src/quiz/content). Un complément n'a ni Idée ni
 * Cas pratiques : il n'écrit ni puces ni cas. Une page peut découper son Histoire en plusieurs étapes (`history-0`,
 * `history-1`…) : elles prennent la place de l'étape Histoire.
 */
import type { FixedTab, HistoryEntry, HistoryStep, LessonModule, Locale, Tab } from '../lessons/types';
import { quizOf } from './quiz/content';

/** L'onglet sur lequel s'ouvre une leçon : l'Histoire, avant l'Idée (Victor, 2026-12-29). Une page qui découpe son Histoire s'ouvre sur sa première étape. */
export const FIRST_TAB: Tab = 'history';

export const TAB_KEYS = { concept: 'tabConcept', formula: 'tabFormula', practice: 'tabPractice', code: 'tabCode', history: 'tabHistory', quiz: 'tabQuiz' } as const satisfies Record<FixedTab, string>;

/** Les étapes de l'Histoire d'une page qui la découpe ; aucune pour une leçon ordinaire. */
export function historySteps(lesson: LessonModule, locale: Locale = 'fr'): HistoryStep[] {
  const history = lesson.texts[locale].history;
  return 'steps' in history ? history.steps : [];
}

/** Le rang de l'étape de l'Histoire que nomme cet onglet (`history-1` : 1). */
export function historyStepOf(tab: Tab): number | undefined {
  const rank = /^history-(\d+)$/.exec(tab)?.[1];
  return rank === undefined ? undefined : Number(rank);
}

/** Les repères d'une étape : de celui qui ouvre sa période jusqu'à la période suivante. */
export function stepEntries(lesson: LessonModule, step: number): HistoryEntry[] {
  let rank = -1;
  return lesson.history.filter((e) => {
    if (e.period) rank += 1;
    return rank === step;
  });
}

export function tabsOf(lesson: LessonModule): Tab[] {
  const tx = lesson.texts.fr;
  const steps = historySteps(lesson).map((_, k): Tab => `history-${k}`);
  const has: Record<Exclude<FixedTab, 'history'>, boolean> = { concept: tx.ideas.length > 0, formula: !!tx.formulaSection, practice: tx.cases.length > 0 || !!tx.demo, code: !!lesson.python, quiz: !!quizOf(lesson.id) };
  return [...(steps.length ? steps : [FIRST_TAB]), ...(['concept', 'formula', 'practice', 'code', 'quiz'] as const).filter((k) => has[k])];
}

/**
 * L'étape où se relit la source d'une question de quiz. Dans une page qui découpe son Histoire, c'est l'étape du
 * repère que montre le schéma de la question ; à défaut, la première.
 */
export function sourceTab(lesson: LessonModule, source: string, figure?: string): Tab {
  if (source === 'history' && historySteps(lesson).length) {
    let rank = -1;
    for (const e of lesson.history) {
      if (e.period) rank += 1;
      if (figure !== undefined && e.figure === figure) return `history-${Math.max(rank, 0)}`;
    }
    return 'history-0';
  }
  return source in TAB_KEYS ? (source as FixedTab) : 'concept';
}

/** L'onglet nommé par l'ancre de l'adresse (`#tab-practice`, `#tab-history-1`) : le bilan du quiz y renvoie comme source. */
export function tabFromHash(hash: string): Tab | undefined {
  const name = /^#tab-([\w-]+)$/.exec(hash)?.[1];
  return name && (name in TAB_KEYS || /^history-\d+$/.test(name)) ? (name as Tab) : undefined;
}
