/**
 * Leçon 10 : les couches cachées. Entre les entrées et la sortie, une rangée de neurones dont chacun calcule
 * sa somme pondérée, passée par ReLU ; le neurone de sortie lit ces neurones et non plus les entrées. Le OU
 * exclusif avec deux neurones cachés réglés à la main, puis les seize images de la leçon 6 (Ball, Crate et
 * leurs inverses), avec deux neurones cachés entraînés par descente de gradient. Le même calcul que
 * python/lecons/10_hidden.py.
 */
import { invert, type Image } from './images';
import { HALF } from './loss';
import { PAIRS } from './neuron';
import { lossOn, photos as plainPhotos, rightOn, train as trainSingle, type Photo } from './overfitting';
import { TRAINING_ALL, UNSEEN_ALL } from './representation';

/** La fonction d'activation : garde une valeur positive, remplace une valeur négative par 0. */
export const relu = (value: number): number => Math.max(value, 0);

/** Un réseau à une couche cachée : une ligne de poids et un biais par neurone caché, puis le neurone de sortie. */
export interface Network {
  hiddenWeights: number[][];
  hiddenBiases: number[];
  outputWeights: number[];
  outputBias: number;
}
export interface Pass {
  /** La somme pondérée de chaque neurone caché, biais compris, avant ReLU. */
  sums: number[];
  /** La sortie de chaque neurone caché, après ReLU. */
  hidden: number[];
  output: number;
}
const dot = (a: number[], b: number[]) => a.reduce((sum, v, k) => sum + v * b[k], 0);
export function forward(network: Network, inputs: number[]): Pass {
  const sums = network.hiddenWeights.map((weights, j) => dot(weights, inputs) + network.hiddenBiases[j]);
  const hidden = sums.map(relu);
  return { sums, hidden, output: dot(hidden, network.outputWeights) + network.outputBias };
}

/** Le OU exclusif, deux neurones cachés réglés à la main : « entrée 1 sans entrée 2 » et « entrée 2 sans entrée 1 ». */
export const HAND: Network = { hiddenWeights: [[1, -1], [-1, 1]], hiddenBiases: [0, 0], outputWeights: [1, 1], outputBias: 0 };
export interface XorRow extends Pass {
  pair: [number, number];
  label: 0 | 1;
  /** La sortie du même réseau sans ReLU. */
  without: number;
}
export const XOR_ROWS: XorRow[] = PAIRS.map((pair) => {
  const pass = forward(HAND, pair);
  return { ...pass, pair, label: pair[0] !== pair[1] ? 1 : 0, without: dot(pass.sums, HAND.outputWeights) + HAND.outputBias };
});
/** Sans ReLU, les deux couches valent une seule somme pondérée des entrées : ses poids. */
export const MERGED: number[] = PAIRS[0].map((_, k) => HAND.outputWeights.reduce((sum, v, j) => sum + v * HAND.hiddenWeights[j][k], 0));

/** Une image et son label (1 pour Crate, 0 pour Ball), telle quelle ou inversée. */
export interface Shown {
  image: Image;
  label: 0 | 1;
  inverted: boolean;
}
/** Les seize exemples de la leçon 6, et ses seize images jamais vues, décalées autrement. */
export const TRAINING: Shown[] = TRAINING_ALL.map((p) => ({ image: p.image, label: p.label, inverted: p.inverted }));
export const MOVED: Shown[] = UNSEEN_ALL.map((p) => ({ image: p.image, label: p.label, inverted: p.inverted }));
/** Des photos de la leçon 9, avec du grain, puis les mêmes inversées : jamais vues à l'entraînement. */
export function photos(repeats: number, first: number): Shown[] {
  const plain = plainPhotos(repeats, first);
  return [...plain.map((p) => ({ image: p.image, label: p.label, inverted: false })), ...plain.map((p) => ({ image: invert(p.image), label: p.label, inverted: true }))];
}
export const VALIDATION: Shown[] = photos(2, 1000);
export const TEST: Shown[] = photos(2, 2000);
export const inputsOf = (shown: { image: Image }): number[] => shown.image.flat().map((v) => v / 10);

const memo = <T>(make: () => T) => {
  let value: T | undefined;
  return () => (value ??= make());
};

