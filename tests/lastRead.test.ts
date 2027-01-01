/** La dernière page lue : ce que l'accueil relit pour proposer « Continuer ». */
import { expect, test } from 'vitest';
import { lessons } from '../src/lessons/registry';
import { readLast, writeLast } from '../src/app/lastRead';

test('sans rien de gardé, ou avec un contenu illisible, il n’y a rien à continuer', () => {
  expect(readLast(null, lessons)).toBeUndefined();
  expect(readLast('', lessons)).toBeUndefined();
  expect(readLast('{pas du json', lessons)).toBeUndefined();
  expect(readLast('42', lessons)).toBeUndefined();
  expect(readLast('null', lessons)).toBeUndefined();
});

test('la leçon et l’étape gardées sont retrouvées', () => {
  const last = readLast(writeLast('rules', 'practice'), lessons);
  expect(last?.lesson.id).toBe('rules');
  expect(last?.tab).toBe('practice');
  expect(readLast(writeLast('animals-groups', 'history-1'), lessons)?.tab).toBe('history-1');
});

test('une leçon qui n’existe plus : rien à continuer ; une étape qui n’existe plus : la première de la leçon', () => {
  expect(readLast(writeLast('disparue', 'concept'), lessons)).toBeUndefined();
  expect(readLast(writeLast('rules', 'inconnue'), lessons)?.tab).toBe('history');
  // Le complément a été découpé en étapes : une ancienne visite sur « Histoire » reprend à sa première étape.
  expect(readLast(writeLast('animals-groups', 'history'), lessons)?.tab).toBe('history-0');
});
