/**
 * Les petites images du fil rouge : 8 × 8 pixels en niveaux de gris, de 0 (noir) à 9 (blanc).
 * Ball et Crate sont les deux objets de shot.usda, la scène de visual-usd. Les scripts de python/lecons
 * écrivent les mêmes valeurs ; la CI compare les deux.
 */

/** Une image : ses lignes de haut en bas, et dans chaque ligne ses pixels de gauche à droite. */
export type Image = number[][];

export const SIZE = 8;
export const BLACK = 0;
export const WHITE = 9;

export const BALL: Image = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 5, 9, 9, 5, 0, 0],
  [0, 5, 9, 9, 9, 9, 5, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 5, 9, 9, 9, 9, 5, 0],
  [0, 0, 5, 9, 9, 5, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

export const CRATE: Image = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

/** Croix et Cadre : la tâche nouvelle de la leçon 0, que les règles de la leçon 1 n'ont pas prévue. */
export const CROSS: Image = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 9, 9, 0, 0, 0],
  [0, 0, 0, 9, 9, 0, 0, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 0, 0, 9, 9, 0, 0, 0],
  [0, 0, 0, 9, 9, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

export const FRAME: Image = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 9, 0, 0, 0, 0, 9, 0],
  [0, 9, 0, 0, 0, 0, 9, 0],
  [0, 9, 0, 0, 0, 0, 9, 0],
  [0, 9, 0, 0, 0, 0, 9, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

export const EMPTY: Image = Array.from({ length: SIZE }, () => Array<number>(SIZE).fill(BLACK));

/** L'image décalée vers la droite et vers le bas ; ce qui entre par les bords est noir. */
export function shift(image: Image, right: number, down: number): Image {
  return image.map((row, r) => row.map((_, c) => image[r - down]?.[c - right] ?? BLACK));
}

/** L'image inversée : le blanc devient noir, comme le node Invert de Nuke. */
export function invert(image: Image): Image {
  return image.map((row) => row.map((v) => WHITE - v));
}

/** L'image avec un stop de moins : chaque valeur est divisée par deux, arrondie en dessous. */
export function darken(image: Image): Image {
  return image.map((row) => row.map((v) => Math.floor(v / 2)));
}
