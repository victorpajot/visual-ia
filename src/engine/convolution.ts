/**
 * Leçon 12 : la convolution. Un même filtre 3 × 3 glisse sur une image 16 × 16 ; ReLU, puis la plus forte
 * réponse de la carte (max pooling), puis une sortie. Le filtre est d'abord écrit à la main, puis appris par
 * rétropropagation. Le réseau de la leçon 10 passe sur les mêmes images, pour comparer.
 * Le même calcul que python/lecons/12_convolution.py.
 */
import { forward as hiddenForward, inputsOf, randomValues, stepOf as hiddenStep, type Network as HiddenNetwork, type Shown } from './hidden';
import { BALL, BLACK, CRATE, type Image } from './images';
import { HALF } from './loss';

/** Le côté de l'image, et celui de la carte : un filtre 3 × 3 tient à 14 × 14 positions. */
export const WIDE = 16;
export const MAP = WIDE - 2;

/** L'image 8 × 8 posée sur une image noire 16 × 16. */
export function place(image: Image, right: number, down: number): Image {
  return Array.from({ length: WIDE }, (_, r) => Array.from({ length: WIDE }, (_, c) => image[r - down]?.[c - right] ?? BLACK));
}
/** Les entrées du réseau : les pixels divisés par 10. */
export const pixelsOf = (image: Image): number[][] => image.map((row) => row.map((v) => v / 10));

export type Filter = number[][];
/** La convolution : à chaque position, la somme pondérée des neuf pixels sous le filtre, plus le biais. */
export function convolve(pixels: number[][], weights: Filter, bias: number): number[][] {
  return Array.from({ length: MAP }, (_, r) =>
    Array.from({ length: MAP }, (_, c) => {
      let sum = 0;
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) sum += weights[i][j] * pixels[r + i][c + j];
      return sum + bias;
    }),
  );
}
export const reluMap = (sums: number[][]): number[][] => sums.map((row) => row.map((v) => Math.max(v, 0)));
export interface Strongest {
  row: number;
  column: number;
  value: number;
}
/** Le max pooling sur toute la carte : la plus forte réponse, et la première position où elle se trouve. */
export function strongestOf(map: number[][]): Strongest {
  let best: Strongest = { row: 0, column: 0, value: map[0][0] };
  map.forEach((line, row) => line.forEach((value, column) => (value > best.value ? (best = { row, column, value }) : 0)));
  return best;
}
export const patchOf = (image: Image, row: number, column: number): Image => [0, 1, 2].map((i) => [0, 1, 2].map((j) => image[row + i][column + j]));
/** Une carte à afficher : ses valeurs ramenées de 0 à 9. `top` : la réponse affichée en blanc, par défaut la plus forte de la carte. */
export function shownMap(map: number[][], top = Math.max(...map.flat())): Image {
  return map.map((row) => row.map((v) => (top > 0 ? Math.min(9, Math.round((v / top) * 9)) : 0)));
}

/** Le filtre écrit à la main : il répond là où des pixels sombres ont des pixels clairs à leur droite. */
export const EDGE: Filter = [
  [-1, 0, 1],
  [-1, 0, 1],
  [-1, 0, 1],
];
export const CENTRE_CRATE = place(CRATE, 4, 4);
export const MOVED_CRATE = place(CRATE, 6, 2);
export const CENTRE_BALL = place(BALL, 4, 4);
export const edgeMap = (image: Image): number[][] => reluMap(convolve(pixelsOf(image), EDGE, 0));
export const HAND: Strongest[] = [CENTRE_CRATE, MOVED_CRATE, CENTRE_BALL].map((image) => strongestOf(edgeMap(image)));

/** Le réseau : un filtre et son biais, puis le poids et le biais de la sortie. Douze réglages. */
export interface Net {
  weights: Filter;
  bias: number;
  outputWeight: number;
  outputBias: number;
}
export interface Pass extends Strongest {
  map: number[][];
  output: number;
}
export function forward(net: Net, image: Image): Pass {
  const map = reluMap(convolve(pixelsOf(image), net.weights, net.bias));
  const strongest = strongestOf(map);
  return { ...strongest, map, output: net.outputWeight * strongest.value + net.outputBias };
}
export interface Example {
  image: Image;
  label: 0 | 1;
  right: number;
  down: number;
}
export const lossOf = (net: Net, examples: Example[]): number => examples.reduce((sum, e) => sum + (e.label - forward(net, e.image).output) ** 2, 0) / examples.length;
export const rightOf = (net: Net, examples: Example[]): number => examples.filter((e) => (forward(net, e.image).output >= HALF ? 1 : 0) === e.label).length;

