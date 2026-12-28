/** Le schéma d'un id : une leçon déclare les siens dans son module (`figures`, `worked`), `Declared` les dessine. */
import type { LessonModule } from '../../lessons/types';
import Declared from './Declared.svelte';

export type FigureDef = { is: typeof Declared; props: { lesson: LessonModule; id: string } };

export function figureOf(lesson: LessonModule, id: string | undefined): FigureDef | undefined {
  if (!id) return undefined;
  return id in lesson.figures || id in lesson.worked ? { is: Declared, props: { lesson, id } } : undefined;
}
