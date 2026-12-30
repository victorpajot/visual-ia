/** Les noms des faits et des réponses de la leçon 2, dans la langue du lecteur. Le script Python garde les siens en anglais. */
import type { Answer, Fact } from '../../engine/rules';
import type { Env } from '../blocks';

type T = Env['t'];

export const objectName = (id: string) => (id === 'ball' ? 'Ball' : 'Crate');

export function factName(t: T, fact: Fact): string {
  const names: Record<Fact, string> = {
    'corner is light': t('coin clair', 'corner is light'),
    'corner is dark': t('coin sombre', 'corner is dark'),
    'center is light': t('centre clair', 'center is light'),
    'center is dark': t('centre sombre', 'center is dark'),
    object: t('objet', 'object'),
    ball: 'Ball',
    crate: 'Crate',
  };
  return names[fact];
}

export const conditionsText = (t: T, conditions: Fact[]) => conditions.map((c) => factName(t, c)).join(' + ');
export const answerName = (t: T, answer: Answer) => (answer === 'no answer' ? t('aucune réponse', 'no answer') : objectName(answer));
