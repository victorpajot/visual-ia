/**
 * Leçon 8 : la descente de gradient. Le gradient dit dans quel sens déplacer chaque réglage pour faire baisser
 * la loss ; la descente répète de petits pas dans ce sens ; le learning rate fixe leur taille. Sur le modèle
 * à une feature de la leçon 7, puis sur 64 poids, un par pixel.
 */
import source from '../../../python/lecons/08_gradient.py?raw';
import { FIRST, GRID_DIGITS, HAND, HAND_AFTER, HAND_GRADIENT, HAND_RATE, LATER, MEASURED, PATHS, PIXEL_MARKS, PIXEL_MODEL, PIXEL_PATH, PIXEL_RATE, PIXEL_STEPS, PIXEL_UNSEEN, pixelLoss, pixelRight, RATES, TOO_LARGE, TRY } from '../../engine/gradient';
import { BEST, errorOf, EXAMPLES, lossOf, rightOf, type Example } from '../../engine/loss';
import { gridOf } from '../../engine/perceptron';
import type { Env, Line } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

/** Un nombre écrit avec la virgule du lecteur, sans zéros inutiles. */
const dec = (t: T, n: number, digits = 4) => {
  const text = String(Number(n.toFixed(digits))).replace('-', '−');
  return t(text.replace('.', ','), text);
};
const CHANGES: Record<string, [string, string]> = { plain: ['', ''], right: [' décalée à droite', ' shifted right'], down: [' décalée en bas', ' shifted down'], dark: [' assombrie', ' darkened'] };
const nameOf = (t: T, e: Example) => `${e.label ? 'Crate' : 'Ball'}${t(...(CHANGES[e.picture.change] ?? ['', '']))}`;
const GOOD = String(RATES[2]);
const rateOf = (ui: Env['ui']) => (PATHS[String(ui.gradRate)] ? String(ui.gradRate) : GOOD);
const lossAt = (rate: string, step: number) => lossOf(PATHS[rate][step]);
/** Les 64 poids ramenés entre −9 et 9, pour la teinte de la grille. */
const TOP_WEIGHT = Math.max(...PIXEL_MODEL.weights.map(Math.abs));
const WEIGHT_GRID = gridOf(PIXEL_MODEL.weights.map((w) => Math.round((w / TOP_WEIGHT) * 9)));

