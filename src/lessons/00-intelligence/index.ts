/**
 * Leçon 0 : l'intelligence au sens large (psychologie, monde animal), puis les deux façons de la juger en IA :
 * la tâche réussie, ou l'adaptation à une tâche nouvelle. Deux petits programmes départagent ces deux visions :
 * celui de la leçon 1, qui suit des règles, et un autre, qui compare une image à des exemples. Pas de formule
 * ni de script Python (Victor, 2026-12-29).
 */
import { differences, nearest, type Example } from '../../engine/examples';
import { BALL, CRATE, CROSS, FRAME, shift, type Image } from '../../engine/images';
import { DEFAULT_THRESHOLD, recognize } from '../../engine/rules';
import type { Env, Picture } from '../blocks';
import type { LessonModule } from '../types';
import { answerName } from '../01-rules/names';

type T = Env['t'];
type Shape = 'cross' | 'frame';

const EXAMPLES: Example<Shape>[] = [{ name: 'cross', image: CROSS }, { name: 'frame', image: FRAME }];
/** Les images à reconnaître : les mêmes objets, décalés d'un pixel, donc jamais vus tels quels. */
const TESTS: Record<Shape, Image> = { cross: shift(CROSS, 1, 0), frame: shift(FRAME, 1, 0) };
const SHAPES: Shape[] = ['cross', 'frame'];

const shapeName = (t: T, shape: Shape) => (shape === 'cross' ? t('Croix', 'Cross') : t('Cadre', 'Frame'));
const shapeAlt = (t: T, shape: Shape) => (shape === 'cross' ? t('Une croix blanche sur fond noir', 'A white cross on black') : t('Le contour blanc d’un carré, sur fond noir', 'The white outline of a square, on black'));
const examplePictures = (t: T): Picture[] => EXAMPLES.map((e) => ({ image: e.image, alt: shapeAlt(t, e.name), caption: `{{rose:${shapeName(t, e.name)}}}` }));
const testPicture = (t: T, shape: Shape, caption?: string): Picture => ({ image: TESTS[shape], alt: `${shapeAlt(t, shape)}, ${t("décalé d'un pixel vers la droite", 'shifted one pixel to the right')}`, caption });

const ruleScore = () => SHAPES.filter((s) => String(recognize(TESTS[s], DEFAULT_THRESHOLD)) === s).length;
const exampleScore = () => SHAPES.filter((s) => nearest(EXAMPLES, TESTS[s]) === s).length;

