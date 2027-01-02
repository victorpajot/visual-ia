/**
 * Leçon 3 : le neurone artificiel. Un calcul : multiplier chaque entrée par son poids, additionner, comparer
 * la somme à un seuil. Un graphique d'abord (une entrée, puis deux), puis ET et OU, puis les 64 pixels de Ball et Crate. Les poids sont
 * encore choisis par un humain : la leçon 4 les fait régler par le programme, à partir d'exemples.
 */
import source from '../../../python/lecons/03_neuron.py?raw';
import { BALL, CRATE, EMPTY, type Image } from '../../engine/images';
import { AND_THRESHOLD, answers, BALL_NEURON, CENTER, CORNERS, CRATE_NEURON, FAN, FAN_PAIR, fires, gate, GATE_WEIGHTS, imageSum, OR_THRESHOLD, PAIRS, stepAt, weightedSum, type Neuron } from '../../engine/neuron';
import type { Block, Env, Picture, Row } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

const IMAGES: Record<string, Image> = { ball: BALL, crate: CRATE, empty: EMPTY };
const NAMES = ['ball', 'crate', 'empty'];
const NEURONS: Record<string, Neuron> = { ball: BALL_NEURON, crate: CRATE_NEURON };

const nameOf = (t: T, name: string) => (name === 'ball' ? 'Ball' : name === 'crate' ? 'Crate' : t('Vide', 'Empty'));
const altOf = (t: T, name: string) => (name === 'ball' ? t('Un disque blanc sur fond noir', 'A white disc on black') : name === 'crate' ? t('Un carré blanc sur fond noir', 'A white square on black') : t('Une image toute noire', 'An all-black image'));
const questionOf = (t: T, name: string) => (name === 'ball' ? t('Est-ce Ball ?', 'Is it Ball?') : t('Est-ce Crate ?', 'Is it Crate?'));
const weightsAlt = (t: T, name: string) =>
  name === 'ball'
    ? t('Les 64 poids : plus un au centre, moins un aux quatre coins du carré, zéro ailleurs', 'The 64 weights: plus one at the center, minus one at the four corners of the square, zero elsewhere')
    : t('Les 64 poids : plus un aux quatre coins du carré, zéro ailleurs', 'The 64 weights: plus one at the four corners of the square, zero elsewhere');

/** Un nombre avec le vrai signe moins ; un poids avec son signe, même positif. */
const num = (n: number) => (n < 0 ? `−${-n}` : String(n));
const signed = (n: number) => (n > 0 ? `+${n}` : num(n));
const yesNo = (t: T, out: number) => (out ? t('oui', 'yes') : t('non', 'no'));

const weightsPicture = (t: T, name: string, caption?: string): Picture => ({ image: NEURONS[name].weights, alt: weightsAlt(t, name), signed: true, numbers: 'all', caption });
const choose = (id: string, label: string, options: { value: string; label: string }[]): Block => ({ kind: 'choice', id, label, options });
const chooseImage = (t: T, id: string): Block => choose(id, 'Image', NAMES.map((value) => ({ value, label: nameOf(t, value) })));

/** La comparaison au seuil, écrite en clair : « 9 ≥ 5 : oui ». */
const compared = (t: T, total: number, threshold: number) => `${num(total)} ${total >= threshold ? '≥' : '<'} {{or:${threshold}}}${t(' : ', ': ')}${fires(total, threshold) ? `{{vert:${t('oui', 'yes')}}}` : t('non', 'no')}`;

/** Les produits qui comptent dans « Est-ce Ball ? » : le centre, puis les quatre coins. */
function products(t: T, image: Image): Row[] {
  const places = [t('en haut à gauche', 'top left'), t('en haut à droite', 'top right'), t('en bas à gauche', 'bottom left'), t('en bas à droite', 'bottom right')];
  const weights = BALL_NEURON.weights;
  const row = (label: string, [r, c]: [number, number]): Row => ({ left: `${label}${t(' : ', ': ')}{{ciel:${image[r][c]}}} × {{or:${signed(weights[r][c])}}}`, right: num(image[r][c] * weights[r][c]) });
  return [row(t('centre', 'center'), CENTER), ...CORNERS.map((at, k) => row(`${t('coin', 'corner')} ${places[k]}`, at)), { left: t('les 59 autres pixels × {{or:0}}', 'the 59 other pixels × {{or:0}}'), right: '0', dim: true }];
}

