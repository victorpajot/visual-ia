/** Les textes de l'accueil et de la page méthode, crédits compris. Ceux des parties sont dans src/lessons/plan.ts. */
import type { Locale, Tab } from '../lessons/types';

const REPO_NAME = 'github.com/victorpajot/visual-ia';
const REPO = `[${REPO_NAME}](https://${REPO_NAME})`;

export interface HomeText {
  title: string;
  lead: string;
  start: string;
  /** Le lien du bandeau de la méthode, sous la bannière. */
  methodBand: string;
  lessons: string;
  /** « 3 sur 10 leçons », tant qu'une partie est incomplète. */
  outOf: string;
  /** La tuile du quiz : ce qu'il fait, et l'unité de son compte. */
  quiz: string;
  quizzes: string;
  method: { lead: string; tabs: [Tab, string][]; formula: string; example: string; settingsTitle: string; settings: string; colorsTitle: string; colors: string; colorList: string[] };
  /** Les crédits, en fiche : un intitulé, puis ses lignes. */
  credits: { title: string; rows: [string, string[]][] };
}

export const homeText: Record<Locale, HomeText> = {
  fr: {
    title: "L'IA, une notion à la fois",
    lead: "Ce qu'est l'IA et comment elle fonctionne, pour les graphistes et les gens de production. Chaque leçon explique une notion, dans l'ordre de son histoire, avec des schémas à manipuler et du Python.",
    start: 'Commencer la leçon 1',
    methodBand: 'Comment lire une leçon',
    lessons: 'leçons',
    outOf: 'sur',
    quiz: 'Retenir ce que tu as lu',
    quizzes: 'quiz',
    method: {
      lead: "Toutes les leçons suivent le même chemin, de l'idée jusqu'au calcul. Les onglets se lisent dans l'ordre, mais rien n'oblige à tous les ouvrir.",
      tabs: [
        ['concept', 'Deux à quatre phrases clés, chacune avec son schéma.'],
        ['practice', 'Un exemple concret, pas à pas, avec des valeurs à changer.'],
        ['code', 'Le même calcul en Python, étape par étape.'],
        ['demo', 'Le calcul en direct, sur une image que tu modifies.'],
        ['backstage', "Ce que le programme lit vraiment, et d'où vient l'idée."],
        ['quiz', 'Optionnel : huit questions, puis des rappels de plus en plus espacés.'],
      ],
      formula: 'Certaines leçons ajoutent un onglet Formule.',
      example: 'Exemple : leçon',
      settingsTitle: 'Les réglages',
      settings: 'Quand une leçon a des réglages, le panneau en bas de page agit sur les cas pratiques et la démo. « Par défaut » rétablit les valeurs de départ.',
      colorsTitle: 'Le code couleur',
      colors: "Une notion garde sa couleur d'une leçon à l'autre, dans les textes comme dans les schémas.",
      colorList: ['{{ciel:pixel, entrée}}', '{{or:poids, seuil}}', '{{vert:prédiction}}', '{{rose:label}}', '{{rouge:erreur, loss}}', '{{orange:gradient}}', '{{turquoise:token}}', '{{violet:embedding, espace latent}}', '{{lime:attention}}'],
    },
    credits: {
      title: 'Crédits',
      rows: [
        ['Site', ['[Victor Pajot](https://victorpajot.com/)', 'Du même auteur : [Le ray tracing, rayon par rayon](https://raytracing.victorpajot.com), [USD, une notion à la fois](https://usd.victorpajot.com)']],
        ['Code source', [REPO, 'Licence CC0 1.0 (domaine public)']],
        ['Références', ['Les publications sont citées dans les Coulisses de chaque leçon.', '[NumPy](https://numpy.org/) : le code Python de chaque leçon est exécuté à chaque modification du site']],
        ['Ressources', ['Polices Lato, Oxygen et JetBrains Mono (SIL Open Font License)']],
      ],
    },
  },
  en: {
    title: 'AI, one notion at a time',
    lead: 'What AI is and how it works, for CG artists and production people. Each lesson explains one notion, in the order of its history, with diagrams to play with and Python code.',
    start: 'Start lesson 1',
    methodBand: 'How to read a lesson',
    lessons: 'lessons',
    outOf: 'of',
    quiz: 'Remember what you have read',
    quizzes: 'quizzes',
    method: {
      lead: 'Every lesson follows the same path, from the idea to the computation. The tabs read in order, but you do not have to open them all.',
      tabs: [
        ['concept', 'Two to four key sentences, each with its diagram.'],
        ['practice', 'A concrete example, step by step, with values to change.'],
        ['code', 'The same computation in Python, step by step.'],
        ['demo', 'The computation live, on an image you edit.'],
        ['backstage', 'What the program really reads, and where the idea comes from.'],
        ['quiz', 'Optional: eight questions, then recalls spaced further and further apart.'],
      ],
      formula: 'Some lessons add a Formula tab.',
      example: 'Example: lesson',
      settingsTitle: 'The settings',
      settings: 'When a lesson has settings, the panel at the bottom of the page acts on the worked examples and the demo. “Defaults” restores the starting values.',
      colorsTitle: 'The colour code',
      colors: 'A notion keeps its colour from one lesson to the next, in the text and in the diagrams.',
      colorList: ['{{ciel:pixel, input}}', '{{or:weight, threshold}}', '{{vert:prediction}}', '{{rose:label}}', '{{rouge:error, loss}}', '{{orange:gradient}}', '{{turquoise:token}}', '{{violet:embedding, latent space}}', '{{lime:attention}}'],
    },
    credits: {
      title: 'Credits',
      rows: [
        ['Website', ['[Victor Pajot](https://victorpajot.com/)', 'By the same author: [Ray tracing, one ray at a time](https://raytracing.victorpajot.com), [USD, one notion at a time](https://usd.victorpajot.com)']],
        ['Source code', [REPO, 'CC0 1.0 licence (public domain)']],
        ['References', ['The publications are cited in the Backstage tab of each lesson.', '[NumPy](https://numpy.org/): the Python code of every lesson is run each time the site changes']],
        ['Resources', ['Lato, Oxygen and JetBrains Mono fonts (SIL Open Font License)']],
      ],
    },
  },
};
