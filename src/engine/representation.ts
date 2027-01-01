/**
 * Leçon 6 : changer de représentation. Le perceptron des leçons 4 et 5 ne change pas ; seuls changent les
 * nombres qu'il reçoit. Le OU exclusif avec une entrée de plus, puis Ball, Crate et leurs images inversées
 * décrites par l'écart de chaque pixel avec le fond. Le même calcul que python/lecons/06_representation.py.
 */
import { BALL, CRATE, invert, WHITE, type Image } from './images';
import { errorsPerPass, modelAfter, XOR_SAMPLES } from './limit';
import { predict, score, TRAINING, UNSEEN, type Model, type Picture, type Sample } from './perceptron';

/** Le nombre de passages laissés à l'entraînement. */
export const PASSES = 100;

/** La troisième entrée, écrite à la main : 1 quand les deux entrées valent 1 (le ET de la leçon 3). */
export const bothOf = (inputs: number[]): number => inputs[0] * inputs[1];
export const XOR_THREE: Sample[] = XOR_SAMPLES.map((s) => ({ inputs: [...s.inputs, bothOf(s.inputs)], label: s.label }));

/** Une image d'exemple, telle quelle ou inversée. */
export interface Shown extends Picture {
  inverted: boolean;
}
const withInverted = (pictures: Picture[]): Shown[] => [
  ...pictures.map((p) => ({ ...p, inverted: false })),
  ...pictures.map((p) => ({ ...p, image: invert(p.image), inverted: true })),
];
/** Les huit exemples et les huit images jamais vues de la leçon 4, chacune aussi inversée : 16 et 16. */
export const TRAINING_ALL: Shown[] = withInverted(TRAINING);
export const UNSEEN_ALL: Shown[] = withInverted(UNSEEN);

/** Une représentation : les nombres (features) tirés d'une image. */
export type Describe = (image: Image) => number[];
/** La valeur de chaque pixel. */
export const pixels: Describe = (image) => image.flat();
/** L'écart de chaque pixel avec le fond, lu sur le pixel en haut à gauche ; rangé comme l'image. */
export const gapImage = (image: Image): Image => image.map((row) => row.map((v) => Math.abs(v - image[0][0])));
export const gap: Describe = (image) => gapImage(image).flat();

export const samplesOf = (pictures: Picture[], describe: Describe): Sample[] => pictures.map((p) => ({ inputs: describe(p.image), label: p.label }));

/** Ce que donne l'entraînement avec une représentation : mêmes exemples, mêmes labels, même règle. */
export interface Learned {
  describe: Describe;
  model: Model;
  errors: number[];
  /** Vrai si un passage sans erreur est arrivé avant la limite. */
  done: boolean;
  right: number;
  unseen: number;
}
export function learn(describe: Describe): Learned {
  const samples = samplesOf(TRAINING_ALL, describe);
  const errors = errorsPerPass(samples, PASSES);
  const model = modelAfter(samples, PASSES);
  return { describe, model, errors, done: errors[errors.length - 1] === 0, right: score(model, samples), unseen: score(model, samplesOf(UNSEEN_ALL, describe)) };
}
export const WITH_PIXELS: Learned = learn(pixels);
export const WITH_GAP: Learned = learn(gap);

/** La réponse d'un perceptron entraîné à une image : 1 pour Crate, 0 pour Ball. */
export const answer = (learned: Learned, image: Image): 0 | 1 => predict(learned.model, learned.describe(image));

/** Un pixel clair dans le coin en haut à gauche : le fond est alors mal lu. */
export const spot = (image: Image): Image => image.map((row, r) => row.map((v, c) => (r === 0 && c === 0 ? WHITE : v)));
export const SPOT_BALL: Image = spot(BALL);
export const SPOT_CRATE: Image = spot(CRATE);
