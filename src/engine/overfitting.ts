/**
 * Leçon 9 : apprendre ou mémoriser. Des photos de Ball et de Crate avec du grain, réparties en trois jeux
 * (entraînement, validation, test) ; le modèle à 64 poids de la leçon 8, entraîné par descente de gradient.
 * Trois essais : de vrais labels et des labels tirés à pile ou face ; une photo mal étiquetée et le moment
 * d'arrêter ; une collection biaisée. Le même calcul que python/lecons/09_overfitting.py.
 */
import { BALL, CRATE, darken, shift, WHITE, type Image } from './images';
import { HALF } from './loss';

export interface Photo {
  image: Image;
  /** 1 pour Crate, 0 pour Ball : le label donné au modèle. */
  label: 0 | 1;
  /** Ce que la photo montre vraiment, quand le label est faux. */
  object: 'ball' | 'crate';
  dark: boolean;
}

/** Un petit générateur de nombres pseudo-aléatoires : la même graine donne toujours le même grain, de −2 à 2. */
export function grain(seed: number): number[][] {
  const values: number[] = [];
  for (let k = 0; k < 64; k++) {
    seed = (seed * 75 + 74) % 65537;
    values.push((seed % 5) - 2);
  }
  return Array.from({ length: 8 }, (_, r) => values.slice(r * 8, (r + 1) * 8));
}
export const photoOf = (image: Image, seed: number): Image => {
  const g = grain(seed);
  return image.map((row, r) => row.map((v, c) => Math.min(WHITE, Math.max(0, v + g[r][c]))));
};
const seedOf = (n: number) => n * 97 + 13;

const CHANGES: { dark: boolean; apply: (image: Image) => Image }[] = [
  { dark: false, apply: (i) => i },
  { dark: false, apply: (i) => shift(i, 1, 0) },
  { dark: false, apply: (i) => shift(i, 0, 1) },
  { dark: true, apply: darken },
];
/** Ball puis Crate pour chaque changement, chaque photo avec son propre grain. */
export function photos(repeats: number, first: number): Photo[] {
  const out: Photo[] = [];
  let n = first;
  for (let rep = 0; rep < repeats; rep++) {
    for (const change of CHANGES) {
      for (const object of ['ball', 'crate'] as const) {
        n++;
        out.push({ image: photoOf(change.apply(object === 'ball' ? BALL : CRATE), seedOf(n)), label: object === 'ball' ? 0 : 1, object, dark: change.dark });
      }
    }
  }
  return out;
}

/** Le modèle de la leçon 8 : 64 poids, un par pixel (chaque pixel divisé par 10), et un biais. */
export interface Pixels {
  weights: number[];
  bias: number;
}
const inputsOf = (photo: Photo): number[] => photo.image.flat().map((v) => v / 10);
const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;
export const outputOf = (model: Pixels, photo: Photo): number => inputsOf(photo).reduce((sum, x, k) => sum + x * model.weights[k], 0) + model.bias;
export const lossOn = (model: Pixels, set: Photo[]): number => mean(set.map((p) => (p.label - outputOf(model, p)) ** 2));
export const rightOn = (model: Pixels, set: Photo[]): number => set.filter((p) => (outputOf(model, p) >= HALF ? 1 : 0) === p.label).length;
export const RATE = 0.05;
/** La descente de gradient depuis 0 ; `watch` : un jeu dont la loss est relevée après chaque pas. */
export function train(set: Photo[], steps: number, watch?: Photo[]): { model: Pixels; trained: number[]; watched: number[] } {
  const inputs = set.map(inputsOf);
  const seen = watch?.map(inputsOf) ?? [];
  let weights: number[] = Array.from({ length: 64 }, () => 0);
  let bias = 0;
  const trained: number[] = [];
  const watched: number[] = [];
  const out = (x: number[]) => x.reduce((sum, v, k) => sum + v * weights[k], 0) + bias;
  for (let step = 0; step < steps; step++) {
    const errors = set.map((p, n) => p.label - out(inputs[n]));
    weights = weights.map((w, k) => w - RATE * mean(errors.map((e, n) => -2 * e * inputs[n][k])));
    bias = bias - RATE * mean(errors.map((e) => -2 * e));
    if (watch) {
      trained.push(mean(set.map((p, n) => (p.label - out(inputs[n])) ** 2)));
      watched.push(mean(watch.map((p, n) => (p.label - out(seen[n])) ** 2)));
    }
  }
  return { model: { weights, bias }, trained, watched };
}

