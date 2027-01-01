/**
 * Leçon 4 : le perceptron. Le neurone de la leçon 3, mais ses poids et son seuil ne sont plus choisis par un
 * humain : ils partent de zéro et se corrigent à chaque erreur, d'après des exemples qui portent leur label.
 * Deux entrées d'abord (le OU), puis Ball et Crate : huit exemples, puis huit images jamais vues.
 */
import source from '../../../python/lecons/04_perceptron.py?raw';
import { gridOf, OR_SAMPLES, predict, sampleOf, score, TRAINING, train, UNSEEN, type Change, type Correction, type Model, type Picture as Item } from '../../engine/perceptron';
import type { Block, Env, Line, Picture } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

const OR = train(OR_SAMPLES);
const SAMPLES = TRAINING.map(sampleOf);
const LEARNED = train(SAMPLES);
/** Le même entraînement avec deux exemples seulement : Ball et Crate, telles quelles. */
const FEW = train(SAMPLES.slice(0, 2));

const num = (n: number) => (n < 0 ? `−${-n}` : String(n));
const signed = (n: number) => (n > 0 ? `+${n}` : num(n));
const objectName = (item: Item) => (item.object === 'ball' ? 'Ball' : 'Crate');
const nameOfLabel = (label: number) => (label ? 'Crate' : 'Ball');

function changeName(t: T, change: Change): string {
  const names: Record<Change, string> = {
    plain: t('telle quelle', 'as it is'),
    right: t('décalée à droite', 'shifted right'),
    down: t('décalée en bas', 'shifted down'),
    dark: t('assombrie', 'darkened'),
    left: t('décalée à gauche', 'shifted left'),
    up: t('décalée en haut', 'shifted up'),
    diagonal: t('décalée en diagonale', 'shifted diagonally'),
    'dark right': t('assombrie et décalée', 'darkened and shifted'),
  };
  return names[change];
}
const altOf = (t: T, item: Item) => `${item.object === 'ball' ? t('Un disque', 'A disc') : t('Un carré', 'A square')}, ${changeName(t, item.change)}`;
/** Un exemple et son label, en rose : la réponse attendue. */
const labelled = (t: T, item: Item): Picture => ({ image: item.image, alt: altOf(t, item), caption: `{{rose:${objectName(item)}}}, ${changeName(t, item.change)}` });
/** Une image et la réponse du modèle : verte si elle est juste, rouge sinon. */
const judged = (t: T, item: Item, model: Model): Picture => {
  const out = predict(model, item.image.flat());
  return { image: item.image, alt: altOf(t, item), caption: `{{${out === item.label ? 'vert' : 'rouge'}:${nameOfLabel(out)}}}` };
};
const weightsPicture = (t: T, model: Model, caption?: string): Picture => ({ image: gridOf(model.weights), alt: t('Les 64 poids, un par pixel', 'The 64 weights, one per pixel'), signed: true, numbers: 'all', caption });
const thresholdCaption = (t: T, model: Model) => `{{or:${t('seuil', 'threshold')}}}${t(' : ', ': ')}${num(model.threshold)}`;

/** Ce que dit une erreur, en clair. */
const meaning = (t: T, c: Correction, yes: string, no: string) =>
  c.error > 0
    ? t(`Il a répondu ${no}, il fallait ${yes} : les poids montent, le seuil descend.`, `It answered ${no}, the label was ${yes}: the weights go up, the threshold goes down.`)
    : t(`Il a répondu ${yes}, il fallait ${no} : les poids descendent, le seuil monte.`, `It answered ${yes}, the label was ${no}: the weights go down, the threshold goes up.`);
