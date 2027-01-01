/** Le nom d'une étape, tel que l'affichent le menu « Étape », le pied de page et les renvois du quiz. */
import type { FixedTab, LessonModule, Locale, Tab } from '../lessons/types';
import { uiText } from './i18n.svelte';
import { historyStepOf, historySteps, TAB_KEYS } from './tabs';

export function tabLabel(lesson: LessonModule, tab: Tab, locale: Locale): string {
  const step = historyStepOf(tab);
  return step === undefined ? uiText(locale, TAB_KEYS[tab as FixedTab]) : (historySteps(lesson, locale)[step]?.label ?? uiText(locale, 'tabHistory'));
}
