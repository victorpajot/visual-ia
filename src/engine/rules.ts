/**
 * Leçon 1 : reconnaître une image avec des règles écrites à la main. Le même calcul que
 * python/lecons/01_rules.py : lire des faits dans l'image, puis appliquer les règles jusqu'à ce qu'aucune
 * n'apporte de fait nouveau (forward chaining).
 */
import type { Image } from './images';

/** Les deux pixels que lit le programme : [ligne, colonne], comptées à partir de 0. */
export const CORNER: [number, number] = [1, 1];
export const CENTER: [number, number] = [4, 4];
export const DEFAULT_THRESHOLD = 4;

export type Fact = 'corner is light' | 'corner is dark' | 'center is light' | 'center is dark' | 'object' | 'ball' | 'crate';
export type Answer = 'ball' | 'crate' | 'no answer';

export interface Rule {
  conditions: Fact[];
  conclusion: Fact;
}

export const RULES: Rule[] = [
  { conditions: ['center is light'], conclusion: 'object' },
  { conditions: ['object', 'corner is dark'], conclusion: 'ball' },
  { conditions: ['object', 'corner is light'], conclusion: 'crate' },
];

export function readFacts(image: Image, threshold: number): Fact[] {
  const isLight = ([row, column]: [number, number]) => image[row][column] > threshold;
  return [isLight(CORNER) ? 'corner is light' : 'corner is dark', isLight(CENTER) ? 'center is light' : 'center is dark'];
}

/** Les faits de départ, puis ceux que les règles ajoutent, dans l'ordre où elles s'appliquent. */
export function infer(start: Fact[], rules: Rule[] = RULES): Fact[] {
  const facts = [...start];
  let newFact = true;
  while (newFact) {
    newFact = false;
    for (const { conditions, conclusion } of rules) {
      if (conditions.every((c) => facts.includes(c)) && !facts.includes(conclusion)) {
        facts.push(conclusion);
        newFact = true;
      }
    }
  }
  return facts;
}

export function recognize(image: Image, threshold: number): Answer {
  const facts = infer(readFacts(image, threshold));
  if (facts.includes('ball')) return 'ball';
  if (facts.includes('crate')) return 'crate';
  return 'no answer';
}
