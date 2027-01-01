/**
 * Leçon 4 : le perceptron, dans sa forme la plus simple. Un seul neurone (neuron.ts), qui corrige lui-même
 * ses poids et son seuil à chaque erreur. Le même calcul que python/lecons/04_perceptron.py.
 */
import { BALL, CRATE, darken, shift, SIZE, type Image } from './images';
import { fires, PAIRS, weightedSum } from './neuron';

/** Un exemple : des entrées, et la réponse attendue (le label). */
export interface Sample {
  inputs: number[];
  label: 0 | 1;
}

export interface Model {
  weights: number[];
  threshold: number;
}

/** Une correction : l'exemple qui a fait erreur, ce que le modèle a répondu, et le modèle avant et après. */
export interface Correction {
  /** Le passage sur les exemples, compté à partir de 1. */
  pass: number;
  /** Le rang de l'exemple dans la liste. */
  sample: number;
  total: number;
  output: 0 | 1;
  /** label − sortie : +1 s'il a dit non à tort, −1 s'il a dit oui à tort. */
  error: -1 | 1;
  before: Model;
  after: Model;
}

export const blank = (size: number): Model => ({ weights: Array<number>(size).fill(0), threshold: 0 });
export const total = (model: Model, inputs: number[]): number => weightedSum(inputs, model.weights);
export const predict = (model: Model, inputs: number[]): 0 | 1 => fires(total(model, inputs), model.threshold);

/** La règle du perceptron : chaque poids reçoit erreur × son entrée, le seuil perd l'erreur. Sans erreur, rien ne change. */
export function correct(model: Model, sample: Sample): Model {
  const error = sample.label - predict(model, sample.inputs);
  if (error === 0) return model;
  return { weights: model.weights.map((w, k) => w + error * sample.inputs[k]), threshold: model.threshold - error };
}

export interface Training {
  model: Model;
  corrections: Correction[];
  /** Le nombre de passages faits, le dernier compris : celui où il n'y a plus d'erreur. */
  passes: number;
  /** Faux si la limite de passages est atteinte avant un passage sans erreur. */
  done: boolean;
}

/** Repasse sur les exemples, dans l'ordre, jusqu'à un passage sans erreur. */
export function train(samples: Sample[], start: Model = blank(samples[0].inputs.length), maxPasses = 100): Training {
  let model = start;
  const corrections: Correction[] = [];
  for (let pass = 1; pass <= maxPasses; pass++) {
    let errors = 0;
    samples.forEach((sample, k) => {
      const output = predict(model, sample.inputs);
      if (output === sample.label) return;
      const after = correct(model, sample);
      corrections.push({ pass, sample: k, total: total(model, sample.inputs), output, error: sample.label === 1 ? 1 : -1, before: model, after });
      model = after;
      errors++;
    });
    if (errors === 0) return { model, corrections, passes: pass, done: true };
  }
  return { model, corrections, passes: maxPasses, done: false };
}

export const score = (model: Model, samples: Sample[]): number => samples.filter((s) => predict(model, s.inputs) === s.label).length;

/** Le OU de la leçon 3, cette fois appris : quatre exemples, deux entrées. */
export const OR_SAMPLES: Sample[] = PAIRS.map((pair) => ({ inputs: pair, label: pair[0] || pair[1] ? 1 : 0 }));

/** Ce qui a été fait à l'image de départ. */
export type Change = 'plain' | 'right' | 'down' | 'dark' | 'left' | 'up' | 'diagonal' | 'dark right';
export interface Picture {
  object: 'ball' | 'crate';
  change: Change;
  image: Image;
  /** 1 pour Crate, 0 pour Ball : la question est « est-ce Crate ? ». */
  label: 0 | 1;
}

const CHANGES: Record<Change, (image: Image) => Image> = {
  plain: (image) => image,
  right: (image) => shift(image, 1, 0),
  down: (image) => shift(image, 0, 1),
  dark: darken,
  left: (image) => shift(image, -1, 0),
  up: (image) => shift(image, 0, -1),
  diagonal: (image) => shift(image, 1, 1),
  'dark right': (image) => darken(shift(image, 1, 0)),
};
const pictures = (changes: Change[]): Picture[] =>
  changes.flatMap((change) => [
    { object: 'ball' as const, change, image: CHANGES[change](BALL), label: 0 as const },
    { object: 'crate' as const, change, image: CHANGES[change](CRATE), label: 1 as const },
  ]);

/** Les huit exemples de l'entraînement, puis huit images que le perceptron ne voit jamais pendant l'entraînement. */
export const TRAINING: Picture[] = pictures(['plain', 'right', 'down', 'dark']);
export const UNSEEN: Picture[] = pictures(['left', 'up', 'diagonal', 'dark right']);

export const sampleOf = (picture: Picture): Sample => ({ inputs: picture.image.flat(), label: picture.label });
/** Les 64 poids rangés comme l'image. */
export const gridOf = (weights: number[]): number[][] => Array.from({ length: SIZE }, (_, r) => weights.slice(r * SIZE, (r + 1) * SIZE));
