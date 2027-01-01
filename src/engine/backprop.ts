/**
 * Leçon 11 : la rétropropagation. Une passe avant calcule les sorties et garde chaque résultat ; une passe
 * arrière part de l'erreur et remonte, maillon par maillon, jusqu'au gradient de chaque réglage. D'abord sur
 * le plus petit réseau (une entrée, un neurone caché, une sortie), puis sur le réseau du OU exclusif de la
 * leçon 10, entraîné depuis un tirage au hasard. Le même calcul que python/lecons/11_backprop.py.
 */
import { forward, randomValues, relu, settingsOf, type Network } from './hidden';
import { XOR_SAMPLES } from './limit';
import type { Sample } from './perceptron';

/** Le plus petit réseau : un poids et un biais pour le neurone caché, un poids et un biais pour la sortie. */
export interface Chain {
  w: number;
  b: number;
  v: number;
  c: number;
}
export interface ChainPass {
  sum: number;
  hidden: number;
  output: number;
  loss: number;
}
export function forwardChain(x: number, label: number, s: Chain): ChainPass {
  const sum = s.w * x + s.b;
  const hidden = relu(sum);
  const output = s.v * hidden + s.c;
  return { sum, hidden, output, loss: (label - output) ** 2 };
}
export interface ChainBack {
  /** De combien la loss change quand la sortie augmente. */
  deltaOutput: number;
  /** La même chose pour la somme du neurone caché : 0 si ReLU a coupé. */
  deltaHidden: number;
  gradients: Chain;
}
export function backwardChain(x: number, label: number, s: Chain): ChainBack {
  const pass = forwardChain(x, label, s);
  const deltaOutput = -2 * (label - pass.output);
  const deltaHidden = pass.sum > 0 ? deltaOutput * s.v : 0;
  return { deltaOutput, deltaHidden, gradients: { w: deltaHidden * x, b: deltaHidden, v: deltaOutput * pass.hidden, c: deltaOutput } };
}
export const stepChain = (s: Chain, g: Chain, rate: number): Chain => ({ w: s.w - rate * g.w, b: s.b - rate * g.b, v: s.v - rate * g.v, c: s.c - rate * g.c });

/** Le calcul à la main : entrée 2, label 1. */
export const X = 2;
export const LABEL = 1;
export const HAND: Chain = { w: 0.5, b: 0, v: 1, c: 0.5 };
export const HAND_PASS = forwardChain(X, LABEL, HAND);
export const HAND_BACK = backwardChain(X, LABEL, HAND);
/** Le gradient de w mesuré en essayant, comme à la leçon 8. */
export const TRY = 0.01;
export const MEASURED = (forwardChain(X, LABEL, { ...HAND, w: HAND.w + TRY }).loss - HAND_PASS.loss) / TRY;
export const HAND_RATE = 0.1;
export const HAND_AFTER = stepChain(HAND, HAND_BACK.gradients, HAND_RATE);
/** La même chose avec une entrée négative : ReLU coupe le neurone caché. */
export const CUT_X = -2;
export const CUT_PASS = forwardChain(CUT_X, LABEL, HAND);
export const CUT_BACK = backwardChain(CUT_X, LABEL, HAND);

/** Le réseau du OU exclusif : six poids tirés entre −0,5 et 0,5, trois biais à 0. */
export function startOf(draw: number): Network {
  const values = randomValues(draw * 97 + 110, 6).map((v) => v / 65537 - 0.5);
  return { hiddenWeights: [values.slice(0, 2), values.slice(2, 4)], hiddenBiases: [0, 0], outputWeights: values.slice(4), outputBias: 0 };
}
export const SAMPLES: Sample[] = XOR_SAMPLES;
export const lossOf = (network: Network, samples: Sample[] = SAMPLES): number => samples.reduce((sum, s) => sum + (s.label - forward(network, s.inputs).output) ** 2, 0) / samples.length;
/** La passe arrière pour tous les exemples : les gradients ont la forme du réseau. */
export function backward(network: Network, samples: Sample[] = SAMPLES): Network {
  const passes = samples.map((s) => forward(network, s.inputs));
  const deltaOutput = passes.map((pass, n) => (-2 * (samples[n].label - pass.output)) / samples.length);
  const deltaHidden = passes.map((pass, n) => pass.sums.map((sum, j) => (sum > 0 ? deltaOutput[n] * network.outputWeights[j] : 0)));
  return {
    hiddenWeights: network.hiddenWeights.map((weights, j) => weights.map((_, k) => deltaHidden.reduce((sum, row, n) => sum + row[j] * samples[n].inputs[k], 0))),
    hiddenBiases: network.hiddenBiases.map((_, j) => deltaHidden.reduce((sum, row) => sum + row[j], 0)),
    outputWeights: network.outputWeights.map((_, j) => deltaOutput.reduce((sum, d, n) => sum + d * passes[n].hidden[j], 0)),
    outputBias: deltaOutput.reduce((sum, d) => sum + d, 0),
  };
}
/** Les réglages à la suite : les poids cachés, les biais cachés, les poids de sortie, le biais de sortie. */
export const flat = (network: Network): number[] => [...network.hiddenWeights.flat(), ...network.hiddenBiases, ...network.outputWeights, network.outputBias];
const unflat = (values: number[]): Network => ({ hiddenWeights: [values.slice(0, 2), values.slice(2, 4)], hiddenBiases: values.slice(4, 6), outputWeights: values.slice(6, 8), outputBias: values[8] });
/** Les mêmes gradients mesurés en essayant : une passe avant de plus par réglage. */
export const MEASURE_STEP = 0.0001;
export function measure(network: Network, step = MEASURE_STEP): number[] {
  const values = flat(network);
  const base = lossOf(network);
  return values.map((_, k) => (lossOf(unflat(values.map((v, n) => (n === k ? v + step : v)))) - base) / step);
}
export const stepOf = (network: Network, rate: number): Network => {
  const g = flat(backward(network));
  return unflat(flat(network).map((v, k) => v - rate * g[k]));
};

export const DRAW = 1;
export const XOR_START = startOf(DRAW);
export const XOR_COMPUTED = flat(backward(XOR_START));
export const XOR_MEASURED = measure(XOR_START);
export const XOR_GAP = Math.max(...XOR_COMPUTED.map((g, k) => Math.abs(g - XOR_MEASURED[k])));
export const XOR_RATE = 0.1;
export const XOR_STEPS = 300;
export const XOR_MARKS = [0, 10, 50, 100, 200, 300];
/** Le réseau au départ, puis après chaque pas. */
export const XOR_PATH: Network[] = (() => {
  const path = [XOR_START];
  for (let k = 0; k < XOR_STEPS; k++) path.push(stepOf(path[k], XOR_RATE));
  return path;
})();
export const XOR_TRAINED = XOR_PATH[XOR_STEPS];

/** Le réseau de la leçon 10 : une passe avant par réglage pour mesurer en essayant, plus celle du départ. */
export const SETTINGS = settingsOf(2);
export const PASSES = { settings: SETTINGS, trying: SETTINGS + 1, backpropagation: 2 };