const errorValue = (c: Correction) => `{{rose:${c.error > 0 ? 1 : 0}}} − {{vert:${c.output}}} = {{rouge:${signed(c.error)}}}`;
const stepper = (t: T, id: string, max: number): Block => ({ kind: 'stepper', id, label: t('Correction n°', 'Correction no.'), min: 0, max, tone: 'rouge' });
const passRows = (t: T, training: { corrections: Correction[]; passes: number }): Block => ({
  kind: 'rows',
  title: t('Erreurs à chaque passage sur les exemples', 'Errors at each pass over the examples'),
  rows: Array.from({ length: training.passes }, (_, k) => {
    const errors = training.corrections.filter((c) => c.pass === k + 1).length;
    return { left: t(`passage ${k + 1}`, `pass ${k + 1}`), right: t(`${errors} erreur${errors > 1 ? 's' : ''}`, `${errors} error${errors === 1 ? '' : 's'}`), ...(errors === 0 ? { tag: t('fin', 'end'), tone: 'vert' as const } : {}) };
  }),
});

export const lesson: LessonModule = {
  id: 'perceptron',
  order: 4,
  params: [],
  controls: { orStep: 1, imageStep: 1 },

  ideaFigures: ['examples', 'compare', 'rule', 'learned'],
  formulaFigure: 'cases',
  figures: {
    examples: ({ t }) => [{ kind: 'pictures', even: true, items: TRAINING.slice(0, 4).map((item) => labelled(t, item)) }],
    compare: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('un exemple', 'an example'), sub: t('une image', 'an image'), tone: 'ciel', arrow: t('le neurone calcule', 'the neuron computes') },
          { label: t('sa sortie', 'its output'), sub: t('la réponse du perceptron', 'the answer of the perceptron'), tone: 'vert', arrow: t('comparée au label', 'compared with the label') },
          { label: t('erreur', 'error'), sub: t('label − sortie', 'label − output'), tone: 'rouge' },
        ],
      },
    ],
    rule: ({ t }) => [
      {
        kind: 'rows',
        rows: [
          { left: t('réponse juste', 'right answer'), right: t('rien ne change', 'nothing changes') },
          { left: t('il a dit non à tort', 'it wrongly said no'), right: t('les poids des pixels clairs montent, le seuil descend', 'the weights of the light pixels go up, the threshold goes down'), tag: t('erreur', 'error'), tone: 'rouge' },
          { left: t('il a dit oui à tort', 'it wrongly said yes'), right: t('les poids des pixels clairs descendent, le seuil monte', 'the weights of the light pixels go down, the threshold goes up'), tag: t('erreur', 'error'), tone: 'rouge' },
        ],
      },
    ],
    learned: ({ t }) => [
      { kind: 'pictures', items: [weightsPicture(t, LEARNED.model, t('{{or:poids}} après l’entraînement', '{{or:weights}} after training'))] },
      {
        kind: 'rows',
        title: t('D’où viennent les poids ?', 'Where do the weights come from?'),
        rows: [
          { left: t('leçon précédente', 'previous lesson'), right: t('un humain les choisit', 'a human chooses them') },
          { left: t('ici', 'here'), right: t('le perceptron les corrige, d’après des exemples', 'the perceptron corrects them, from examples'), on: true },
        ],
      },
    ],
    cases: ({ t }) => [
      {
        kind: 'rows',
        title: t('Les trois cas', 'The three cases'),
        rows: [
          { left: t('{{rouge:erreur}} 0', '{{rouge:error}} 0'), right: t('les poids et le seuil ne changent pas', 'the weights and the threshold do not change') },
          { left: t('{{rouge:erreur}} +1', '{{rouge:error}} +1'), right: t('chaque poids gagne la valeur de son entrée, le seuil perd 1', 'each weight gains the value of its input, the threshold loses 1') },
          { left: t('{{rouge:erreur}} −1', '{{rouge:error}} −1'), right: t('chaque poids perd la valeur de son entrée, le seuil gagne 1', 'each weight loses the value of its input, the threshold gains 1') },
        ],
      },
    ],
    hebb: ({ t }) => [{ kind: 'drawing', name: 'hebb', alt: t('Deux neurones, A et B. Avant : une connexion fine de A vers B. Après que A a souvent participé à l’activation de B : une connexion épaisse.', 'Two neurons, A and B. Before: a thin connection from A to B. After A has often taken part in firing B: a thick connection.') }],
    loop: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('un exemple', 'an example'), sub: t('montré à la machine', 'shown to the machine'), tone: 'ciel' },
          { label: t('sa réponse', 'its answer'), sub: t('comparée à la réponse attendue', 'compared with the expected answer'), tone: 'vert', arrow: t('si elle est fausse', 'if it is wrong') },
          { label: t('les poids sont corrigés', 'the weights are corrected'), sub: t('par la machine elle-même', 'by the machine itself'), tone: 'or' },
        ],
      },
    ],
    mark: ({ t }) => [{ kind: 'drawing', name: 'mark', alt: t('Le Mark I Perceptron : une grille de 20 sur 20, soit 400 cellules photoélectriques, puis des poids gardés dans des potentiomètres que tournent des moteurs, puis la réponse.', 'The Mark I Perceptron: a grid of 20 by 20, that is 400 photocells, then weights kept in potentiometers turned by motors, then the answer.') }],
    passes: ({ t }) => [passRows(t, LEARNED)],
  },

  worked: {
    or: ({ t, ui }) => {
      const k = Number(ui.orStep);
      const pairText = (inputs: number[]) => `{{ciel:${inputs[0]}}} ${t('et', 'and')} {{ciel:${inputs[1]}}}`;
      const modelText = (m: Model) => `${t('poids', 'weights')} {{or:${num(m.weights[0])}}} ${t('et', 'and')} {{or:${num(m.weights[1])}}}, ${t('seuil', 'threshold')} {{or:${num(m.threshold)}}}`;
      const c = OR.corrections[k - 1];
      const examples: Line = {
        name: t('Les exemples', 'The examples'),
        value: t('4 exemples, chacun avec son {{rose:label}}', '4 examples, each with its {{rose:label}}'),
        blocks: [{ kind: 'rows', rows: OR_SAMPLES.map((s, n) => ({ left: pairText(s.inputs), right: `label {{rose:${s.label}}}`, on: c?.sample === n })) }],
      };
      const pick: Line = {
        name: t('La correction', 'The correction'),
        value: k === 0 ? t('avant la première', 'before the first one') : t(`n° ${k} sur ${OR.corrections.length}, au passage ${c.pass}`, `no. ${k} of ${OR.corrections.length}, in pass ${c.pass}`),
        note: k === 0 ? t('Au départ, tout est à zéro. La somme pondérée vaut donc 0, elle atteint le seuil de 0 : le perceptron répond 1 à tout.', 'At the start, everything is at zero. So the weighted sum is 0, it reaches the threshold of 0: the perceptron answers 1 to everything.') : undefined,
        blocks: [stepper(t, 'orStep', OR.corrections.length)],
      };
      if (!c) return [examples, pick, { name: t('Les poids et le seuil', 'The weights and the threshold'), value: modelText(OR.corrections[0].before), blocks: [] }];
      const s = OR_SAMPLES[c.sample];
      const last = k === OR.corrections.length;
      return [
        examples,
        pick,
        { name: t('Avant', 'Before'), value: modelText(c.before), blocks: [] },
        {
          name: t('La sortie sur cet exemple', 'The output on this example'),
          value: `${t('somme', 'sum')} ${num(c.total)} ${c.total >= c.before.threshold ? '≥' : '<'} {{or:${num(c.before.threshold)}}} → {{vert:${c.output}}}`,
          note: `${t('Entrées :', 'Inputs:')} ${pairText(s.inputs)}.`,
          blocks: [],
        },
        { name: t('L’erreur : label − sortie', 'The error: label − output'), value: errorValue(c), note: meaning(t, c, '1', '0'), blocks: [] },
        {
          name: t('Après', 'After'),
          value: modelText(c.after),
          blocks: [
            {
              kind: 'rows',
              rows: [
                ...[0, 1].map((n) => ({ left: t(`poids ${n + 1}`, `weight ${n + 1}`), right: `{{or:${num(c.before.weights[n])}}} + {{rouge:${signed(c.error)}}} × {{ciel:${s.inputs[n]}}} = {{or:${num(c.after.weights[n])}}}` })),
                { left: t('seuil', 'threshold'), right: `{{or:${num(c.before.threshold)}}} − {{rouge:${signed(c.error)}}} = {{or:${num(c.after.threshold)}}}` },
              ],
            },
          ],
        },
        ...(last
          ? [
              {
                name: t('Le passage suivant', 'The next pass'),
                value: t('aucune erreur', 'no error'),
                note: t('L’entraînement s’arrête. Poids 1 et 1, seuil 1 : le perceptron a retrouvé le OU que la leçon précédente réglait à la main.', 'Training stops. Weights 1 and 1, threshold 1: the perceptron has found again the OR that the previous lesson set by hand.'),
                blocks: [passRows(t, OR)],
              },
            ]
          : []),
      ];
    },

    image: ({ t, ui }) => {
      const k = Number(ui.imageStep);
      const c = LEARNED.corrections[k - 1];
      const examples: Line = {
        name: t('Les exemples', 'The examples'),
        value: t('8 images, chacune avec son {{rose:label}}', '8 images, each with its {{rose:label}}'),
        note: t('La question est « est-ce Crate ? » : le label vaut 1 pour Crate, 0 pour Ball.', 'The question is “is it Crate?”: the label is 1 for Crate, 0 for Ball.'),
        blocks: [{ kind: 'pictures', even: true, items: TRAINING.map((item) => labelled(t, item)) }],
      };
      const pick: Line = {
        name: t('La correction', 'The correction'),
        value: k === 0 ? t('avant la première', 'before the first one') : t(`n° ${k} sur ${LEARNED.corrections.length}, au passage ${c.pass}`, `no. ${k} of ${LEARNED.corrections.length}, in pass ${c.pass}`),
        note: k === 0 ? t('Au départ, les 64 poids et le seuil valent 0 : le perceptron répond Crate à tout.', 'At the start, the 64 weights and the threshold are 0: the perceptron answers Crate to everything.') : undefined,
        blocks: [stepper(t, 'imageStep', LEARNED.corrections.length)],
      };
      if (!c) return [examples, pick, { name: t('Les poids', 'The weights'), value: t('tous à 0', 'all at 0'), blocks: [{ kind: 'pictures', large: true, items: [weightsPicture(t, LEARNED.corrections[0].before, thresholdCaption(t, LEARNED.corrections[0].before))] }] }];
      const item = TRAINING[c.sample];
      const last = k === LEARNED.corrections.length;
      return [
        examples,
        pick,
        {
          name: t('L’exemple qui fait erreur', 'The example that goes wrong'),
          value: `${t('somme', 'sum')} ${num(c.total)} ${c.total >= c.before.threshold ? '≥' : '<'} {{or:${num(c.before.threshold)}}} → {{vert:${c.output}}}`,
          note: t(`Le perceptron répond ${nameOfLabel(c.output)}.`, `The perceptron answers ${nameOfLabel(c.output)}.`),
          blocks: [{ kind: 'pictures', items: [labelled(t, item), weightsPicture(t, c.before, t('{{or:poids}} avant', '{{or:weights}} before'))] }],
        },
        { name: t('L’erreur : label − sortie', 'The error: label − output'), value: errorValue(c), note: meaning(t, c, 'Crate', 'Ball'), blocks: [] },
        {
          name: t('Les poids après la correction', 'The weights after the correction'),
          value: c.error > 0 ? t('chaque poids + son pixel', 'each weight + its pixel') : t('chaque poids − son pixel', 'each weight − its pixel'),
          blocks: [{ kind: 'pictures', large: true, items: [weightsPicture(t, c.after, thresholdCaption(t, c.after))] }],
        },
        ...(last
          ? [
              {
                name: t('Le passage suivant', 'The next pass'),
                value: t(`${score(LEARNED.model, SAMPLES)} exemples justes sur 8`, `${score(LEARNED.model, SAMPLES)} examples right out of 8`),
                note: t('Plus aucune erreur : l’entraînement s’arrête. Personne n’a écrit ces poids.', 'No error left: training stops. Nobody wrote these weights.'),
                blocks: [passRows(t, LEARNED)],
              },
            ]
          : []),
      ];
    },

    unseen: ({ t }) => [
      {
        name: t('Les poids appris', 'The learned weights'),
        value: t(`après ${LEARNED.corrections.length} corrections`, `after ${LEARNED.corrections.length} corrections`),
        note: t('En or, les pixels qui poussent vers Crate : surtout les coins du carré, que le disque laisse sombres. En gris-bleu, ceux qui poussent vers Ball.', 'In gold, the pixels that push towards Crate: mostly the corners of the square, which the disc leaves dark. In grey-blue, those that push towards Ball.'),
        blocks: [{ kind: 'pictures', large: true, items: [weightsPicture(t, LEARNED.model, thresholdCaption(t, LEARNED.model))] }],
      },
      {
        name: t('Huit images jamais vues', 'Eight images never seen'),
        value: `{{vert:${score(LEARNED.model, UNSEEN.map(sampleOf))} / 8}}`,
        note: t('Décalées ou assombries autrement que les exemples. Sous chaque image, la réponse du perceptron.', 'Shifted or darkened in other ways than the examples. Under each image, the answer of the perceptron.'),
        blocks: [{ kind: 'pictures', even: true, items: UNSEEN.map((item) => judged(t, item, LEARNED.model)) }],
      },
      {
        name: t('Avec deux exemples seulement', 'With two examples only'),
        value: `{{rouge:${score(FEW.model, UNSEEN.map(sampleOf))} / 8}}`,
        note: t('Entraîné sur Ball et Crate telles quelles, sans image décalée ni assombrie, il se trompe sur la moitié des images jamais vues. Ses poids ne valent que ce que valent ses exemples.', 'Trained on Ball and Crate as they are, with no shifted or darkened image, it is wrong on half of the images never seen. Its weights are only as good as its examples.'),
        blocks: [
          { kind: 'pictures', large: true, items: [weightsPicture(t, FEW.model, t('{{or:poids}} appris sur deux exemples', '{{or:weights}} learned from two examples'))] },
          { kind: 'pictures', even: true, items: UNSEEN.map((item) => judged(t, item, FEW.model)) },
        ],
      },
    ],
  },

  history: [
    {
      date: '1949',
      source: { label: 'Wikipedia, Hebbian theory', url: 'https://en.wikipedia.org/wiki/Hebbian_theory' },
      figure: 'hebb',
      texts: {
        fr: { title: 'Une connexion se renforce à l’usage', text: "Dans « The Organization of Behavior », le psychologue Donald Hebb propose une explication de l'apprentissage dans le cerveau : quand un neurone participe de façon répétée à l'activation d'un autre, la connexion entre les deux devient plus efficace. Apprendre reviendrait donc à changer la force des connexions." },
        en: { title: 'A connection gets stronger with use', text: 'In “The Organization of Behavior”, the psychologist Donald Hebb proposes an explanation of learning in the brain: when a neuron repeatedly takes part in firing another one, the connection between the two becomes more efficient. Learning would then amount to changing the strength of connections.' },
      },
    },
    {
      date: '1958',
      source: { label: 'Rosenblatt, The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain, Psychological Review', url: 'https://pubmed.ncbi.nlm.nih.gov/13602029/' },
      figure: 'loop',
      texts: {
        fr: { title: 'Le perceptron', text: "Le psychologue Frank Rosenblatt décrit le [perceptron](https://en.wikipedia.org/wiki/Perceptron), qu'il a simulé l'année précédente sur un ordinateur IBM 704, au Cornell Aeronautical Laboratory. Ses connexions ont des poids, et personne ne les écrit : la machine les corrige elle-même, à partir d'exemples." },
        en: { title: 'The perceptron', text: 'The psychologist Frank Rosenblatt describes the [perceptron](https://en.wikipedia.org/wiki/Perceptron), which he simulated the year before on an IBM 704 computer, at the Cornell Aeronautical Laboratory. Its connections have weights, and nobody writes them: the machine corrects them by itself, from examples.' },
      },
    },
    {
      date: '1960',
      source: { label: 'Wikipedia, Perceptron, Mark I Perceptron machine', url: 'https://en.wikipedia.org/wiki/Perceptron#Mark_I_Perceptron_machine' },
      figure: 'mark',
      texts: {
        fr: { title: 'Une machine : le Mark I Perceptron', text: "Le 23 juin 1960, l'équipe de Rosenblatt présente en public une machine construite pour reconnaître des images. Son œil est une grille de 20 sur 20, soit 400 cellules photoélectriques. Ses poids réglables sont gardés dans des potentiomètres, que des moteurs électriques tournent à chaque correction. Elle est aujourd'hui conservée par la Smithsonian Institution." },
        en: { title: 'A machine: the Mark I Perceptron', text: 'On June 23, 1960, the team of Rosenblatt shows in public a machine built to recognize images. Its eye is a grid of 20 by 20, that is 400 photocells. Its adjustable weights are kept in potentiometers, which electric motors turn at each correction. It is now kept by the Smithsonian Institution.' },
      },
    },
    {
      date: '1962',
      source: { label: 'Wikipedia, Perceptron, Convergence of one perceptron on a linearly separable dataset', url: 'https://en.wikipedia.org/wiki/Perceptron#Convergence_of_one_perceptron_on_a_linearly_separable_dataset' },
      figure: 'passes',
      texts: {
        fr: { title: 'La garantie : il finit par ne plus se tromper', text: "Un théorème, dont Albert Novikoff publie une preuve simple, dit quand cette méthode réussit : s'il existe des poids et un seuil qui classent correctement tous les exemples, le perceptron en trouve après un nombre fini d'erreurs. Le théorème ne promet rien quand de tels poids n'existent pas." },
        en: { title: 'The guarantee: it ends up making no more mistakes', text: 'A theorem, of which Albert Novikoff publishes a simple proof, says when this method succeeds: if there exist weights and a threshold that classify all the examples correctly, the perceptron finds some after a finite number of errors. The theorem promises nothing when such weights do not exist.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/04_perceptron.py' },
  results: () => ({
    or: { weights: OR.model.weights, threshold: OR.model.threshold, corrections: OR.corrections.length, passes: OR.passes },
    images: { weights: gridOf(LEARNED.model.weights), threshold: LEARNED.model.threshold, corrections: LEARNED.corrections.length, passes: LEARNED.passes },
    'examples right': score(LEARNED.model, SAMPLES),
    'never seen right': score(LEARNED.model, UNSEEN.map(sampleOf)),
    'two examples': { corrections: FEW.corrections.length, 'never seen right': score(FEW.model, UNSEEN.map(sampleOf)) },
  }),
  lexicon: ['perceptron', 'label', 'error', 'training', 'neuron', 'weight', 'threshold', 'weighted-sum'],

  texts: {
    fr: {
      title: 'Le perceptron',
      ideas: [
        "**Un {{terme:perceptron}} est un neurone artificiel qui règle lui-même ses poids et son seuil.**\n\nOn ne lui donne plus des poids, mais des exemples : des images, chacune avec la réponse attendue, son {{terme:label}}. C'est ici sa forme la plus simple : un seul neurone.",
        "**Il regarde un exemple, répond, puis compare sa {{vert:sortie}} au {{rose:label}}.**\n\nLa différence entre les deux est son {{terme:erreur}}. Quand la réponse est juste, l'erreur est nulle et rien ne change.",
        "**À chaque erreur, il corrige ses poids dans le sens qui aurait donné la bonne réponse.**\n\nS'il a dit non à tort, les {{or:poids}} des pixels clairs de l'image montent et le seuil descend. S'il a dit oui à tort, c'est l'inverse.",
        "**Il repasse sur les exemples jusqu'à ne plus se tromper : c'est l'{{terme:entraînement}}.**\n\nPersonne n'a écrit les {{or:poids}} obtenus : ils viennent des exemples. Avec d'autres exemples, le même perceptron apprend autre chose.",
      ],
      formulaSection: {
        expr: '{{rouge:erreur}} = {{rose:label}} − {{vert:sortie}}\n\n{{or:w}} ← {{or:w}} + {{rouge:erreur}} × {{ciel:x}}\n\n{{or:seuil}} ← {{or:seuil}} − {{rouge:erreur}}',
        read: "La flèche se lit « devient ». Après chaque exemple, chaque poids devient sa valeur d'avant, plus l'erreur multipliée par son entrée ; le seuil devient sa valeur d'avant, moins l'erreur.",
        terms: [
          { sym: 'label', name: 'la réponse attendue', text: "1 ou 0, donnée avec l'exemple." },
          { sym: 'sortie', name: 'la réponse du perceptron', text: '1 ou 0, calculée comme dans la leçon précédente.' },
          { sym: 'erreur', name: 'label − sortie', text: '0 si la réponse est juste, +1 s’il a dit non à tort, −1 s’il a dit oui à tort.' },
          { sym: 'x', name: 'entrée', text: 'La valeur du pixel. Un pixel noir vaut 0 : son poids ne bouge pas.' },
          { sym: 'w', name: 'poids', text: 'Le poids de cette entrée. Il y en a un par pixel, et la règle s’applique à chacun.' },
        ],
      },
      cases: [
        { title: 'Apprendre un OU', text: 'Deux {{ciel:entrées}}, quatre exemples. Les {{or:poids}} et le {{or:seuil}} partent de 0 et ne bougent que sur une {{rouge:erreur}}. Avance d’une correction à la fois.', worked: 'or' },
        { title: 'Apprendre à reconnaître Crate', text: "La même règle, avec 64 {{ciel:entrées}}. Huit exemples : Ball et Crate, telles quelles, décalées ou assombries. Regarde l'image des {{or:poids}} se former, correction après correction.", worked: 'image' },
        { title: 'Des images jamais vues', text: "Un programme à règles ne couvre que les cas prévus. Le perceptron, lui, n'a vu que huit exemples : que répond-il devant huit autres images ?", worked: 'unseen' },
      ],
      code: "`neuron` est la fonction de la leçon précédente. `train` repasse sur les exemples : pour chacun, `label - neuron(...)` donne l'{{rouge:erreur}}, et les deux lignes suivantes corrigent les {{or:poids}} et le {{or:seuil}}.\n\nLa boucle s'arrête après un passage entier sans erreur. La même fonction apprend le OU à deux entrées et les images à 64 entrées : `weights + error * inputs` corrige tous les poids d'un coup.",
      demo: { title: 'À toi : choisir les exemples', text: "Coche les exemples à montrer au perceptron, puis entraîne-le, un exemple à la fois ou par passage entier. Le tableau du bas donne ses réponses sur huit images qu'il ne voit jamais à l'entraînement. Essaie avec deux exemples, puis avec les huit." },
      history: {
        problem: "Le neurone de 1943 calcule, mais quelqu'un doit choisir ses connexions et son seuil. Dans les années 1950, des chercheurs veulent une machine qui règle elle-même ses connexions, à partir de ce qu'on lui montre.",
        open: "Le perceptron apprend, et la garantie de 1962 dit quand il y arrive. Elle laisse une question ouverte : que se passe-t-il quand aucun réglage des poids ne classe correctement tous les exemples ? C'est le sujet de la leçon suivante.\n\n**L'étape suivante, l'Idée, décrit comment le perceptron corrige ses poids à chaque erreur.**",
      },
      params: {},
    },
    en: {
      title: 'The perceptron',
      ideas: [
        '**A {{terme:perceptron}} is an artificial neuron that sets its own weights and threshold.**\n\nIt is no longer given weights, but examples: images, each with the expected answer, its {{terme:label}}. This is its simplest form here: a single neuron.',
        '**It looks at an example, answers, then compares its {{vert:output}} with the {{rose:label}}.**\n\nThe difference between the two is its {{terme:error}}. When the answer is right, the error is zero and nothing changes.',
        '**At each error, it corrects its weights in the direction that would have given the right answer.**\n\nIf it wrongly said no, the {{or:weights}} of the light pixels of the image go up and the threshold goes down. If it wrongly said yes, the opposite happens.',
        '**It goes over the examples again until it makes no more mistakes: this is {{terme:training}}.**\n\nNobody wrote the resulting {{or:weights}}: they come from the examples. With other examples, the same perceptron learns something else.',
      ],
      formulaSection: {
        expr: '{{rouge:error}} = {{rose:label}} − {{vert:output}}\n\n{{or:w}} ← {{or:w}} + {{rouge:error}} × {{ciel:x}}\n\n{{or:threshold}} ← {{or:threshold}} − {{rouge:error}}',
        read: 'The arrow reads “becomes”. After each example, each weight becomes its former value, plus the error multiplied by its input; the threshold becomes its former value, minus the error.',
        terms: [
          { sym: 'label', name: 'the expected answer', text: '1 or 0, given with the example.' },
          { sym: 'output', name: 'the answer of the perceptron', text: '1 or 0, computed as in the previous lesson.' },
          { sym: 'error', name: 'label − output', text: '0 if the answer is right, +1 if it wrongly said no, −1 if it wrongly said yes.' },
          { sym: 'x', name: 'input', text: 'The value of the pixel. A black pixel is 0: its weight does not move.' },
          { sym: 'w', name: 'weight', text: 'The weight of this input. There is one per pixel, and the rule applies to each of them.' },
        ],
      },
      cases: [
        { title: 'Learn an OR', text: 'Two {{ciel:inputs}}, four examples. The {{or:weights}} and the {{or:threshold}} start at 0 and move only on an {{rouge:error}}. Go forward one correction at a time.', worked: 'or' },
        { title: 'Learn to recognize Crate', text: 'The same rule, with 64 {{ciel:inputs}}. Eight examples: Ball and Crate, as they are, shifted or darkened. Watch the image of the {{or:weights}} take shape, correction after correction.', worked: 'image' },
        { title: 'Images never seen', text: 'A program with rules only covers the foreseen cases. The perceptron has seen just eight examples: what does it answer when shown eight other images?', worked: 'unseen' },
      ],
      code: '`neuron` is the function of the previous lesson. `train` goes over the examples: for each one, `label - neuron(...)` gives the {{rouge:error}}, and the next two lines correct the {{or:weights}} and the {{or:threshold}}.\n\nThe loop stops after a whole pass without error. The same function learns the OR with two inputs and the images with 64 inputs: `weights + error * inputs` corrects all the weights at once.',
      demo: { title: 'Your turn: choose the examples', text: 'Tick the examples to show to the perceptron, then train it, one example at a time or by whole pass. The table at the bottom gives its answers on eight images it never sees in training. Try with two examples, then with all eight.' },
      history: {
        problem: 'The 1943 neuron computes, but someone has to choose its connections and its threshold. In the 1950s, researchers want a machine that sets its own connections, from what it is shown.',
        open: 'The perceptron learns, and the 1962 guarantee says when it gets there. It leaves a question open: what happens when no setting of the weights classifies all the examples correctly? This is the subject of the next lesson.\n\n**The next step, the Idea, describes how the perceptron corrects its weights at each error.**',
      },
      params: {},
    },
  },
};