/** La rétropropagation de la leçon 11. Le max pooling ne fait remonter le signal que vers la position la plus forte. */
export function backward(net: Net, examples: Example[]): Net {
  const g: Net = { weights: [0, 1, 2].map(() => [0, 0, 0]), bias: 0, outputWeight: 0, outputBias: 0 };
  for (const e of examples) {
    const pass = forward(net, e.image);
    const deltaOutput = (-2 * (e.label - pass.output)) / examples.length;
    g.outputWeight += deltaOutput * pass.value;
    g.outputBias += deltaOutput;
    if (pass.value > 0) {
      const deltaStrongest = deltaOutput * net.outputWeight;
      const pixels = pixelsOf(e.image);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.weights[i][j] += deltaStrongest * pixels[pass.row + i][pass.column + j];
      g.bias += deltaStrongest;
    }
  }
  return g;
}
/** Le départ : dix valeurs entre −0,5 et 0,5, les neuf poids du filtre et le poids de la sortie. */
export function startOf(draw: number): Net {
  const values = randomValues(draw * 97 + 1079, 10).map((v) => v / 65537 - 0.5);
  return { weights: [values.slice(0, 3), values.slice(3, 6), values.slice(6, 9)], bias: 0, outputWeight: values[9], outputBias: 0 };
}
export const RATE = 0.05;
export const STEPS = 300;
export const MARKS = [0, 10, 50, 100, 200, 300];
export function train(draw: number, examples: Example[], steps = STEPS): { net: Net; losses: number[] } {
  let net = startOf(draw);
  const losses = [lossOf(net, examples)];
  for (let step = 0; step < steps; step++) {
    const g = backward(net, examples);
    net = {
      weights: net.weights.map((row, i) => row.map((w, j) => w - RATE * g.weights[i][j])),
      bias: net.bias - RATE * g.bias,
      outputWeight: net.outputWeight - RATE * g.outputWeight,
      outputBias: net.outputBias - RATE * g.outputBias,
    };
    losses.push(lossOf(net, examples));
  }
  return { net, losses };
}

/** Ball et Crate au même endroit, chacune avec son label : « est-ce Crate ? ». */
export const both = (right: number, down: number): Example[] => [
  { image: place(BALL, right, down), label: 0, right, down },
  { image: place(CRATE, right, down), label: 1, right, down },
];
/** L'entraînement : quatre positions. Le test : les 49 positions qui gardent deux pixels de fond autour de l'objet. */
export const SPOTS: [number, number][] = [
  [2, 2],
  [6, 2],
  [2, 6],
  [6, 6],
];
export const TRAINING: Example[] = SPOTS.flatMap(([right, down]) => both(right, down));
export const FIRST = 1;
export const LAST = 7;
const range = Array.from({ length: LAST - FIRST + 1 }, (_, k) => FIRST + k);
export const EVERYWHERE: Example[] = range.flatMap((down) => range.flatMap((right) => both(right, down)));

const memo = <T>(make: () => T) => {
  let value: T | undefined;
  return () => (value ??= make());
};
export const DRAW = 1;
export const trained = memo(() => train(DRAW, TRAINING));
/** Combien des dix premiers tirages classent les huit images d'entraînement. */
export const DRAWS = 10;
export const goodDraws = memo(() => Array.from({ length: DRAWS }, (_, k) => k + 1).filter((draw) => rightOf(train(draw, TRAINING).net, TRAINING) === TRAINING.length).length);

/** Le réseau de la leçon 10 sur les mêmes images : deux neurones cachés, un poids par pixel. */
export const HIDDEN_STEPS = 500;
export const HIDDEN_RATE = 0.1;
const shown = (e: Example): Shown => ({ image: e.image, label: e.label, inverted: false });
export const hiddenOutput = (network: HiddenNetwork, image: Image): number => hiddenForward(network, inputsOf({ image })).output;
export const hiddenRight = (network: HiddenNetwork, examples: Example[]): number => examples.filter((e) => (hiddenOutput(network, e.image) >= HALF ? 1 : 0) === e.label).length;
export const hiddenTrained = memo((): HiddenNetwork => {
  const inputs = WIDE * WIDE;
  const values = randomValues(DRAW * 97 + 1953, 2 * inputs + 2).map((v) => (v / 65537 - 0.5) / 50);
  let network: HiddenNetwork = { hiddenWeights: [values.slice(0, inputs), values.slice(inputs, 2 * inputs)], hiddenBiases: [0, 0], outputWeights: values.slice(2 * inputs), outputBias: 0 };
  const set = TRAINING.map(shown);
  for (let step = 0; step < HIDDEN_STEPS; step++) network = hiddenStep(network, HIDDEN_RATE, set);
  return network;
});
export const hiddenLoss = (): number => TRAINING.reduce((sum, e) => sum + (e.label - hiddenOutput(hiddenTrained(), e.image)) ** 2, 0) / TRAINING.length;

/** Le nombre de réglages : un poids par pixel et par neurone caché, ou un seul filtre pour toute l'image. */
export const hiddenSettings = (width: number, height: number): number => 2 * width * height + 2 + 2 + 1;
export const SETTINGS = { filter: 9 + 1 + 1 + 1, 'hidden 8': hiddenSettings(8, 8), 'hidden 16': hiddenSettings(16, 16), 'hidden 2K': hiddenSettings(2048, 1080) };
