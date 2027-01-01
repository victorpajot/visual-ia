/**
 * Leçon 7 : mesurer l'erreur. La sortie du modèle devient un nombre, son écart avec le label une erreur, et
 * la loss résume les erreurs de tous les exemples en un seul nombre. Un modèle à une feature (la clarté des
 * quatre coins), un poids et un biais, pour que tout se dessine sur un graphique.
 */
import source from '../../../python/lecons/07_loss.py?raw';
import { BEST, BY_HAND, CORNERS, decide, errorOf, EXAMPLES, HALF, lossOf, outputOf, rightOf, SWEEP, type Example, type Linear } from '../../engine/loss';
import type { Env, Line, Picture } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

/** Un nombre écrit avec la virgule du lecteur, sans zéros inutiles. */
const dec = (t: T, n: number, digits = 4) => {
  const text = String(Number(n.toFixed(digits))).replace('-', '−');
  return t(text.replace('.', ','), text);
};
const nameOfLabel = (label: number) => (label ? 'Crate' : 'Ball');
const CHANGES: Record<string, [string, string]> = { plain: ['', ''], right: [' décalée à droite', ' shifted right'], down: [' décalée en bas', ' shifted down'], dark: [' assombrie', ' darkened'] };
const nameOf = (t: T, e: Example) => `${nameOfLabel(e.label)}${t(...(CHANGES[e.picture.change] ?? ['', '']))}`;
const altOf = (t: T, e: Example) => `${e.label ? t('Un carré clair', 'A light square') : t('Un disque clair', 'A light disc')}${t(...(CHANGES[e.picture.change] ?? ['', '']))}`;
const SWEEP_LOSS = SWEEP.map((model) => lossOf(model));
const SWEEP_RIGHT = SWEEP.map((model) => rightOf(model));
const LOWEST = SWEEP_LOSS.indexOf(Math.min(...SWEEP_LOSS));
const modelAt = (ui: Env['ui']): Linear => SWEEP.find((m) => Math.abs(m.weight - Number(ui.lossWeight)) < 1e-6) ?? SWEEP[0];

