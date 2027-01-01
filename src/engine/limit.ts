/**
 * Leçon 5 : la limite du perceptron. Un seul neurone sépare ses entrées par une frontière droite ; le OU
 * exclusif, et des images dont la moitié est inversée, ne se séparent par aucune. Le même calcul que
 * python/lecons/05_limit.py.
 */
import { BALL, CRATE, invert, type Image } from './images';
import { PAIRS } from './neuron';
import { blank, score, train, type Model, type Sample } from './perceptron';

/** Le ET et le OU exclusif, comme des exemples : le OU est dans perceptron.ts. */
export const AND_SAMPLES: Sample[] = PAIRS.map((pair) => ({ inputs: pair, label: pair[0] && pair[1] ? 1 : 0 }));
export const XOR_SAMPLES: Sample[] = PAIRS.map((pair) => ({ inputs: pair, label: pair[0] !== pair[1] ? 1 : 0 }));

/** Le nombre d'erreurs à chacun des premiers passages. */
export function errorsPerPass(samples: Sample[], passes: number): number[] {
  const training = train(samples, blank(samples[0].inputs.length), passes);
  return Array.from({ length: training.passes }, (_, k) => training.corrections.filter((c) => c.pass === k + 1).length);
}

/** Le modèle tel qu'il est après un nombre donné de passages. */
export const modelAfter = (samples: Sample[], passes: number): Model => train(samples, blank(samples[0].inputs.length), passes).model;

/** Tous les réglages à deux entrées dont les poids et le seuil sont des entiers de −reach à reach. */
export function settings(reach: number): Model[] {
  const values = Array.from({ length: 2 * reach + 1 }, (_, k) => k - reach);
  return values.flatMap((a) => values.flatMap((b) => values.map((threshold) => ({ weights: [a, b], threshold }))));
}
/** Le plus grand nombre d'exemples qu'un de ces réglages classe correctement. */
export const bestScore = (samples: Sample[], reach: number): number => Math.max(...settings(reach).map((model) => score(model, samples)));

/** Ball et Crate, puis les mêmes images inversées. La question reste « est-ce Crate ? ». */
export interface Negative {
  object: 'ball' | 'crate';
  inverted: boolean;
  image: Image;
  label: 0 | 1;
}
export const NEGATIVES: Negative[] = [false, true].flatMap((inverted) => [
  { object: 'ball' as const, inverted, image: inverted ? invert(BALL) : BALL, label: 0 as const },
  { object: 'crate' as const, inverted, image: inverted ? invert(CRATE) : CRATE, label: 1 as const },
]);
export const NEGATIVE_SAMPLES: Sample[] = NEGATIVES.map((n) => ({ inputs: n.image.flat(), label: n.label }));

/** Un point du graphique à deux entrées : [entrée 1, entrée 2]. */
export type Point = [number, number];
export interface Box {
  left: number;
  right: number;
  bottom: number;
  top: number;
}

/**
 * La zone où un neurone à deux entrées répond 1 (ou 0, avec `yes` à faux), limitée au cadre du graphique :
 * les sommets du polygone, dans l'ordre. Vide si la zone ne touche pas le cadre.
 */
export function region(model: Model, box: Box, yes = true): Point[] {
  const [a, b] = model.weights;
  const side = (p: Point) => (yes ? 1 : -1) * (a * p[0] + b * p[1] - model.threshold);
  const corners: Point[] = [[box.left, box.bottom], [box.right, box.bottom], [box.right, box.top], [box.left, box.top]];
  const out: Point[] = [];
  corners.forEach((p, k) => {
    const q = corners[(k + 1) % corners.length];
    const sp = side(p);
    const sq = side(q);
    if (sp >= 0) out.push(p);
    if ((sp > 0 && sq < 0) || (sp < 0 && sq > 0)) {
      const f = sp / (sp - sq);
      out.push([p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])]);
    }
  });
  return out.length >= 3 ? out : [];
}

/** La frontière elle-même : les deux points où elle coupe le cadre, ou rien si elle ne le traverse pas. */
export function frontier(model: Model, box: Box): [Point, Point] | undefined {
  const [a, b] = model.weights;
  const side = (p: Point) => a * p[0] + b * p[1] - model.threshold;
  const corners: Point[] = [[box.left, box.bottom], [box.right, box.bottom], [box.right, box.top], [box.left, box.top]];
  const cuts: Point[] = [];
  corners.forEach((p, k) => {
    const q = corners[(k + 1) % corners.length];
    const sp = side(p);
    const sq = side(q);
    if (sp === 0) cuts.push(p);
    else if ((sp > 0 && sq < 0) || (sp < 0 && sq > 0)) {
      const f = sp / (sp - sq);
      cuts.push([p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])]);
    }
  });
  return cuts.length >= 2 ? [cuts[0], cuts[1]] : undefined;
}

/** Le centre d'un polygone : la moyenne de ses sommets, assez pour y poser un mot. */
export const centre = (points: Point[]): Point => [points.reduce((s, p) => s + p[0], 0) / points.length, points.reduce((s, p) => s + p[1], 0) / points.length];
