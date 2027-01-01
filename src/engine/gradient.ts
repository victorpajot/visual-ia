/**
 * Leçon 8 : la descente de gradient. Le gradient dit, pour chaque réglage, de combien la loss change quand
 * ce réglage augmente ; un pas déplace chaque réglage dans le sens opposé, de learning rate × gradient.
 * Sur le modèle à une feature de la leçon 7, puis sur 64 poids, un par pixel. Le même calcul que
 * python/lecons/08_gradient.py.
 */
import { decide, errorOf, EXAMPLES, lossOf, type Example, type Linear } from './loss';
import { TRAINING, UNSEEN, type Picture } from './perceptron';

const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;

/** Le gradient d'un réglage : la moyenne, sur les exemples, de −2 × erreur × ce que le réglage multiplie. */
export interface Gradient {
  weight: number;
  bias: number;
}
export const gradientOf = (model: Linear, examples: Example[] = EXAMPLES): Gradient => ({
  weight: mean(examples.map((e) => -2 * errorOf(model, e) * e.feature)),
  bias: mean(examples.map((e) => -2 * errorOf(model, e))),
});
/** Un pas : chaque réglage recule de learning rate × son gradient. */
export const stepOf = (model: Linear, rate: number, examples: Example[] = EXAMPLES): Linear => {
  const g = gradientOf(model, examples);
  return { weight: model.weight - rate * g.weight, bias: model.bias - rate * g.bias };
};
export const START: Linear = { weight: 0, bias: 0 };
/** Le modèle au départ, puis après chaque pas. */
export function descend(rate: number, steps: number, start: Linear = START): Linear[] {
  const path = [start];
  for (let k = 0; k < steps; k++) path.push(stepOf(path[k], rate));
  return path;
}

/** Le calcul à la main : du poids 1 et du biais 0, la pente mesurée en essayant, puis le gradient et un pas. */
export const HAND: Linear = { weight: 1, bias: 0 };
export const TRY = 0.1;
export const MEASURED = (lossOf({ weight: HAND.weight + TRY, bias: HAND.bias }) - lossOf(HAND)) / TRY;
export const HAND_RATE = 0.5;
export const HAND_GRADIENT = gradientOf(HAND);
export const HAND_AFTER = stepOf(HAND, HAND_RATE);

/** Les quatre learning rates comparés : trop petit, petit, bon, trop grand. */
export const RATES = [0.01, 0.1, 0.5, 1];
export const FIRST = [1, 2, 3, 5, 10];
export const LATER = [50, 200];
export const PATHS: Record<string, Linear[]> = Object.fromEntries(RATES.map((rate) => [String(rate), descend(rate, LATER[1])]));
/** Le learning rate à partir duquel la loss monte au lieu de descendre. */
export const TOO_LARGE = 1;

/** Le même modèle avec 64 poids, un par pixel (chaque pixel divisé par 10), et un biais. */
export interface Pixels {
  weights: number[];
  bias: number;
}
export const inputsOf = (picture: Picture): number[] => picture.image.flat().map((v) => v / 10);
export const pixelOutput = (model: Pixels, picture: Picture): number => inputsOf(picture).reduce((sum, x, k) => sum + x * model.weights[k], 0) + model.bias;
export const pixelLoss = (model: Pixels, pictures: Picture[] = TRAINING): number => mean(pictures.map((p) => (p.label - pixelOutput(model, p)) ** 2));
export const pixelRight = (model: Pixels, pictures: Picture[] = TRAINING): number => pictures.filter((p) => decide(pixelOutput(model, p)) === p.label).length;
export function pixelStep(model: Pixels, rate: number, pictures: Picture[] = TRAINING): Pixels {
  const errors = pictures.map((p) => p.label - pixelOutput(model, p));
  const inputs = pictures.map(inputsOf);
  return {
    weights: model.weights.map((w, k) => w - rate * mean(errors.map((e, n) => -2 * e * inputs[n][k]))),
    bias: model.bias - rate * mean(errors.map((e) => -2 * e)),
  };
}
export const PIXEL_RATE = 0.05;
export const PIXEL_STEPS = 200;
export const PIXEL_MARKS = [0, 1, 10, 50, 100, 200];
export const PIXEL_PATH: Pixels[] = (() => {
  const path: Pixels[] = [{ weights: Array.from({ length: 64 }, () => 0), bias: 0 }];
  for (let k = 0; k < PIXEL_STEPS; k++) path.push(pixelStep(path[k], PIXEL_RATE));
  return path;
})();
export const PIXEL_MODEL = PIXEL_PATH[PIXEL_STEPS];
export const PIXEL_UNSEEN = pixelRight(PIXEL_MODEL, UNSEEN);
/** Le nombre de chiffres du nombre de réglages d'une grille de 21 valeurs pour chacun des 65 réglages. */
export const GRID_DIGITS = Math.floor(65 * Math.log10(21)) + 1;
