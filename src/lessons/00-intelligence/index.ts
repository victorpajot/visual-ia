/**
 * Leçon 0 : deux façons de définir l'intelligence, par la tâche réussie ou par l'adaptation à une tâche
 * nouvelle. Deux petits programmes les départagent : celui de la leçon 1, qui suit des règles, et un autre,
 * qui compare une image à des exemples. Pas de formule ni de script Python (Victor, 2026-12-29).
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

  ideaFigures: ['visions', 'task', 'adapt', 'verdicts'],
  figures: {
    visions: ({ t }) => [
      {
        kind: 'rows',
        title: t('La question que pose chaque vision', 'The question each vision asks'),
        rows: [
          { left: t('la tâche', 'the task'), right: t('est-elle réussie ?', 'is it done well?') },
          { left: t("l'adaptation", 'adaptation'), right: t('une tâche nouvelle est-elle vite apprise ?', 'is a new task quickly learned?') },
        ],
      },
    ],
    task: ({ t }) => [
      {
        kind: 'flow',
        steps: [
          { label: t('une tâche', 'a task'), sub: t('jouer aux échecs', 'playing chess') },
          { label: t('un programme', 'a program'), sub: t('peu importe sa méthode', 'whatever its method') },
          { label: t('un résultat', 'a result'), sub: t("c'est lui que l'on juge", 'this is what is judged'), tone: 'vert' },
        ],
      },
    ],
    adapt: ({ t }) => [
      { kind: 'text', text: t('Une tâche nouvelle : quelques exemples, puis une image jamais vue.', 'A new task: a few examples, then an image never seen before.') },
      { kind: 'pictures', items: [...examplePictures(t), testPicture(t, 'cross', t('jamais vue → ?', 'never seen → ?'))] },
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
    known: ({ t }) => [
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
      date: '1950',
      source: { label: 'Turing, Computing Machinery and Intelligence, Mind', url: 'https://www.psy.miami.edu/_assets/pdf/rpo-articles/turing-1950.pdf' },
      texts: {
        fr: { title: 'Le jeu de l’imitation', text: "Alan Turing juge la question « une machine peut-elle penser ? » trop vague pour être discutée. Il la remplace par un jeu : par écrit, un interrogateur doit distinguer la machine d'un humain." },
        en: { title: 'The imitation game', text: 'Alan Turing finds the question “can machines think?” too vague to be discussed. He replaces it with a game: in writing, an interrogator has to tell the machine from a human.' },
      },
    },
    {
      date: '1968',
      source: { label: 'Chollet, On the Measure of Intelligence, I.2.1', url: 'https://arxiv.org/abs/1911.01547' },
      texts: {
        fr: { title: 'Juger sur la tâche', text: "Marvin Minsky définit l'IA comme la science de faire réaliser par des machines des tâches qui demanderaient de l'intelligence à un humain." },
        en: { title: 'Judging by the task', text: 'Marvin Minsky defines AI as the science of making machines perform tasks that would require intelligence from a human.' },
      },
    },
    {
      date: '1997',
      source: { label: 'IBM, Deep Blue', url: 'https://www.ibm.com/history/deep-blue' },
      texts: {
        fr: { title: 'Deep Blue bat Kasparov', text: "L'ordinateur d'IBM gagne 3,5 à 2,5 contre le champion du monde d'échecs. Il évalue 200 millions de positions par seconde." },
        en: { title: 'Deep Blue beats Kasparov', text: 'The IBM computer wins 3.5 to 2.5 against the world chess champion. It evaluates 200 million positions per second.' },
      },
    },
    {
      date: '2007',
      source: { label: 'Legg, Hutter, A Collection of Definitions of Intelligence', url: 'https://arxiv.org/abs/0706.3639' },
      texts: {
        fr: { title: 'Environ 70 définitions', text: "Shane Legg et Marcus Hutter rassemblent environ 70 définitions de l'intelligence, venues de dictionnaires, de psychologues et de chercheurs en IA." },
        en: { title: 'About 70 definitions', text: 'Shane Legg and Marcus Hutter gather about 70 definitions of intelligence, from dictionaries, psychologists and AI researchers.' },
      },
    },
    {
      date: '2019',
      source: { label: 'Chollet, On the Measure of Intelligence', url: 'https://arxiv.org/abs/1911.01547' },
      texts: {
        fr: { title: "Juger sur l'adaptation", text: "François Chollet propose de mesurer l'efficacité avec laquelle un système acquiert de nouvelles compétences, en tenant compte de ce qu'il savait déjà et de son expérience. Il publie ARC, une série d'exercices conçue pour cette mesure." },
        en: { title: 'Judging by adaptation', text: 'François Chollet proposes to measure how efficiently a system acquires new skills, taking into account what it already knew and its experience. He publishes ARC, a set of exercises designed for this measure.' },
      },
    },
  ],

  lexicon: ['intelligence', 'skill', 'adaptation'],

  texts: {
    fr: {
      title: "Définir l'intelligence",
      ideas: [
        "**Il n'existe pas de définition de l'{{terme:intelligence}} admise par tous.**\n\nEn IA, deux visions reviennent souvent : l'une juge la tâche réussie, l'autre l'adaptation à une tâche nouvelle.",
        "**Première vision : réussir une tâche qui demanderait de l'intelligence à un humain.**\n\nOn juge une {{terme:compétence}} : seul le résultat compte, pas la façon d'y arriver. C'est dans ce sens que l'on parle d'IA pour un programme qui joue aux échecs.",
        "**Seconde vision : apprendre vite à réussir une tâche nouvelle.**\n\nOn juge l'{{terme:adaptation}} : moins il faut d'exemples, mieux c'est. On tient compte aussi de ce que le système savait déjà.",
        "**Les deux visions peuvent juger différemment le même programme.**\n\nAvant de dire d'un programme qu'il est intelligent, il faut donc dire selon quelle vision. Tu peux poser les deux questions à chaque programme du parcours.",
      ],
      cases: [
        { title: 'Juger sur la tâche', text: 'Un programme suit des règles écrites par un humain. Sa tâche : reconnaître Ball et Crate.', worked: 'known' },
        { title: 'Juger sur une tâche nouvelle', text: "La tâche change : reconnaître Croix et Cadre, décalés d'un pixel. Un second programme, lui, répond d'après des exemples.", worked: 'fresh' },
      ],
      demo: { title: 'À toi : inventer une tâche', text: "A est une croix, B un cadre. L'image de départ est une croix décalée de deux pixels, et le programme à exemples hésite : donne-la en exemple de A, puis décale ou repeins l'image. Tu peux aussi tout oublier et inventer deux objets." },
      history: {
        problem: "Avant de construire une machine intelligente, il faut savoir à quoi on la reconnaîtrait. Or le mot n'a pas de sens précis, même pour un humain.",
        open: "La seconde vision reste difficile à mesurer : il faut des tâches que le programme n'a jamais vues, et savoir ce qu'il connaissait déjà.\n\n**Les premiers programmes d'IA visent la première : réussir une tâche précise, avec des règles écrites par un humain.**",
      },
      params: {},
    },
    en: {
      title: 'Defining intelligence',
      ideas: [
        '**There is no definition of {{terme:intelligence}} that everyone accepts.**\n\nIn AI, two visions often come back: one judges the task that is done, the other the adaptation to a new task.',
        '**First vision: succeeding at a task that would require intelligence from a human.**\n\nWe judge a {{terme:skill}}: only the result counts, not the way to get there. It is in this sense that we speak of AI for a program that plays chess.',
        '**Second vision: quickly learning to succeed at a new task.**\n\nWe judge {{terme:adaptation}}: the fewer examples it takes, the better. We also take into account what the system already knew.',
        '**The two visions can judge the same program differently.**\n\nBefore saying that a program is intelligent, we therefore have to say according to which vision. You can ask both questions about each program of the course.',
      ],
      cases: [
        { title: 'Judge by the task', text: 'A program follows rules written by a human. Its task: recognize Ball and Crate.', worked: 'known' },
        { title: 'Judge by a new task', text: 'The task changes: recognize Cross and Frame, shifted by one pixel. A second program answers from examples instead.', worked: 'fresh' },
      ],
      demo: { title: 'Your turn: invent a task', text: 'A is a cross, B a frame. The starting image is a cross shifted by two pixels, and the program with examples hesitates: give it as an example of A, then shift or repaint the image. You can also forget everything and invent two objects.' },
      history: {
        problem: 'Before building an intelligent machine, one has to know how to recognize it. Yet the word has no precise meaning, even for a human.',
        open: 'The second vision remains hard to measure: it takes tasks that the program has never seen, and knowing what it already knew.\n\n**The first AI programs aim at the first one: succeeding at a specific task, with rules written by a human.**',
      },
      params: {},
    },
  },
};
