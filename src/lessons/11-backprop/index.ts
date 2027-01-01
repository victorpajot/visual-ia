/**
 * Leçon 11 : la rétropropagation. Une passe avant, puis une passe arrière qui remonte de l'erreur au gradient de
 * chaque réglage, maillon par maillon. À la main sur le plus petit réseau, puis sur le OU exclusif, appris
 * cette fois depuis un tirage au hasard.
 */
import source from '../../../python/lecons/11_backprop.py?raw';
import { CUT_BACK, CUT_PASS, CUT_X, flat, HAND, HAND_AFTER, HAND_BACK, HAND_PASS, HAND_RATE, LABEL, lossOf, MEASURED, PASSES, SAMPLES, TRY, X, XOR_COMPUTED, XOR_GAP, XOR_MARKS, XOR_MEASURED, XOR_PATH, XOR_RATE, XOR_START, XOR_STEPS, XOR_TRAINED, forwardChain } from '../../engine/backprop';
import { forward, STEPS as HIDDEN_STEPS } from '../../engine/hidden';
import type { Env, Line } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

/** Un nombre écrit avec la virgule du lecteur, sans zéros inutiles. */
const dec = (t: T, n: number, digits = 4) => {
  const text = String(Number(n.toFixed(digits))).replace('-', '−');
  return t(text.replace('.', ','), text);
};
/** Un nombre entre parenthèses s'il est négatif, pour une multiplication lisible. */
const par = (t: T, n: number, digits = 4) => (n < 0 ? `(${dec(t, n, digits)})` : dec(t, n, digits));
const pairOf = (t: T, pair: number[]) => `${pair[0]} ${t('et', 'and')} ${pair[1]}`;
/** Le nom de chacun des neuf réglages du réseau du OU exclusif, dans l'ordre de `flat`. */
const settingNames = (t: T) => [
  t('caché 1, entrée 1', 'hidden 1, input 1'),
  t('caché 1, entrée 2', 'hidden 1, input 2'),
  t('caché 2, entrée 1', 'hidden 2, input 1'),
  t('caché 2, entrée 2', 'hidden 2, input 2'),
  t('caché 1, biais', 'hidden 1, bias'),
  t('caché 2, biais', 'hidden 2, bias'),
  t('sortie, caché 1', 'output, hidden 1'),
  t('sortie, caché 2', 'output, hidden 2'),
  t('sortie, biais', 'output, bias'),
];
/** Un grand nombre entier, avec le séparateur de milliers du lecteur. */
const big = (t: T, n: number) => t(String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f'), String(n).replace(/\B(?=(\d{3})+$)/g, ','));
/** Une loss, ou « moins de 0,0001 » quand elle ne se lit plus à quatre décimales. */
const lossText = (t: T, n: number) => (n < 0.0001 ? t('moins de 0,0001', 'under 0.0001') : dec(t, n));
const error = LABEL - HAND_PASS.output;

export const lesson: LessonModule = {
  id: 'backprop',
  order: 11,
  params: [],

  ideaFigures: ['passes', 'links', 'who', 'cost'],
  formulaFigure: 'byline',
  figures: {
    passes: ({ t }) => [{ kind: 'drawing', name: 'chain', alt: t(`Le plus petit réseau, en quatre cases. Passe avant, de gauche à droite : l’entrée ${dec(t, X)}, multipliée par le poids ${dec(t, HAND.w)}, donne au neurone caché une somme de ${dec(t, HAND_PASS.sum)} que ReLU laisse passer ; multipliée par ${dec(t, HAND.v)} et augmentée de ${dec(t, HAND.c)}, elle donne la sortie ${dec(t, HAND_PASS.output)} ; la loss vaut ${dec(t, HAND_PASS.loss)}. Passe arrière, de droite à gauche : le signal d’erreur δ vaut ${dec(t, HAND_BACK.deltaOutput)} à la sortie, ${dec(t, HAND_BACK.deltaHidden)} au neurone caché ; le gradient du poids v vaut ${dec(t, HAND_BACK.gradients.v)}, celui du poids w vaut ${dec(t, HAND_BACK.gradients.w)}.`, `The smallest network, in four boxes. Forward pass, from left to right: the input ${dec(t, X)}, multiplied by the weight ${dec(t, HAND.w)}, gives the hidden neuron a sum of ${dec(t, HAND_PASS.sum)} that ReLU lets through; multiplied by ${dec(t, HAND.v)} and raised by ${dec(t, HAND.c)}, it gives the output ${dec(t, HAND_PASS.output)}; the loss is ${dec(t, HAND_PASS.loss)}. Backward pass, from right to left: the error signal δ is ${dec(t, HAND_BACK.deltaOutput)} at the output, ${dec(t, HAND_BACK.deltaHidden)} at the hidden neuron; the gradient of the weight v is ${dec(t, HAND_BACK.gradients.v)}, that of the weight w is ${dec(t, HAND_BACK.gradients.w)}.`) }],
    links: ({ t }) => [
      {
        kind: 'rows',
        title: t('L’effet du poids w sur la sortie, maillon par maillon', 'The effect of the weight w on the output, link by link'),
        rows: [
          { left: t('de w à la somme', 'from w to the sum'), right: t(`× {{ciel:${dec(t, X)}}}, l’entrée`, `× {{ciel:${dec(t, X)}}}, the input`) },
          { left: t('de la somme à h', 'from the sum to h'), right: t('× 1, ReLU laisse passer', '× 1, ReLU lets through') },
          { left: t('de h à la sortie', 'from h to the output'), right: t(`× {{or:${dec(t, HAND.v)}}}, le poids v`, `× {{or:${dec(t, HAND.v)}}}, the weight v`) },
          { left: t('de w à la sortie', 'from w to the output'), right: `${dec(t, X)} × 1 × ${dec(t, HAND.v)} = ${dec(t, X * HAND.v)}`, on: true },
        ],
      },
    ],
    who: ({ t }) => [
      {
        kind: 'rows',
        title: t('Le gradient d’un poids : deux nombres à multiplier', 'The gradient of a weight: two numbers to multiply'),
        rows: [
          { left: t('poids de sortie', 'output weight'), right: t('{{orange:δ de la sortie}} × {{violet:h}}', '{{orange:δ of the output}} × {{violet:h}}') },
          { left: t('poids caché', 'hidden weight'), right: t('{{orange:δ du neurone caché}} × {{ciel:x}}', '{{orange:δ of the hidden neuron}} × {{ciel:x}}') },
          { left: t('δ du neurone caché', 'δ of the hidden neuron'), right: t('{{orange:δ de la sortie}} × {{or:v}}, ou 0 si ReLU a coupé', '{{orange:δ of the output}} × {{or:v}}, or 0 if ReLU cut'), on: true },
        ],
      },
    ],
    cost: ({ t }) => [
      {
        kind: 'rows',
        title: t(`Le réseau de la leçon 10 : ${PASSES.settings} réglages, un pas de la descente`, `The network of lesson 10: ${PASSES.settings} settings, one step of the descent`),
        rows: [
          { left: t('en essayant', 'by trying'), right: t(`${PASSES.trying} passes avant`, `${PASSES.trying} forward passes`), tone: 'rouge', tag: '✗' },
          { left: t('rétropropagation', 'backpropagation'), right: t('1 passe avant, 1 passe arrière', '1 forward pass, 1 backward pass'), tone: 'vert', tag: '✓' },
        ],
      },
    ],
    byline: ({ t }) => [
      {
        kind: 'rows',
        title: t(`Le plus petit réseau : entrée ${dec(t, X)}, label ${dec(t, LABEL)}, sortie ${dec(t, HAND_PASS.output)}`, `The smallest network: input ${dec(t, X)}, label ${dec(t, LABEL)}, output ${dec(t, HAND_PASS.output)}`),
        rows: [
          { left: t('{{orange:δ}} de la sortie', '{{orange:δ}} of the output'), right: `−2 × {{rouge:${par(t, error)}}} = {{orange:${dec(t, HAND_BACK.deltaOutput)}}}` },
          { left: t('{{orange:δ}} du neurone caché', '{{orange:δ}} of the hidden neuron'), right: `{{orange:${dec(t, HAND_BACK.deltaOutput)}}} × {{or:${dec(t, HAND.v)}}} = {{orange:${dec(t, HAND_BACK.deltaHidden)}}}` },
          { left: t('gradient de v', 'gradient of v'), right: `{{orange:${dec(t, HAND_BACK.deltaOutput)}}} × {{violet:${dec(t, HAND_PASS.hidden)}}} = {{orange:${dec(t, HAND_BACK.gradients.v)}}}` },
          { left: t('gradient de w', 'gradient of w'), right: `{{orange:${dec(t, HAND_BACK.deltaHidden)}}} × {{ciel:${dec(t, X)}}} = {{orange:${dec(t, HAND_BACK.gradients.w)}}}`, on: true },
        ],
      },
    ],
    leibniz: ({ t }) => [
      {
        kind: 'rows',
        title: t('Trois grandeurs à la suite', 'Three quantities in a row'),
        rows: [
          { left: t('A fait bouger B', 'A moves B'), right: '× 2' },
          { left: t('B fait bouger C', 'B moves C'), right: '× 3' },
          { left: t('A fait bouger C', 'A moves C'), right: '2 × 3 = × 6', on: true },
        ],
      },
    ],
    linnainmaa: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('un long calcul, étape par étape', 'a long computation, stage by stage'), sub: t('chaque étape arrondit un peu son résultat', 'each stage rounds its result a little'), tone: 'ciel', arrow: t('question', 'question') },
          { label: t('que pèse chaque étape dans le résultat final ?', 'how much does each stage weigh in the final result?'), tone: 'rouge', arrow: t('méthode', 'method') },
          { label: t('remonter de la fin vers le début', 'going back from the end to the start'), sub: t('la règle de Leibniz, appliquée à chaque étape', 'the rule of Leibniz, applied at each stage'), tone: 'orange' },
        ],
      },
    ],
    werbos: ({ t }) => [
      {
        kind: 'rows',
        rows: [
          { left: '1974', right: t('la thèse : entraîner un réseau en remontant l’erreur', 'the dissertation: training a network by sending the error back') },
          { left: '1981', right: t('la première publication', 'the first publication'), on: true },
        ],
      },
    ],
    rumelhart: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('l’erreur de la sortie', 'the error of the output'), tone: 'rouge', arrow: t('remonte vers', 'goes back to') },
          { label: t('les couches cachées', 'the hidden layers'), sub: t('chaque poids reçoit son gradient', 'each weight gets its gradient'), tone: 'orange', arrow: t('qui apprennent', 'which learn') },
          { label: t('leur propre représentation', 'their own representation'), tone: 'violet' },
        ],
      },
    ],
  },

  worked: {
    byhand: ({ t }) => {
      const tried = forwardChain(X, LABEL, { ...HAND, w: HAND.w + TRY });
      const after = forwardChain(X, LABEL, HAND_AFTER);
      const g = HAND_BACK.gradients;
      const lines: Line[] = [
        {
          name: t('Le réseau', 'The network'),
          value: t(`{{ciel:entrée}} ${dec(t, X)}, {{rose:label}} ${dec(t, LABEL)}`, `{{ciel:input}} ${dec(t, X)}, {{rose:label}} ${dec(t, LABEL)}`),
          note: t(`Un neurone caché de {{or:poids}} w = ${dec(t, HAND.w)} et de {{or:biais}} b = ${dec(t, HAND.b)}, puis une sortie de poids v = ${dec(t, HAND.v)} et de biais c = ${dec(t, HAND.c)}.`, `A hidden neuron with {{or:weight}} w = ${dec(t, HAND.w)} and {{or:bias}} b = ${dec(t, HAND.b)}, then an output with weight v = ${dec(t, HAND.v)} and bias c = ${dec(t, HAND.c)}.`),
          blocks: [],
        },
        {
          name: t('La passe avant', 'The forward pass'),
          value: `{{rouge:loss ${dec(t, HAND_PASS.loss)}}}`,
          note: t('Chaque résultat est gardé : la passe arrière s’en sert.', 'Each result is kept: the backward pass uses them.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('somme', 'sum'), right: `{{or:${dec(t, HAND.w)}}} × {{ciel:${dec(t, X)}}} + {{or:${dec(t, HAND.b)}}} = ${dec(t, HAND_PASS.sum)}` },
                { left: '{{violet:h}}', right: `ReLU(${dec(t, HAND_PASS.sum)}) = {{violet:${dec(t, HAND_PASS.hidden)}}}` },
                { left: t('{{vert:sortie}}', '{{vert:output}}'), right: `{{or:${dec(t, HAND.v)}}} × {{violet:${dec(t, HAND_PASS.hidden)}}} + {{or:${dec(t, HAND.c)}}} = {{vert:${dec(t, HAND_PASS.output)}}}` },
                { left: t('{{rouge:erreur}}', '{{rouge:error}}'), right: `{{rose:${dec(t, LABEL)}}} − {{vert:${dec(t, HAND_PASS.output)}}} = {{rouge:${dec(t, error)}}}` },
                { left: '{{rouge:loss}}', right: `${par(t, error)}² = {{rouge:${dec(t, HAND_PASS.loss)}}}` },
              ],
            },
          ],
        },
        {
          name: t('Le signal de la sortie', 'The signal of the output'),
          value: `{{orange:δ = ${dec(t, HAND_BACK.deltaOutput)}}}`,
          note: t('De combien la loss change quand la sortie augmente : −2 × {{rouge:erreur}}, le calcul de la leçon 8.', 'By how much the loss changes when the output goes up: −2 × {{rouge:error}}, the computation of lesson 8.'),
          blocks: [{ kind: 'rows', rows: [{ left: t('δ de la sortie', 'δ of the output'), right: `−2 × {{rouge:${par(t, error)}}} = {{orange:${dec(t, HAND_BACK.deltaOutput)}}}` }] }],
        },
        {
          name: t('Les gradients de la sortie', 'The gradients of the output'),
          value: t(`v : {{orange:${dec(t, g.v)}}}, c : {{orange:${dec(t, g.c)}}}`, `v: {{orange:${dec(t, g.v)}}}, c: {{orange:${dec(t, g.c)}}}`),
          note: t('Le poids v multiplie {{violet:h}} : son gradient est δ × h. Le biais c s’ajoute tel quel : son gradient est δ.', 'The weight v multiplies {{violet:h}}: its gradient is δ × h. The bias c is added as it is: its gradient is δ.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('gradient de v', 'gradient of v'), right: `{{orange:${dec(t, HAND_BACK.deltaOutput)}}} × {{violet:${dec(t, HAND_PASS.hidden)}}} = {{orange:${dec(t, g.v)}}}` },
                { left: t('gradient de c', 'gradient of c'), right: `{{orange:${dec(t, g.c)}}}` },
              ],
            },
          ],
        },
        {
          name: t('Le signal du neurone caché', 'The signal of the hidden neuron'),
          value: `{{orange:δ = ${dec(t, HAND_BACK.deltaHidden)}}}`,
          note: t('La sortie dépend de h par le poids v : le signal remonte multiplié par v. ReLU a laissé passer la somme, il laisse aussi passer le signal.', 'The output depends on h through the weight v: the signal goes back multiplied by v. ReLU let the sum through, it lets the signal through as well.'),
          blocks: [{ kind: 'rows', rows: [{ left: t('δ du neurone caché', 'δ of the hidden neuron'), right: `{{orange:${dec(t, HAND_BACK.deltaOutput)}}} × {{or:${dec(t, HAND.v)}}} = {{orange:${dec(t, HAND_BACK.deltaHidden)}}}` }] }],
        },
        {
          name: t('Les gradients du neurone caché', 'The gradients of the hidden neuron'),
          value: t(`w : {{orange:${dec(t, g.w)}}}, b : {{orange:${dec(t, g.b)}}}`, `w: {{orange:${dec(t, g.w)}}}, b: {{orange:${dec(t, g.b)}}}`),
          note: t('Le même calcul qu’à la sortie, une couche plus tôt : le poids w multiplie l’{{ciel:entrée}}, son gradient est δ × x.', 'The same computation as at the output, one layer earlier: the weight w multiplies the {{ciel:input}}, its gradient is δ × x.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('gradient de w', 'gradient of w'), right: `{{orange:${dec(t, HAND_BACK.deltaHidden)}}} × {{ciel:${dec(t, X)}}} = {{orange:${dec(t, g.w)}}}` },
                { left: t('gradient de b', 'gradient of b'), right: `{{orange:${dec(t, g.b)}}}` },
              ],
            },
          ],
        },
        {
          name: t('Vérifier en essayant', 'Checking by trying'),
          value: t(`environ {{orange:${dec(t, MEASURED)}}}`, `about {{orange:${dec(t, MEASURED)}}}`),
          note: t(`Comme à la leçon 8 : w passe de ${dec(t, HAND.w)} à ${dec(t, HAND.w + TRY)}, et la loss de ${dec(t, HAND_PASS.loss)} à ${dec(t, tried.loss)}. La pente mesurée est une moyenne entre ces deux poids ; le calcul donne ${dec(t, g.w)}, la pente exacte en ${dec(t, HAND.w)}.`, `As in lesson 8: w goes from ${dec(t, HAND.w)} to ${dec(t, HAND.w + TRY)}, and the loss from ${dec(t, HAND_PASS.loss)} to ${dec(t, tried.loss)}. The measured slope is an average between these two weights; the computation gives ${dec(t, g.w)}, the exact slope at ${dec(t, HAND.w)}.`),
          blocks: [],
        },
        {
          name: t('Un pas', 'One step'),
          value: t(`learning rate ${dec(t, HAND_RATE)}`, `learning rate ${dec(t, HAND_RATE)}`),
          note: t(`Les quatre réglages reculent ensemble, chacun de learning rate × son gradient. La loss passe de ${dec(t, HAND_PASS.loss)} à ${dec(t, after.loss)}.`, `The four settings move back together, each by learning rate × its gradient. The loss goes from ${dec(t, HAND_PASS.loss)} to ${dec(t, after.loss)}.`),
          blocks: [
            {
              kind: 'rows',
              rows: (['w', 'b', 'v', 'c'] as const).map((k) => ({ left: k, right: `{{or:${dec(t, HAND[k])}}} − ${dec(t, HAND_RATE)} × {{orange:${dec(t, g[k])}}} = {{or:${dec(t, HAND_AFTER[k])}}}` })),
            },
          ],
        },
      ];
      return lines;
    },

    cut: ({ t }) => {
      const g = CUT_BACK.gradients;
      const cutError = LABEL - CUT_PASS.output;
      const lines: Line[] = [
        {
          name: t('La passe avant', 'The forward pass'),
          value: t(`{{ciel:entrée}} ${dec(t, CUT_X)} : somme ${dec(t, CUT_PASS.sum)}, {{violet:h}} = ${dec(t, CUT_PASS.hidden)}`, `{{ciel:input}} ${dec(t, CUT_X)}: sum ${dec(t, CUT_PASS.sum)}, {{violet:h}} = ${dec(t, CUT_PASS.hidden)}`),
          note: t(`Le même réseau, avec une entrée négative. La somme du neurone caché est négative : ReLU envoie 0. La sortie se réduit à son biais, ${dec(t, CUT_PASS.output)}.`, `The same network, with a negative input. The sum of the hidden neuron is negative: ReLU sends 0. The output comes down to its bias, ${dec(t, CUT_PASS.output)}.`),
          blocks: [{ kind: 'drawing', name: 'chaincut', alt: t(`Le même réseau avec l’entrée ${dec(t, CUT_X)}. Le neurone caché a une somme de ${dec(t, CUT_PASS.sum)} : ReLU coupe, il envoie 0. La sortie vaut ${dec(t, CUT_PASS.output)}, la loss ${dec(t, CUT_PASS.loss)}. Passe arrière : δ vaut ${dec(t, CUT_BACK.deltaOutput)} à la sortie et 0 au neurone caché ; les gradients de v et de w valent 0.`, `The same network with the input ${dec(t, CUT_X)}. The hidden neuron has a sum of ${dec(t, CUT_PASS.sum)}: ReLU cuts, it sends 0. The output is ${dec(t, CUT_PASS.output)}, the loss ${dec(t, CUT_PASS.loss)}. Backward pass: δ is ${dec(t, CUT_BACK.deltaOutput)} at the output and 0 at the hidden neuron; the gradients of v and of w are 0.`) }],
        },
        {
          name: t('La sortie', 'The output'),
          value: t(`{{orange:δ = ${dec(t, CUT_BACK.deltaOutput)}}}`, `{{orange:δ = ${dec(t, CUT_BACK.deltaOutput)}}}`),
          note: t('Le biais c reçoit ce signal tel quel. Le poids v le reçoit multiplié par h, qui vaut 0 : son gradient est nul.', 'The bias c gets this signal as it is. The weight v gets it multiplied by h, which is 0: its gradient is zero.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('δ de la sortie', 'δ of the output'), right: `−2 × {{rouge:${par(t, cutError)}}} = {{orange:${dec(t, CUT_BACK.deltaOutput)}}}` },
                { left: t('gradient de c', 'gradient of c'), right: `{{orange:${dec(t, g.c)}}}` },
                { left: t('gradient de v', 'gradient of v'), right: `{{orange:${dec(t, CUT_BACK.deltaOutput)}}} × {{violet:${dec(t, CUT_PASS.hidden)}}} = {{orange:${dec(t, g.v)}}}` },
              ],
            },
          ],
        },
        {
          name: t('Le neurone caché', 'The hidden neuron'),
          value: `{{orange:δ = ${dec(t, CUT_BACK.deltaHidden)}}}`,
          note: t('Changer un peu w ou b laisse la somme négative : la sortie ne bouge pas, la loss non plus. Pour cet exemple, ce neurone ne reçoit aucune correction. Un neurone caché coupé pour tous les exemples n’en reçoit plus du tout.', 'Changing w or b a little leaves the sum negative: the output does not move, and neither does the loss. For this example, this neuron gets no correction. A hidden neuron that is cut for every example gets none at all any more.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('gradient de w', 'gradient of w'), right: `{{orange:${dec(t, CUT_BACK.deltaHidden)}}} × {{ciel:${par(t, CUT_X)}}} = {{orange:${dec(t, g.w)}}}` },
                { left: t('gradient de b', 'gradient of b'), right: `{{orange:${dec(t, g.b)}}}` },
              ],
            },
          ],
        },
      ];
      return lines;
    },

    xor: ({ t }) => {
      const names = settingNames(t);
      const start = flat(XOR_START);
      const found = XOR_TRAINED;
      const lines: Line[] = [
        {
          name: t('Le départ', 'The start'),
          value: t(`six poids tirés au hasard, {{rouge:loss ${dec(t, lossOf(XOR_START))}}}`, `six weights drawn at random, {{rouge:loss ${dec(t, lossOf(XOR_START))}}}`),
          note: t('Le réseau de la leçon 10 : deux entrées, deux neurones cachés, une sortie. Cette fois aucun poids n’est écrit à la main ; les trois biais partent de 0.', 'The network of lesson 10: two inputs, two hidden neurons, one output. This time no weight is written by hand; the three biases start from 0.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('neurone caché 1', 'hidden neuron 1'), right: `{{or:${dec(t, start[0], 3)}}} ${t('et', 'and')} {{or:${dec(t, start[1], 3)}}}` },
                { left: t('neurone caché 2', 'hidden neuron 2'), right: `{{or:${dec(t, start[2], 3)}}} ${t('et', 'and')} {{or:${dec(t, start[3], 3)}}}` },
                { left: t('sortie', 'output'), right: `{{or:${dec(t, start[6], 3)}}} ${t('et', 'and')} {{or:${dec(t, start[7], 3)}}}` },
              ],
            },
          ],
        },
        {
          name: t('Les neuf gradients', 'The nine gradients'),
          value: t('une passe avant, une passe arrière', 'one forward pass, one backward pass'),
          note: t(`Sur chaque ligne, d’abord le gradient calculé par rétropropagation, puis le même mesuré en essayant : chaque réglage augmente de ${dec(t, 0.0001)} à son tour, soit dix passes avant pour neuf réglages. Les deux nombres diffèrent au plus de ${dec(t, XOR_GAP, 4)}.`, `On each line, first the gradient computed by backpropagation, then the same one measured by trying: each setting goes up by ${dec(t, 0.0001)} in turn, that is ten forward passes for nine settings. The two numbers differ by ${dec(t, XOR_GAP, 4)} at most.`),
          blocks: [
            {
              kind: 'rows',
              title: t('Le poids ou le biais, son gradient calculé, puis mesuré', 'The weight or the bias, its gradient computed, then measured'),
              rows: names.map((name, k) => ({ left: name, right: `{{orange:${dec(t, XOR_COMPUTED[k])}}} · ${dec(t, XOR_MEASURED[k])}` })),
            },
          ],
        },
        {
          name: t('L’entraînement', 'The training'),
          value: t(`learning rate ${dec(t, XOR_RATE)}, ${XOR_STEPS} pas`, `learning rate ${dec(t, XOR_RATE)}, ${XOR_STEPS} steps`),
          note: t('À chaque pas : une passe avant, une passe arrière, puis chaque réglage recule de learning rate × son gradient.', 'At each step: a forward pass, a backward pass, then each setting moves back by learning rate × its gradient.'),
          blocks: [
            {
              kind: 'rows',
              rows: XOR_MARKS.map((step) => ({ left: step ? t(`après ${step} pas`, `after ${step} steps`) : t('au départ', 'at the start'), right: `{{rouge:loss ${lossText(t, lossOf(XOR_PATH[step]))}}}` })),
            },
          ],
        },
        {
          name: t('Le réseau trouvé', 'The network found'),
          value: t('les quatre exemples sont justes', 'the four examples are right'),
          note: t(`Neurone caché 1 : {{or:poids}} ${dec(t, found.hiddenWeights[0][0], 2)} et ${dec(t, found.hiddenWeights[0][1], 2)}. Neurone caché 2 : ${dec(t, found.hiddenWeights[1][0], 2)} et ${dec(t, found.hiddenWeights[1][1], 2)}. Sortie : ${dec(t, found.outputWeights[0], 2)} et ${dec(t, found.outputWeights[1], 2)}. Deux neurones cachés aux poids opposés, puis une somme : c’est le réseau écrit à la main à la leçon 10, à un facteur près.`, `Hidden neuron 1: {{or:weights}} ${dec(t, found.hiddenWeights[0][0], 2)} and ${dec(t, found.hiddenWeights[0][1], 2)}. Hidden neuron 2: ${dec(t, found.hiddenWeights[1][0], 2)} and ${dec(t, found.hiddenWeights[1][1], 2)}. Output: ${dec(t, found.outputWeights[0], 2)} and ${dec(t, found.outputWeights[1], 2)}. Two hidden neurons with opposite weights, then a sum: it is the network written by hand in lesson 10, up to a factor.`),
          blocks: [
            {
              kind: 'rows',
              rows: SAMPLES.map((s) => {
                const output = forward(found, s.inputs).output;
                return { left: `{{ciel:${pairOf(t, s.inputs)}}}`, right: `{{vert:${t('sortie', 'output')} ${dec(t, output, 3)}}} · {{rose:label ${s.label}}}`, tag: '✓', tone: 'vert' as const };
              }),
            },
          ],
        },
        {
          name: t('Et pour le réseau de la leçon 10 ?', 'And for the network of lesson 10?'),
          value: t(`${PASSES.settings} réglages`, `${PASSES.settings} settings`),
          note: t(`Mesurer en essayant demanderait ${PASSES.trying} passes avant à chaque pas, soit ${big(t, PASSES.trying * HIDDEN_STEPS)} pour ses ${HIDDEN_STEPS} pas. La rétropropagation en demande deux par pas, une avant et une arrière : ${big(t, PASSES.backpropagation * HIDDEN_STEPS)} en tout. Le script de la leçon 10 l’utilisait déjà, dans sa fonction gradients.`, `Measuring by trying would take ${PASSES.trying} forward passes at each step, that is ${big(t, PASSES.trying * HIDDEN_STEPS)} for its ${HIDDEN_STEPS} steps. Backpropagation takes two per step, one forward and one backward: ${big(t, PASSES.backpropagation * HIDDEN_STEPS)} in all. The script of lesson 10 already used it, in its gradients function.`),
          blocks: [],
        },
      ];
      return lines;
    },
  },

  history: [
    {
      date: '1676',
      source: { label: 'Wikipedia, Backpropagation', url: 'https://en.wikipedia.org/wiki/Backpropagation#History' },
      figure: 'leibniz',
      texts: {
        fr: { title: 'Leibniz : la règle des calculs à la suite', text: "[Gottfried Wilhelm Leibniz](https://fr.wikipedia.org/wiki/Gottfried_Wilhelm_Leibniz) écrit la règle appelée aujourd'hui chain rule. Quand une grandeur dépend d'une deuxième, qui dépend elle-même d'une troisième, l'effet de la troisième sur la première est le produit des deux effets. La rétropropagation est, pour l'essentiel, une façon efficace d'appliquer cette règle à un réseau de neurones." },
        en: { title: 'Leibniz: the rule for computations in a row', text: '[Gottfried Wilhelm Leibniz](https://en.wikipedia.org/wiki/Gottfried_Wilhelm_Leibniz) writes down the rule now called the chain rule. When a quantity depends on a second one, which itself depends on a third one, the effect of the third on the first is the product of the two effects. Backpropagation is, in essence, an efficient way of applying this rule to a neural network.' },
      },
    },
    {
      date: '1970',
      source: { label: 'Wikipedia, Seppo Linnainmaa', url: 'https://en.wikipedia.org/wiki/Seppo_Linnainmaa' },
      figure: 'linnainmaa',
      texts: {
        fr: { title: 'Linnainmaa : remonter un calcul de la fin vers le début', text: "À Helsinki, [Seppo Linnainmaa](https://fr.wikipedia.org/wiki/Seppo_Linnainmaa) consacre son mémoire de master aux erreurs d'arrondi : que pèse l'arrondi de chaque étape d'un long calcul dans le résultat final ? Sa méthode remonte le calcul de la fin vers le début, en appliquant la règle de Leibniz à chaque étape. C'est la rétropropagation telle qu'on la programme aujourd'hui, mais il ne parle pas de réseaux de neurones." },
        en: { title: 'Linnainmaa: going back through a computation from end to start', text: 'In Helsinki, [Seppo Linnainmaa](https://en.wikipedia.org/wiki/Seppo_Linnainmaa) devotes his master’s thesis to rounding errors: how much does the rounding of each stage of a long computation weigh in the final result? His method goes back through the computation from the end to the start, applying the rule of Leibniz at each stage. It is backpropagation as it is programmed today, but he does not mention neural networks.' },
      },
    },
    {
      date: '1974',
      source: { label: 'Wikipedia, Paul Werbos', url: 'https://en.wikipedia.org/wiki/Paul_Werbos' },
      figure: 'werbos',
      texts: {
        fr: { title: 'Werbos : la méthode appliquée aux réseaux de neurones', text: "Dans sa thèse à Harvard, [Paul Werbos](https://en.wikipedia.org/wiki/Paul_Werbos) est le premier à décrire l'entraînement d'un réseau de neurones par rétropropagation de l'erreur. Il peine à faire publier ce travail : il n'y parvient qu'en 1981." },
        en: { title: 'Werbos: the method applied to neural networks', text: 'In his dissertation at Harvard, [Paul Werbos](https://en.wikipedia.org/wiki/Paul_Werbos) is the first to describe the training of a neural network by backpropagation of the error. He struggles to get this work published: he only manages in 1981.' },
      },
    },
    {
      date: '1986',
      source: { label: 'Wikipedia, Backpropagation', url: 'https://en.wikipedia.org/wiki/Backpropagation#History' },
      figure: 'rumelhart',
      texts: {
        fr: { title: 'Rumelhart, Hinton et Williams : la méthode devient connue', text: "Le psychologue [David Rumelhart](https://fr.wikipedia.org/wiki/David_Rumelhart) retrouve la méthode vers 1982, sans connaître les travaux précédents. En 1986, avec Geoffrey Hinton et Ronald Williams, il en publie une étude par l'expérience dans la revue Nature, « Learning representations by back-propagating errors » : les couches cachées y apprennent leur propre représentation. Très cité, l'article fait connaître la rétropropagation au moment où l'intérêt pour les réseaux de neurones revient. L'année suivante, le réseau NETtalk apprend ainsi à prononcer un texte anglais." },
        en: { title: 'Rumelhart, Hinton and Williams: the method becomes known', text: 'The psychologist [David Rumelhart](https://en.wikipedia.org/wiki/David_Rumelhart) finds the method again around 1982, unaware of the previous work. In 1986, with Geoffrey Hinton and Ronald Williams, he publishes an experimental study of it in the journal Nature, “Learning representations by back-propagating errors”: in it, the hidden layers learn their own representation. Highly cited, the article makes backpropagation known at the time when interest in neural networks is coming back. The following year, the NETtalk network learns in this way to pronounce an English text.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/11_backprop.py' },
  results: () => ({
    chain: { sum: HAND_PASS.sum, hidden: HAND_PASS.hidden, output: HAND_PASS.output, loss: HAND_PASS.loss, deltas: [HAND_BACK.deltaOutput, HAND_BACK.deltaHidden], gradients: [HAND_BACK.gradients.w, HAND_BACK.gradients.b, HAND_BACK.gradients.v, HAND_BACK.gradients.c], measured: MEASURED, after: [HAND_AFTER.w, HAND_AFTER.b, HAND_AFTER.v, HAND_AFTER.c], 'loss after': forwardChain(X, LABEL, HAND_AFTER).loss },
    cut: { sum: CUT_PASS.sum, hidden: CUT_PASS.hidden, output: CUT_PASS.output, deltas: [CUT_BACK.deltaOutput, CUT_BACK.deltaHidden], gradients: [CUT_BACK.gradients.w, CUT_BACK.gradients.b, CUT_BACK.gradients.v, CUT_BACK.gradients.c] },
    xor: {
      start: flat(XOR_START),
      computed: XOR_COMPUTED,
      measured: XOR_MEASURED,
      loss: XOR_MARKS.map((step) => lossOf(XOR_PATH[step])),
      'hidden weights': XOR_TRAINED.hiddenWeights,
      'hidden biases': XOR_TRAINED.hiddenBiases,
      'output weights': XOR_TRAINED.outputWeights,
      'output bias': XOR_TRAINED.outputBias,
      outputs: SAMPLES.map((s) => forward(XOR_TRAINED, s.inputs).output),
    },
    passes: PASSES,
  }),
  lexicon: ['backpropagation', 'forward-pass', 'chain-rule', 'gradient', 'hidden-layer', 'relu', 'learning-rate'],

  texts: {
    fr: {
      title: 'La rétropropagation',
      ideas: [
        "**La {{terme:rétropropagation}} calcule le gradient de tous les réglages d'un réseau en deux passes.**\n\nLa {{terme:passe avant}} calcule la sortie et garde le résultat de chaque neurone. La passe arrière part de l'erreur et remonte vers l'entrée, couche par couche.",
        "**Le long d'une chaîne de calculs, l'effet d'un réglage sur la loss est le produit des effets de chaque maillon : c'est la {{terme:chain rule}}.**\n\nEn compositing, deux Multiply à la suite font de même : un gain de deux puis un gain de trois multiplient par six toute variation de l'entrée.",
        "**Le gradient d'un poids est le produit de deux nombres : ce qui entre par ce poids, et le signal d'erreur du neurone où il arrive.**\n\nPour la sortie, ce signal vient de l'erreur. Pour un neurone caché, c'est le signal de la sortie multiplié par le poids qui les relie, ou zéro si ReLU a coupé ce neurone.",
        "**Une passe arrière coûte à peu près autant qu'une passe avant, quel que soit le nombre de réglages.**\n\nMesurer chaque gradient en essayant demanderait une passe avant de plus par réglage. Pour un million de réglages : un million de passes, contre deux.",
      ],
      formulaSection: {
        expr: "{{orange:δ}} de la sortie = −2 × {{rouge:erreur}}\n\n{{orange:δ}} d'un neurone caché = {{orange:δ}} de la sortie × {{or:v}}, ou 0 si ReLU a coupé\n\n{{orange:gradient}} d'un poids = {{orange:δ}} du neurone où il arrive × ce qui entre par ce poids",
        read: "Les trois lignes se lisent de la sortie vers l'entrée. Pour un biais, ce qui entre vaut 1 : son gradient est le δ de son neurone. Avec plusieurs exemples, chaque gradient est la moyenne de ceux des exemples, comme à la leçon 8.",
        terms: [
          { sym: 'erreur', name: 'label − sortie', text: 'De combien la sortie manque le label, pour un exemple.' },
          { sym: 'δ', name: "delta, le signal d'erreur d'un neurone", text: "De combien la loss change quand la somme de ce neurone augmente un peu. C'est un gradient, celui de la somme du neurone." },
          { sym: 'v', name: 'le poids qui relie le neurone caché à la sortie', text: 'Le chemin par lequel le neurone caché agit sur la sortie. Le signal remonte par le même chemin, multiplié par ce poids.' },
          { sym: 'ReLU a coupé', name: 'la somme du neurone caché est négative', text: "Le neurone a envoyé 0. Changer un peu sa somme ne change rien à la sortie : son δ vaut 0, et ses poids ne reçoivent aucune correction pour cet exemple." },
          { sym: 'ce qui entre', name: 'le nombre que le poids multiplie', text: "Pour un poids de sortie : la sortie h du neurone caché. Pour un poids caché : l'entrée x." },
        ],
      },
      cases: [
        { title: 'Le plus petit réseau, à la main', text: "Une {{ciel:entrée}}, un neurone caché, une {{vert:sortie}}. La passe avant, puis la passe arrière ligne par ligne, une vérification en essayant, et un pas.", worked: 'byhand' },
        { title: 'Quand ReLU coupe', text: "Le même réseau, avec une {{ciel:entrée}} négative. Le neurone caché envoie 0 : ce qui remonte s'arrête à lui.", worked: 'cut' },
        { title: 'Le OU exclusif, appris', text: "Le réseau de la leçon 10, dont les {{or:poids}} étaient écrits à la main. Ici ils partent d'un tirage au hasard, et la rétropropagation fournit les {{orange:gradients}} de la descente.", worked: 'xor' },
      ],
      code: "`forward_chain` fait la {{terme:passe avant}} du plus petit réseau et renvoie chaque résultat. `backward_chain` fait la passe arrière : une ligne par nombre du premier cas pratique. La partie 2 mesure le même gradient en essayant, la partie 4 reprend le calcul quand ReLU coupe.\n\n`backward` est la même passe arrière pour le réseau du OU exclusif, écrite pour les quatre exemples à la fois : ce sont les lignes de la fonction `gradients` de la leçon 10. `measure` mesure les neuf gradients en essayant. La partie 7 entraîne le réseau.",
      demo: { title: 'À toi : remonter l’erreur', text: "Change l'{{ciel:entrée}} et les deux {{or:poids}} : les deux passes se recalculent. Fais des pas jusqu'à une {{rouge:loss}} sous 0,001. Puis passe l'entrée à −2 et regarde ce qui ne remonte plus." },
      history: {
        problem: "Pour un poids de la sortie, l'erreur dit quoi corriger. Pour un poids caché, aucun label ne dit ce que son neurone aurait dû répondre. Reste à mesurer chaque gradient en essayant, comme à la leçon 8 : un calcul complet du réseau par réglage, à chaque pas de la descente.",
        open: "En 1986, la méthode est connue et les couches cachées apprennent. Mais chaque neurone caché garde un poids par pixel : le nombre de réglages grandit avec l'image, et un objet déplacé n'est plus reconnu.\n\n**L'étape suivante, l'Idée, montre comment l'erreur remonte d'une couche à la précédente pour donner le gradient de chaque poids.**",
      },
      params: {},
    },
    en: {
      title: 'Backpropagation',
      ideas: [
        '**{{terme:Backpropagation}} computes the gradient of all the settings of a network in two passes.**\n\nThe {{terme:forward pass}} computes the output and keeps the result of each neuron. The backward pass starts from the error and goes back towards the input, layer by layer.',
        '**Along a chain of computations, the effect of a setting on the loss is the product of the effects of each link: this is the {{terme:chain rule}}.**\n\nIn compositing, two Multiply nodes in a row do the same: a gain of two then a gain of three multiply by six any change of the input.',
        '**The gradient of a weight is the product of two numbers: what comes in through this weight, and the error signal of the neuron it arrives at.**\n\nFor the output, this signal comes from the error. For a hidden neuron, it is the signal of the output multiplied by the weight that joins them, or zero if ReLU cut this neuron.',
        '**A backward pass costs about as much as a forward pass, whatever the number of settings.**\n\nMeasuring each gradient by trying would take one more forward pass per setting. For a million settings: a million passes, against two.',
      ],
      formulaSection: {
        expr: '{{orange:δ}} of the output = −2 × {{rouge:error}}\n\n{{orange:δ}} of a hidden neuron = {{orange:δ}} of the output × {{or:v}}, or 0 if ReLU cut\n\n{{orange:gradient}} of a weight = {{orange:δ}} of the neuron it arrives at × what comes in through this weight',
        read: 'The three lines are read from the output towards the input. For a bias, what comes in is 1: its gradient is the δ of its neuron. With several examples, each gradient is the mean of those of the examples, as in lesson 8.',
        terms: [
          { sym: 'error', name: 'label − output', text: 'By how much the output misses the label, for one example.' },
          { sym: 'δ', name: 'delta, the error signal of a neuron', text: 'By how much the loss changes when the sum of this neuron goes up a little. It is a gradient, that of the sum of the neuron.' },
          { sym: 'v', name: 'the weight that joins the hidden neuron to the output', text: 'The path through which the hidden neuron acts on the output. The signal goes back along the same path, multiplied by this weight.' },
          { sym: 'ReLU cut', name: 'the sum of the hidden neuron is negative', text: 'The neuron sent 0. Changing its sum a little changes nothing in the output: its δ is 0, and its weights get no correction for this example.' },
          { sym: 'what comes in', name: 'the number the weight multiplies', text: 'For an output weight: the output h of the hidden neuron. For a hidden weight: the input x.' },
        ],
      },
      cases: [
        { title: 'The smallest network, by hand', text: 'One {{ciel:input}}, one hidden neuron, one {{vert:output}}. The forward pass, then the backward pass line by line, a check by trying, and one step.', worked: 'byhand' },
        { title: 'When ReLU cuts', text: 'The same network, with a negative {{ciel:input}}. The hidden neuron sends 0: what goes back stops at it.', worked: 'cut' },
        { title: 'The XOR, learned', text: 'The network of lesson 10, whose {{or:weights}} were written by hand. Here they start from a random draw, and backpropagation supplies the {{orange:gradients}} of the descent.', worked: 'xor' },
      ],
      code: '`forward_chain` runs the {{terme:forward pass}} of the smallest network and returns each result. `backward_chain` runs the backward pass: one line per number of the first worked case. Part 2 measures the same gradient by trying, part 4 runs the computation again when ReLU cuts.\n\n`backward` is the same backward pass for the XOR network, written for the four examples at once: these are the lines of the `gradients` function of lesson 10. `measure` measures the nine gradients by trying. Part 7 trains the network.',
      demo: { title: 'Your turn: sending the error back', text: 'Change the {{ciel:input}} and the two {{or:weights}}: the two passes are computed again. Take steps until the {{rouge:loss}} is under 0.001. Then set the input to −2 and look at what no longer goes back.' },
      history: {
        problem: 'For a weight of the output, the error says what to correct. For a hidden weight, no label says what its neuron should have answered. What remains is measuring each gradient by trying, as in lesson 8: a full computation of the network per setting, at each step of the descent.',
        open: 'In 1986, the method is known and hidden layers learn. But each hidden neuron keeps one weight per pixel: the number of settings grows with the image, and an object that has moved is no longer recognised.\n\n**The next step, the Idea, shows how the error goes back from one layer to the previous one to give the gradient of each weight.**',
      },
      params: {},
    },
  },
};
