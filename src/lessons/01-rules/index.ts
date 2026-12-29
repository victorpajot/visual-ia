/**
 * Leçon 1 : l'IA symbolique. Un humain écrit les règles, la machine les enchaîne. Les règles lisent deux
 * pixels, reconnaissent Ball et Crate, puis échouent sur les images que leur auteur n'a pas prévues :
 * c'est le problème que les leçons suivantes résolvent, en réglant des poids au lieu d'écrire des règles.
 */
import source from '../../../python/lecons/01_rules.py?raw';
import { BALL, CRATE, darken, EMPTY, invert, shift, type Image } from '../../engine/images';
import { CENTER, CORNER, DEFAULT_THRESHOLD, infer, readFacts, recognize, RULES } from '../../engine/rules';
import type { Block, Env, Line, Picture } from '../blocks';
import type { LessonModule } from '../types';
import { answerName, conditionsText, factName, objectName } from './names';

type T = Env['t'];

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
  order: 1,
  params: [{ id: 'threshold', kind: 'range', min: 0, max: 8, step: 1, default: DEFAULT_THRESHOLD }],
  controls: { read: 'ball', chain: 'ball' },

  ideaFigures: ['symbolic', 'rule', 'software', 'unforeseen'],
  figures: {
    symbolic: ({ t }) => [
      {
        kind: 'flow',
        steps: [
          { label: 'image', sub: t('des pixels', 'pixels'), tone: 'ciel' },
          { label: t('règles', 'rules'), sub: t('écrites par un humain', 'written by a human') },
          { label: t('réponse', 'answer'), sub: t('Ball ou Crate', 'Ball or Crate'), tone: 'vert' },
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
          { left: t('la tâche', 'the task'), right: t('vérifier un nom de fichier', 'check a file name') },
          { left: t('les règles', 'the rules'), right: t('dans le code, ordre fixé', 'in the code, fixed order') },
        ],
      },
      {
        kind: 'rows',
        title: t('IA symbolique : un système expert', 'Symbolic AI: an expert system'),
        rows: [
          { left: t('la tâche', 'the task'), right: t('poser un diagnostic', 'make a diagnosis') },
          { left: t('les règles', 'the rules'), right: t('à part, avec un moteur', 'apart, with an engine') },
        ],
      },
    ],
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

  },

  history: [
    {
      date: '1955',
      source: { label: 'McCarthy, Minsky, Rochester, Shannon, A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence', url: 'https://aitopics.org/doc/journals:F8602CA7' },
      texts: {
        fr: { title: 'Le nom « intelligence artificielle »', text: "John McCarthy, Marvin Minsky, Nathaniel Rochester et Claude Shannon proposent un atelier de recherche au Dartmouth College pour l'été 1956. Leur texte, daté du 31 août 1955, est le premier à employer le terme." },
        en: { title: 'The name “artificial intelligence”', text: 'John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon propose a research workshop at Dartmouth College for the summer of 1956. Their text, dated 31 August 1955, is the first to use the term.' },
      },
    },
    {
      date: '1956',
      source: { label: 'Newell, Simon, The Logic Theory Machine, RAND P-868', url: 'https://www.rand.org/pubs/papers/P868.html' },
      texts: {
        fr: { title: 'La Logic Theory Machine', text: 'Allen Newell et Herbert Simon décrivent un programme qui cherche des preuves de théorèmes de logique, en appliquant des règles à des symboles.' },
        en: { title: 'The Logic Theory Machine', text: 'Allen Newell and Herbert Simon describe a program that searches for proofs of theorems in logic, by applying rules to symbols.' },
      },
    },
    {
      date: '1973',
      source: { label: 'Buchanan, Shortliffe, Rule-Based Expert Systems, 1984', url: 'https://people.dbmi.columbia.edu/shortliffe/Buchanan-Shortliffe-1984/Chapter-01.pdf' },
      texts: {
        fr: { title: 'MYCIN, à Stanford', text: 'Première demande de financement, en octobre 1973, pour ce programme qui conseille les médecins sur le choix des antibiotiques. Le savoir des spécialistes y est écrit en règles SI… ALORS.' },
        en: { title: 'MYCIN, at Stanford', text: 'First grant application, in October 1973, for this program that advises physicians on the choice of antibiotics. The knowledge of the specialists is written as IF… THEN rules.' },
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
        fr: { title: 'R1 et ses 772 règles', text: 'John McDermott présente un programme qui configure les ordinateurs VAX-11/780 de DEC. Il compte 772 règles.' },
        en: { title: 'R1 and its 772 rules', text: 'John McDermott presents a program that configures the VAX-11/780 computers of DEC. It has 772 rules.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/01_rules.py' },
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
        "**Une {{terme:règle}} associe des conditions à une conclusion, qui peut servir de condition à la règle suivante.**\n\nIci, l'auteur a remarqué qu'un seul {{ciel:pixel}} sépare Ball de Crate. Chaque conclusion devient un {{terme:fait}} : ce que le programme tient pour vrai.",
        "**Appliquer des règles ne suffit pas pour parler d'IA.**\n\nPresque tous les logiciels appliquent des règles ; on parle d'IA quand la tâche semble demander l'intelligence d'un humain, comme poser un diagnostic. La forme change aussi : un {{terme:système expert}} range ses règles à part, et un {{terme:moteur d'inférence}} choisit lesquelles appliquer.",
        "**Les règles ne couvrent que les cas prévus par leur auteur.**\n\nSur une image imprévue, le programme {{rouge:se trompe}} ou ne répond rien. Un humain doit alors écrire une règle de plus.",
      ],
      cases: [
        { title: "Lire des faits dans l'image", text: 'Chaque {{ciel:pixel}} va de 0 (noir) à 9 (blanc). Le programme ne voit ni disque ni carré : il compare deux de ces nombres au {{or:seuil}}.', worked: 'read' },
        { title: 'Enchaîner les règles', text: "Une règle s'applique quand toutes ses conditions sont des faits connus.", worked: 'chaining' },
      ],
      code: '`read_facts` lit deux {{ciel:pixels}}, `RULES` contient les règles, `infer` les enchaîne.\n\nLes règles sont des données, séparées du code qui les applique : en ajouter une ne change pas `infer`. `conditions <= facts` est vrai quand toutes les conditions sont des faits connus.',
      demo: { title: 'À toi : sortir des cas prévus', text: "Décale, inverse ou assombris Crate, ou peins l'image. Une fois l'image assombrie, essaie un {{or:seuil}} de 3 dans les réglages." },
      history: {
        problem: "Dans les années 1950, les ordinateurs servent surtout à calculer. Des chercheurs se demandent si une machine peut aussi raisonner, en appliquant des règles à des symboles.",
        open: "Chaque réponse s'explique : il suffit de relire les règles appliquées. Mais quelqu'un doit savoir formuler chaque règle, ce qui devient très difficile pour une vraie photo.\n\n**Il manquait un programme qui trouve lui-même quoi regarder dans l'image.**",
      },
      params: { threshold: 'Seuil entre sombre et clair' },
    },
    en: {
      title: 'Rules written by hand',
      ideas: [
        '**In {{terme:symbolic AI}}, a human writes the rules and the machine applies them.**\n\nIt is one of the first forms of artificial intelligence. It handles symbols: here, words such as “corner is light” or “object”.',
        '**A {{terme:rule}} links conditions to a conclusion, which can be a condition of the next rule.**\n\nHere, the author noticed that a single {{ciel:pixel}} separates Ball from Crate. Each conclusion becomes a {{terme:fact}}: something the program holds as true.',
        '**Applying rules is not enough to speak of AI.**\n\nAlmost all software applies rules; we speak of AI when the task seems to require human intelligence, like making a diagnosis. The form changes too: an {{terme:expert system}} keeps its rules apart, and an {{terme:inference engine}} picks which ones to apply.',
        '**Rules only cover the cases their author foresaw.**\n\nOn an unforeseen image, the program {{rouge:is wrong}} or gives no answer. A human then has to write one more rule.',
      ],
      cases: [
        { title: 'Read facts in the image', text: 'Each {{ciel:pixel}} goes from 0 (black) to 9 (white). The program sees neither a disc nor a square: it compares two of these numbers with the {{or:threshold}}.', worked: 'read' },
        { title: 'Chain the rules', text: 'A rule applies when all its conditions are known facts.', worked: 'chaining' },
      ],
      code: '`read_facts` reads two {{ciel:pixels}}, `RULES` holds the rules, `infer` chains them.\n\nThe rules are data, separate from the code that applies them: adding one does not change `infer`. `conditions <= facts` is true when all the conditions are known facts.',
      demo: { title: 'Your turn: leave the foreseen cases', text: 'Shift, invert or darken Crate, or paint the image. Once the image is darkened, try a {{or:threshold}} of 3 in the settings.' },
      history: {
        problem: 'In the 1950s, computers are mostly used to calculate. Researchers wonder whether a machine can also reason, by applying rules to symbols.',
        open: 'Every answer can be explained: just read the applied rules again. But someone has to be able to state each rule, which becomes very hard for a real photo.\n\n**What was missing was a program that finds by itself what to look at in the image.**',
      },
      params: { threshold: 'Threshold between dark and light' },
    },
  },
};
