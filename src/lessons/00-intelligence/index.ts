/**
 * Leçon 0 : un tour d'horizon de la question « qu'est-ce que l'intelligence ? » (refonte validée par Victor,
 * 2026-12-29). Sept questions et une carte finale, chaque position attribuée à son auteur ; la leçon ne tranche
 * pas. Les positions et la grille des candidats sont dans positions.ts. Ni formule ni script Python.
 */
import { differences, nearest, type Example } from '../../engine/examples';
import { CROSS, FRAME, shift, type Image } from '../../engine/images';
import { DEFAULT_THRESHOLD, recognize } from '../../engine/rules';
import type { Env, Picture } from '../blocks';
import type { LessonModule } from '../types';
import { answerName } from '../01-rules/names';
import { SOURCES as S } from './positions';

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
  controls: { test: 'cross', map: 'searle', jury: 'deepblue-chollet' },

  ideaFigures: ['word', 'measure', 'animals', 'group', 'learn', 'room', 'agi', 'map'],
  ideaSources: [
    [S.etymology],
    [S.spearman, S.cattell, S.gardner, S.neisser],
    [S.roth, S.octopus],
    [S.galton, S.lorenz, S.woolley, S.riedl],
    [S.minsky, S.leggHutter, S.lake],
    [S.turing, S.searle, S.sep],
    [S.morris, S.hendrycks, S.mitchell],
    [],
  ],
  figures: {
    word: ({ t }) => [{ kind: 'drawing', name: 'word', alt: t("Des éléments alignés ; l'un d'eux est choisi parmi les autres", "A row of items; one of them is chosen among the others") }],
    measure: ({ t }) => [{ kind: 'drawing', name: 'measure', alt: t("Un disque pour Spearman, deux pour Cattell, sept pour Gardner", "One disc for Spearman, two for Cattell, seven for Gardner") }],
    animals: ({ t }) => [{ kind: 'drawing', name: 'animals', alt: t("Un arbre : grands singes et humains, éléphants, baleines et dauphins chez les vertébrés, poulpes chez les mollusques", "A tree: great apes and humans, elephants, whales and dolphins among vertebrates, octopuses among molluscs") }],
    group: ({ t }) => [{ kind: 'drawing', name: 'group', alt: t("Des réponses dispersées de part et d'autre de la vraie valeur ; la médiane en est tout près", "Answers scattered on both sides of the true value; the median is very close to it") }],
    learn: ({ t }) => [{ kind: 'drawing', name: 'learn', alt: t("Deux courbes atteignent le même niveau : l'une avec peu d'exemples, l'autre avec beaucoup", "Two curves reach the same level: one with few examples, the other with many") }],
    room: ({ t }) => [{ kind: 'drawing', name: 'room', alt: t("Une question en chinois entre dans une pièce, une personne suit un livre de règles, une réponse juste en sort", "A question in Chinese enters a room, a person follows a rule book, a right answer comes out") }],
    agi: ({ t }) => [{ kind: 'drawing', name: 'agi', alt: t("Une grille : cinq niveaux, pour une tâche ou pour un large éventail. Sur le large éventail, seul le premier niveau est atteint, par ChatGPT", "A grid: five levels, for one task or for a wide range. On the wide range, only the first level is reached, by ChatGPT") }],
    map: ({ t }) => [{ kind: 'drawing', name: 'map', alt: t("Les positions rangées en familles", "The positions sorted into families") }],
    jury: ({ t }) => [{ kind: 'drawing', name: 'jury', alt: t("Une grille : cinq définitions, quatre candidats", "A grid: five definitions, four candidates") }],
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
          note: t("Au sens de Chollet, seul le programme à exemples s'est adapté.", 'In the sense of Chollet, only the program with examples adapted.'),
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
      source: S.spearman,
      period: { fr: "Chez l'humain", en: "In humans" },
      texts: {
        fr: { title: "Une capacité commune : le facteur g", text: "Le psychologue Charles Spearman compare les résultats d'écoliers dans plusieurs matières. Ils varient ensemble : il en déduit une capacité générale, que les tests de QI cherchent à estimer." },
        en: { title: "A shared ability: the g factor", text: "The psychologist Charles Spearman compares the results of school pupils in several subjects. They vary together: he deduces a general ability, which IQ tests try to estimate." },
      },
    },
    {
      date: '1905',
      source: S.binet,
      texts: {
        fr: { title: "Les premiers tests d'intelligence", text: "Alfred Binet et Théodore Simon créent une série d'épreuves pour repérer un retard chez l'enfant. L'essentiel, pour Binet : bien juger, bien comprendre, bien raisonner." },
        en: { title: "The first intelligence tests", text: "Alfred Binet and Théodore Simon create a series of tests to detect a delay in children. What matters, for Binet: to judge well, to comprehend well, to reason well." },
      },
    },
    {
      date: '1943',
      source: S.cattell,
      texts: {
        fr: { title: "Fluide ou cristallisée", text: "Raymond Cattell sépare deux intelligences. La fluide saisit des relations nouvelles, la cristallisée s'appuie sur des habitudes acquises dans un domaine." },
        en: { title: "Fluid or crystallized", text: "Raymond Cattell separates two kinds of intelligence. The fluid one perceives new relations, the crystallized one relies on habits acquired in a field." },
      },
    },
    {
      date: '1983',
      source: S.gardner,
      texts: {
        fr: { title: "Les intelligences multiples", text: "Howard Gardner en propose sept, séparées : musicale, corporelle, sociale… L'idée est populaire, mais les tests la confirment peu : ces capacités varient souvent ensemble." },
        en: { title: "Multiple intelligences", text: "Howard Gardner proposes seven separate ones: musical, bodily, social… The idea is popular, but tests give it little support: these abilities often vary together." },
      },
    },
    {
      date: '1960',
      source: S.goodall,
      period: { fr: "Chez l'animal", en: "In animals" },
      texts: {
        fr: { title: "Un chimpanzé fabrique un outil", text: "En Tanzanie, Jane Goodall voit un chimpanzé effeuiller une tige pour attraper des termites. On croyait les outils réservés à l'humain." },
        en: { title: "A chimpanzee makes a tool", text: "In Tanzania, Jane Goodall sees a chimpanzee strip a stem of its leaves to catch termites. Tools were thought to be reserved for humans." },
      },
    },
    {
      date: '2006',
      source: S.bees,
      texts: {
        fr: { title: "Dix mille abeilles choisissent un nid", text: "Des éclaireuses visitent plusieurs sites, puis dansent d'autant plus que le site est bon. Quand une quinzaine d'entre elles se retrouvent au même endroit, l'essaim se prépare à partir." },
        en: { title: "Ten thousand bees choose a nest", text: "Scouts visit several sites, then dance all the more when the site is good. When about fifteen of them meet at the same place, the swarm gets ready to leave." },
      },
    },
    {
      date: '1907',
      source: S.galton,
      period: { fr: "Dans un groupe", en: "In a group" },
      texts: {
        fr: { title: "Le poids d'un bœuf", text: "À une foire, près de 800 personnes estiment le poids de viande d'un bœuf. Francis Galton retient la médiane, qui laisse autant de réponses au-dessus qu'en dessous : 1 207 livres, pour un poids réel de 1 198. L'écart est de moins de 1 %." },
        en: { title: "The weight of an ox", text: "At a fair, nearly 800 people estimate the dressed weight of an ox. Francis Galton takes the median, with as many answers above as below: 1,207 pounds, for a real weight of 1,198. The gap is less than 1%." },
      },
    },
    {
      date: '2010',
      source: S.woolley,
      texts: {
        fr: { title: "L'intelligence d'une équipe", text: "Anita Woolley et ses collègues testent 699 personnes en petits groupes. Un groupe qui réussit une épreuve réussit souvent les autres, et le QI de ses membres l'explique mal : l'écoute et le partage de la parole comptent davantage." },
        en: { title: "The intelligence of a team", text: "Anita Woolley and her colleagues test 699 people in small groups. A group that succeeds at one test often succeeds at the others, and the IQ of its members explains it poorly: listening and sharing the floor matter more." },
      },
    },
    {
      date: '1950',
      source: S.turing,
      period: { fr: "Dans la machine", en: "In machines" },
      texts: {
        fr: { title: "Une machine peut-elle penser ?", text: "Alan Turing juge la question trop vague. Il la remplace par un jeu : par écrit, un interrogateur doit distinguer la machine d'un humain." },
        en: { title: "Can machines think?", text: "Alan Turing finds the question too vague. He replaces it with a game: in writing, an interrogator has to tell the machine from a human." },
      },
    },
    {
      date: '1980',
      source: S.searle,
      texts: {
        fr: { title: "La chambre chinoise", text: "John Searle s'imagine enfermé dans une pièce, à répondre en chinois grâce à un livre de règles. Ses réponses sont justes, et il ne comprend pas un mot." },
        en: { title: "The Chinese room", text: "John Searle imagines himself locked in a room, answering in Chinese thanks to a rule book. His answers are right, and he does not understand a word." },
      },
    },
    {
      date: '1997',
      source: S.morris,
      texts: {
        fr: { title: "Le mot AGI", text: "Mark Gubrud écrit « artificial general intelligence » dans un article sur les technologies militaires. Shane Legg et Ben Goertzel font connaître le terme en informatique au début des années 2000." },
        en: { title: "The word AGI", text: "Mark Gubrud writes “artificial general intelligence” in an article on military technologies. Shane Legg and Ben Goertzel make the term known in computer science in the early 2000s." },
      },
    },
    {
      date: '2019',
      source: S.chollet,
      texts: {
        fr: { title: "Mesurer la vitesse d'apprentissage", text: "François Chollet propose de mesurer l'efficacité avec laquelle un système acquiert de nouvelles compétences, et publie ARC, un test fait de petites tâches inédites." },
        en: { title: "Measuring how fast it learns", text: "François Chollet proposes to measure how efficiently a system acquires new skills, and publishes ARC, a test made of small, brand-new tasks." },
      },
    },
    {
      date: '2026',
      source: S.arc,
      texts: {
        fr: { title: "Un test réussi, la question reste", text: "ARC-AGI-3, un test fait de jeux sans mode d'emploi, sort [en mars](https://arcprize.org/blog/arc-agi-3-launch) : 100 % pour les humains, 0,51 % pour les meilleures IA. En septembre, un modèle atteint 62,7 % dans les conditions standard, et jusqu'à 99,9 % avec les outils de son éditeur. Les auteurs du test précisent que ce n'est pas une AGI." },
        en: { title: "A test passed, the question remains", text: "ARC-AGI-3, a test made of games without instructions, comes out [in March](https://arcprize.org/blog/arc-agi-3-launch): 100% for humans, 0.51% for the best AIs. In September, a model reaches 62.7% under standard conditions, and up to 99.9% with the tools of its maker. The authors of the test state that this is not an AGI." },
      },
    },
  ],

  lexicon: ['intelligence', 'crystallized-intelligence', 'fluid-intelligence', 'collective-intelligence', 'skill', 'adaptation', 'turing-test', 'chinese-room', 'agi'],

  texts: {
    fr: {
      title: "Qu'est-ce que l'intelligence ?",
      ideas: [
        "**D'où vient le mot ?**\n\nDu latin « intelligere », comprendre, formé de « inter » (entre) et « legere » (choisir). Le mot dit d'abord une façon de discerner : voir ce qui compte, parmi le reste.",
        "**Peut-on la mesurer chez l'humain ?**\n\nSpearman trouve une capacité générale. Cattell en voit deux : l'{{terme:intelligence cristallisée}} (ce que l'on sait) et l'{{terme:intelligence fluide}} (raisonner devant du nouveau) ; Gardner en compte sept. Les tests laissent de côté la créativité, la sagesse et le sens pratique.",
        "**Est-elle réservée à l'humain ?**\n\nNon : elle a évolué plusieurs fois, dans des corps très différents. Le poulpe, dont la lignée est séparée de la nôtre depuis des centaines de millions d'années, apprend à ouvrir un bocal.",
        "**Un groupe peut-il être intelligent ?**\n\nL'{{terme:intelligence collective}} dépend de la façon dont le groupe travaille, plus que du talent de chacun. La médiane de nombreuses réponses, qui en laisse autant au-dessus qu'en dessous, est souvent une bonne estimation, à condition que chacun réponde sans copier les autres.",
        "**Est-ce réussir, ou apprendre à réussir ?**\n\nMinsky regarde la {{terme:compétence}} : une tâche d'humain est réussie. Legg et Hutter demandent d'atteindre des buts dans beaucoup de situations. Pour Chollet, c'est l'{{terme:adaptation}} qui compte : apprendre du nouveau avec peu d'expérience.",
        "**Bien répondre, est-ce comprendre ?**\n\nLe {{terme:test de Turing}} juge les réponses, pas ce qui se passe à l'intérieur. Avec la {{terme:chambre chinoise}}, Searle objecte que l'on peut suivre des règles et répondre juste sans rien comprendre. D'autres lui répondent que c'est la pièce entière qui comprend, pas la personne seule.",
        "**Et l'AGI ?**\n\nL'{{terme:AGI}}, l'intelligence artificielle générale, n'a pas de définition commune : égaler un adulte instruit, faire la plupart des métiers, ou tout pouvoir apprendre. Morris et ses collègues proposent des niveaux plutôt qu'une ligne d'arrivée. Mitchell doute que l'intelligence se mesure sur une seule échelle.",
        "**Alors, qu'est-ce que l'{{terme:intelligence}} ?**\n\nAucune définition n'est admise par tous. Elles se rangent selon ce qu'elles regardent : réussir, apprendre ou comprendre. Touche un nom pour lire sa position.",
      ],
      cases: [
        { title: "Qui est intelligent ?", text: "Quatre candidats, cinq définitions. Touche une case pour lire la raison.", worked: 'jury' },
        { title: "Réussir ou apprendre", text: "Deux programmes face à une tâche nouvelle : reconnaître Croix et Cadre, décalés d'un pixel. Le premier suit les règles écrites pour Ball et Crate, le second répond d'après des exemples.", worked: 'fresh' },
        { title: "Ce que l'intelligence n'est pas", text: "Quatre mots que l'on confond, devant un même problème : un plan trop long à rendre.", worked: 'words' },
      ],
      demo: { title: 'À toi : inventer une tâche', text: "A est une croix, B un cadre. L'image de départ est une croix décalée de deux pixels, et le programme à exemples hésite : donne-la en exemple de A, puis décale ou repeins l'image. Tu peux aussi tout oublier et inventer deux objets." },
      history: {
        problem: "Le mot vient du latin « intelligere », comprendre. On y retrouve « inter » (entre) et « legere » (choisir) : l'intelligence, c'est d'abord savoir discerner.\n\nOn dit d'une personne, d'un animal, d'une équipe ou d'un logiciel qu'ils sont intelligents. Mais les spécialistes ne s'accordent pas sur ce que désigne le mot « intelligence ».\n\nEn 1986, on a demandé une définition à deux douzaines de spécialistes. Ils en ont donné [deux douzaines, un peu différentes](https://webspace.ship.edu/cgboer/iku.html).",
        open: "Peut-on mesurer l'intelligence sans prendre l'humain pour repère ? Faut-il un corps, des besoins, une vie avec les autres ? Comment savoir qu'une machine comprend ? Ces questions restent ouvertes.\n\n**Les premiers programmes d'IA prennent un chemin plus simple : réussir une seule tâche, avec des règles écrites par un humain.**",
      },
      params: {},
    },
    en: {
      title: "What is intelligence?",
      ideas: [
        "**Where does the word come from?**\n\nFrom the Latin “intelligere”, to understand, made of “inter” (between) and “legere” (to choose). The word first describes a way of discerning: seeing what matters, among the rest.",
        "**Can it be measured in humans?**\n\nSpearman finds one general ability. Cattell sees two: {{terme:crystallized intelligence}} (what we know) and {{terme:fluid intelligence}} (reasoning about something new); Gardner counts seven. Tests leave out creativity, wisdom and practical sense.",
        "**Is it reserved for humans?**\n\nNo: it evolved several times, in very different bodies. The octopus, whose lineage split from ours hundreds of millions of years ago, learns to open a jar.",
        "**Can a group be intelligent?**\n\n{{terme:Collective intelligence}} depends on how the group works, more than on the talent of each member. The median of many answers, with as many above as below, is often a good estimate, as long as everyone answers without copying the others.",
        "**Is it succeeding, or learning to succeed?**\n\nMinsky looks at the {{terme:skill}}: a human task is done. Legg and Hutter ask for goals to be reached in many situations. For Chollet, {{terme:adaptation}} is what counts: learning something new with little experience.",
        "**Is answering well the same as understanding?**\n\nThe {{terme:Turing test}} judges the answers, not what happens inside. With the {{terme:Chinese room}}, Searle objects that one can follow rules and answer right without understanding anything. Others reply that the whole room understands, not the person alone.",
        "**What about AGI?**\n\n{{terme:AGI}}, artificial general intelligence, has no shared definition: matching an educated adult, doing most jobs, or being able to learn anything. Morris and colleagues propose levels rather than a finish line. Mitchell doubts that intelligence can be measured on a single scale.",
        "**So, what is {{terme:intelligence}}?**\n\nNo definition is accepted by everyone. They can be sorted by what they look at: succeeding, learning or understanding. Tap a name to read its position.",
      ],
      cases: [
        { title: "Who is intelligent?", text: "Four candidates, five definitions. Tap a cell to read the reason.", worked: 'jury' },
        { title: "Succeeding or learning", text: "Two programs face a new task: recognizing Cross and Frame, shifted by one pixel. The first follows the rules written for Ball and Crate, the second answers from examples.", worked: 'fresh' },
        { title: "What intelligence is not", text: "Four words that get mixed up, in front of the same problem: a shot that takes too long to render.", worked: 'words' },
      ],
      demo: { title: 'Your turn: invent a task', text: 'A is a cross, B a frame. The starting image is a cross shifted by two pixels, and the program with examples hesitates: give it as an example of A, then shift or repaint the image. You can also forget everything and invent two objects.' },
      history: {
        problem: "The word comes from the Latin “intelligere”, to understand. It contains “inter” (between) and “legere” (to choose): intelligence is first about being able to discern.\n\nWe say that a person, an animal, a team or a piece of software is intelligent. But experts do not agree on what the word “intelligence” means.\n\nIn 1986, two dozen experts were asked for a definition. They gave [two dozen, somewhat different ones](https://webspace.ship.edu/cgboer/iku.html).",
        open: "Can intelligence be measured without taking humans as the reference? Does it take a body, needs, a life with others? How can we know that a machine understands? These questions remain open.\n\n**The first AI programs take a simpler path: succeeding at a single task, with rules written by a human.**",
      },
      params: {},
    },
  },
};