export const lesson: LessonModule = {
  id: 'loss',
  order: 7,
  params: [],
  controls: { lossWeight: 1 },

  ideaFigures: ['count', 'error', 'fit', 'losscurve'],
  formulaFigure: 'mean',
  figures: {
    count: ({ t }) => [
      {
        kind: 'rows',
        title: t('Devant une image de Crate, deux réponses fausses', 'In front of an image of Crate, two wrong answers'),
        rows: [
          { left: t('une réponse presque juste', 'an answer that is almost right'), right: t('comptée : une erreur', 'counted: one error'), tone: 'rouge', tag: '✗' },
          { left: t('une réponse très loin du compte', 'an answer that is far off'), right: t('comptée : une erreur', 'counted: one error'), tone: 'rouge', tag: '✗' },
        ],
      },
      {
        kind: 'rows',
        title: t('Après un petit changement de poids', 'After a small change of weight'),
        rows: [{ left: t('le nombre d’erreurs', 'the number of errors'), right: t('le même qu’avant', 'the same as before'), on: true }],
      },
    ],
    error: ({ t }) => {
      const example = EXAMPLES[7];
      const model: Linear = { weight: 1.5, bias: 0 };
      return [
        {
          kind: 'flow',
          vertical: true,
          steps: [
            { label: t('un exemple', 'an example'), sub: nameOf(t, example), tone: 'ciel', arrow: t('le modèle calcule', 'the model computes') },
            { label: `${t('sortie', 'output')} ${dec(t, outputOf(model, example.feature))}`, sub: t('un nombre, plus seulement 0 ou 1', 'a number, no longer just 0 or 1'), tone: 'vert', arrow: `${t('comparée au label', 'compared with the label')} ${example.label}` },
            { label: `${t('erreur', 'error')} ${dec(t, errorOf(model, example))}`, sub: t('label − sortie', 'label − output'), tone: 'rouge' },
          ],
        },
      ];
    },
    fit: ({ t }) => [{ kind: 'drawing', name: 'fit', alt: t('Un graphique : la clarté des coins vers la droite, la sortie vers le haut. Les exemples de Ball sont posés à la hauteur du label 0, ceux de Crate à la hauteur du label 1. Le modèle est une droite ; un segment rouge relie chaque exemple à la droite : son erreur.', 'A graph: the brightness of the corners to the right, the output upwards. The examples of Ball sit at the height of label 0, those of Crate at the height of label 1. The model is a straight line; a red segment links each example to the line: its error.') }],
    losscurve: ({ t }) => [{ kind: 'drawing', name: 'losscurve', alt: t('La loss pour onze poids, de 1 à 2 : elle descend jusqu’au poids 1,5 puis remonte. Sous chaque poids, le nombre d’erreurs de classement : 3, 3, 1, puis 0 sur sept poids de suite, puis 2.', 'The loss for eleven weights, from 1 to 2: it goes down until weight 1.5 then goes up again. Under each weight, the number of classification errors: 3, 3, 1, then 0 for seven weights in a row, then 2.') }],
    mean: ({ t }) => {
      const model = BY_HAND;
      return [
        {
          kind: 'rows',
          title: t('Avec un poids de 1 et un biais de 0', 'With a weight of 1 and a bias of 0'),
          rows: [
            ...EXAMPLES.slice(0, 4).map((e) => ({ left: nameOf(t, e), right: `{{rouge:${dec(t, errorOf(model, e))}}}² = ${dec(t, errorOf(model, e) ** 2)}` })),
            { left: t('… et les quatre autres', '… and the four others') },
            { left: t('moyenne des huit carrés', 'mean of the eight squares'), right: `{{rouge:loss ${dec(t, lossOf(model))}}}`, on: true },
          ],
        },
      ];
    },
    legendre: ({ t }) => [{ kind: 'drawing', name: 'orbit', alt: t('Sept observations, des points, et une courbe qui passe au plus près. Un segment rouge relie chaque observation à la courbe : son écart. La courbe retenue est celle qui rend la somme des carrés de ces écarts la plus petite possible.', 'Seven observations, as dots, and a curve that passes as close as possible. A red segment links each observation to the curve: its gap. The curve chosen is the one that makes the sum of the squares of these gaps as small as possible.') }],
    samuel: ({ t }) => [
      {
        kind: 'rows',
        title: t('Ce que la fonction de score du programme compte dans une position', 'What the scoring function of the program counts in a position'),
        rows: [{ left: t('le nombre de pions', 'the number of pieces') }, { left: t('le nombre de dames', 'the number of kings') }, { left: t('les pions proches de la promotion', 'the pieces close to being kinged') }],
      },
      {
        kind: 'flow',
        steps: [
          { label: t('une position', 'a position'), tone: 'ciel', arrow: t('fonction de score', 'scoring function') },
          { label: t('un nombre', 'a number'), sub: t('les chances de gagner', 'the chances of winning'), tone: 'vert' },
        ],
      },
    ],
    adaline: ({ t }) => [
      {
        kind: 'rows',
        title: t('Ce que la correction compare au label', 'What the correction compares with the label'),
        rows: [
          { left: t('perceptron, 1958', 'perceptron, 1958'), right: t('la sortie après le seuil : 0 ou 1', 'the output after the threshold: 0 or 1') },
          { left: 'ADALINE, 1960', right: t('la somme pondérée, avant le seuil : un nombre', 'the weighted sum, before the threshold: a number'), on: true },
        ],
      },
      {
        kind: 'rows',
        title: t('Ce que la règle d’ADALINE rend le plus petit possible', 'What the rule of ADALINE makes as small as possible'),
        rows: [{ left: t('le carré de l’erreur', 'the square of the error'), tone: 'rouge', tag: 'LMS' }],
      },
    ],
  },

  worked: {
    byhand: ({ t }) => {
      const model = BY_HAND;
      const marked = (e: Example): Picture => ({ image: e.picture.image, alt: altOf(t, e), caption: `{{rose:${nameOfLabel(e.label)}}} · {{ciel:${dec(t, e.feature)}}}`, mark: CORNERS });
      const squares = EXAMPLES.map((e) => errorOf(model, e) ** 2);
      const lines: Line[] = [
        {
          name: t('Une feature, écrite à la main', 'One feature, written by hand'),
          value: t('{{ciel:clarté des coins}} = moyenne des 4 pixels entourés ÷ 10', '{{ciel:brightness of the corners}} = mean of the 4 circled pixels ÷ 10'),
          note: t('Les huit exemples de la leçon 4 : le label vaut 1 pour Crate, 0 pour Ball. Les coins du carré sont clairs dans Crate, sombres dans Ball. Sous chaque image : son label, puis sa feature.', 'The eight examples of lesson 4: the label is 1 for Crate, 0 for Ball. The corners of the square are light in Crate, dark in Ball. Under each image: its label, then its feature.'),
          blocks: [{ kind: 'pictures', even: true, items: EXAMPLES.map(marked) }],
        },
        {
          name: t('Le modèle', 'The model'),
          value: t('{{vert:sortie}} = {{or:poids}} × {{ciel:feature}} + {{or:biais}}', '{{vert:output}} = {{or:weight}} × {{ciel:feature}} + {{or:bias}}'),
          note: t(`Ici, un {{or:poids}} de ${dec(t, model.weight)} et un {{or:biais}} de ${dec(t, model.bias)} : la sortie est la feature elle-même.`, `Here, a {{or:weight}} of ${dec(t, model.weight)} and a {{or:bias}} of ${dec(t, model.bias)}: the output is the feature itself.`),
          blocks: [],
        },
        {
          name: t('L’erreur de chaque exemple, puis son carré', 'The error of each example, then its square'),
          value: t('{{rouge:erreur}} = {{rose:label}} − {{vert:sortie}}', '{{rouge:error}} = {{rose:label}} − {{vert:output}}'),
          note: t('Une erreur négative veut dire que la sortie dépasse le label. Le carré retire le signe.', 'A negative error means that the output is above the label. The square removes the sign.'),
          blocks: [
            {
              kind: 'rows',
              rows: EXAMPLES.map((e) => ({
                left: `${nameOf(t, e)} : {{rose:${e.label}}} − {{vert:${dec(t, outputOf(model, e.feature))}}}`,
                right: `{{rouge:${dec(t, errorOf(model, e))}}} → ${t('carré', 'square')} ${dec(t, errorOf(model, e) ** 2)}`,
              })),
            },
          ],
        },
        {
          name: t('La loss', 'The loss'),
          value: `{{rouge:${dec(t, lossOf(model))}}}`,
          note: t(`La somme des huit carrés vaut ${dec(t, squares.reduce((a, b) => a + b, 0))}. Divisée par 8, elle donne la moyenne : c’est la loss de ce réglage.`, `The sum of the eight squares is ${dec(t, squares.reduce((a, b) => a + b, 0))}. Divided by 8, it gives the mean: this is the loss of this setting.`),
          blocks: [{ kind: 'drawing', name: 'fit', alt: t('Les huit exemples, la droite du modèle, et en rouge l’erreur de chaque exemple.', 'The eight examples, the line of the model, and in red the error of each example.') }],
        },
        {
          name: t('Le classement, pour comparer', 'The classification, to compare'),
          value: t(`${rightOf(model)} exemples justes sur 8`, `${rightOf(model)} examples right out of 8`),
          note: t(`Pour classer, le modèle répond Crate quand sa sortie atteint ${dec(t, HALF)}, à mi-chemin entre les deux labels.`, `To classify, the model answers Crate when its output reaches ${dec(t, HALF)}, halfway between the two labels.`),
          blocks: [
            {
              kind: 'rows',
              rows: EXAMPLES.map((e) => {
                const out = decide(outputOf(model, e.feature));
                return { left: `${nameOf(t, e)} : ${t('sortie', 'output')} {{vert:${dec(t, outputOf(model, e.feature))}}}`, right: nameOfLabel(out), tag: out === e.label ? t('✓ juste', '✓ right') : t('✗ faux', '✗ wrong'), tone: out === e.label ? ('vert' as const) : ('rouge' as const) };
              }),
            },
          ],
        },
      ];
      return lines;
    },

    sweep: ({ t, ui }) => {
      const model = modelAt(ui);
      const k = SWEEP.indexOf(model);
      const flat = SWEEP_RIGHT.filter((n) => n === EXAMPLES.length).length;
      const lines: Line[] = [
        {
          name: t('Le poids', 'The weight'),
          value: `{{or:${dec(t, model.weight)}}}${t(', biais 0', ', bias 0')}`,
          blocks: [
            { kind: 'stepper', id: 'lossWeight', label: t('Poids', 'Weight'), min: SWEEP[0].weight, max: SWEEP[SWEEP.length - 1].weight, step: 0.1, tone: 'or' },
            { kind: 'drawing', name: 'fitsweep', alt: t(`Les huit exemples et la droite du modèle pour un poids de ${dec(t, model.weight)} : plus le poids est grand, plus la droite est pentue.`, `The eight examples and the line of the model for a weight of ${dec(t, model.weight)}: the larger the weight, the steeper the line.`) },
          ],
        },
        {
          name: t('Avec ce poids', 'With this weight'),
          value: t(`classement ${SWEEP_RIGHT[k]} / 8, {{rouge:loss ${dec(t, SWEEP_LOSS[k])}}}`, `classification ${SWEEP_RIGHT[k]} / 8, {{rouge:loss ${dec(t, SWEEP_LOSS[k])}}}`),
          blocks: [],
        },
        {
          name: t('Tous les poids, de 1 à 2', 'Every weight, from 1 to 2'),
          value: t('le classement stagne, la loss bouge', 'the classification stalls, the loss moves'),
          note: t(
            `Sur ${flat} poids de suite, le classement reste à 8 sur 8 : il ne dit pas lequel choisir. La loss, elle, descend jusqu’au poids ${dec(t, SWEEP[LOWEST].weight)}, puis remonte : au-delà, les sorties qui dépassent déjà leur label s’en éloignent plus que les autres ne s’en approchent.`,
            `For ${flat} weights in a row, the classification stays at 8 out of 8: it does not say which one to choose. The loss, though, goes down until weight ${dec(t, SWEEP[LOWEST].weight)}, then goes up again: beyond it, the outputs that are already above their label move away from it more than the others get closer.`,
          ),
          blocks: [
            {
              kind: 'rows',
              rows: SWEEP.map((m, j) => ({
                left: `${t('poids', 'weight')} {{or:${dec(t, m.weight)}}} : ${SWEEP_RIGHT[j]} / 8`,
                right: `{{rouge:loss ${dec(t, SWEEP_LOSS[j])}}}`,
                ...(j === LOWEST ? { tag: t('la plus basse', 'the lowest'), tone: 'vert' as const } : {}),
                ...(j === k ? { on: true } : {}),
              })),
            },
          ],
        },
        {
          name: t('Ce que la loss ne dit pas', 'What the loss does not say'),
          value: t('elle ne tombe pas à 0', 'it does not drop to 0'),
          note: t('Une droite ne peut pas passer à la fois par tous les labels 0 et tous les labels 1 : il reste toujours des écarts. La loss la plus basse désigne le réglage le plus proche des labels, pas un réglage parfait.', 'A straight line cannot pass through every label 0 and every label 1 at once: some gaps always remain. The lowest loss points to the setting closest to the labels, not to a perfect setting.'),
          blocks: [],
        },
      ];
      return lines;
    },
  },

  history: [
    {
      date: '1805',
      source: { label: 'Wikipedia, Least squares, History', url: 'https://en.wikipedia.org/wiki/Least_squares#History' },
      figure: 'legendre',
      texts: {
        fr: { title: 'Les moindres carrés', text: "En 1801, l'astronome Giuseppe Piazzi découvre Cérès, la suit quarante jours, puis la perd dans l'éclat du Soleil. [Carl Friedrich Gauss](https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss), 24 ans, calcule où la retrouver à partir de ces quelques observations. La méthode qu'il emploie, Adrien-Marie Legendre est le premier à la publier, en 1805 : parmi les courbes possibles, retenir celle qui rend la plus petite la somme des carrés des écarts aux observations." },
        en: { title: 'Least squares', text: 'In 1801, the astronomer Giuseppe Piazzi discovers Ceres, tracks it for forty days, then loses it in the glare of the Sun. [Carl Friedrich Gauss](https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss), aged 24, computes where to find it again from these few observations. The method he uses is first published by Adrien-Marie Legendre, in 1805: among the possible curves, keep the one that makes the sum of the squares of the gaps to the observations the smallest.' },
      },
    },
    {
      date: '1959',
      source: { label: 'Wikipedia, Arthur Samuel', url: 'https://en.wikipedia.org/wiki/Arthur_Samuel_(computer_scientist)' },
      figure: 'samuel',
      texts: {
        fr: { title: 'Un programme de dames, et le mot machine learning', text: "Chez IBM, [Arthur Samuel](https://en.wikipedia.org/wiki/Arthur_Samuel_%28computer_scientist%29) écrit un programme qui joue aux dames. Pour choisir un coup, le programme note chaque position par une fonction de score, qui estime les chances de gagner de chaque camp. Il progresse en jouant des milliers de parties contre lui-même. Dans son article de 1959, Samuel donne un nom à ce domaine : le machine learning." },
        en: { title: 'A checkers program, and the words machine learning', text: 'At IBM, [Arthur Samuel](https://en.wikipedia.org/wiki/Arthur_Samuel_%28computer_scientist%29) writes a program that plays checkers. To choose a move, the program rates each position with a scoring function, which estimates the chances of winning of each side. It improves by playing thousands of games against itself. In his 1959 paper, Samuel gives this field a name: machine learning.' },
      },
    },
    {
      date: '1960',
      source: { label: 'Wikipedia, ADALINE', url: 'https://en.wikipedia.org/wiki/ADALINE' },
      figure: 'adaline',
      texts: {
        fr: { title: 'ADALINE : mesurer l’erreur avant le seuil', text: "À Stanford, Bernard Widrow et son doctorant Marcian Hoff mettent au point ADALINE. Comme le perceptron, c'est un seul neurone ; mais sa correction compare au label la somme pondérée elle-même, avant le seuil. L'erreur n'est plus juste ou fausse, c'est un nombre, et leur règle d'apprentissage, dite LMS (least mean squares), règle les poids pour rendre son carré le plus petit possible." },
        en: { title: 'ADALINE: measuring the error before the threshold', text: 'At Stanford, Bernard Widrow and his doctoral student Marcian Hoff develop ADALINE. Like the perceptron, it is a single neuron; but its correction compares the weighted sum itself, before the threshold, with the label. The error is no longer right or wrong, it is a number, and their learning rule, called LMS (least mean squares), sets the weights to make its square as small as possible.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/07_loss.py' },
  results: () => ({
    features: EXAMPLES.map((e) => e.feature),
    'by hand': { outputs: EXAMPLES.map((e) => outputOf(BY_HAND, e.feature)), errors: EXAMPLES.map((e) => errorOf(BY_HAND, e)), loss: lossOf(BY_HAND), right: rightOf(BY_HAND) },
    sweep: { right: SWEEP_RIGHT, loss: SWEEP_LOSS },
    best: { loss: BEST.loss, weight: BEST.weight, bias: BEST.bias, right: rightOf(BEST) },
  }),
  lexicon: ['loss', 'mse', 'bias', 'error', 'machine-learning', 'feature', 'label', 'output'],

  texts: {
    fr: {
      title: "Mesurer l'erreur",
      ideas: [
        "**Le perceptron sait seulement si une réponse est juste ou fausse.**\n\nUne réponse presque juste et une réponse très loin du compte valent chacune une erreur. Et un petit changement de poids laisse souvent le nombre d'erreurs inchangé : rien n'indique dans quel sens corriger.",
        "**La sortie du modèle devient un nombre, et son écart avec le {{rose:label}} est l'{{rouge:erreur}} de l'exemple.**\n\nLe seuil quitte le calcul : la sortie est la somme pondérée, plus un {{terme:biais}} réglable comme un poids.",
        "**La {{terme:loss}} résume les erreurs de tous les exemples en un seul nombre : ici, la moyenne de leurs carrés.**\n\nLe carré retire le signe et fait compter les grands écarts plus que les petits. C'est le calcul qui compare un rendu à sa référence : la moyenne des écarts au carré, pixel par pixel.",
        "**Entraîner un modèle, c'est chercher les poids qui donnent la loss la plus basse.**\n\nLa loss change au moindre changement d'un poids, même quand le nombre d'erreurs ne bouge pas : elle dit si l'on s'approche ou si l'on s'éloigne.",
      ],
      formulaSection: {
        expr: '{{vert:sortie}} = {{or:w}} × {{ciel:x}} + {{or:b}}\n\n{{rouge:erreur}} = {{rose:label}} − {{vert:sortie}}\n\n{{rouge:loss}} = moyenne des {{rouge:erreur}}²',
        read: "La loss se calcule sur tous les exemples à la fois : une erreur par exemple, chacune mise au carré, puis la moyenne des carrés. Cette loss porte un nom : la {{terme:MSE}}.",
        terms: [
          { sym: 'x', name: 'entrée', text: "Ici, une seule feature par image. Avec plusieurs entrées, chacune est multipliée par son poids et les produits s'additionnent, comme dans les leçons précédentes." },
          { sym: 'w', name: 'poids', text: "Le nombre qui multiplie l'entrée." },
          { sym: 'b', name: 'biais', text: "Un nombre ajouté à la somme. Il tient le rôle du seuil des leçons précédentes : il décale la sortie, et il se règle comme un poids." },
          { sym: 'sortie', name: 'la réponse du modèle', text: "Un nombre quelconque, plus seulement 0 ou 1." },
          { sym: 'erreur', name: 'label − sortie', text: "De combien la sortie manque le label, et dans quel sens." },
          { sym: 'loss', name: 'la mesure à réduire', text: "Un seul nombre pour tous les exemples. Plus il est bas, plus les sorties sont proches des labels." },
        ],
      },
      cases: [
        { title: 'Calculer la loss à la main', text: "Huit exemples, une seule {{ciel:feature}} par image, un {{or:poids}} et un {{or:biais}} fixés. La loss se calcule en trois temps : l'erreur de chaque exemple, son carré, puis la moyenne.", worked: 'byhand' },
        { title: 'Le classement stagne, la loss bouge', text: "Le {{or:biais}} reste à 0 et le {{or:poids}} change d'un dixième à la fois. Compare ce que disent le nombre d'exemples bien classés et la {{rouge:loss}}.", worked: 'sweep' },
      ],
      code: "`corners` est la feature écrite à la main, `output` le modèle, `loss` la moyenne des carrés des {{rouge:erreurs}}. `right` compte les exemples bien classés, pour comparer.\n\nLa partie 7 fait varier le {{or:poids}} de 1 à 2. La partie 8 essaie tous les réglages d'une grille, un par un, et garde celui dont la loss est la plus basse : 651 calculs pour deux nombres à régler.",
      demo: { title: 'À toi : chercher la loss la plus basse', text: "Règle le {{or:poids}} et le {{or:biais}} : la droite bouge, les {{rouge:erreurs}} en rouge s'allongent ou raccourcissent, et la {{rouge:loss}} suit. Cherche le réglage qui la rend la plus basse." },
      history: {
        problem: "Le perceptron ne sait d'une réponse que si elle est juste ou fausse, et son entraînement ne finit que si une frontière droite sépare les exemples. Pour régler un modèle autrement, il faut d'abord mesurer de combien il se trompe.",
        open: "Les moindres carrés et ADALINE mesurent l'écart par un nombre et cherchent le réglage qui le rend le plus petit. Reste à trouver ce réglage sans essayer toutes les valeurs, quand les poids se comptent par dizaines ou par milliers.\n\n**L'étape suivante, l'Idée, montre comment résumer toutes les erreurs d'un modèle en un seul nombre : la loss.**",
      },
      params: {},
    },
    en: {
      title: 'Measuring the error',
      ideas: [
        '**The perceptron knows only whether an answer is right or wrong.**\n\nAn answer that is almost right and an answer that is far off are each worth one error. And a small change of weight often leaves the number of errors unchanged: nothing says which way to correct.',
        '**The output of the model becomes a number, and its gap with the {{rose:label}} is the {{rouge:error}} of the example.**\n\nThe threshold leaves the computation: the output is the weighted sum, plus a {{terme:bias}} that is set like a weight.',
        '**The {{terme:loss}} sums up the errors of all the examples in a single number: here, the mean of their squares.**\n\nThe square removes the sign and makes large gaps count more than small ones. It is the computation that compares a render with its reference: the mean of the squared gaps, pixel by pixel.',
        '**Training a model means looking for the weights that give the lowest loss.**\n\nThe loss changes with the slightest change of a weight, even when the number of errors does not move: it says whether one is getting closer or further away.',
      ],
      formulaSection: {
        expr: '{{vert:output}} = {{or:w}} × {{ciel:x}} + {{or:b}}\n\n{{rouge:error}} = {{rose:label}} − {{vert:output}}\n\n{{rouge:loss}} = mean of the {{rouge:error}}²',
        read: 'The loss is computed on all the examples at once: one error per example, each one squared, then the mean of the squares. This loss has a name: the {{terme:MSE}}.',
        terms: [
          { sym: 'x', name: 'input', text: 'Here, a single feature per image. With several inputs, each one is multiplied by its weight and the products are added up, as in the previous lessons.' },
          { sym: 'w', name: 'weight', text: 'The number that multiplies the input.' },
          { sym: 'b', name: 'bias', text: 'A number added to the sum. It plays the part of the threshold of the previous lessons: it shifts the output, and it is set like a weight.' },
          { sym: 'output', name: 'the answer of the model', text: 'Any number, no longer just 0 or 1.' },
          { sym: 'error', name: 'label − output', text: 'By how much the output misses the label, and in which direction.' },
          { sym: 'loss', name: 'the measure to reduce', text: 'A single number for all the examples. The lower it is, the closer the outputs are to the labels.' },
        ],
      },
      cases: [
        { title: 'Computing the loss by hand', text: 'Eight examples, a single {{ciel:feature}} per image, a fixed {{or:weight}} and {{or:bias}}. The loss is computed in three steps: the error of each example, its square, then the mean.', worked: 'byhand' },
        { title: 'The classification stalls, the loss moves', text: 'The {{or:bias}} stays at 0 and the {{or:weight}} changes by one tenth at a time. Compare what the number of well-classified examples and the {{rouge:loss}} say.', worked: 'sweep' },
      ],
      code: '`corners` is the feature written by hand, `output` the model, `loss` the mean of the squared {{rouge:errors}}. `right` counts the well-classified examples, to compare.\n\nPart 7 moves the {{or:weight}} from 1 to 2. Part 8 tries every setting of a grid, one by one, and keeps the one whose loss is the lowest: 651 computations for two numbers to set.',
      demo: { title: 'Your turn: look for the lowest loss', text: 'Set the {{or:weight}} and the {{or:bias}}: the line moves, the {{rouge:errors}} in red get longer or shorter, and the {{rouge:loss}} follows. Look for the setting that makes it the lowest.' },
      history: {
        problem: 'The perceptron knows of an answer only whether it is right or wrong, and its training ends only if a straight boundary separates the examples. To set a model differently, one first has to measure by how much it is wrong.',
        open: 'Least squares and ADALINE measure the gap with a number and look for the setting that makes it the smallest. What remains is to find this setting without trying every value, when the weights are counted in dozens or in thousands.\n\n**The next step, the Idea, shows how to sum up all the errors of a model in a single number: the loss.**',
      },
      params: {},
    },
  },
};
