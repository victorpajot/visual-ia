/**
 * Leçon 2 : l'IA symbolique. Un humain écrit les règles, la machine les enchaîne. Les règles lisent deux
 * pixels, reconnaissent Ball et Crate, puis échouent sur les images que leur auteur n'a pas prévues :
 * c'est le problème que les leçons suivantes résolvent, en réglant des poids au lieu d'écrire des règles.
 * Le dernier cas et la démo opposent ce programme à un programme qui répond d'après des exemples.
 */
import source from '../../../python/lecons/02_rules.py?raw';
import { differences, nearest, type Example } from '../../engine/examples';
import { BALL, CRATE, CROSS, darken, EMPTY, FRAME, invert, shift, type Image } from '../../engine/images';
import { CENTER, CORNER, DEFAULT_THRESHOLD, infer, readFacts, recognize, RULES } from '../../engine/rules';
import type { Block, Env, Line, Picture } from '../blocks';
import type { LessonModule } from '../types';
import { answerName, conditionsText, factName, objectName } from './names';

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

const IMAGES: Record<string, Image> = { ball: BALL, crate: CRATE, empty: EMPTY };
/** Crate telle que l'auteur des règles l'a prévue, puis trois changements qu'il n'a pas prévus. */
const CHANGES: Record<string, Image> = { none: CRATE, shifted: shift(CRATE, 1, 1), inverted: invert(CRATE), darker: darken(CRATE) };

/** Ce que montre chaque image, pour les lecteurs d'écran. */
function altOf(t: T, name: string): string {
  const texts: Record<string, string> = {
    ball: t('Un disque blanc sur fond noir', 'A white disc on black'),
    crate: t('Un carré blanc sur fond noir', 'A white square on black'),
    none: t('Un carré blanc sur fond noir', 'A white square on black'),
    empty: t('Une image toute noire', 'An all-black image'),
    shifted: t("Le carré blanc, décalé d'un pixel à droite et en bas", 'The white square, shifted one pixel right and down'),
    inverted: t('Un carré noir sur fond blanc', 'A black square on white'),
  };
  return texts[name];
}

const thresholdOf = (env: Env) => Number(env.values.threshold);
const picture = (image: Image, alt: string, more: Partial<Picture> = {}): Block => ({ kind: 'pictures', items: [{ image, alt, ...more }] });
const chooseImage = (t: T, id: string, names: string[]): Block => ({
  kind: 'choice',
  id,
  label: 'Image',
  options: names.map((value) => ({ value, label: value === 'empty' ? t('Vide', 'Empty') : objectName(value) })),
});

/** Un pixel comparé au seuil : le calcul, puis le fait qu'il donne. */
function compare(env: Env, name: string, where: 'corner' | 'center'): Line {
  const { t } = env;
  const at = where === 'corner' ? CORNER : CENTER;
  const value = IMAGES[name][at[0]][at[1]];
  const threshold = thresholdOf(env);
  const light = value > threshold;
  const place = where === 'corner' ? t('Pixel du coin', 'Corner pixel') : t('Pixel du centre', 'Center pixel');
  return {
    name: t(`${place} : ligne ${at[0]}, colonne ${at[1]}`, `${place}: row ${at[0]}, column ${at[1]}`),
    value: `{{ciel:${value}}} > {{or:${threshold}}} ? ${light ? t('oui', 'yes') : t('non', 'no')}`,
    note: `${t('Fait :', 'Fact:')} **${factName(t, light ? `${where} is light` : `${where} is dark`)}**`,
    blocks: [picture(IMAGES[name], `${altOf(t, name)}, ${place}${t(' : ', ': ')}${value}`, { mark: [at], numbers: 'marked' })],
  };
}

