/** Ce que toute leçon doit respecter : les règles du gabarit que l'on peut vérifier sans la lire. */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, test, vi } from 'vitest';
// Les dessins lisent l'adresse de la page pour connaître l'onglet : il n'y en a pas ici.
vi.hoisted(() => { (globalThis as { location?: unknown }).location ??= { hash: '', pathname: '/' }; });
import { DEMOS } from '../src/app/demos';
import { DRAWINGS } from '../src/app/figures/drawings';
import { plainText } from '../src/app/proseText';
import { FIRST_TAB, tabsOf } from '../src/app/tabs';
import { envOf } from '../src/lessons/blocks';
import { findEntry, lexicon } from '../src/lessons/lexicon';
import { planEntries } from '../src/lessons/plan';
import { lessons } from '../src/lessons/registry';
import { defaultValues, LOCALES } from '../src/lessons/types';

test('le sommaire compte 33 leçons, de 0 à 32, et chaque leçon prête y a sa place', () => {
  expect(planEntries).toHaveLength(33);
  for (const lesson of lessons) expect(planEntries[lesson.order].lesson).toBe(lesson);
});

test('le titre d’une leçon est celui du sommaire', () => {
  for (const { lesson, title } of planEntries) for (const locale of LOCALES) if (lesson) expect(lesson.texts[locale].title).toBe(title[locale]);
});

test('chaque leçon s’ouvre sur l’Histoire, puis l’Idée', () => {
  for (const lesson of lessons) expect(tabsOf(lesson).slice(0, 2)).toEqual([FIRST_TAB, 'concept']);
});

test('le lexique n’a pas deux entrées de même id', () => {
  expect(new Set(lexicon.map((e) => e.id)).size).toBe(lexicon.length);
});

describe.each(lessons.map((l) => [l.id, l] as const))('%s', (_id, lesson) => {
  // La leçon 0 est un tour d'horizon : sept questions et une carte finale, trois phrases au plus (Victor, 2026-12-29).
  const [maxIdeas, maxSentences] = lesson.order === 0 ? [8, 3] : [4, 2];
  test.each(LOCALES)('%s : l’Idée a son compte de puces, sans chiffre, avec un schéma par puce', (locale) => {
    const { ideas } = lesson.texts[locale];
    expect(ideas.length).toBeGreaterThanOrEqual(2);
    expect(ideas.length).toBeLessThanOrEqual(maxIdeas);
    expect(lesson.ideaFigures).toHaveLength(ideas.length);
    if (lesson.ideaSources) expect(lesson.ideaSources).toHaveLength(ideas.length);
    for (const idea of ideas) {
      expect(idea).toMatch(/^\*\*/);
      expect(plainText(idea)).not.toMatch(/\d/);
      const body = plainText(idea.split(/\n\s*\n/).slice(1).join(' '));
      expect(body.split(/[.?!](?:\s|$)/).filter((s) => s.trim()).length, body).toBeLessThanOrEqual(maxSentences);
    }
  });

  test.each(LOCALES)('%s : chaque schéma cité existe et se dessine', (locale) => {
    const env = envOf(locale, { ...(lesson.controls ?? {}) }, defaultValues(lesson));
    const figures = [...lesson.ideaFigures, lesson.formulaFigure].filter((id) => id !== undefined);
    expect(Object.keys(lesson.worked).filter((id) => id in lesson.figures), 'un id sert à la fois à un schéma et à un cas pratique').toEqual([]);
    for (const id of figures) expect(lesson.figures[id](env).length, id).toBeGreaterThan(0);
    for (const id of Object.keys(lesson.figures)) for (const b of lesson.figures[id](env)) if (b.kind === 'drawing') expect(DRAWINGS[b.name], b.name).toBeDefined();
    for (const c of lesson.texts[locale].cases) expect((lesson.worked[c.worked] ?? lesson.figures[c.worked])(env).length, c.worked).toBeGreaterThan(0);
  });

  test('une démo, des mots au lexique, des repères sourcés', () => {
    expect(DEMOS[lesson.id]).toBeDefined();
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
