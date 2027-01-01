/**
 * Leçon 7 : mesurer l'erreur. Un modèle à une feature, un poids et un biais, dont la sortie est un nombre ;
 * la loss est la moyenne des carrés des erreurs sur tous les exemples. Le même calcul que
 * python/lecons/07_loss.py.
 */
import type { Image } from './images';
import { TRAINING, type Picture } from './perceptron';

/** Les quatre coins du carré de Crate : [ligne, colonne]. */
export const CORNERS: [number, number][] = [[1, 1], [1, 6], [6, 1], [6, 6]];
/** La feature écrite à la main : la moyenne des quatre coins, chaque pixel divisé par 10. */
export const cornersOf = (image: Image): number => CORNERS.reduce((sum, [r, c]) => sum + image[r][c], 0) / 4 / 10;

/** Un exemple : sa feature et son label (1 pour Crate, 0 pour Ball). */
export interface Example {
  picture: Picture;
  feature: number;
  label: 0 | 1;
}
export const EXAMPLES: Example[] = TRAINING.map((picture) => ({ picture, feature: cornersOf(picture.image), label: picture.label }));

/** Le modèle : un poids, un biais. Sa sortie est un nombre, plus seulement 0 ou 1. */
export interface Linear {
  weight: number;
  bias: number;
}
export const outputOf = (model: Linear, feature: number): number => model.weight * feature + model.bias;
/** label − sortie, comme dans la leçon 4 : cette fois, n'importe quel nombre. */
export const errorOf = (model: Linear, example: Example): number => example.label - outputOf(model, example.feature);
/** La loss : la moyenne des carrés des erreurs. */
export const lossOf = (model: Linear, examples: Example[] = EXAMPLES): number => examples.reduce((sum, e) => sum + errorOf(model, e) ** 2, 0) / examples.length;

/** Pour classer, le modèle répond Crate quand sa sortie atteint 0,5, à mi-chemin entre les deux labels. */
export const HALF = 0.5;
export const decide = (output: number): 0 | 1 => (output >= HALF ? 1 : 0);
export const rightOf = (model: Linear, examples: Example[] = EXAMPLES): number => examples.filter((e) => decide(outputOf(model, e.feature)) === e.label).length;

/** Le réglage du calcul à la main : la sortie est la feature elle-même. */
export const BY_HAND: Linear = { weight: 1, bias: 0 };

/** Le poids de 1 à 2 par pas de 0,1, biais à 0 : le compte stagne, la loss bouge. */
export const SWEEP: Linear[] = Array.from({ length: 11 }, (_, k) => ({ weight: (k + 10) / 10, bias: 0 }));

/** Les réglages de la démo : poids de 0 à 3, biais de −1 à 1, par pas de 0,1. */
export const GRID = { weight: { min: 0, max: 3 }, bias: { min: -1, max: 1 }, step: 0.1 };
/** Le réglage de cette grille qui donne la loss la plus basse (à loss égale : le plus petit poids, puis le plus petit biais). */
export function bestOnGrid(): Linear & { loss: number } {
  let best: (Linear & { loss: number }) | undefined;
  for (let w = 0; w <= 30; w++) {
    for (let b = -10; b <= 10; b++) {
      const model = { weight: w / 10, bias: b / 10 };
      const loss = lossOf(model);
      if (!best || loss < best.loss) best = { ...model, loss };
    }
  }
  return best!;
}
export const BEST = bestOnGrid();