/** Les deux graphiques du ventilateur : une entrée, puis deux. */
const fanStep = (t: T): Block => ({
  kind: 'drawing',
  name: 'fanstep',
  alt: t(
    'Un graphique : la température vers la droite, la somme pondérée vers le haut. La somme est une droite qui monte, le seuil une ligne horizontale. Dessous, la sortie vaut 0 puis passe à 1 à la température où la droite atteint le seuil.',
    'A graph: the temperature to the right, the weighted sum upwards. The sum is a rising straight line, the threshold a horizontal line. Below, the output is 0 and then becomes 1 at the temperature where the line reaches the threshold.',
  ),
});
const fanPlane = (t: T): Block => ({
  kind: 'drawing',
  name: 'fanplane',
  alt: t(
    'Un graphique vu de dessus : la température vers la droite, l’humidité vers le haut. Une droite le coupe en deux zones : sortie 0 en bas à gauche, sortie 1 en haut à droite.',
    'A graph seen from above: the temperature to the right, the humidity upwards. A straight line cuts it into two zones: output 0 at the bottom left, output 1 at the top right.',
  ),
});
const degrees = (n: number) => `${n} °C`;
const percent = (n: number) => `${n} %`;
const shown = (t: T, n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', t(',', '.')));

export const lesson: LessonModule = {
  id: 'neuron',
  order: 3,
  params: [],
  controls: { temp: FAN.temperature, slope: FAN.weight, bar: FAN.threshold, humid: FAN_PAIR.humidity, a: '1', b: '0', gate: AND_THRESHOLD, see: 'ball', ask: 'crate' },

  ideaFigures: ['unit', 'weights', 'sum', 'hand'],
  formulaFigure: 'formula',
  figures: {
    unit: ({ t }) => [
      {
        kind: 'flow',
        steps: [
          { label: t('entrées', 'inputs'), sub: t('plusieurs nombres : ici, les pixels', 'several numbers: here, the pixels'), tone: 'ciel' },
          { label: t('neurone', 'neuron'), sub: t('un calcul', 'a computation') },
          { label: t('sortie', 'output'), sub: t('un seul nombre : oui ou non', 'a single number: yes or no'), tone: 'vert' },
        ],
      },
    ],
    weights: ({ t }) => [
      {
        kind: 'pictures',
        items: [
          { image: BALL, alt: altOf(t, 'ball'), caption: t('{{ciel:entrées}} : un nombre par pixel', '{{ciel:inputs}}: one number per pixel') },
          weightsPicture(t, 'ball', t('{{or:poids}} : un nombre par pixel', '{{or:weights}}: one number per pixel')),
        ],
      },
      {
        kind: 'rows',
        rows: [
          { left: t('poids positif', 'positive weight'), right: t('un pixel clair pousse vers oui', 'a light pixel pushes towards yes') },
          { left: t('poids négatif', 'negative weight'), right: t('un pixel clair pousse vers non', 'a light pixel pushes towards no') },
          { left: t('poids nul', 'zero weight'), right: t('le pixel est ignoré', 'the pixel is ignored') },
        ],
      },
    ],
    sum: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('chaque entrée × son poids', 'each input × its weight'), sub: t('autant de produits que d’entrées', 'as many products as inputs'), arrow: t('additionner', 'add up') },
          { label: t('somme pondérée', 'weighted sum'), sub: t('un seul nombre', 'a single number'), arrow: t('comparer au seuil', 'compare with the threshold') },
          { label: t('sortie', 'output'), sub: t('oui si la somme atteint le seuil, sinon non', 'yes if the sum reaches the threshold, otherwise no'), tone: 'vert' },
        ],
      },
    ],
    hand: ({ t }) => [
      {
        kind: 'rows',
        title: t('Qui décide de ce que le programme sait ?', 'Who decides what the program knows?'),
        rows: [
          { left: t('leçon précédente : des règles', 'previous lesson: rules'), right: t('un humain les écrit', 'a human writes them') },
          { left: t('ici : des poids et un seuil', 'here: weights and a threshold'), right: t('un humain les choisit', 'a human chooses them'), on: true },
          { left: t('leçon suivante : des poids et un seuil', 'next lesson: weights and a threshold'), right: t('le programme les règle, à partir d’exemples', 'the program sets them, from examples') },
        ],
      },
    ],
    formula: ({ t }) => [
      {
        kind: 'rows',
        title: t('« Est-ce Ball ? », sur l’image de Ball', '“Is it Ball?”, on the image of Ball'),
        rows: [...products(t, BALL), { left: t('somme pondérée', 'weighted sum'), right: num(imageSum(BALL, BALL_NEURON.weights)), on: true }, { left: compared(t, imageSum(BALL, BALL_NEURON.weights), BALL_NEURON.threshold), right: t('sortie {{vert:1}}', 'output {{vert:1}}') }],
      },
    ],
    fanline: ({ t }) => [fanStep(t)],
    fanplane: ({ t }) => [fanPlane(t)],
    cell: ({ t }) => [{ kind: 'drawing', name: 'cell', alt: t('Un neurone du cerveau : des dendrites à gauche, le corps de la cellule au milieu, un axone à droite. Le signal va des dendrites vers l’axone.', 'A neuron of the brain: dendrites on the left, the cell body in the middle, an axon on the right. The signal goes from the dendrites to the axon.') }],
    formal: ({ t }) => [{ kind: 'drawing', name: 'formal', alt: t('Le neurone de McCulloch et Pitts : trois entrées qui valent 1, 1 et 0, un seuil de 2. Deux entrées sont actives, le seuil est atteint, la sortie vaut 1.', 'The McCulloch and Pitts neuron: three inputs worth 1, 1 and 0, a threshold of 2. Two inputs are active, the threshold is reached, the output is 1.') }],
    gates: ({ t }) => [{ kind: 'drawing', name: 'gates', alt: t('Trois neurones : avec un seuil de 2, un ET ; avec un seuil de 1, un OU ; avec une entrée inhibitrice, un NON.', 'Three neurons: with a threshold of 2, an AND; with a threshold of 1, an OR; with an inhibitory input, a NOT.') }],
  },

  worked: {
    fan: ({ t, ui }) => {
      const temperature = Number(ui.temp);
      const weight = Number(ui.slope);
      const threshold = Number(ui.bar);
      const humidity = Number(ui.humid);
      const total = weightedSum([temperature], [weight]);
      const out = fires(total, threshold);
      const cross = stepAt(weight, threshold);
      const [w1, w2] = FAN_PAIR.weights;
      const pairTotal = weightedSum([temperature, humidity], FAN_PAIR.weights);
      const pairOut = fires(pairTotal, FAN_PAIR.threshold);
      const state = (on: number) => (on ? t('le ventilateur s’allume', 'the fan turns on') : t('le ventilateur reste éteint', 'the fan stays off'));
      return [
        { name: t('Une entrée : la température', 'One input: the temperature'), value: `{{ciel:${degrees(temperature)}}}`, blocks: [{ kind: 'stepper', id: 'temp', label: t('Température', 'Temperature'), min: 5, max: 40, step: 5, tone: 'ciel' }] },
        {
          name: t('Le poids et le seuil', 'The weight and the threshold'),
          value: `{{or:${weight}}} ${t('et', 'and')} {{or:${threshold}}}`,
          blocks: [
            { kind: 'stepper', id: 'slope', label: t('Poids', 'Weight'), min: 1, max: 4, tone: 'or' },
            { kind: 'stepper', id: 'bar', label: t('Seuil', 'Threshold'), min: 20, max: 80, step: 10, tone: 'or' },
          ],
        },
        {
          name: t('La sortie, avec une entrée', 'The output, with one input'),
          value: `{{ciel:${temperature}}} × {{or:${weight}}} = ${compared(t, total, threshold)} → {{vert:${out}}}`,
          note:
            cross <= 40
              ? t(
                  `La somme pondérée est une droite : le poids règle sa pente. La sortie est une marche : 0, puis 1 à partir de ${shown(t, cross)} °C. Ici, ${state(out)}.`,
                  `The weighted sum is a straight line: the weight sets its slope. The output is a step: 0, then 1 from ${shown(t, cross)} °C. Here, ${state(out)}.`,
                )
              : t(
                  `La somme pondérée est une droite : le poids règle sa pente. Avec ces réglages, elle n'atteint le seuil qu'à ${shown(t, cross)} °C, hors du graphique : la sortie reste à 0.`,
                  `The weighted sum is a straight line: the weight sets its slope. With these settings, it reaches the threshold only at ${shown(t, cross)} °C, outside the graph: the output stays at 0.`,
                ),
          blocks: [fanStep(t)],
        },
        {
          name: t('Une deuxième entrée : l’humidité', 'A second input: the humidity'),
          value: `{{ciel:${percent(humidity)}}}`,
          note: t(
            `Ce neurone a deux poids, {{or:${w1}}} pour la température et {{or:${w2}}} pour l'humidité, et un seuil de {{or:${FAN_PAIR.threshold}}}.`,
            `This neuron has two weights, {{or:${w1}}} for the temperature and {{or:${w2}}} for the humidity, and a threshold of {{or:${FAN_PAIR.threshold}}}.`,
          ),
          blocks: [{ kind: 'stepper', id: 'humid', label: t('Humidité', 'Humidity'), min: 20, max: 80, step: 10, tone: 'ciel' }],
        },
        {
          name: t('La sortie, avec deux entrées', 'The output, with two inputs'),
          value: `{{ciel:${temperature}}} × {{or:${w1}}} + {{ciel:${humidity}}} × {{or:${w2}}} = ${compared(t, pairTotal, FAN_PAIR.threshold)} → {{vert:${pairOut}}}`,
          note: t(
            `Deux entrées prennent deux axes, et il en faudrait un troisième pour la sortie. Le graphique est donc vu de dessus : la zone où se trouve le point donne la sortie. Ici, ${state(pairOut)}.`,
            `Two inputs take two axes, and a third one would be needed for the output. So the graph is seen from above: the zone where the point lies gives the output. Here, ${state(pairOut)}.`,
          ),
          blocks: [fanPlane(t)],
        },
        {
          name: t('Avec 64 entrées', 'With 64 inputs'),
          value: t('64 axes', '64 axes'),
          note: t('Une entrée de plus, c’est un axe de plus. Le calcul, lui, ne change pas : multiplier, additionner, comparer.', 'One more input is one more axis. The computation does not change: multiply, add up, compare.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('1 entrée', '1 input'), right: t('1 axe, plus la sortie', '1 axis, plus the output') },
                { left: t('2 entrées', '2 inputs'), right: t('2 axes, sortie en couleur', '2 axes, output as a colour') },
                { left: t('64 entrées', '64 inputs'), right: t('64 axes, aucun dessin', '64 axes, no drawing'), on: true },
              ],
            },
          ],
        },
      ];
    },

    gate: ({ t, ui }) => {
      const pair: [number, number] = [Number(ui.a), Number(ui.b)];
      const threshold = Number(ui.gate);
      const total = weightedSum(pair, GATE_WEIGHTS);
      const bit = [{ value: '0', label: '0' }, { value: '1', label: '1' }];
      return [
        { name: t('Les entrées', 'The inputs'), value: `{{ciel:${pair[0]}}} ${t('et', 'and')} {{ciel:${pair[1]}}}`, blocks: [choose('a', t('Entrée 1', 'Input 1'), bit), choose('b', t('Entrée 2', 'Input 2'), bit)] },
        { name: t('Les poids', 'The weights'), value: `{{or:${GATE_WEIGHTS[0]}}} ${t('et', 'and')} {{or:${GATE_WEIGHTS[1]}}}`, note: t('Les deux entrées comptent autant.', 'Both inputs count the same.'), blocks: [] },
        {
          name: t('La somme pondérée', 'The weighted sum'),
          value: `{{ciel:${pair[0]}}} × {{or:${GATE_WEIGHTS[0]}}} + {{ciel:${pair[1]}}} × {{or:${GATE_WEIGHTS[1]}}} = ${total}`,
          blocks: [],
        },
        {
          name: t('Le seuil', 'The threshold'),
          value: `{{or:${threshold}}}`,
          note: threshold === AND_THRESHOLD ? t('Il faut que les deux entrées valent 1 : le neurone calcule un ET.', 'Both inputs have to be 1: the neuron computes an AND.') : t('Une seule entrée à 1 suffit : le neurone calcule un OU.', 'A single input at 1 is enough: the neuron computes an OR.'),
          blocks: [{ kind: 'stepper', id: 'gate', label: t('Seuil', 'Threshold'), min: OR_THRESHOLD, max: AND_THRESHOLD, tone: 'or' }],
        },
        {
          name: t('La sortie', 'The output'),
          value: `${compared(t, total, threshold)} → {{vert:${gate(pair, threshold)}}}`,
          blocks: [
            {
              kind: 'rows',
              title: t(`Les quatre cas, avec un seuil de ${threshold}`, `The four cases, with a threshold of ${threshold}`),
              rows: PAIRS.map((p) => ({ left: `{{ciel:${p[0]}}} ${t('et', 'and')} {{ciel:${p[1]}}}`, right: `${t('somme', 'sum')} ${weightedSum(p, GATE_WEIGHTS)}, ${t('sortie', 'output')} {{vert:${gate(p, threshold)}}}`, on: p[0] === pair[0] && p[1] === pair[1] })),
            },
          ],
        },
      ];
    },

    image: ({ t, ui }) => {
      const name = String(ui.see);
      const image = IMAGES[name];
      const total = imageSum(image, BALL_NEURON.weights);
      const out = answers(image, BALL_NEURON);
      return [
        { name: t('Les entrées', 'The inputs'), value: t('64 pixels', '64 pixels'), blocks: [chooseImage(t, 'see'), { kind: 'pictures', items: [{ image, alt: altOf(t, name), numbers: 'all', mark: [CENTER, ...CORNERS] }] }] },
        {
          name: t('Les poids', 'The weights'),
          value: t('64 poids', '64 weights'),
          note: t('{{or:+1}} au centre : un centre clair parle pour Ball. {{or:−1}} aux quatre coins du carré : un coin clair parle contre. {{or:0}} ailleurs : le pixel est ignoré.', '{{or:+1}} at the center: a light center speaks for Ball. {{or:−1}} at the four corners of the square: a light corner speaks against it. {{or:0}} elsewhere: the pixel is ignored.'),
          blocks: [{ kind: 'pictures', items: [weightsPicture(t, 'ball')] }],
        },
        { name: t('Chaque entrée × son poids', 'Each input × its weight'), value: t('64 produits', '64 products'), blocks: [{ kind: 'rows', rows: products(t, image) }] },
        { name: t('La somme pondérée', 'The weighted sum'), value: num(total), blocks: [] },
        {
          name: t('La sortie', 'The output'),
          value: `${compared(t, total, BALL_NEURON.threshold)} → {{vert:${out}}}`,
          note: out ? t('Le neurone répond : c’est Ball.', 'The neuron answers: it is Ball.') : t('Le neurone répond : ce n’est pas Ball.', 'The neuron answers: it is not Ball.'),
          blocks: [],
        },
      ];
    },

    question: ({ t, ui }) => {
      const ask = String(ui.ask);
      const neuron = NEURONS[ask];
      return [
        {
          name: t('La question', 'The question'),
          value: questionOf(t, ask),
          blocks: [choose('ask', 'Question', ['ball', 'crate'].map((value) => ({ value, label: questionOf(t, value) }))), { kind: 'pictures', items: [weightsPicture(t, ask, `{{or:${t('seuil', 'threshold')}}}${t(' : ', ': ')}${neuron.threshold}`)] }],
        },
        {
          name: t('Trois images', 'Three images'),
          value: t('un seul oui', 'a single yes'),
          blocks: [
            { kind: 'pictures', items: NAMES.map((name) => ({ image: IMAGES[name], alt: altOf(t, name), caption: `${nameOf(t, name)} → ${answers(IMAGES[name], neuron) ? `{{vert:${yesNo(t, 1)}}}` : yesNo(t, 0)}` })) },
            { kind: 'rows', title: t('Somme pondérée, comparée au seuil', 'Weighted sum, compared with the threshold'), rows: NAMES.map((name) => ({ left: nameOf(t, name), right: compared(t, imageSum(IMAGES[name], neuron.weights), neuron.threshold) })) },
          ],
        },
        {
          name: t('Ce qui a changé', 'What changed'),
          value: t('les poids et le seuil', 'the weights and the threshold'),
          note: t('Le calcul est resté le même : multiplier, additionner, comparer.', 'The computation stayed the same: multiply, add up, compare.'),
          blocks: [],
        },
      ];
    },
  },

  history: [
    {
      date: '1906',
      source: { label: 'Wikipedia, Neuron doctrine', url: 'https://en.wikipedia.org/wiki/Neuron_doctrine' },
      figure: 'cell',
      texts: {
        fr: { title: 'Le cerveau est fait de cellules séparées', text: "Santiago Ramón y Cajal et Camillo Golgi reçoivent le prix Nobel. Avec la coloration mise au point par Golgi, Cajal a montré que les cellules nerveuses ne forment pas un réseau continu : ce sont des cellules distinctes, les neurones. Chacune a des dendrites, un corps cellulaire et un axone, et le signal passe d'une cellule à la suivante dans un sens privilégié." },
        en: { title: 'The brain is made of separate cells', text: 'Santiago Ramón y Cajal and Camillo Golgi receive the Nobel Prize. With the stain devised by Golgi, Cajal showed that nerve cells do not form a continuous network: they are distinct cells, the neurons. Each one has dendrites, a cell body and an axon, and the signal passes from one cell to the next in a preferred direction.' },
      },
    },
    {
      date: '1943',
      source: { label: 'McCulloch, Pitts, A logical calculus of the ideas immanent in nervous activity, Bulletin of Mathematical Biophysics', url: 'https://link.springer.com/article/10.1007/BF02478259' },
      figure: 'formal',
      texts: {
        fr: { title: 'Un neurone décrit par un calcul', text: "Warren McCulloch, neurophysiologiste, et Walter Pitts, logicien, publient un [modèle du neurone](https://en.wikipedia.org/wiki/Artificial_neuron). Chaque entrée vaut 0 ou 1, la sortie aussi. Le neurone s'active quand le nombre d'entrées actives atteint son seuil, sauf si une entrée inhibitrice est active : une seule suffit à le bloquer. Toutes les autres entrées comptent autant : ce modèle n'a pas encore de poids à régler." },
        en: { title: 'A neuron described by a computation', text: 'Warren McCulloch, a neurophysiologist, and Walter Pitts, a logician, publish a [model of the neuron](https://en.wikipedia.org/wiki/Artificial_neuron). Each input is 0 or 1, and so is the output. The neuron fires when the number of active inputs reaches its threshold, unless an inhibitory input is active: a single one is enough to block it. All the other inputs count the same: this model has no weights to set yet.' },
      },
    },
    {
      date: '1945',
      source: { label: 'Wikipedia, First Draft of a Report on the EDVAC', url: 'https://en.wikipedia.org/wiki/First_Draft_of_a_Report_on_the_EDVAC' },
      figure: 'gates',
      texts: {
        fr: { title: 'Des neurones pour décrire un ordinateur', text: "McCulloch et Pitts ont montré qu'en reliant leurs neurones on obtient n'importe quelle fonction logique : ET, OU, NON et leurs combinaisons. Deux ans plus tard, John von Neumann décrit les circuits de l'ordinateur EDVAC avec des éléments calqués sur le neurone, un modèle qu'il attribue à McCulloch et Pitts." },
        en: { title: 'Neurons to describe a computer', text: 'McCulloch and Pitts showed that by linking their neurons one gets any logical function: AND, OR, NOT and their combinations. Two years later, John von Neumann describes the circuits of the EDVAC computer with elements modelled on the neuron, a model he credits to McCulloch and Pitts.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/03_neuron.py' },
  results: () => {
    const per = <V>(value: (image: Image) => V) => Object.fromEntries(NAMES.map((name) => [name, value(IMAGES[name])]));
    return {
      and: PAIRS.map((p) => gate(p, AND_THRESHOLD)),
      or: PAIRS.map((p) => gate(p, OR_THRESHOLD)),
      'ball sums': per((image) => imageSum(image, BALL_NEURON.weights)),
      'is it ball': per((image) => answers(image, BALL_NEURON)),
      'crate sums': per((image) => imageSum(image, CRATE_NEURON.weights)),
      'is it crate': per((image) => answers(image, CRATE_NEURON)),
    };
  },
  lexicon: ['neuron', 'input', 'weight', 'weighted-sum', 'threshold', 'output', 'pixel'],

  texts: {
    fr: {
      title: 'Le neurone artificiel',
      ideas: [
        "**Un {{terme:neurone artificiel}} est un calcul : il reçoit plusieurs nombres et en rend un seul.**\n\nSes {{ciel:entrées}} sont ici les pixels d'une image. Sa {{vert:sortie}} répond par oui ou par non à une question : est-ce Ball ?",
        "**Chaque entrée a un {{terme:poids}} : un nombre qui dit combien elle compte, et dans quel sens.**\n\nAvec un {{or:poids}} positif, un pixel clair pousse la réponse vers oui ; avec un poids négatif, vers non. Un poids nul ignore le pixel.",
        "**Le neurone multiplie chaque entrée par son poids, additionne, puis compare cette {{terme:somme pondérée}} à un {{terme:seuil}}.**\n\nLa sortie est oui quand la somme atteint le seuil. Un luma key fait ce calcul sur trois entrées : il pondère R, G et B, additionne, et compare à un seuil.",
        "**Tout ce que sait le neurone tient dans ses poids et son seuil, et ici un humain les choisit encore.**\n\nChanger les {{or:poids}} change la question posée, sans toucher au calcul. Dans un luma key, une norme les fixe une fois pour toutes ; dans la leçon suivante, le programme les règle lui-même à partir d'exemples.",
      ],
      formulaSection: {
        expr: '{{vert:sortie}} = 1 si {{ciel:x₁}} × {{or:w₁}} + {{ciel:x₂}} × {{or:w₂}} + … + {{ciel:xₙ}} × {{or:wₙ}} ≥ {{or:seuil}}, sinon 0',
        read: "On multiplie chaque entrée par son poids, on additionne tous les produits, et on compare le total au seuil. Le petit chiffre sous chaque lettre est le rang de l'entrée : la première, la deuxième, jusqu'à la dernière.",
        terms: [
          { sym: 'x', name: 'entrée', text: "Un nombre donné au neurone : ici, la valeur d'un pixel, de 0 à 9." },
          { sym: 'w', name: 'poids', text: "Le nombre qui multiplie une entrée. La lettre vient de l'anglais weight." },
          { sym: 'n', name: "nombre d'entrées", text: '64 pour une image de 8 × 8 pixels. Il y a autant de poids que d’entrées.' },
          { sym: 'seuil', name: 'le total à atteindre', text: 'Dès que la somme pondérée vaut au moins ce nombre, la sortie vaut 1.' },
          { sym: 'sortie', name: 'la réponse du neurone', text: '1 pour oui, 0 pour non.' },
        ],
      },
      cases: [
        { title: 'Une entrée, puis deux, puis 64', text: "Un ventilateur s'allume ou reste éteint. Un neurone en décide à partir d'une seule {{ciel:entrée}}, la température, puis de deux. Change les entrées, le {{or:poids}} et le {{or:seuil}} : les graphiques suivent.", worked: 'fan' },
        { title: 'Deux entrées, un seuil', text: 'Chaque {{ciel:entrée}} vaut 0 ou 1, et chaque {{or:poids}} vaut 1. Change les entrées, puis le {{or:seuil}} : le même neurone calcule un ET ou un OU.', worked: 'gate' },
        { title: 'Est-ce Ball ?', text: "Les {{ciel:entrées}} sont les 64 pixels de l'image, de 0 (noir) à 9 (blanc). Le neurone a donc 64 {{or:poids}}, que l'on range comme l'image : un poids sous chaque pixel.", worked: 'image' },
        { title: 'Autres poids, autre question', text: 'Pour demander « est-ce Crate ? », on garde le calcul et on change les {{or:poids}} et le {{or:seuil}}.', worked: 'question' },
      ],
      code: "`neuron` fait tout le calcul : `inputs * weights` multiplie chaque {{ciel:entrée}} par son {{or:poids}}, `np.sum` additionne, `>=` compare au {{or:seuil}}.\n\nLa même fonction sert pour deux entrées et pour une image de 64 pixels : seuls les nombres qu'on lui donne changent. `ball_weights` et `crate_weights` sont écrits à la main, pixel par pixel.",
      demo: { title: 'À toi : régler un neurone', text: "Peins les {{or:poids}} avec le pinceau +1, 0 ou −1, puis règle le {{or:seuil}}. Le tableau donne la réponse de ton neurone sur cinq images. Essaie d'obtenir 1 pour Cadre, et 0 pour les quatre autres." },
      history: {
        problem: "Cette leçon remonte à 1943, treize ans avant la Logic Theory Machine de la leçon précédente.\n\nÀ la fin du XIXe siècle, on découvre que le cerveau est fait de cellules reliées entre elles. Des chercheurs se demandent si un calcul peut décrire ce que fait une seule de ces cellules.",
        open: "Ce neurone calcule, mais il n'apprend rien : quelqu'un choisit à la main les entrées à relier et le seuil. Et comme ses entrées comptent toutes autant, il ne peut pas donner plus d'importance à un pixel qu'à un autre.\n\n**L'étape suivante, l'Idée, décrit le neurone artificiel des leçons qui suivent : un poids par entrée, une somme, un seuil.**",
      },
      params: {},
    },
    en: {
      title: 'The artificial neuron',
      ideas: [
        '**An {{terme:artificial neuron}} is a computation: it takes several numbers and gives back a single one.**\n\nIts {{ciel:inputs}} are here the pixels of an image. Its {{vert:output}} answers a question by yes or no: is it Ball?',
        '**Each input has a {{terme:weight}}: a number that says how much it counts, and in which direction.**\n\nWith a positive {{or:weight}}, a light pixel pushes the answer towards yes; with a negative weight, towards no. A zero weight ignores the pixel.',
        '**The neuron multiplies each input by its weight, adds up, then compares this {{terme:weighted sum}} with a {{terme:threshold}}.**\n\nThe output is yes when the sum reaches the threshold. A luma key does this computation on three inputs: it weights R, G and B, adds up, and compares with a threshold.',
        '**Everything the neuron knows is held in its weights and its threshold, and here a human still chooses them.**\n\nChanging the {{or:weights}} changes the question asked, without touching the computation. In a luma key, a standard fixes them once and for all; in the next lesson, the program sets them by itself from examples.',
      ],
      formulaSection: {
        expr: '{{vert:output}} = 1 if {{ciel:x₁}} × {{or:w₁}} + {{ciel:x₂}} × {{or:w₂}} + … + {{ciel:xₙ}} × {{or:wₙ}} ≥ {{or:threshold}}, otherwise 0',
        read: 'Each input is multiplied by its weight, all the products are added up, and the total is compared with the threshold. The small number under each letter is the rank of the input: the first, the second, up to the last.',
        terms: [
          { sym: 'x', name: 'input', text: 'A number given to the neuron: here, the value of a pixel, from 0 to 9.' },
          { sym: 'w', name: 'weight', text: 'The number that multiplies an input.' },
          { sym: 'n', name: 'number of inputs', text: '64 for an image of 8 × 8 pixels. There are as many weights as inputs.' },
          { sym: 'threshold', name: 'the total to reach', text: 'As soon as the weighted sum is at least this number, the output is 1.' },
          { sym: 'output', name: 'the answer of the neuron', text: '1 for yes, 0 for no.' },
        ],
      },
      cases: [
        { title: 'One input, then two, then 64', text: 'A fan turns on or stays off. A neuron decides from a single {{ciel:input}}, the temperature, then from two. Change the inputs, the {{or:weight}} and the {{or:threshold}}: the graphs follow.', worked: 'fan' },
        { title: 'Two inputs, one threshold', text: 'Each {{ciel:input}} is 0 or 1, and each {{or:weight}} is 1. Change the inputs, then the {{or:threshold}}: the same neuron computes an AND or an OR.', worked: 'gate' },
        { title: 'Is it Ball?', text: 'The {{ciel:inputs}} are the 64 pixels of the image, from 0 (black) to 9 (white). So the neuron has 64 {{or:weights}}, laid out like the image: one weight under each pixel.', worked: 'image' },
        { title: 'Other weights, another question', text: 'To ask “is it Crate?”, we keep the computation and change the {{or:weights}} and the {{or:threshold}}.', worked: 'question' },
      ],
      code: '`neuron` does the whole computation: `inputs * weights` multiplies each {{ciel:input}} by its {{or:weight}}, `np.sum` adds up, `>=` compares with the {{or:threshold}}.\n\nThe same function serves for two inputs and for an image of 64 pixels: only the numbers given to it change. `ball_weights` and `crate_weights` are written by hand, pixel by pixel.',
      demo: { title: 'Your turn: set a neuron', text: 'Paint the {{or:weights}} with the +1, 0 or −1 brush, then set the {{or:threshold}}. The table gives the answer of your neuron on five images. Try to get 1 for Frame, and 0 for the four others.' },
      history: {
        problem: 'This lesson goes back to 1943, thirteen years before the Logic Theory Machine of the previous lesson.\n\nAt the end of the 19th century, the brain is found to be made of cells linked to one another. Researchers wonder whether a computation can describe what a single one of these cells does.',
        open: 'This neuron computes, but it learns nothing: someone chooses by hand the inputs to link and the threshold. And since its inputs all count the same, it cannot give more importance to one pixel than to another.\n\n**The next step, the Idea, describes the artificial neuron of the lessons that follow: one weight per input, a sum, a threshold.**',
      },
      params: {},
    },
  },
};
