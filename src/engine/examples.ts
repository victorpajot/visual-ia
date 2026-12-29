/**
 * Le programme à exemples de la leçon 0 : il garde les images qu'on lui montre avec leur nom, et donne à une
 * nouvelle image le nom de l'exemple qui en diffère le moins. Il n'écrit aucune règle.
 */
import type { Image } from './images';

export interface Example<Name extends string = string> {
  name: Name;
  image: Image;
}

/** Combien de pixels ne sont pas les mêmes dans les deux images. */
export function differences(a: Image, b: Image): number {
  return a.reduce((sum, row, r) => sum + row.filter((v, c) => v !== b[r][c]).length, 0);
}

/** Le nom de l'exemple le plus proche ; `undefined` sans exemple, ou si deux noms sont à égalité. */
export function nearest<Name extends string>(examples: Example<Name>[], image: Image): Name | undefined {
  const distances = examples.map((e) => differences(e.image, image));
  const best = Math.min(...distances);
  const names = new Set(examples.filter((_, k) => distances[k] === best).map((e) => e.name));
  return names.size === 1 ? [...names][0] : undefined;
}
