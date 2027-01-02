/**
 * Leçon 3 : le neurone artificiel. Le même calcul que python/lecons/03_neuron.py : multiplier chaque entrée
 * par son poids, additionner, comparer la somme au seuil. Les poids sont ici choisis à la main ; la leçon 4
 * les fait régler par le programme.
 */
import { SIZE, type Image } from './images';

/** Un poids par pixel, rangés comme l'image : [ligne][colonne]. */
export type Weights = number[][];

export interface Neuron {
  weights: Weights;
  threshold: number;
}

/** La somme pondérée : chaque entrée multipliée par son poids, puis le tout additionné. */
export function weightedSum(inputs: number[], weights: number[]): number {
  return inputs.reduce((total, x, k) => total + x * weights[k], 0);
}

/** La sortie : 1 quand la somme pondérée atteint le seuil, sinon 0. */
export function fires(total: number, threshold: number): 0 | 1 {
  return total >= threshold ? 1 : 0;
}

export const imageSum = (image: Image, weights: Weights): number => weightedSum(image.flat(), weights.flat());
export const answers = (image: Image, neuron: Neuron): 0 | 1 => fires(imageSum(image, neuron.weights), neuron.threshold);

/** Deux entrées qui valent 0 ou 1, deux poids égaux : le seuil seul distingue ET de OU. */
export const PAIRS: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]];
export const GATE_WEIGHTS = [1, 1];
export const AND_THRESHOLD = 2;
export const OR_THRESHOLD = 1;
export const gate = (pair: [number, number], threshold: number): 0 | 1 => fires(weightedSum(pair, GATE_WEIGHTS), threshold);

export const CENTER: [number, number] = [4, 4];
export const CORNERS: [number, number][] = [[1, 1], [1, 6], [6, 1], [6, 6]];

export function blankWeights(): Weights {
  return Array.from({ length: SIZE }, () => Array<number>(SIZE).fill(0));
}
function weightsWith(center: number, corners: number): Weights {
  const weights = blankWeights();
  weights[CENTER[0]][CENTER[1]] = center;
  for (const [row, column] of CORNERS) weights[row][column] = corners;
  return weights;
}

/** « Est-ce Ball ? » : un centre clair parle pour, un coin clair parle contre. */
export const BALL_NEURON: Neuron = { weights: weightsWith(1, -1), threshold: 5 };
/** « Est-ce Crate ? » : le même calcul, d'autres poids. Les quatre coins clairs suffisent. */
export const CRATE_NEURON: Neuron = { weights: weightsWith(0, 1), threshold: 18 };

/**
 * Un ventilateur qui s'allume ou non : le même calcul, sur une entrée (la température, en °C), puis sur deux
 * (la température et l'humidité, en %). Ces neurones servent aux graphiques du premier cas pratique.
 */
export const FAN = { weight: 2, threshold: 50, temperature: 30 };
export const FAN_PAIR = { weights: [2, 1], threshold: 100, humidity: 60 };
/** L'entrée à partir de laquelle un neurone à une entrée répond 1 : là où la somme pondérée atteint le seuil. */
export const stepAt = (weight: number, threshold: number): number => threshold / weight;
