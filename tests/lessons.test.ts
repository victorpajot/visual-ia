/** Ce que toute leçon doit respecter : les règles du gabarit que l'on peut vérifier sans la lire. */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, test, vi } from 'vitest';
// Les dessins lisent l'adresse de la page pour connaître l'onglet : il n'y en a pas ici.
vi.hoisted(() => { (globalThis as { location?: unknown }).location ??= { hash: '', pathname: '/' }; });
import { CASE_DEMOS, DEMOS } from '../src/app/demos';
import { DRAWINGS } from '../src/app/figures/drawings';
import { plainText } from '../src/app/proseText';
import { FIRST_TAB, historySteps, sourceTab, stepEntries, tabFromHash, tabsOf } from '../src/app/tabs';
import { envOf } from '../src/lessons/blocks';
import { findEntry, lexicon } from '../src/lessons/lexicon';
import { neighbours, numberOf, path, planEntries } from '../src/lessons/plan';
import { lessons } from '../src/lessons/registry';
import { defaultValues, LOCALES } from '../src/lessons/types';

test('le sommaire compte 34 leçons, de 0 à 33, et chaque leçon prête y a sa place', () => {
  expect(planEntries).toHaveLength(34);
  for (const lesson of lessons) expect(lesson.complementOf ? planEntries.find((e) => e.lesson?.id === lesson.complementOf)?.complements : [planEntries[lesson.order].lesson]).toContain(lesson);
});

test('le titre d’une leçon est celui du sommaire', () => {
  for (const { lesson, title } of planEntries) for (const locale of LOCALES) if (lesson) expect(lesson.texts[locale].title).toBe(title[locale]);
});

test('chaque leçon s’ouvre sur l’Histoire, puis l’Idée ; un complément n’a que l’Histoire, en une ou plusieurs étapes, et son quiz', () => {
  for (const lesson of lessons) {
    const steps = historySteps(lesson).map((_, k) => `history-${k}`);
    if (lesson.complementOf) expect(tabsOf(lesson)).toEqual([...(steps.length ? steps : [FIRST_TAB]), 'quiz']);
    else expect(tabsOf(lesson).slice(0, 2)).toEqual([FIRST_TAB, 'concept']);
  }
});

test('une Histoire découpée en étapes : une étape par période, écrite dans les deux langues, et chaque repère dans une étape', () => {
  for (const lesson of lessons) {
    const steps = historySteps(lesson);
    if (!steps.length) continue;
    expect(steps.length).toBe(lesson.history.filter((h) => h.period).length);
    expect(lesson.history[0].period).toBeDefined();
    expect(steps.flatMap((_, k) => stepEntries(lesson, k))).toEqual(lesson.history);
    for (const locale of LOCALES) {
      expect(historySteps(lesson, locale).length).toBe(steps.length);
      for (const step of historySteps(lesson, locale)) for (const text of [step.label, step.title, step.intro]) expect(text.trim()).not.toBe('');
    }
  }
});

test('le renvoi d’une question de quiz ouvre l’étape de son repère', () => {
  const lesson = lessons.find((l) => l.id === 'animals-groups')!;
  expect(sourceTab(lesson, 'history', 'ear')).toBe('history-0');
  expect(sourceTab(lesson, 'history', 'mirror')).toBe('history-1');
  expect(sourceTab(lesson, 'history', 'vote')).toBe('history-2');
  expect(sourceTab(lesson, 'history', 'inconnu')).toBe('history-0');
  const plain = lessons.find((l) => l.id === 'rules')!;
  expect(sourceTab(plain, 'history', 'symbolic')).toBe('history');
  expect(sourceTab(plain, 'practice')).toBe('practice');
  expect(tabFromHash('#tab-history-2')).toBe('history-2');
  expect(tabFromHash('#tab-quiz')).toBe('quiz');
  expect(tabFromHash('#tab-autre')).toBeUndefined();
});

test('un complément est hors numérotation : le parcours passe de sa leçon à la suivante, et il y ramène', () => {
  expect(path.map((l) => l.id)).toEqual(planEntries.flatMap((e) => (e.lesson ? [e.lesson.id] : [])));
  for (const lesson of lessons.filter((l) => l.complementOf)) {
    const parent = path.find((l) => l.id === lesson.complementOf)!;
    expect(parent, lesson.id).toBeDefined();
    expect(numberOf(lesson.id)).toBeUndefined();
    expect(neighbours(parent).next).toBe(path[path.indexOf(parent) + 1]);
    expect(neighbours(lesson)).toEqual({ prev: parent, next: path[path.indexOf(parent) + 1] });
    for (const locale of LOCALES) expect(lesson.texts[locale].teaser, lesson.id).toBeTruthy();
  }
});