export const lesson: LessonModule = {
  id: 'rules',
  order: 2,
  params: [{ id: 'threshold', kind: 'range', min: 0, max: 8, step: 1, default: DEFAULT_THRESHOLD }],
  controls: { read: 'ball', chain: 'ball', test: 'cross' },

  ideaFigures: ['symbolic', 'rule', 'software', 'unforeseen'],
  figures: {
    symbolic: ({ t }) => [
      {
        kind: 'flow',
        steps: [
          { label: 'image', sub: t('des pixels', 'pixels'), tone: 'ciel' },
          { label: t('règles', 'rules'), sub: t('écrites par un humain', 'written by a human') },
          { label: t('réponse', 'answer'), sub: t('le nom de l’objet', 'the name of the object'), tone: 'vert' },
        ],
      },
    ],
    rule: ({ t }) => [
      {
        kind: 'pictures',
        items: [
          { image: BALL, alt: altOf(t, 'ball'), mark: [CORNER], caption: t('coin sombre', 'corner is dark') },
          { image: CRATE, alt: altOf(t, 'crate'), mark: [CORNER], caption: t('coin clair', 'corner is light') },
        ],
      },
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('centre clair', 'center is light'), sub: t("fait lu dans l'image", 'fact read in the image'), arrow: t('première règle', 'first rule') },
          { label: t('objet', 'object'), sub: t('fait déduit', 'deduced fact'), arrow: t('+ coin sombre : deuxième règle', '+ corner is dark: second rule') },
          { label: 'Ball', sub: t('réponse', 'answer'), tone: 'vert' },
        ],
      },
    ],
    software: ({ t }) => [
      {
        kind: 'rows',
        title: t('Logiciel classique : un contrôle de nommage avant un publish', 'Ordinary software: a naming check before a publish'),
        rows: [
          { left: t('la tâche', 'the task'), right: t('vérifier un nom de fichier : la convention suffit', 'check a file name: the convention is enough') },
          { left: t('une règle', 'a rule'), right: t('SI le nom n’a pas de version ALORS refuser', 'IF the name has no version THEN refuse') },
          { left: t('l’ordre', 'the order'), right: t('écrit dans le code : toujours le même chemin', 'written in the code: always the same path') },
          { left: t('une règle de plus', 'one more rule'), right: t('il faut modifier le programme', 'the program has to be changed') },
        ],
      },
      {
        kind: 'rows',
        title: t('IA symbolique : le système expert MYCIN', 'Symbolic AI: the expert system MYCIN'),
        rows: [
          { left: t('la tâche', 'the task'), right: t('proposer un antibiotique : un travail de médecin', 'propose an antibiotic: the work of a physician') },
          { left: t('une règle', 'a rule'), right: t('SI telle observation ET telle autre ALORS telle bactérie est probable', 'IF this observation AND that one THEN this bacterium is likely') },
          { left: t('l’ordre', 'the order'), right: t('choisi par le moteur, selon les réponses du médecin', 'chosen by the engine, from the answers of the physician') },
          { left: t('une règle de plus', 'one more rule'), right: t('on l’ajoute à la liste, sans toucher au moteur', 'it is added to the list, without touching the engine') },
        ],
      },
    ],
    examples: ({ t }) => [{ kind: 'pictures', items: examplePictures(t) }],
    unforeseen: ({ t }) => [
      {
        kind: 'pictures',
        items: ['none', 'shifted', 'inverted'].map((name) => {
          const answer = recognize(CHANGES[name], DEFAULT_THRESHOLD);
          const label = name === 'none' ? t('prévue', 'foreseen') : name === 'shifted' ? t('décalée', 'shifted') : t('inversée', 'inverted');
          return { image: CHANGES[name], alt: altOf(t, name), mark: [CORNER, CENTER], caption: `${label} → {{${answer === 'crate' ? 'vert' : 'rouge'}:${answerName(t, answer)}}}` };
        }),
      },
    ],
  },

  worked: {
    read: (env) => {
      const { t, ui } = env;
      const name = String(ui.read);
      return [
        {
          name: t("L'image", 'The image'),
          value: objectName(name),
          note: t('Lignes et colonnes se comptent à partir de 0.', 'Rows and columns are counted from 0.'),
          blocks: [chooseImage(t, 'read', ['ball', 'crate']), picture(IMAGES[name], altOf(t, name), { numbers: 'all' })],
        },
        compare(env, name, 'corner'),
        compare(env, name, 'center'),
      ];
    },

    chaining: (env) => {
      const { t, ui } = env;
      const name = String(ui.chain);
      const read = readFacts(IMAGES[name], thresholdOf(env));
      const all = infer(read);
      const answer = recognize(IMAGES[name], thresholdOf(env));
      return [
        {
          name: t("Les faits lus dans l'image", 'The facts read in the image'),
          value: read.map((f) => factName(t, f)).join(', '),
          blocks: [chooseImage(t, 'chain', ['ball', 'crate', 'empty']), picture(IMAGES[name], altOf(t, name), { mark: [CORNER, CENTER], numbers: 'marked' })],
        },
        ...RULES.map(({ conditions, conclusion }, n): Line => {
          const applies = all.includes(conclusion);
          const missing = conditions.filter((c) => !all.includes(c)).map((c) => factName(t, c));
          return {
            name: t(`Règle ${n + 1}`, `Rule ${n + 1}`),
            value: applies ? `${t('nouveau fait :', 'new fact:')} ${factName(t, conclusion)}` : t("ne s'applique pas", 'does not apply'),
            note: applies ? undefined : `${t('Il manque :', 'Missing:')} ${missing.join(', ')}.`,
            blocks: [
              {
                kind: 'flow',
                steps: [
                  { label: conditionsText(t, conditions), sub: conditions.length > 1 ? 'conditions' : 'condition', dim: !applies },
                  { label: factName(t, conclusion), sub: 'conclusion', tone: conclusion === 'object' ? undefined : 'vert', dim: !applies },
                ],
              },
            ],
          };
        }),
        {
          name: t('La réponse', 'The answer'),
          value: `{{vert:${answerName(t, answer)}}}`,
          note: answer === 'no answer' ? t('Aucune règle ne conclut Ball ou Crate.', 'No rule concludes Ball or Crate.') : undefined,
          blocks: [
            {
              kind: 'rows',
              title: t('Tous les faits, à la fin', 'All the facts, at the end'),
              rows: all.map((f) => (read.includes(f) ? { left: factName(t, f), tag: t('lu', 'read'), tone: 'ciel' } : { left: factName(t, f), tag: t('déduit', 'deduced'), tone: 'vert' })),
            },
          ],
        },
      ];
    },

    fresh: ({ t, ui }) => {
      const shape = String(ui.test) as Shape;
      const found = nearest(EXAMPLES, TESTS[shape]);
      return [
        {
          name: t('Le programme à règles', 'The program with rules'),
          value: `${ruleScore()} / 2`,
          note: t('Ses règles ne parlent que de Ball et Crate. Pour reconnaître Croix et Cadre, un humain devrait en écrire de nouvelles.', 'Its rules only speak of Ball and Crate. To recognize Cross and Frame, a human would have to write new ones.'),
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
          note: t("Seul le programme à exemples s'est adapté : c'est ce que mesure François Chollet, dans la leçon précédente.", 'Only the program with examples adapted: this is what François Chollet measures, in the previous lesson.'),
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
      date: '1956',
      source: { label: 'Newell, Simon, The Logic Theory Machine, RAND P-868', url: 'https://www.rand.org/pubs/papers/P868.html' },
      texts: {
        fr: { title: 'La Logic Theory Machine', text: 'Allen Newell et Herbert Simon décrivent un programme qui cherche des preuves de théorèmes de logique, en appliquant des règles à des symboles.' },
        en: { title: 'The Logic Theory Machine', text: 'Allen Newell and Herbert Simon describe a program that searches for proofs of theorems in logic, by applying rules to symbols.' },
      },
    },
    {
      date: '1979',
      source: { label: 'Wikipedia, Mycin', url: 'https://en.wikipedia.org/wiki/Mycin' },
      texts: {
        fr: { title: 'MYCIN conseille aussi bien que les médecins', text: "Écrit à [Stanford](https://people.dbmi.columbia.edu/shortliffe/Buchanan-Shortliffe-1984/Chapter-01.pdf) dans les années 1970, ce programme interroge le médecin sur une infection grave, puis propose les bactéries probables et un antibiotique. Son savoir tient en 600 règles SI… ALORS environ, écrites avec des spécialistes. Des experts jugent ses prescriptions acceptables dans 65 % des cas, contre 42,5 à 62,5 % pour cinq médecins de la faculté ; il n'a pourtant jamais servi à l'hôpital." },
        en: { title: 'MYCIN advises as well as physicians', text: "Written at [Stanford](https://people.dbmi.columbia.edu/shortliffe/Buchanan-Shortliffe-1984/Chapter-01.pdf) in the 1970s, this program questions the physician about a severe infection, then proposes the likely bacteria and an antibiotic. Its knowledge fits in about 600 IF… THEN rules, written with specialists. Experts rate its prescriptions acceptable in 65% of cases, against 42.5 to 62.5% for five faculty physicians; yet it was never used in a hospital." },
      },
    },
    {
      date: '1979',
      source: { label: 'Quote Investigator, As Soon As It Works, No One Calls It AI Anymore', url: 'https://quoteinvestigator.com/2024/06/20/not-ai/' },
      texts: {
        fr: { title: 'Une frontière qui bouge', text: "Dans « Gödel, Escher, Bach », Douglas Hofstadter rapporte une idée de Larry Tesler : on appelle IA ce que les machines ne savent pas encore faire. Une fois la tâche programmée, elle passe pour un logiciel ordinaire." },
        en: { title: 'A moving boundary', text: 'In “Gödel, Escher, Bach”, Douglas Hofstadter reports an idea of Larry Tesler: we call AI what machines cannot do yet. Once the task is programmed, it passes for ordinary software.' },
      },
    },
    {
      date: '1980',
      source: { label: 'McDermott, R1: An Expert in the Computer Systems Domain, AAAI-80', url: 'https://cdn.aaai.org/AAAI/1980/AAAI80-076.pdf' },
      texts: {
        fr: { title: 'R1 et ses 772 règles', text: "John McDermott présente R1, qui configure les ordinateurs VAX de DEC à partir d'une commande, avec 772 règles. Rebaptisé XCON, il en est à 80 000 commandes traitées en 1986, et [fait économiser](https://en.wikipedia.org/wiki/Xcon) à DEC des dizaines de millions de dollars par an." },
        en: { title: 'R1 and its 772 rules', text: "John McDermott presents R1, which configures the VAX computers of DEC from an order, with 772 rules. Renamed XCON, it has processed 80,000 orders by 1986 and [saves](https://en.wikipedia.org/wiki/Xcon) DEC tens of millions of dollars a year." },
      },
    },
    {
      date: '1981',
      source: { label: 'van Melle, Shortliffe, Buchanan, EMYCIN, in Rule-Based Expert Systems, ch. 15', url: 'https://people.dbmi.columbia.edu/shortliffe/Buchanan-Shortliffe-1984/Chapter-15.pdf' },
      texts: {
        fr: { title: 'EMYCIN : le moteur sans les règles', text: "William van Melle, Edward Shortliffe et Bruce Buchanan décrivent EMYCIN : la partie de MYCIN qui ne dépend pas de la médecine. C'est le moteur d'inférence : le programme qui applique les règles, sans connaître aucun sujet. Avec une autre liste de règles, il donne SACON, un système expert en calcul de structures." },
        en: { title: 'EMYCIN: the engine without the rules', text: 'William van Melle, Edward Shortliffe and Bruce Buchanan describe EMYCIN: the part of MYCIN that does not depend on medicine. It is the inference engine: the program that applies the rules, without knowing any subject. With another list of rules, it gives SACON, an expert system for structural analysis.' },
      },
    },
    {
      date: '1987',
      source: { label: 'Wikipedia, AI winter', url: 'https://en.wikipedia.org/wiki/AI_winter' },
      texts: {
        fr: { title: 'Trop de règles à entretenir', text: "XCON compte alors [6 200 règles](https://en.wikipedia.org/wiki/Xcon), dont la moitié change chaque année. Les systèmes experts se révèlent coûteux à tenir à jour, incapables d'apprendre, et fragiles devant un cas inhabituel. Les financements reculent : c'est un « hiver de l'IA », qui dure à peu près jusqu'en 2000." },
        en: { title: 'Too many rules to maintain', text: "XCON then has [6,200 rules](https://en.wikipedia.org/wiki/Xcon), half of which change every year. Expert systems prove costly to keep up to date, unable to learn, and brittle when faced with an unusual case. Funding recedes: it is an “AI winter”, which lasts roughly until 2000." },
      },
    },
    {
      date: '1997',
      source: { label: 'Wikipedia, Deep Blue (chess computer)', url: 'https://en.wikipedia.org/wiki/Deep_Blue_(chess_computer)' },
      texts: {
        fr: { title: 'Deep Blue bat Kasparov', text: "L'ordinateur d'IBM bat le champion du monde d'échecs, 3,5 à 2,5. Il explore jusqu'à 200 millions de positions par seconde, et les note avec une fonction conçue par ses auteurs. Explorer les coups possibles est l'autre grande méthode de l'IA symbolique, à côté des règles SI… ALORS." },
        en: { title: 'Deep Blue beats Kasparov', text: "The IBM computer beats the world chess champion, 3.5 to 2.5. It explores up to 200 million positions per second, and scores them with a function designed by its authors. Exploring the possible moves is the other main method of symbolic AI, next to IF… THEN rules." },
      },
    },
  ],

  python: { source, file: 'python/lecons/02_rules.py' },
  results: () => {
    const images = { ball: BALL, crate: CRATE, empty: EMPTY, 'shifted crate': CHANGES.shifted, 'inverted crate': CHANGES.inverted, 'darker crate': CHANGES.darker };
    return Object.fromEntries(Object.entries(images).map(([name, image]) => [name, recognize(image, DEFAULT_THRESHOLD)]));
  },
  lexicon: ['symbolic-ai', 'rule', 'fact', 'inference-engine', 'expert-system', 'threshold', 'pixel'],

  texts: {
    fr: {
      title: 'Des règles écrites à la main',
      ideas: [
        "**Dans l'{{terme:IA symbolique}}, un humain écrit les règles et la machine les applique.**\n\nC'est l'une des premières formes d'intelligence artificielle. Elle manipule des symboles : ici, des mots comme « coin clair » ou « objet ».",
        "**Une {{terme:règle}} associe des conditions à une conclusion, qui peut servir de condition à la règle suivante.**\n\nBall est un disque, Crate un carré : l'auteur des règles a remarqué qu'un seul {{ciel:pixel}} les sépare. Chaque conclusion devient un {{terme:fait}} : ce que le programme tient pour vrai.",
        "**Aucune frontière technique nette ne sépare un logiciel à règles d'une IA symbolique : on parle d'IA quand la tâche demandait un spécialiste.**\n\nVérifier un nom de fichier ne demande que la convention, alors que proposer un antibiotique demandait un médecin. La forme diffère souvent aussi : un {{terme:système expert}} range ses règles dans une liste à part, et un {{terme:moteur d'inférence}}, programme général qui ne connaît aucun sujet, les applique.",
        "**Les règles ne couvrent que les cas prévus par leur auteur.**\n\nSur une image imprévue, le programme {{rouge:se trompe}} ou ne répond rien. Un humain doit alors écrire une règle de plus.",
      ],
      cases: [
        { title: "Lire des faits dans l'image", text: 'Chaque {{ciel:pixel}} va de 0 (noir) à 9 (blanc). Le programme ne voit ni disque ni carré : il compare deux de ces nombres au {{or:seuil}}.', worked: 'read' },
        { title: 'Enchaîner les règles', text: "C'est le travail du {{terme:moteur d'inférence}} : il parcourt la liste, applique chaque règle dont toutes les conditions sont des faits connus, et recommence tant qu'un fait nouveau apparaît. Change d'image : le moteur et les règles restent les mêmes, seuls les faits changent.", worked: 'chaining' },
        { title: 'À toi : sortir des cas prévus', text: "Décale, inverse ou assombris Crate, ou peins l'image. Une fois l'image assombrie, essaie un {{or:seuil}} de 3 dans les réglages.", demo: 'rules' },
        { title: 'Face à une tâche nouvelle', text: "Deux objets que l'auteur des règles n'avait pas prévus : Croix et Cadre, décalés d'un pixel. Un second programme n'a aucune règle : il répond d'après des exemples.", worked: 'fresh' },
      ],
      code: "`read_facts` lit deux {{ciel:pixels}}, `RULES` contient les règles, `infer` est le {{terme:moteur d'inférence}} : il les enchaîne.\n\nLes règles sont des données, séparées du code qui les applique : en ajouter une ne change pas `infer`. `conditions <= facts` est vrai quand toutes les conditions sont des faits connus.",
      demo: { title: 'À toi : inventer une tâche', text: "A est une croix, B un cadre. L'image de départ est une croix décalée de deux pixels, et le programme à exemples hésite : donne-la en exemple de A, puis décale ou repeins l'image. Tu peux aussi tout oublier et inventer deux objets." },
      history: {
        problem: "Dans les années 1950, les ordinateurs servent surtout à calculer. Des chercheurs se demandent si une machine peut aussi raisonner, en appliquant des règles à des symboles : des mots, des formules de logique, les pièces d'un jeu d'échecs.",
        open: "Chaque réponse s'explique : il suffit de relire les règles appliquées. Mais quelqu'un doit formuler chaque règle, puis la tenir à jour. Et personne ne sait écrire les règles qui reconnaissent un chat dans une photo : il manquait un programme qui apprend à partir d'exemples.\n\n**L'étape suivante, l'Idée, décrit ce que ces programmes ont en commun : des règles écrites par un humain, que la machine applique.**",
      },
      params: { threshold: 'Seuil entre sombre et clair' },
    },
    en: {
      title: 'Rules written by hand',
      ideas: [
        '**In {{terme:symbolic AI}}, a human writes the rules and the machine applies them.**\n\nIt is one of the first forms of artificial intelligence. It handles symbols: here, words such as “corner is light” or “object”.',
        '**A {{terme:rule}} links conditions to a conclusion, which can be a condition of the next rule.**\n\nBall is a disc, Crate a square: the author of the rules noticed that a single {{ciel:pixel}} separates them. Each conclusion becomes a {{terme:fact}}: something the program holds as true.',
        '**No sharp technical boundary separates rule-based software from symbolic AI: we speak of AI when the task used to take a specialist.**\n\nChecking a file name only takes the convention, whereas proposing an antibiotic took a physician. The form often differs too: an {{terme:expert system}} keeps its rules in a separate list, and an {{terme:inference engine}}, a general program that knows no subject, applies them.',
        '**Rules only cover the cases their author foresaw.**\n\nOn an unforeseen image, the program {{rouge:is wrong}} or gives no answer. A human then has to write one more rule.',
      ],
      cases: [
        { title: 'Read facts in the image', text: 'Each {{ciel:pixel}} goes from 0 (black) to 9 (white). The program sees neither a disc nor a square: it compares two of these numbers with the {{or:threshold}}.', worked: 'read' },
        { title: 'Chain the rules', text: 'This is the work of the {{terme:inference engine}}: it goes through the list, applies each rule whose conditions are all known facts, and starts again as long as a new fact appears. Change the image: the engine and the rules stay the same, only the facts change.', worked: 'chaining' },
        { title: 'Your turn: leave the foreseen cases', text: 'Shift, invert or darken Crate, or paint the image. Once the image is darkened, try a {{or:threshold}} of 3 in the settings.', demo: 'rules' },
        { title: 'Facing a new task', text: 'Two objects the author of the rules had not foreseen: Cross and Frame, shifted by one pixel. A second program has no rule at all: it answers from examples.', worked: 'fresh' },
      ],
      code: '`read_facts` reads two {{ciel:pixels}}, `RULES` holds the rules, `infer` is the {{terme:inference engine}}: it chains them.\n\nThe rules are data, separate from the code that applies them: adding one does not change `infer`. `conditions <= facts` is true when all the conditions are known facts.',
      demo: { title: 'Your turn: invent a task', text: 'A is a cross, B a frame. The starting image is a cross shifted by two pixels, and the program with examples hesitates: give it as an example of A, then shift or repaint the image. You can also forget everything and invent two objects.' },
      history: {
        problem: 'In the 1950s, computers are mostly used to calculate. Researchers wonder whether a machine can also reason, by applying rules to symbols: words, logic formulas, the pieces of a chess game.',
        open: 'Every answer can be explained: just read the applied rules again. But someone has to state each rule, then keep it up to date. And nobody knows how to write the rules that recognize a cat in a photo: what was missing was a program that learns from examples.\n\n**The next step, the Idea, describes what these programs have in common: rules written by a human, which the machine applies.**',
      },
      params: { threshold: 'Threshold between dark and light' },
    },
  },
};
