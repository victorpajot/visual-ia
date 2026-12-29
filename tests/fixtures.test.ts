/**
 * fixtures/lecons.json : ce que le moteur TypeScript trouve pour chaque leçon, et les images du fil rouge.
 * Le même fichier est comparé aux scripts Python par python/tests/test_lecons.py : si l'un des deux
 * calculs change, la CI le dit. `npm run fixtures` le régénère.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { BALL, CRATE } from '../src/engine/images';
import { lessons } from '../src/lessons/registry';

const file = resolve(import.meta.dirname, '../fixtures/lecons.json');
const plain = (value: unknown) => JSON.parse(JSON.stringify(value)) as unknown;

test('fixtures/lecons.json est à jour (sinon : npm run fixtures)', () => {
  const found = { images: { ball: BALL, crate: CRATE }, lessons: Object.fromEntries(lessons.flatMap((l) => (l.python && l.results ? [[l.id, { file: l.python.file, results: plain(l.results()) }]] : []))) };
  if (process.env.UPDATE_FIXTURES) writeFileSync(file, JSON.stringify(found) + '\n');
  expect(existsSync(file)).toBe(true);
  expect(JSON.parse(readFileSync(file, 'utf8'))).toEqual(found);
});