export const lesson: LessonModule = {
  id: 'intelligence',
  order: 0,
  params: [],
  controls: { test: 'cross' },

  ideaFigures: ['broad', 'known', 'living', 'verdicts'],
  figures: {
    broad: ({ t }) => [
      {
        kind: 'rows',
        rows: [
          { left: t('comprendre', 'understand'), right: t('ce qui se passe autour de soi', 'what happens around you') },
          { left: t('apprendre', 'learn'), right: t("de l'expérience", 'from experience') },
          { left: t("s'adapter", 'adapt'), right: t('à une situation nouvelle', 'to a new situation') },
          { left: t('résoudre', 'solve'), right: t('un problème, pour atteindre un but', 'a problem, to reach a goal') },
        ],
      },
    ],
    known: ({ t }) => [
      {
        kind: 'rows',
        title: t('Devant un rendu', 'Facing a render'),
        rows: [
          { left: t('cristallisée', 'crystallized'), right: t('connaître les réglages du moteur', 'knowing the settings of the renderer') },
          { left: t('fluide', 'fluid'), right: t('comprendre un défaut jamais vu', 'understanding a defect never seen before') },
        ],
      },
    ],
    living: ({ t }) => [
      {
        kind: 'rows',
        title: t('Quand la situation change', 'When the situation changes'),
        rows: [
          { left: t('un réflexe', 'a reflex'), right: t('donne la même réponse', 'gives the same response') },
          { left: t("l'adaptation", 'adaptation'), right: t('cherche une autre réponse', 'looks for another response') },
        ],
      },
    ],
    verdicts: ({ t }) => [
      {
        kind: 'rows',
        title: t('Un programme qui ne sait que jouer aux échecs', 'A program that can only play chess'),
        rows: [
          { left: t('la tâche', 'the task'), right: t('il gagne', 'it wins'), tag: t('oui', 'yes'), tone: 'vert' },
          { left: t("l'adaptation", 'adaptation'), right: t("il n'apprend rien d'autre", 'it learns nothing else'), tag: t('non', 'no'), tone: 'rouge' },
        ],
      },
    ],
  },

  worked: {
    words: ({ t }) =>
      (
        [
          [t("L'intelligence", 'Intelligence'), t('Sait-on atteindre le but ?', 'Can we reach the goal?'), t('trouver ce qui ralentit ce plan', 'finding what slows this shot down')],
          [t("L'érudition", 'Erudition'), t('Que sait-on déjà ?', 'What do we already know?'), t('connaître chaque réglage du moteur', 'knowing every setting of the renderer')],
          [t('La rationalité', 'Rationality'), t('Se fie-t-on aux faits ?', 'Do we trust the facts?'), t('faire un test, même si on croit savoir', 'running a test, even if we think we know'), t('[Keith Stanovich](https://www.scientificamerican.com/article/rational-and-irrational-thought/) ne trouve qu’un lien modeste avec le QI : des corrélations de 0,20 à 0,35.', '[Keith Stanovich](https://www.scientificamerican.com/article/rational-and-irrational-thought/) finds only a modest link with IQ: correlations of 0.20 to 0.35.')],
          [t('La sagesse', 'Wisdom'), t('Le but est-il le bon ?', 'Is it the right goal?'), t('se demander si ce plan vaut ces heures', 'asking whether this shot is worth these hours')],
        ] as [string, string, string, string?][]
      ).map(([name, value, example, note]) => ({ name, value, note, blocks: [{ kind: 'text' as const, text: `**${example}**` }] })),

    task: ({ t }) => [
      ...([['Ball', BALL, 'ball'], ['Crate', CRATE, 'crate']] as const).map(([name, image, expected]) => {
        const answer = recognize(image, DEFAULT_THRESHOLD);
        return {
          name: `Image ${name}`,
          value: `${t('réponse :', 'answer:')} {{${answer === expected ? 'vert' : 'rouge'}:${answerName(t, answer)}}}`,
          blocks: [{ kind: 'pictures' as const, items: [{ image, alt: name === 'Ball' ? t('Un disque blanc sur fond noir', 'A white disc on black') : t('Un carré blanc sur fond noir', 'A white square on black') }] }],
        };
      }),
      {
        name: 'Score',
        value: `${[BALL, CRATE].filter((image, n) => recognize(image, DEFAULT_THRESHOLD) === ['ball', 'crate'][n]).length} / 2`,
        note: t('Première vision : la tâche est réussie, et cela suffit.', 'First vision: the task is done, and that is enough.'),
        blocks: [{ kind: 'rows', rows: [{ left: t('tâche réussie', 'task done'), tag: t('oui', 'yes'), tone: 'vert' }] }],
      },
    ],

    fresh: ({ t, ui }) => {
      const shape = String(ui.test) as Shape;
      const found = nearest(EXAMPLES, TESTS[shape]);
      return [
        {
          name: t('Le programme à règles', 'The program with rules'),
          value: `${ruleScore()} / 2`,
          note: t('Ses règles ne parlent que de Ball et Crate. Lui montrer des exemples ne change rien.', 'Its rules only speak of Ball and Crate. Showing it examples changes nothing.'),
          blocks: [{ kind: 'pictures', items: SHAPES.map((s) => testPicture(t, s, `→ {{rouge:${answerName(t, recognize(TESTS[s], DEFAULT_THRESHOLD))}}}`)) }],
        },
        {
          name: t('Le programme à exemples', 'The program with examples'),
          value: t('2 exemples', '2 examples'),
          note: t('Il garde chaque image avec son {{rose:nom}}.', 'It keeps each image with its {{rose:name}}.'),
          blocks: [{ kind: 'pictures', items: examplePictures(t) }],
        },
        {
          name: t('Une image jamais vue', 'An image never seen before'),
          value: `${t('réponse :', 'answer:')} {{${found === shape ? 'vert' : 'rouge'}:${found ? shapeName(t, found) : '?'}}}`,
          note: t("Il compte les pixels qui diffèrent de chaque exemple, et prend le nom de l'exemple le plus proche.", 'It counts the pixels that differ from each example, and takes the name of the closest one.'),
          blocks: [
            { kind: 'choice', id: 'test', label: 'Image', options: SHAPES.map((value) => ({ value, label: shapeName(t, value) })) },
            { kind: 'pictures', items: [testPicture(t, shape)] },
            {
              kind: 'rows',
              title: t('Pixels différents', 'Different pixels'),
              rows: EXAMPLES.map((e) => ({ left: shapeName(t, e.name), right: String(differences(e.image, TESTS[shape])), ...(e.name === found ? { tag: t('le plus proche', 'closest'), tone: 'vert' as const } : {}) })),
            },
          ],
        },
        {
          name: t('Le bilan', 'The outcome'),
          value: t('2 exemples ont suffi', '2 examples were enough'),
          note: t("Seconde vision : seul le programme à exemples s'est adapté.", 'Second vision: only the program with examples adapted.'),
          blocks: [
            {
              kind: 'rows',
              title: t('Images reconnues dans la tâche nouvelle', 'Images recognized in the new task'),
              rows: [
                { left: t('à règles', 'with rules'), right: `${ruleScore()} / 2`, tag: t('non', 'no'), tone: 'rouge' },
                { left: t('à exemples', 'with examples'), right: `${exampleScore()} / 2`, tag: t('oui', 'yes'), tone: 'vert' },
              ],
            },
          ],
        },
      ];
    },
  },

  history: [
    {
      date: '1904',
      source: { label: 'Spearman, “General Intelligence”, Objectively Determined and Measured', url: 'https://psychclassics.yorku.ca/Spearman/chap5.htm' },
      texts: {
        fr: { title: 'Une capacité commune : le facteur g', text: "Le psychologue Charles Spearman compare les résultats d'écoliers dans plusieurs matières. Ils varient ensemble : il en déduit une capacité générale, que les tests de QI cherchent à estimer." },
        en: { title: 'A shared ability: the g factor', text: 'The psychologist Charles Spearman compares the results of school pupils in several subjects. They vary together: he deduces a general ability, which IQ tests try to estimate.' },
      },
    },
    {
      date: '1905',
      source: { label: 'Binet, New Methods for the Diagnosis of the Intellectual Level of Subnormals', url: 'https://psychclassics.yorku.ca/Binet/binet1.htm' },
      texts: {
        fr: { title: "Les premiers tests d'intelligence", text: "Alfred Binet et Théodore Simon créent une série d'épreuves pour repérer un retard chez l'enfant. L'essentiel, pour Binet : bien juger, bien comprendre, bien raisonner." },
        en: { title: 'The first intelligence tests', text: 'Alfred Binet and Théodore Simon create a series of tests to detect a delay in children. What matters, for Binet: to judge well, to comprehend well, to reason well.' },
      },
    },
    {
      date: '1943',
      source: { label: 'Brown, Hebb and Cattell: The Genesis of the Theory of Fluid and Crystallized Intelligence', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5156710/' },
      texts: {
        fr: { title: 'Fluide ou cristallisée', text: "Raymond Cattell sépare deux intelligences. La fluide saisit des relations nouvelles, la cristallisée s'appuie sur des habitudes acquises dans un domaine." },
        en: { title: 'Fluid or crystallized', text: 'Raymond Cattell separates two kinds of intelligence. The fluid one perceives new relations, the crystallized one relies on habits acquired in a field.' },
      },
    },
    {
      date: '1950',
      source: { label: 'Turing, Computing Machinery and Intelligence, Mind', url: 'https://www.psy.miami.edu/_assets/pdf/rpo-articles/turing-1950.pdf' },
      texts: {
        fr: { title: 'Et les machines ?', text: "Alan Turing juge la question « une machine peut-elle penser ? » trop vague. Il la remplace par un jeu : par écrit, un interrogateur doit distinguer la machine d'un humain." },
        en: { title: 'What about machines?', text: 'Alan Turing finds the question “can machines think?” too vague. He replaces it with a game: in writing, an interrogator has to tell the machine from a human.' },
      },
    },
    {
      date: '1960',
      source: { label: 'History, Jane Goodall observes a chimpanzee making and using tools', url: 'https://www.history.com/this-day-in-history/november-4/jane-goodall-observes-a-chimpanzee-making-and-using-tools' },
      texts: {
        fr: { title: 'Un chimpanzé fabrique un outil', text: "En Tanzanie, Jane Goodall voit un chimpanzé effeuiller une tige pour attraper des termites. On croyait les outils réservés à l'humain." },
        en: { title: 'A chimpanzee makes a tool', text: 'In Tanzania, Jane Goodall sees a chimpanzee strip a stem of its leaves to catch termites. Tools were thought to be reserved for humans.' },
      },
    },
    {
      date: '1968',
      source: { label: 'Chollet, On the Measure of Intelligence, I.2.1', url: 'https://arxiv.org/abs/1911.01547' },
      texts: {
        fr: { title: 'En IA, juger sur la tâche', text: "Marvin Minsky définit l'IA comme la science de faire réaliser par des machines des tâches qui demanderaient de l'intelligence à un humain." },
        en: { title: 'In AI, judging by the task', text: 'Marvin Minsky defines AI as the science of making machines perform tasks that would require intelligence from a human.' },
      },
    },
    {
      date: '1983',
      source: { label: 'Wikipedia, Theory of multiple intelligences', url: 'https://en.wikipedia.org/wiki/Theory_of_multiple_intelligences' },
      texts: {
        fr: { title: 'Les intelligences multiples', text: "Howard Gardner propose des intelligences séparées : musicale, corporelle, sociale… L'idée est populaire, mais les tests la confirment peu : ces capacités varient souvent ensemble." },
        en: { title: 'Multiple intelligences', text: 'Howard Gardner proposes separate intelligences: musical, bodily, social… The idea is popular, but tests give it little support: these abilities often vary together.' },
      },
    },
    {
      date: '2007',
      source: { label: 'Legg, Hutter, A Collection of Definitions of Intelligence', url: 'https://arxiv.org/abs/0706.3639' },
      texts: {
        fr: { title: 'Environ 70 définitions', text: "Shane Legg et Marcus Hutter en rassemblent environ 70, puis les résument ainsi : la capacité d'un agent à atteindre des objectifs dans un large éventail d'environnements." },
        en: { title: 'About 70 definitions', text: 'Shane Legg and Marcus Hutter gather about 70 of them, then sum them up: the ability of an agent to achieve goals in a wide range of environments.' },
      },
    },
    {
      date: '2019',
      source: { label: 'Chollet, On the Measure of Intelligence', url: 'https://arxiv.org/abs/1911.01547' },
      texts: {
        fr: { title: "En IA, juger sur l'adaptation", text: "François Chollet propose de mesurer l'efficacité avec laquelle un système acquiert de nouvelles compétences, en tenant compte de ce qu'il savait déjà et de son expérience." },
        en: { title: 'In AI, judging by adaptation', text: 'François Chollet proposes to measure how efficiently a system acquires new skills, taking into account what it already knew and its experience.' },
      },
    },
  ],

  lexicon: ['intelligence', 'crystallized-intelligence', 'fluid-intelligence', 'skill', 'adaptation'],

  texts: {
    fr: {
      title: "Définir l'intelligence",
      ideas: [
        "**L'{{terme:intelligence}} est la capacité à comprendre, à apprendre, à s'adapter et à résoudre des problèmes.**\n\nAucune définition n'est admise par tous, mais ces idées reviennent souvent. Elles demandent de faire le tri entre ce qui compte dans une situation et ce qui ne compte pas.",
        "**Savoir beaucoup de choses et affronter l'inédit sont deux capacités différentes.**\n\nLes psychologues appellent {{terme:intelligence cristallisée}} les savoirs accumulés, et {{terme:intelligence fluide}} le raisonnement devant un problème nouveau.",
        "**L'intelligence n'est pas réservée à l'humain.**\n\nDes chimpanzés fabriquent des outils, des poulpes ouvrent des bocaux. Dans le monde animal, on la reconnaît à l'{{terme:adaptation}}, quand un réflexe ne suffit plus.",
        "**En IA, on juge soit la tâche réussie, soit l'adaptation à une tâche nouvelle.**\n\nLa première vision regarde une {{terme:compétence}}, quelle que soit la méthode ; la seconde compte les exemples qu'il a fallu pour l'acquérir. Un même programme peut satisfaire l'une et pas l'autre.",
      ],
      cases: [
        { title: "Ce que l'intelligence n'est pas", text: 'Quatre mots que l’on confond, devant un même problème : un plan trop long à rendre.', worked: 'words' },
        { title: 'Juger sur la tâche', text: 'Un programme suit des règles écrites par un humain. Sa tâche : reconnaître Ball et Crate.', worked: 'task' },
        { title: 'Juger sur une tâche nouvelle', text: "La tâche change : reconnaître Croix et Cadre, décalés d'un pixel. Un second programme, lui, répond d'après des exemples.", worked: 'fresh' },
      ],
      demo: { title: 'À toi : inventer une tâche', text: "A est une croix, B un cadre. L'image de départ est une croix décalée de deux pixels, et le programme à exemples hésite : donne-la en exemple de A, puis décale ou repeins l'image. Tu peux aussi tout oublier et inventer deux objets." },
      history: {
        problem: "Le mot vient du latin « intelligere », comprendre, formé de « inter » (entre) et « legere » (choisir, cueillir).\n\nPsychologues, biologistes et informaticiens ont chacun cherché à définir cette capacité, d'abord chez l'humain, puis chez l'animal et dans les machines.",
        open: "Aucune de ces définitions n'est admise par tous. Pour une machine, juger l'adaptation reste difficile : il faut des tâches que le programme n'a jamais vues, et savoir ce qu'il connaissait déjà.\n\n**Les premiers programmes d'IA visent la tâche : en réussir une seule, avec des règles écrites par un humain.**",
      },
      params: {},
    },
    en: {
      title: 'Defining intelligence',
      ideas: [
        '**{{terme:Intelligence}} is the ability to understand, to learn, to adapt and to solve problems.**\n\nNo definition is accepted by everyone, but these ideas often come back. They require sorting what matters in a situation from what does not.',
        '**Knowing many things and facing the unknown are two different abilities.**\n\nPsychologists call {{terme:crystallized intelligence}} the knowledge that has built up, and {{terme:fluid intelligence}} the reasoning in front of a new problem.',
        '**Intelligence is not reserved for humans.**\n\nChimpanzees make tools, octopuses open jars. In the animal world, it is recognized by {{terme:adaptation}}, when a reflex is no longer enough.',
        '**In AI, we judge either the task that is done, or the adaptation to a new task.**\n\nThe first vision looks at a {{terme:skill}}, whatever the method; the second counts the examples it took to acquire it. The same program can satisfy one and not the other.',
      ],
      cases: [
        { title: 'What intelligence is not', text: 'Four words that get mixed up, in front of the same problem: a shot that takes too long to render.', worked: 'words' },
        { title: 'Judge by the task', text: 'A program follows rules written by a human. Its task: recognize Ball and Crate.', worked: 'task' },
        { title: 'Judge by a new task', text: 'The task changes: recognize Cross and Frame, shifted by one pixel. A second program answers from examples instead.', worked: 'fresh' },
      ],
      demo: { title: 'Your turn: invent a task', text: 'A is a cross, B a frame. The starting image is a cross shifted by two pixels, and the program with examples hesitates: give it as an example of A, then shift or repaint the image. You can also forget everything and invent two objects.' },
      history: {
        problem: 'The word comes from the Latin “intelligere”, to understand, made of “inter” (between) and “legere” (to choose, to pick).\n\nPsychologists, biologists and computer scientists have each tried to define this ability, first in humans, then in animals and in machines.',
        open: 'None of these definitions is accepted by everyone. For a machine, judging adaptation remains hard: it takes tasks that the program has never seen, and knowing what it already knew.\n\n**The first AI programs aim at the task: succeeding at a single one, with rules written by a human.**',
      },
      params: {},
    },
  },
};