/** Trois jeux de photos qui n'ont aucune photo en commun. */
export const TRAINING = photos(1, 0);
export const VALIDATION = photos(2, 1000);
export const TEST = photos(2, 2000);

/** Apprendre : les vrais labels. Mémoriser : les mêmes photos, avec des labels tirés à pile ou face. */
export const LEARN_STEPS = 500;
export const COIN: (0 | 1)[] = [1, 0, 0, 1, 0, 1, 1, 0];
export const COIN_TRAINING: Photo[] = TRAINING.map((p, k) => ({ ...p, label: COIN[k] }));
const summary = (set: Photo[]) => {
  const { model } = train(set, LEARN_STEPS);
  return { loss: lossOn(model, set), right: rightOn(model, set), validation: rightOn(model, VALIDATION) };
};
export const LEARNED = summary(TRAINING);
export const MEMORISED = summary(COIN_TRAINING);

/** Quand s'arrêter : seize photos, dont une Ball étiquetée Crate. */
export const WRONG = 8;
export const LARGER: Photo[] = photos(2, 10).map((p, k) => (k === WRONG ? { ...p, label: 1 } : p));
export const LONG = 2000;
export const RUN = train(LARGER, LONG, VALIDATION);
/** Le pas où la loss de validation est la plus basse. */
export const STOP = RUN.watched.indexOf(Math.min(...RUN.watched)) + 1;
const verdict = (model: Pixels) => ({ training: lossOn(model, LARGER), validation: rightOn(model, VALIDATION), test: rightOn(model, TEST) });
export const KEPT = verdict(train(LARGER, STOP).model);
export const END = verdict(RUN.model);
export const WATCH_MARKS = [1, 10, 50, STOP, 500, LONG];
/** Le compte de photos justes en validation et au test, pour un nombre de pas donné (démo). */
export const MARKS = [5, 10, 20, 50, STOP, 200, 500, 1000, LONG].sort((a, b) => a - b);
export const AT_MARKS = MARKS.map((steps) => {
  const { model } = train(LARGER, steps);
  return { steps, training: lossOn(model, LARGER), validationLoss: lossOn(model, VALIDATION), validation: rightOn(model, VALIDATION), test: rightOn(model, TEST) };
});

/** Un biais dans la collection : chaque Crate photographiée sombre, chaque Ball claire. */
const SHIFTS: [number, number][] = [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, -1], [1, -1]];
export function collection(shifts: [number, number][], first: number, darkCrate: boolean, darkBall: boolean): Photo[] {
  const out: Photo[] = [];
  let n = first;
  for (const [right, down] of shifts) {
    for (const object of ['ball', 'crate'] as const) {
      n++;
      const dark = object === 'ball' ? darkBall : darkCrate;
      const moved = shift(object === 'ball' ? BALL : CRATE, right, down);
      out.push({ image: photoOf(dark ? darken(moved) : moved, seedOf(n)), label: object === 'ball' ? 0 : 1, object, dark });
    }
  }
  return out;
}
export const BIASED = collection(SHIFTS.slice(0, 4), 0, true, false);
export const SAME = collection(SHIFTS, 500, true, false);
export const ELSEWHERE = collection(SHIFTS, 900, false, true);
export const BIASED_MODEL = train(BIASED, LEARN_STEPS).model;
export const BIASED_RESULT = { right: rightOn(BIASED_MODEL, BIASED), validation: rightOn(BIASED_MODEL, SAME), elsewhere: rightOn(BIASED_MODEL, ELSEWHERE) };