export const lesson: LessonModule = {
  id: 'gradient',
  order: 8,
  params: [],
  controls: { gradRate: GOOD },

  ideaFigures: ['slope', 'loop', 'stepsize'],
  formulaFigure: 'products',
  figures: {
    slope: ({ t }) => [{ kind: 'drawing', name: 'slope', alt: t('La loss pour chaque poids : une courbe en creux. À gauche du creux, la courbe descend : le gradient est négatif, il faut augmenter le poids. À droite, elle monte : le gradient est positif, il faut baisser le poids.', 'The loss for each weight: a curve with a hollow. To the left of the hollow, the curve goes down: the gradient is negative, the weight has to go up. To the right, it goes up: the gradient is positive, the weight has to go down.') }],
    loop: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('les sorties et les erreurs', 'the outputs and the errors'), sub: t('avec les réglages du moment', 'with the current settings'), tone: 'rouge', arrow: t('donnent', 'give') },
          { label: t('le gradient de chaque réglage', 'the gradient of each setting'), sub: t('le sens qui fait monter la loss', 'the direction that raises the loss'), tone: 'orange', arrow: t('chaque réglage recule', 'each setting moves back') },
          { label: t('un petit pas dans le sens opposé', 'a small step the opposite way'), sub: t('la loss baisse un peu, puis tout recommence', 'the loss goes down a little, then it all starts again'), tone: 'or' },
        ],
      },
    ],
    stepsize: ({ t }) => [{ kind: 'drawing', name: 'stepsize', alt: t('Trois fois la même courbe de loss, et des pas depuis le même départ. Learning rate trop petit : les pas sont serrés, la loss baisse à peine. Adapté : le creux est atteint en quelques pas. Trop grand : chaque pas saute par-dessus le creux et arrive plus haut, la loss monte.', 'The same loss curve three times, with steps from the same start. Learning rate too small: the steps are tight, the loss hardly goes down. Suitable: the hollow is reached in a few steps. Too large: each step jumps over the hollow and lands higher, the loss goes up.') }],
    products: ({ t }) => [
      {
        kind: 'rows',
        title: t(`Le gradient du poids, avec un poids de ${dec(t, HAND.weight)} et un biais de ${dec(t, HAND.bias)}`, `The gradient of the weight, with a weight of ${dec(t, HAND.weight)} and a bias of ${dec(t, HAND.bias)}`),
        rows: [
          ...EXAMPLES.slice(0, 4).map((e) => ({ left: nameOf(t, e), right: `−2 × {{rouge:${dec(t, errorOf(HAND, e))}}} × {{ciel:${dec(t, e.feature)}}} = ${dec(t, -2 * errorOf(HAND, e) * e.feature)}` })),
          { left: t('… et les quatre autres', '… and the four others') },
          { left: t('moyenne des huit produits', 'mean of the eight products'), right: `{{orange:gradient ${dec(t, HAND_GRADIENT.weight)}}}`, on: true },
        ],
      },
    ],
    cauchy: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('l’orbite d’un astre', 'the orbit of a heavenly body'), sub: t('six inconnues, liées par des équations', 'six unknowns, tied by equations'), tone: 'ciel', arrow: t('réunies en', 'gathered into') },
          { label: t('une fonction jamais négative', 'a function that is never negative'), sub: t('elle vaut zéro quand les équations sont résolues', 'it is zero when the equations are solved'), tone: 'rouge', arrow: t('à faire baisser', 'to be lowered') },
          { label: t('pas après pas', 'step after step'), sub: t('chaque inconnue bouge dans le sens qui réduit la fonction', 'each unknown moves in the direction that lowers the function'), tone: 'or' },
        ],
      },
    ],
    curry: ({ t }) => [
      {
        kind: 'rows',
        rows: [
          { left: '1847', right: t('la méthode, sans preuve qu’elle aboutit', 'the method, with no proof that it gets there') },
          { left: '1944', right: t('les conditions auxquelles elle aboutit', 'the conditions under which it gets there'), on: true },
        ],
      },
    ],
    widrow: ({ t }) => [
      {
        kind: 'rows',
        title: t('La constante qui fixe la taille de la correction', 'The constant that sets the size of the correction'),
        rows: [
          { left: t('trop grande', 'too large'), right: t('les poids oscillent ou s’éloignent', 'the weights oscillate or move away'), tone: 'rouge', tag: '✗' },
          { left: t('trop petite', 'too small'), right: t('l’apprentissage traîne', 'the learning drags on'), tone: 'rouge', tag: '✗' },
        ],
      },
    ],
  },

  worked: {
    byhand: ({ t }) => {
      const tried = { weight: HAND.weight + TRY, bias: HAND.bias };
      const lines: Line[] = [
        {
          name: t('Le départ', 'The start'),
          value: t(`{{or:poids}} ${dec(t, HAND.weight)}, {{or:biais}} ${dec(t, HAND.bias)} : {{rouge:loss ${dec(t, lossOf(HAND))}}}`, `{{or:weight}} ${dec(t, HAND.weight)}, {{or:bias}} ${dec(t, HAND.bias)}: {{rouge:loss ${dec(t, lossOf(HAND))}}}`),
          note: t('Le réglage du premier cas de la leçon 7, sur les mêmes huit exemples.', 'The setting of the first case of lesson 7, on the same eight examples.'),
          blocks: [],
        },
        {
          name: t('Mesurer la pente en essayant', 'Measuring the slope by trying'),
          value: t(`environ {{orange:${dec(t, MEASURED)}}}`, `about {{orange:${dec(t, MEASURED)}}}`),
          note: t(`Le poids monte de ${dec(t, TRY)} et la loss baisse de ${dec(t, lossOf(HAND) - lossOf(tried))}. La pente est ce changement de loss divisé par le changement de poids. Elle est négative : augmenter le poids fait baisser la loss.`, `The weight goes up by ${dec(t, TRY)} and the loss goes down by ${dec(t, lossOf(HAND) - lossOf(tried))}. The slope is this change of loss divided by the change of weight. It is negative: raising the weight lowers the loss.`),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: `${t('poids', 'weight')} {{or:${dec(t, HAND.weight)}}}`, right: `{{rouge:loss ${dec(t, lossOf(HAND))}}}` },
                { left: `${t('poids', 'weight')} {{or:${dec(t, tried.weight)}}}`, right: `{{rouge:loss ${dec(t, lossOf(tried))}}}` },
              ],
            },
          ],
        },
        {
          name: t('Le gradient du poids, par le calcul', 'The gradient of the weight, by computation'),
          value: `{{orange:${dec(t, HAND_GRADIENT.weight)}}}`,
          note: t(`Pour chaque exemple : −2 × {{rouge:erreur}} × {{ciel:feature}}, puis la moyenne. Aucun autre poids n’est essayé. Le calcul donne la pente au poids ${dec(t, HAND.weight)} exactement ; la mesure en donnait une moyenne entre ${dec(t, HAND.weight)} et ${dec(t, tried.weight)}.`, `For each example: −2 × {{rouge:error}} × {{ciel:feature}}, then the mean. No other weight is tried. The computation gives the slope at weight ${dec(t, HAND.weight)} exactly; the measurement gave an average between ${dec(t, HAND.weight)} and ${dec(t, tried.weight)}.`),
          blocks: [
            {
              kind: 'rows',
              rows: EXAMPLES.map((e) => ({ left: nameOf(t, e), right: `−2 × {{rouge:${dec(t, errorOf(HAND, e))}}} × {{ciel:${dec(t, e.feature)}}} = ${dec(t, -2 * errorOf(HAND, e) * e.feature)}` })),
            },
          ],
        },
        {
          name: t('Le gradient du biais', 'The gradient of the bias'),
          value: `{{orange:${dec(t, HAND_GRADIENT.bias)}}}`,
          note: t('Le même calcul sans la feature : la moyenne des −2 × {{rouge:erreur}}.', 'The same computation without the feature: the mean of the −2 × {{rouge:error}}.'),
          blocks: [],
        },
        {
          name: t('Un pas', 'One step'),
          value: t(`learning rate ${dec(t, HAND_RATE)}`, `learning rate ${dec(t, HAND_RATE)}`),
          note: t('Chaque réglage recule de learning rate × son gradient. Les deux gradients sont négatifs : les deux réglages augmentent.', 'Each setting moves back by learning rate × its gradient. Both gradients are negative: both settings go up.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('poids', 'weight'), right: `{{or:${dec(t, HAND.weight)}}} − ${dec(t, HAND_RATE)} × {{orange:${dec(t, HAND_GRADIENT.weight)}}} = {{or:${dec(t, HAND_AFTER.weight)}}}` },
                { left: t('biais', 'bias'), right: `{{or:${dec(t, HAND.bias)}}} − ${dec(t, HAND_RATE)} × {{orange:${dec(t, HAND_GRADIENT.bias)}}} = {{or:${dec(t, HAND_AFTER.bias)}}}` },
              ],
            },
          ],
        },
        {
          name: t('Après ce pas', 'After this step'),
          value: `{{rouge:loss ${dec(t, lossOf(HAND_AFTER))}}}`,
          note: t(`La loss est passée de ${dec(t, lossOf(HAND))} à ${dec(t, lossOf(HAND_AFTER))}, et le classement de ${rightOf(HAND)} à ${rightOf(HAND_AFTER)} exemples justes sur 8.`, `The loss went from ${dec(t, lossOf(HAND))} to ${dec(t, lossOf(HAND_AFTER))}, and the classification from ${rightOf(HAND)} to ${rightOf(HAND_AFTER)} examples right out of 8.`),
          blocks: [],
        },
      ];
      return lines;
    },

    descent: ({ t, ui }) => {
      const rate = rateOf(ui);
      const diverges = Number(rate) >= TOO_LARGE;
      const marks = diverges ? FIRST : [1, 10, ...LATER];
      const last = PATHS[rate][LATER[1]];
      const good = PATHS[GOOD];
      const verdict: Record<string, [string, string, string, string]> = {
        '0.01': ['trop petit', 'too small', `Chaque pas change à peine les réglages : après ${LATER[1]} pas, la loss est encore à ${dec(t, lossAt(rate, LATER[1]))}.`, `Each step hardly changes the settings: after ${LATER[1]} steps, the loss is still at ${dec(t, lossAt(rate, LATER[1]))}.`],
        '0.1': ['petit', 'small', `La loss baisse à chaque pas, lentement : il faut ${LATER[1]} pas pour approcher la loss la plus basse.`, `The loss goes down at each step, slowly: it takes ${LATER[1]} steps to get close to the lowest loss.`],
        '0.5': ['adapté', 'suitable', `La loss baisse vite : ${LATER[0]} pas suffisent, et les suivants ne changent presque plus rien.`, `The loss goes down fast: ${LATER[0]} steps are enough, and the next ones change almost nothing.`],
        '1': ['trop grand', 'too large', 'Chaque pas saute par-dessus le creux et arrive plus haut de l’autre côté : la loss monte à chaque pas, de plus en plus vite.', 'Each step jumps over the hollow and lands higher on the other side: the loss goes up at each step, faster and faster.'],
      };
      const v = verdict[rate];
      const lines: Line[] = [
        {
          name: t('Le learning rate', 'The learning rate'),
          value: `${dec(t, Number(rate))} : ${t(v[0], v[1])}`,
          note: t(v[2], v[3]),
          blocks: [
            { kind: 'choice', id: 'gradRate', label: t('Learning rate', 'Learning rate'), options: RATES.map((r) => ({ value: String(r), label: dec(t, r) })) },
            { kind: 'drawing', name: 'descent', alt: t(`La loss après chaque pas, sur 50 pas, avec un learning rate de ${dec(t, Number(rate))}.`, `The loss after each step, over 50 steps, with a learning rate of ${dec(t, Number(rate))}.`) },
          ],
        },
        {
          name: t('La loss, pas après pas', 'The loss, step after step'),
          value: t(`départ : poids 0, biais 0, {{rouge:loss ${dec(t, lossAt(rate, 0))}}}`, `start: weight 0, bias 0, {{rouge:loss ${dec(t, lossAt(rate, 0))}}}`),
          blocks: [
            {
              kind: 'rows',
              rows: marks.map((step) => ({ left: t(`après ${step} pas`, `after ${step} ${step > 1 ? 'steps' : 'step'}`), right: `{{rouge:loss ${dec(t, lossAt(rate, step))}}}` })),
            },
          ],
        },
        ...(diverges
          ? []
          : [
              {
                name: t(`Les réglages après ${LATER[1]} pas`, `The settings after ${LATER[1]} steps`),
                value: t(`{{or:poids}} ${dec(t, last.weight)}, {{or:biais}} ${dec(t, last.bias)}`, `{{or:weight}} ${dec(t, last.weight)}, {{or:bias}} ${dec(t, last.bias)}`),
                note: t(`${rightOf(last)} exemples bien classés sur 8.`, `${rightOf(last)} examples classified right out of 8.`),
                blocks: [],
              } satisfies Line,
            ]),
        {
          name: t('Comparé à la grille de la leçon 7', 'Compared with the grid of lesson 7'),
          value: t(`${LATER[0]} pas au lieu de 651 essais`, `${LATER[0]} steps instead of 651 tries`),
          note: t(
            `La grille essayait 651 réglages pour trouver une loss de ${dec(t, BEST.loss)}. Avec un learning rate de ${dec(t, Number(GOOD))}, la descente arrive à ${dec(t, lossOf(good[LATER[0]]))} en ${LATER[0]} pas, avec un poids de ${dec(t, good[LATER[1]].weight)} et un biais de ${dec(t, good[LATER[1]].bias)} : des valeurs qui tombent entre celles de la grille.`,
            `The grid tried 651 settings to find a loss of ${dec(t, BEST.loss)}. With a learning rate of ${dec(t, Number(GOOD))}, the descent gets to ${dec(t, lossOf(good[LATER[0]]))} in ${LATER[0]} steps, with a weight of ${dec(t, good[LATER[1]].weight)} and a bias of ${dec(t, good[LATER[1]].bias)}: values that fall between those of the grid.`,
          ),
          blocks: [],
        },
      ];
      return lines;
    },

    pixels: ({ t }) => {
      const lines: Line[] = [
        {
          name: t('Les réglages', 'The settings'),
          value: t('64 {{or:poids}}, un par pixel, et 1 {{or:biais}}', '64 {{or:weights}}, one per pixel, and 1 {{or:bias}}'),
          note: t(`L’entrée de chaque poids est la valeur de son pixel, divisée par 10. Une grille de 21 valeurs par réglage demanderait un nombre d’essais à ${GRID_DIGITS} chiffres.`, `The input of each weight is the value of its pixel, divided by 10. A grid of 21 values per setting would take a number of tries with ${GRID_DIGITS} digits.`),
          blocks: [],
        },
        {
          name: t('La descente', 'The descent'),
          value: t(`learning rate ${dec(t, PIXEL_RATE)}, ${PIXEL_STEPS} pas`, `learning rate ${dec(t, PIXEL_RATE)}, ${PIXEL_STEPS} steps`),
          note: t('Le calcul est le même que pour un seul poids, répété pour chacun : la moyenne des −2 × {{rouge:erreur}} × {{ciel:entrée}} de ce poids. Tous les réglages partent de 0 et bougent ensemble à chaque pas.', 'The computation is the same as for a single weight, repeated for each one: the mean of the −2 × {{rouge:error}} × {{ciel:input}} of this weight. All the settings start from 0 and move together at each step.'),
          blocks: [
            {
              kind: 'rows',
              rows: PIXEL_MARKS.map((step) => ({ left: step ? t(`après ${step} pas`, `after ${step} ${step > 1 ? 'steps' : 'step'}`) : t('au départ', 'at the start'), right: `{{rouge:loss ${dec(t, pixelLoss(PIXEL_PATH[step]))}}}` })),
            },
          ],
        },
        {
          name: t('Les 64 poids trouvés', 'The 64 weights found'),
          value: t(`biais ${dec(t, PIXEL_MODEL.bias)}`, `bias ${dec(t, PIXEL_MODEL.bias)}`),
          note: t('Les poids positifs se rangent près des coins du carré, là où Crate est claire et Ball sombre. Les poids négatifs sont au centre.', 'The positive weights settle near the corners of the square, where Crate is light and Ball dark. The negative weights are in the centre.'),
          blocks: [{ kind: 'pictures', large: true, items: [{ image: WEIGHT_GRID, alt: t('Les 64 poids rangés comme l’image : positifs près des coins du carré, négatifs au centre.', 'The 64 weights laid out like the image: positive near the corners of the square, negative in the centre.'), signed: true, caption: t('or : poids positifs · gris-bleu : poids négatifs', 'gold: positive weights · grey-blue: negative weights') }] }],
        },
        {
          name: t('Le résultat', 'The result'),
          value: t(`${pixelRight(PIXEL_MODEL)} / 8 à l’entraînement, ${PIXEL_UNSEEN} / 8 sur des images jamais vues`, `${pixelRight(PIXEL_MODEL)} / 8 in training, ${PIXEL_UNSEEN} / 8 on images never seen`),
          note: t(`Les huit images jamais vues sont celles de la leçon 4. Le learning rate de ${dec(t, Number(GOOD))} du cas précédent fait monter la loss de ce modèle-ci : il se choisit pour chaque modèle, en essayant.`, `The eight images never seen are those of lesson 4. The learning rate of ${dec(t, Number(GOOD))} of the previous case makes the loss of this model go up: it is chosen for each model, by trying.`),
          blocks: [],
        },
      ];
      return lines;
    },
  },

  history: [
    {
      date: '1847',
      source: { label: 'C. Lemaréchal, Cauchy and the Gradient Method (2012)', url: 'https://ems.press/content/book-chapter-files/27368?nt=1' },
      figure: 'cauchy',
      texts: {
        fr: { title: 'Cauchy : faire baisser une fonction pas après pas', text: "Le 18 octobre 1847, [Augustin-Louis Cauchy](https://fr.wikipedia.org/wiki/Augustin_Louis_Cauchy) présente à l'Académie des sciences une note de trois pages. Il veut calculer l'orbite d'un astre : six inconnues, liées par des équations qu'il ne sait pas résoudre directement. Sa méthode : réunir les équations en une fonction qui n'est jamais négative et vaut zéro quand elles sont résolues, puis la faire baisser pas après pas. Il note qu'un pas assez petit la fait baisser, sans prouver que la méthode aboutit. Le mémoire complet qu'il annonce ne semble jamais avoir paru." },
        en: { title: 'Cauchy: lowering a function step after step', text: 'On 18 October 1847, [Augustin-Louis Cauchy](https://en.wikipedia.org/wiki/Augustin-Louis_Cauchy) presents a three-page note to the Académie des sciences. He wants to compute the orbit of a heavenly body: six unknowns, tied by equations he cannot solve directly. His method: gather the equations into a function that is never negative and is zero when they are solved, then lower it step after step. He notes that a small enough step lowers it, without proving that the method gets there. The full memoir he announces never seems to have appeared.' },
      },
    },
    {
      date: '1944',
      source: { label: 'Wikipedia, Gradient descent', url: 'https://en.wikipedia.org/wiki/Gradient_descent' },
      figure: 'curry',
      texts: {
        fr: { title: 'Près d’un siècle plus tard : quand la méthode aboutit-elle ?', text: "Le mathématicien américain Haskell Curry est le premier à étudier à quelles conditions la méthode aboutit quand le problème n'est pas linéaire. Entre-temps, en 1907, Jacques Hadamard avait proposé de son côté une méthode voisine." },
        en: { title: 'Nearly a century later: when does the method get there?', text: 'The American mathematician Haskell Curry is the first to study under which conditions the method gets there when the problem is not linear. In the meantime, in 1907, Jacques Hadamard had independently proposed a similar method.' },
      },
    },
    {
      date: '1960',
      source: { label: 'Wikipedia, Least mean squares filter', url: 'https://en.wikipedia.org/wiki/Least_mean_squares_filter' },
      figure: 'widrow',
      texts: {
        fr: { title: 'ADALINE : une machine entraînée par descente de gradient', text: "À Stanford, Bernard Widrow et Marcian Hoff entraînent ADALINE, la machine de la leçon précédente, par une descente de gradient : après chaque exemple, chaque poids est corrigé dans le sens qui réduit le carré de l'erreur. Une constante fixe la taille de la correction. Trop grande, les poids oscillent autour du bon réglage ou s'en éloignent ; trop petite, l'apprentissage traîne." },
        en: { title: 'ADALINE: a machine trained by gradient descent', text: 'At Stanford, Bernard Widrow and Marcian Hoff train ADALINE, the machine of the previous lesson, by gradient descent: after each example, each weight is corrected in the direction that lowers the square of the error. A constant sets the size of the correction. Too large, the weights oscillate around the right setting or move away from it; too small, the learning drags on.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/08_gradient.py' },
  results: () => ({
    'by hand': { loss: lossOf(HAND), measured: MEASURED, gradient: [HAND_GRADIENT.weight, HAND_GRADIENT.bias], weight: HAND_AFTER.weight, bias: HAND_AFTER.bias, after: lossOf(HAND_AFTER), right: rightOf(HAND_AFTER) },
    descent: Object.fromEntries(
      RATES.map((r) => {
        const path = PATHS[String(r)];
        const first = { first: FIRST.map((step) => lossOf(path[step])) };
        return [String(r), r >= TOO_LARGE ? first : { ...first, later: LATER.map((step) => lossOf(path[step])), weight: path[LATER[1]].weight, bias: path[LATER[1]].bias, right: rightOf(path[LATER[1]]) }];
      }),
    ),
    pixels: { loss: PIXEL_MARKS.map((step) => pixelLoss(PIXEL_PATH[step])), weights: PIXEL_MODEL.weights, bias: PIXEL_MODEL.bias, right: pixelRight(PIXEL_MODEL), unseen: PIXEL_UNSEEN },
  }),
  lexicon: ['gradient', 'gradient-descent', 'learning-rate', 'loss', 'error', 'bias'],

  texts: {
    fr: {
      title: 'La descente de gradient',
      ideas: [
        "**Le {{terme:gradient}} d'un réglage dit dans quel sens, et de combien, la loss change quand ce réglage augmente un peu.**\n\nNégatif, augmenter le réglage fait baisser la loss ; positif, c'est le diminuer qui la fait baisser. Il se calcule à partir des {{rouge:erreurs}}, sans essayer d'autres réglages.",
        "**La {{terme:descente de gradient}} déplace chaque réglage d'un petit pas dans le sens opposé à son gradient, puis recommence.**\n\nAprès chaque pas, les erreurs ont changé, donc les gradients aussi : ils sont recalculés. Le solve d'un tracking caméra est une recherche de ce type : des corrections répétées de la caméra, tant que l'erreur de reprojection baisse.",
        "**Le {{terme:learning rate}} fixe la taille du pas.**\n\nTrop petit, la descente demande des milliers de pas ; trop grand, chaque pas saute par-dessus le creux et la loss monte. Il se choisit en essayant.",
      ],
      formulaSection: {
        expr: '{{orange:gradient}} de {{or:w}} = moyenne des −2 × {{rouge:erreur}} × {{ciel:x}}\n\n{{orange:gradient}} de {{or:b}} = moyenne des −2 × {{rouge:erreur}}\n\n{{or:w}} ← {{or:w}} − learning rate × {{orange:gradient}} de {{or:w}}',
        read: "Le gradient se calcule à partir de ce que le modèle vient de produire, exemple par exemple, puis se résume par une moyenne. La troisième ligne est le pas : elle vaut pour chaque réglage, le biais compris.",
        terms: [
          { sym: 'erreur', name: 'label − sortie', text: "De combien la sortie manque le label. Plus l'erreur d'un exemple est grande, plus cet exemple pèse dans le gradient." },
          { sym: 'x', name: 'entrée', text: "Ce que le poids multiplie. Un poids dont l'entrée vaut 0 pour un exemple ne change rien à la sortie de cet exemple, donc cet exemple ne compte pas dans son gradient." },
          { sym: '−2', name: 'vient du carré de la loss', text: "En mathématiques, le gradient est la dérivée de la loss par rapport au réglage. La dérivée d'un carré fait apparaître le 2 ; le signe moins vient de l'erreur, où la sortie est soustraite." },
          { sym: 'gradient', name: 'la pente de la loss', text: "Un nombre par réglage. Son signe donne le sens qui fait monter la loss, sa valeur dit si la pente est forte." },
          { sym: 'learning rate', name: 'la taille du pas', text: "Un nombre choisi avant l'entraînement, le même pour tous les réglages. Le modèle ne l'apprend pas." },
          { sym: '←', name: 'devient', text: "La nouvelle valeur du réglage remplace l'ancienne." },
        ],
      },
      cases: [
        { title: 'Un pas, à la main', text: "Le modèle à une {{ciel:feature}} de la leçon 7. Le {{orange:gradient}} est d'abord mesuré en essayant un autre poids, puis calculé sans rien essayer. Ensuite, un seul pas.", worked: 'byhand' },
        { title: 'La taille du pas', text: "La même descente, depuis un {{or:poids}} et un {{or:biais}} à 0, avec quatre learning rates. Choisis-en un et regarde ce que devient la {{rouge:loss}}.", worked: 'descent' },
        { title: '64 poids et un biais', text: "Le modèle reçoit maintenant les pixels eux-mêmes, avec un {{or:poids}} par pixel. Aucune grille ne peut essayer tous ces réglages ; la descente, elle, ne change pas.", worked: 'pixels' },
      ],
      code: "`gradient` calcule les deux {{orange:gradients}} du modèle à une feature. La partie 4 compare la pente mesurée en essayant et le gradient calculé ; la partie 5 fait un pas.\n\n`descend` répète ce pas. La partie 7 l'essaie avec quatre learning rates. La partie 8 reprend le même calcul pour 64 {{or:poids}} et un {{or:biais}} : les huit images deviennent un tableau `inputs`, et `errors @ inputs` calcule les 64 gradients d'un coup.",
      demo: { title: 'À toi : descendre pas à pas', text: "Choisis un learning rate, puis avance d'un pas ou de dix. La droite du modèle bouge, la {{rouge:loss}} et les deux {{orange:gradients}} s'affichent après chaque pas. Cherche le plus grand learning rate pour lequel la loss baisse encore." },
      history: {
        problem: "La loss dit si un réglage est meilleur qu'un autre. Mais essayer les réglages un par un ne tient qu'avec deux ou trois nombres à régler : un modèle qui lit une image en a au moins un par pixel.",
        open: "Cauchy, puis Widrow et Hoff, font baisser une mesure pas après pas, et butent sur la même question : la taille du pas. Une autre reste entière : quand la mesure a plusieurs creux, la descente s'arrête dans celui où elle tombe, qui n'est pas forcément le plus bas.\n\n**L'étape suivante, l'Idée, montre ce qu'est un gradient et comment il indique dans quel sens déplacer chaque réglage.**",
      },
      params: {},
    },
    en: {
      title: 'Gradient descent',
      ideas: [
        '**The {{terme:gradient}} of a setting says in which direction, and by how much, the loss changes when this setting goes up a little.**\n\nNegative, raising the setting lowers the loss; positive, it is lowering it that lowers the loss. It is computed from the {{rouge:errors}}, without trying other settings.',
        '**{{terme:Gradient descent}} moves each setting by a small step in the direction opposite to its gradient, then starts again.**\n\nAfter each step, the errors have changed, so the gradients have too: they are computed again. The solve of a camera track is a search of this kind: repeated corrections of the camera, as long as the reprojection error goes down.',
        '**The {{terme:learning rate}} sets the size of the step.**\n\nToo small, the descent takes thousands of steps; too large, each step jumps over the hollow and the loss goes up. It is chosen by trying.',
      ],
      formulaSection: {
        expr: '{{orange:gradient}} of {{or:w}} = mean of the −2 × {{rouge:error}} × {{ciel:x}}\n\n{{orange:gradient}} of {{or:b}} = mean of the −2 × {{rouge:error}}\n\n{{or:w}} ← {{or:w}} − learning rate × {{orange:gradient}} of {{or:w}}',
        read: 'The gradient is computed from what the model has just produced, example by example, then summed up by a mean. The third line is the step: it holds for each setting, the bias included.',
        terms: [
          { sym: 'error', name: 'label − output', text: 'By how much the output misses the label. The larger the error of an example, the more this example weighs in the gradient.' },
          { sym: 'x', name: 'input', text: 'What the weight multiplies. A weight whose input is 0 for an example changes nothing in the output of this example, so this example does not count in its gradient.' },
          { sym: '−2', name: 'comes from the square of the loss', text: 'In mathematics, the gradient is the derivative of the loss with respect to the setting. The derivative of a square brings out the 2; the minus sign comes from the error, where the output is subtracted.' },
          { sym: 'gradient', name: 'the slope of the loss', text: 'One number per setting. Its sign gives the direction that raises the loss, its value says whether the slope is steep.' },
          { sym: 'learning rate', name: 'the size of the step', text: 'A number chosen before training, the same for all the settings. The model does not learn it.' },
          { sym: '←', name: 'becomes', text: 'The new value of the setting replaces the old one.' },
        ],
      },
      cases: [
        { title: 'One step, by hand', text: 'The one-{{ciel:feature}} model of lesson 7. The {{orange:gradient}} is first measured by trying another weight, then computed without trying anything. Then, a single step.', worked: 'byhand' },
        { title: 'The size of the step', text: 'The same descent, from a {{or:weight}} and a {{or:bias}} at 0, with four learning rates. Choose one and watch what the {{rouge:loss}} becomes.', worked: 'descent' },
        { title: '64 weights and a bias', text: 'The model now receives the pixels themselves, with one {{or:weight}} per pixel. No grid can try all these settings; the descent, though, does not change.', worked: 'pixels' },
      ],
      code: '`gradient` computes the two {{orange:gradients}} of the one-feature model. Part 4 compares the slope measured by trying with the computed gradient; part 5 takes one step.\n\n`descend` repeats this step. Part 7 tries it with four learning rates. Part 8 runs the same computation for 64 {{or:weights}} and a {{or:bias}}: the eight images become an `inputs` array, and `errors @ inputs` computes the 64 gradients at once.',
      demo: { title: 'Your turn: going down step by step', text: 'Choose a learning rate, then move by one step or by ten. The line of the model moves, the {{rouge:loss}} and the two {{orange:gradients}} are shown after each step. Look for the largest learning rate for which the loss still goes down.' },
      history: {
        problem: 'The loss says whether one setting is better than another. But trying the settings one by one only works with two or three numbers to set: a model that reads an image has at least one per pixel.',
        open: 'Cauchy, then Widrow and Hoff, lower a measure step after step, and run into the same question: the size of the step. Another one remains open: when the measure has several hollows, the descent stops in the one it falls into, which is not necessarily the lowest.\n\n**The next step, the Idea, shows what a gradient is and how it says in which direction to move each setting.**',
      },
      params: {},
    },
  },
};
