/** Le programme à exemples de la leçon 2, et les comptes que la leçon affiche. */
import { expect, test } from 'vitest';
import { differences, nearest } from '../src/engine/examples';
import { CROSS, FRAME, shift } from '../src/engine/images';
import { recognize } from '../src/engine/rules';

const EXAMPLES = [{ name: 'cross', image: CROSS }, { name: 'frame', image: FRAME }];

test('il compte les pixels différents', () => {
  expect(differences(CROSS, CROSS)).toBe(0);
  expect(differences(CROSS, FRAME)).toBe(24);
  expect(differences(shift(CROSS, 1, 0), CROSS)).toBe(12);
  expect(differences(shift(CROSS, 1, 0), FRAME)).toBe(28);
  expect(differences(shift(FRAME, 1, 0), CROSS)).toBe(28);
  expect(differences(shift(FRAME, 1, 0), FRAME)).toBe(20);
});

test('avec un exemple de chaque, il reconnaît les deux images décalées d’un pixel', () => {
  expect(nearest(EXAMPLES, shift(CROSS, 1, 0))).toBe('cross');
  expect(nearest(EXAMPLES, shift(FRAME, 1, 0))).toBe('frame');
});

test('il hésite sans exemple ou à égalité, et un exemple de plus suffit', () => {
  const image = shift(CROSS, 2, 0);
  expect(nearest([], image)).toBeUndefined();
  expect(nearest(EXAMPLES, image)).toBeUndefined();
  expect(nearest([...EXAMPLES, { name: 'cross', image }], image)).toBe('cross');
});

test('les règles de la leçon 2 ratent la tâche nouvelle', () => {
  expect(recognize(shift(CROSS, 1, 0), 4)).toBe('ball');
  expect(recognize(shift(FRAME, 1, 0), 4)).toBe('no answer');
});