/** Un seul neurone, le modèle de la leçon 8 : 64 poids et un biais, 500 pas. */
export const STEPS = 500;
export const single = memo(() => {
  const asPhotos = (set: Shown[]): Photo[] => set.map((p) => ({ image: p.image, label: p.label, object: p.label ? 'crate' : 'ball', dark: false }));
  const model = trainSingle(asPhotos(TRAINING), STEPS).model;
  return { loss: lossOn(model, asPhotos(TRAINING)), right: rightOn(model, asPhotos(TRAINING)), test: rightOn(model, asPhotos(TEST)) };
});

export const outputOf = (network: Network, shown: Shown): number => forward(network, inputsOf(shown)).output;
export const lossOf = (network: Network, set: Shown[]): number => set.reduce((sum, p) => sum + (p.label - outputOf(network, p)) ** 2, 0) / set.length;
export const rightOf = (network: Network, set: Shown[]): number => set.filter((p) => (outputOf(network, p) >= HALF ? 1 : 0) === p.label).length;
/** Le nombre de réglages : 64 poids et un biais par neurone caché, puis un poids par neurone caché et un biais. */
export const settingsOf = (neurons: number): number => neurons * 64 + neurons + neurons + 1;

/** Le générateur de la leçon 9 : la même graine donne toujours les mêmes valeurs, de 0 à 65 536. */
export function randomValues(seed: number, count: number): number[] {
  const values: number[] = [];
  for (let k = 0; k < count; k++) {
    seed = (seed * 75 + 74) % 65537;
    values.push(seed);
  }
  return values;
}
/** Le départ : des poids tirés au hasard entre −0,01 et 0,01, des biais à 0. `draw` : le numéro du tirage. */
export function startOf(neurons: number, draw: number): Network {
  const values = randomValues(draw * 97 + 1953, neurons * 64 + neurons).map((v) => (v / 65537 - 0.5) / 50);
  return {
    hiddenWeights: Array.from({ length: neurons }, (_, j) => values.slice(j * 64, (j + 1) * 64)),
    hiddenBiases: Array.from({ length: neurons }, () => 0),
    outputWeights: values.slice(neurons * 64),
    outputBias: 0,
  };
}

/** Un pas de descente de gradient sur tous les réglages. Le calcul de ces gradients est le sujet de la leçon 11. */
export function stepOf(network: Network, rate: number, set: Shown[]): Network {
  const inputs = set.map(inputsOf);
  const passes = inputs.map((x) => forward(network, x));
  const fromOutput = passes.map((pass, n) => (-2 * (set[n].label - pass.output)) / set.length);
  const fromHidden = passes.map((pass, n) => pass.sums.map((sum, j) => (sum > 0 ? fromOutput[n] * network.outputWeights[j] : 0)));
  return {
    hiddenWeights: network.hiddenWeights.map((weights, j) => weights.map((w, k) => w - rate * fromHidden.reduce((sum, row, n) => sum + row[j] * inputs[n][k], 0))),
    hiddenBiases: network.hiddenBiases.map((b, j) => b - rate * fromHidden.reduce((sum, row) => sum + row[j], 0)),
    outputWeights: network.outputWeights.map((v, j) => v - rate * fromOutput.reduce((sum, g, n) => sum + g * passes[n].hidden[j], 0)),
    outputBias: network.outputBias - rate * fromOutput.reduce((sum, g) => sum + g, 0),
  };
}
export const RATE = 0.1;
export interface Trained {
  network: Network;
  /** La loss d'entraînement au départ, puis après chaque pas. */
  losses: number[];
}
export function train(neurons: number, draw: number, steps = STEPS, set: Shown[] = TRAINING): Trained {
  let network = startOf(neurons, draw);
  const losses = [lossOf(network, set)];
  for (let step = 0; step < steps; step++) {
    network = stepOf(network, RATE, set);
    losses.push(lossOf(network, set));
  }
  return { network, losses };
}

/** Le réseau du cas pratique : deux neurones cachés, tirage 1. Et un autre tirage, où la descente s'arrête plus haut. */
export const NEURONS = 2;
export const DRAW = 1;
export const STUCK_DRAW = 3;
export const MARKS = [0, 10, 100, 200, 300, 400, 500];
export const trained = memo(() => train(NEURONS, DRAW));
export const stuck = memo(() => train(NEURONS, STUCK_DRAW));
/** Ball, Crate, et les mêmes images inversées. */
export const FOUR: Shown[] = [0, 1, TRAINING.length / 2, TRAINING.length / 2 + 1].map((k) => TRAINING[k]);