test('le lexique n’a pas deux entrées de même id', () => {
  expect(new Set(lexicon.map((e) => e.id)).size).toBe(lexicon.length);
});

describe.each(lessons.map((l) => [l.id, l] as const))('%s', (_id, lesson) => {
  test.each(LOCALES)('%s : l’Idée a de deux à quatre puces, sans chiffre (sauf une année), avec un schéma par puce', (locale) => {
    const { ideas } = lesson.texts[locale];
    if (lesson.complementOf) return expect(ideas).toEqual([]);
    expect(ideas.length).toBeGreaterThanOrEqual(2);
    expect(ideas.length).toBeLessThanOrEqual(4);
    expect(lesson.ideaFigures).toHaveLength(ideas.length);
    if (lesson.ideaSources) expect(lesson.ideaSources).toHaveLength(ideas.length);
    for (const idea of ideas) {
      expect(idea).toMatch(/^\*\*/);
      expect(plainText(idea).replace(/\b20\d\d\b/g, '')).not.toMatch(/\d/);
      const body = plainText(idea.split(/\n\s*\n/).slice(1).join(' '));
      expect(body.split(/[.?!](?:\s|$)/).filter((s) => s.trim()).length, body).toBeLessThanOrEqual(2);
    }
  });

  test.each(LOCALES)('%s : chaque schéma cité existe et se dessine', (locale) => {
    const env = envOf(locale, { ...(lesson.controls ?? {}) }, defaultValues(lesson));
    const figures = [...lesson.ideaFigures, lesson.formulaFigure, lesson.historyFigure, ...lesson.history.map((h) => h.figure)].filter((id) => id !== undefined);
    expect(Object.keys(lesson.worked).filter((id) => id in lesson.figures), 'un id sert à la fois à un schéma et à un cas pratique').toEqual([]);
    for (const id of figures) expect(lesson.figures[id](env).length, id).toBeGreaterThan(0);
    for (const id of Object.keys(lesson.figures)) for (const b of lesson.figures[id](env)) if (b.kind === 'drawing') expect(DRAWINGS[b.name], b.name).toBeDefined();
    for (const c of lesson.texts[locale].cases) {
      if (c.demo) expect(CASE_DEMOS[c.demo], c.demo).toBeDefined();
      else expect((lesson.worked[c.worked!] ?? lesson.figures[c.worked!])(env).length, c.worked).toBeGreaterThan(0);
    }
  });

  test('une démo, des mots au lexique, des repères sourcés', () => {
    expect(!!DEMOS[lesson.id]).toBe(!lesson.complementOf);
    for (const locale of LOCALES) expect(!!lesson.texts[locale].demo).toBe(!lesson.complementOf);
    for (const id of lesson.lexicon) expect(findEntry(id), id).toBeDefined();
    expect(lesson.history.length).toBeGreaterThan(0);
    for (const h of lesson.history) expect(h.source.url).toMatch(/^https:\/\//);
    // La clé d'un repère dans HistoryList.svelte : une source peut servir à deux dates.
    expect(new Set(lesson.history.map((h) => h.date + h.source.url)).size).toBe(lesson.history.length);
  });

  test('chaque réglage a son libellé', () => {
    for (const locale of LOCALES) for (const p of lesson.params) expect(lesson.texts[locale].params[p.id], p.id).toBeTruthy();
  });

  test('un script Python va avec son texte et ses résultats', () => {
    for (const locale of LOCALES) expect(!!lesson.texts[locale].code).toBe(!!lesson.python);
    expect(!!lesson.results).toBe(!!lesson.python);
  });

  test.runIf(lesson.python)('le script Python est en ASCII, donc en anglais sans accent', () => {
    const file = resolve(import.meta.dirname, '..', lesson.python!.file);
    expect(existsSync(file)).toBe(true);
    // eslint-disable-next-line no-control-regex
    expect(readFileSync(file, 'utf8')).toMatch(/^[\x00-\x7f]*$/);
  });
});
