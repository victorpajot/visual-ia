/**
 * Leçon 10 : les couches cachées. Une rangée de neurones entre les entrées et la sortie ; chacun calcule sa
 * somme pondérée, passée par ReLU, et le neurone de sortie lit ces neurones. Le OU exclusif avec deux
 * neurones cachés réglés à la main, puis les seize images de la leçon 6, inversées ou non, où la couche
 * cachée apprend elle-même sa représentation.
 */
import source from '../../../python/lecons/10_hidden.py?raw';
import { DRAW, forward, FOUR, HAND, inputsOf, MARKS, MERGED, MOVED, NEURONS, RATE, rightOf, settingsOf, single, STEPS, stuck, STUCK_DRAW, TEST, trained, TRAINING, XOR_ROWS, type Shown } from '../../engine/hidden';
import { gridOf } from '../../engine/perceptron';
import { WITH_GAP, WITH_PIXELS } from '../../engine/representation';
import type { Env, Line } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

/** Un nombre écrit avec la virgule du lecteur, sans zéros inutiles. */
const dec = (t: T, n: number, digits = 4) => {
  const text = String(Number(n.toFixed(digits))).replace('-', '−');
  return t(text.replace('.', ','), text);
};
/** Un nombre entre parenthèses s'il est négatif, pour une multiplication lisible. */
const par = (t: T, n: number) => (n < 0 ? `(${dec(t, n)})` : dec(t, n));
const nameOf = (t: T, p: Shown) => `${p.label ? 'Crate' : 'Ball'}${p.inverted ? t(' inversée', ' inverted') : ''}`;
const pairOf = (t: T, pair: number[]) => `${pair[0]} ${t('et', 'and')} ${pair[1]}`;
/** Les 64 poids d'un neurone caché ramenés entre −9 et 9, pour la teinte de la grille. */
const weightGrid = (weights: number[]) => {
  const top = Math.max(...weights.map(Math.abs));
  return gridOf(weights.map((w) => Math.round((w / top) * 9)));
};
/** Ce que la couche cachée et la sortie donnent pour les quatre photos montrées. */
const fourPasses = () => FOUR.map((p) => forward(trained().network, inputsOf(p)));
/** La photo, parmi les quatre, à laquelle un neurone caché répond le plus fort. */
const strongest = (j: number) => {
  const values = fourPasses().map((pass) => pass.hidden[j]);
  return FOUR[values.indexOf(Math.max(...values))];
};

export const lesson: LessonModule = {
  id: 'hidden',
  order: 10,
  params: [],

  ideaFigures: ['network', 'relu', 'learned', 'start'],
  formulaFigure: 'bypair',
  figures: {
    network: ({ t }) => [{ kind: 'drawing', name: 'network', alt: t('Trois colonnes de cases reliées par des traits. À gauche les entrées, de 1 à 64. Au milieu la couche cachée : deux neurones cachés, chacun relié à toutes les entrées, qui font une somme puis ReLU. À droite le neurone de sortie, relié aux deux neurones cachés seulement. Chaque trait porte un poids.', 'Three columns of boxes joined by lines. On the left the inputs, from 1 to 64. In the middle the hidden layer: two hidden neurons, each joined to all the inputs, which compute a sum then ReLU. On the right the output neuron, joined to the two hidden neurons only. Each line carries a weight.') }],
    relu: ({ t }) => [{ kind: 'drawing', name: 'relu', alt: t('ReLU : vers la droite la somme pondérée du neurone, vers le haut sa sortie. Pour une somme négative, la sortie est à 0 : une somme de −2 donne 0. Pour une somme positive, la sortie est la somme : 2 donne 2.', 'ReLU: to the right the weighted sum of the neuron, upwards its output. For a negative sum, the output is 0: a sum of −2 gives 0. For a positive sum, the output is the sum: 2 gives 2.') }],
    learned: ({ t }) => [
      {
        kind: 'rows',
        title: t('Qui écrit quoi ?', 'Who writes what?'),
        rows: [
          { left: t('leçon 3', 'lesson 3'), right: t('poids écrits à la main', 'weights written by hand') },
          { left: t('leçons 4 et 8', 'lessons 4 and 8'), right: t('poids appris, sur les pixels', 'weights learned, on the pixels') },
          { left: t('leçon 6', 'lesson 6'), right: t('poids appris, sur une représentation écrite à la main', 'weights learned, on a representation written by hand') },
          { left: t('couche cachée', 'hidden layer'), right: t('{{violet:représentation apprise}}, poids appris', '{{violet:representation learned}}, weights learned'), on: true },
        ],
      },
    ],
    start: ({ t }) => [
      {
        kind: 'rows',
        title: t('Le départ des poids cachés', 'The start of the hidden weights'),
        rows: [
          { left: t('tous à 0', 'all at 0'), right: t('les neurones cachés restent identiques', 'the hidden neurons stay identical'), tone: 'rouge', tag: '✗' },
          { left: t('tirés au hasard', 'drawn at random'), right: t('chaque neurone caché devient différent', 'each hidden neuron becomes different'), tone: 'vert', tag: '✓' },
        ],
      },
    ],
    bypair: ({ t }) => {
      const row = XOR_ROWS[2];
      const [w1, w2] = HAND.hiddenWeights;
      const x = row.pair;
      const line = (w: number[], j: number) => `ReLU({{or:${par(t, w[0])}}} × {{ciel:${x[0]}}} + {{or:${par(t, w[1])}}} × {{ciel:${x[1]}}} + {{or:${HAND.hiddenBiases[j]}}}) = ReLU(${dec(t, row.sums[j])}) = {{violet:${dec(t, row.hidden[j])}}}`;
      return [
        {
          kind: 'rows',
          title: t(`Le réseau du premier cas pratique, entrées ${pairOf(t, x)}`, `The network of the first worked case, inputs ${pairOf(t, x)}`),
          rows: [
            { left: '{{violet:h1}}', right: line(w1, 0) },
            { left: '{{violet:h2}}', right: line(w2, 1) },
            { left: t('{{vert:sortie}}', '{{vert:output}}'), right: `{{or:${HAND.outputWeights[0]}}} × {{violet:${dec(t, row.hidden[0])}}} + {{or:${HAND.outputWeights[1]}}} × {{violet:${dec(t, row.hidden[1])}}} + {{or:${HAND.outputBias}}} = {{vert:${dec(t, row.output)}}}`, on: true },
          ],
        },
      ];
    },
    rosenblatt: ({ t }) => [
      {
        kind: 'rows',
        title: t('Le perceptron de 1958, couche par couche', 'The 1958 perceptron, layer by layer'),
        rows: [
          { left: t('couche du milieu', 'middle layer'), right: t('poids tirés au hasard, jamais corrigés', 'weights drawn at random, never corrected'), tone: 'rouge', tag: '✗' },
          { left: t('dernière couche', 'last layer'), right: t('poids appris', 'weights learned'), tone: 'vert', tag: '✓' },
        ],
      },
    ],
    amari: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('un réseau à cinq couches', 'a five-layer network'), sub: t('dont deux apprennent', 'two of which learn'), tone: 'violet', arrow: t('entraîné par', 'trained by') },
          { label: t('une descente de gradient', 'a gradient descent'), sub: t('les poids bougent dans le sens qui réduit l’erreur', 'the weights move in the direction that lowers the error'), tone: 'orange', arrow: t('classe', 'classifies') },
          { label: t('des exemples qu’aucune droite ne sépare', 'examples that no straight line separates'), tone: 'vert' },
        ],
      },
    ],
    universal: ({ t }) => [
      {
        kind: 'rows',
        title: t('Une seule couche cachée, assez de neurones', 'A single hidden layer, enough neurons'),
        rows: [
          { left: t('ce que le théorème dit', 'what the theorem says'), right: t('des poids qui approchent la fonction voulue existent', 'weights that approximate the wanted function exist'), tone: 'vert', tag: '✓' },
          { left: t('ce qu’il ne dit pas', 'what it does not say'), right: t('combien de neurones il faut', 'how many neurons it takes'), tone: 'rouge', tag: '✗' },
          { left: t('ni', 'nor'), right: t('comment trouver ces poids', 'how to find these weights'), tone: 'rouge', tag: '✗' },
        ],
      },
    ],
  },

  worked: {
    xor: ({ t }) => {
      const [w1, w2] = HAND.hiddenWeights;
      const mark = (right: boolean) => ({ tag: right ? '✓' : '✗', tone: right ? ('vert' as const) : ('rouge' as const) });
      const lines: Line[] = [
        {
          name: t('Les deux neurones cachés', 'The two hidden neurons'),
          value: t('chacun sa somme, puis ReLU', 'each its own sum, then ReLU'),
          note: t(`Neurone caché 1 : {{or:poids}} ${dec(t, w1[0])} et ${dec(t, w1[1])}. Neurone caché 2 : {{or:poids}} ${dec(t, w2[0])} et ${dec(t, w2[1])}. Les deux {{or:biais}} valent 0. Le premier ne répond que si l’entrée 1 vaut 1 sans l’entrée 2 ; le second, l’inverse.`, `Hidden neuron 1: {{or:weights}} ${dec(t, w1[0])} and ${dec(t, w1[1])}. Hidden neuron 2: {{or:weights}} ${dec(t, w2[0])} and ${dec(t, w2[1])}. Both {{or:biases}} are 0. The first one only responds if input 1 is 1 without input 2; the second one, the reverse.`),
          blocks: [
            {
              kind: 'rows',
              title: t('entrées · sommes · après ReLU', 'inputs · sums · after ReLU'),
              rows: XOR_ROWS.map((r) => ({ left: `{{ciel:${pairOf(t, r.pair)}}}`, right: `${dec(t, r.sums[0])} ${t('et', 'and')} ${dec(t, r.sums[1])} → {{violet:${pairOf(t, r.hidden)}}}` })),
            },
          ],
        },
        {
          name: t('Le neurone de sortie', 'The output neuron'),
          value: t(`{{or:poids}} ${HAND.outputWeights[0]} et ${HAND.outputWeights[1]}, {{or:biais}} ${HAND.outputBias}`, `{{or:weights}} ${HAND.outputWeights[0]} and ${HAND.outputWeights[1]}, {{or:bias}} ${HAND.outputBias}`),
          note: t('Il ne lit pas les entrées : il additionne les deux neurones cachés. Les quatre {{vert:sorties}} sont les quatre {{rose:labels}}.', 'It does not read the inputs: it adds up the two hidden neurons. The four {{vert:outputs}} are the four {{rose:labels}}.'),
          blocks: [
            {
              kind: 'rows',
              rows: XOR_ROWS.map((r) => ({ left: `{{ciel:${pairOf(t, r.pair)}}}`, right: `{{violet:${r.hidden[0]}}} + {{violet:${r.hidden[1]}}} = {{vert:${r.output}}} · {{rose:label ${r.label}}}`, ...mark(r.output === r.label) })),
            },
          ],
        },
        {
          name: t('Vu depuis la couche cachée', 'Seen from the hidden layer'),
          value: t('trois points au lieu de quatre', 'three points instead of four'),
          note: t('Les exemples 0 et 0 et 1 et 1 donnent 0 aux deux neurones cachés : ils tombent au même point. Une droite sépare alors les labels, ce qu’aucune droite ne faisait avec les entrées.', 'The examples 0 and 0 and 1 and 1 give 0 to both hidden neurons: they fall on the same point. A straight line then separates the labels, which no straight line did with the inputs.'),
          blocks: [{ kind: 'drawing', name: 'hiddenxor', alt: t('Un graphique : neurone caché 1 vers la droite, neurone caché 2 vers le haut. Les exemples 0 et 0 et 1 et 1, de label 0, sont au même point, en bas à gauche. L’exemple 1 et 0 est à droite, l’exemple 0 et 1 en haut, tous deux de label 1. Une droite passe entre le point du bas à gauche et les deux autres.', 'A chart: hidden neuron 1 to the right, hidden neuron 2 upwards. The examples 0 and 0 and 1 and 1, with label 0, are on the same point, bottom left. The example 1 and 0 is on the right, the example 0 and 1 at the top, both with label 1. A straight line runs between the bottom-left point and the two others.') }],
        },
        {
          name: t('Le même réseau sans ReLU', 'The same network without ReLU'),
          value: t(`{{vert:sortie}} ${XOR_ROWS[0].without} pour les quatre exemples`, `{{vert:output}} ${XOR_ROWS[0].without} for the four examples`),
          note: t(`Sans ReLU, les sommes négatives passent telles quelles et annulent les positives. Les deux couches valent alors une seule somme pondérée des entrées, de {{or:poids}} ${MERGED[0]} et ${MERGED[1]}. Avec d’autres poids, ce serait une autre somme pondérée : un neurone seul, donc une frontière droite.`, `Without ReLU, the negative sums pass as they are and cancel the positive ones. The two layers are then worth a single weighted sum of the inputs, with {{or:weights}} ${MERGED[0]} and ${MERGED[1]}. With other weights, it would be another weighted sum: a single neuron, hence a straight boundary.`),
          blocks: [
            {
              kind: 'rows',
              rows: XOR_ROWS.map((r) => ({ left: `{{ciel:${pairOf(t, r.pair)}}}`, right: `${par(t, r.sums[0])} + ${par(t, r.sums[1])} = {{vert:${r.without}}} · {{rose:label ${r.label}}}`, ...mark(r.without === r.label) })),
            },
          ],
        },
      ];
      return lines;
    },

    photos: ({ t }) => {
      const { network, losses } = trained();
      const one = single();
      const lines: Line[] = [
        {
          name: t('Les exemples', 'The examples'),
          value: t(`${TRAINING.length} images`, `${TRAINING.length} images`),
          note: t(`Les seize exemples de la leçon 6 : Ball et Crate, telles quelles, décalées, assombries, et les mêmes inversées. Le label ne change pas : une Crate inversée reste une Crate. Avec les pixels, le perceptron en classait ${WITH_PIXELS.right} ; il avait fallu écrire une autre représentation à la main.`, `The sixteen examples of lesson 6: Ball and Crate, as they are, shifted, darkened, and the same ones inverted. The label does not change: an inverted Crate is still a Crate. With the pixels, the perceptron classified ${WITH_PIXELS.right} of them; another representation had to be written by hand.`),
          blocks: [{ kind: 'pictures', even: true, items: FOUR.map((p) => ({ image: p.image, alt: t(`L’image de ${nameOf(t, p)}.`, `The image of ${nameOf(t, p)}.`), caption: nameOf(t, p) })) }],
        },
        {
          name: t('Un neurone seul', 'A single neuron'),
          value: t(`{{rouge:loss ${dec(t, one.loss)}}}, ${one.right} / ${TRAINING.length}`, `{{rouge:loss ${dec(t, one.loss)}}}, ${one.right} / ${TRAINING.length}`),
          note: t(`Le modèle de la leçon 8, 64 {{or:poids}} et un {{or:biais}}, après ${STEPS} pas de descente de gradient. Ce qui distingue Crate de Ball sur une image dit le contraire sur l’image inversée : il finit par répondre environ 0,5 à toutes les images, et n’en classe que la moitié.`, `The model of lesson 8, 64 {{or:weights}} and a {{or:bias}}, after ${STEPS} steps of gradient descent. What tells Crate from Ball on an image says the opposite on the inverted image: it ends up answering about 0.5 to all the images, and classifies only half of them.`),
          blocks: [],
        },
        {
          name: t('Deux neurones cachés', 'Two hidden neurons'),
          value: t(`${settingsOf(NEURONS)} réglages`, `${settingsOf(NEURONS)} settings`),
          note: t(`64 {{or:poids}} et un {{or:biais}} par neurone caché, puis ${NEURONS} poids et un biais pour la sortie. Les poids partent de petites valeurs tirées au hasard, les biais de 0.`, `64 {{or:weights}} and a {{or:bias}} per hidden neuron, then ${NEURONS} weights and a bias for the output. The weights start from small values drawn at random, the biases from 0.`),
          blocks: [],
        },
        {
          name: t('La descente de gradient', 'The gradient descent'),
          value: t(`learning rate ${dec(t, RATE)}, ${STEPS} pas`, `learning rate ${dec(t, RATE)}, ${STEPS} steps`),
          note: t(`La même descente qu’à la leçon 8, sur tous les réglages à la fois. Pendant une centaine de pas, la loss reste près de ${dec(t, one.loss, 2)}, celle du neurone seul. Puis les deux neurones cachés se différencient, et elle tombe.`, `The same descent as in lesson 8, on all the settings at once. For about a hundred steps, the loss stays close to ${dec(t, one.loss, 2)}, that of the single neuron. Then the two hidden neurons grow apart, and it drops.`),
          blocks: [
            {
              kind: 'rows',
              rows: MARKS.map((step) => ({ left: step ? t(`après ${step} pas`, `after ${step} steps`) : t('au départ', 'at the start'), right: `{{rouge:loss ${dec(t, losses[step])}}}` })),
            },
          ],
        },
        {
          name: t('Le résultat', 'The result'),
          value: t(`${rightOf(network, TRAINING)} / ${TRAINING.length} à l’entraînement, ${rightOf(network, TEST)} / ${TEST.length} au test`, `${rightOf(network, TRAINING)} / ${TRAINING.length} in training, ${rightOf(network, TEST)} / ${TEST.length} on the test`),
          note: t(`Le test : ${TEST.length} photos jamais vues des mêmes objets, avec le grain de la leçon 9, dont la moitié inversées. Personne n’a dit au réseau ce que ses neurones cachés devaient mesurer.`, `The test: ${TEST.length} photos never seen of the same objects, with the grain of lesson 9, half of them inverted. Nobody told the network what its hidden neurons had to measure.`),
          blocks: [{ kind: 'pictures', even: true, items: [TEST[0], TEST[1], TEST[TEST.length / 2], TEST[TEST.length / 2 + 1]].map((p) => ({ image: p.image, alt: t(`Une photo de test : ${nameOf(t, p)}, avec du grain.`, `A test photo: ${nameOf(t, p)}, with grain.`), caption: nameOf(t, p) })) }],
        },
        {
          name: t('Décalées autrement', 'Shifted otherwise'),
          value: `${rightOf(network, MOVED)} / ${MOVED.length}`,
          note: t(`Les seize images jamais vues de la leçon 6 : les mêmes objets, décalés dans d’autres directions. La représentation écrite à la main en classait ${WITH_GAP.unseen}. Celle que le réseau a tirée de seize exemples tient à la place exacte des pixels : il n’a appris que ce que ses exemples montraient.`, `The sixteen images never seen of lesson 6: the same objects, shifted in other directions. The representation written by hand classified ${WITH_GAP.unseen} of them. The one the network drew from sixteen examples depends on the exact place of the pixels: it only learned what its examples showed.`),
          blocks: [],
        },
      ];
      return lines;
    },

    inside: ({ t }) => {
      const { network } = trained();
      const passes = fourPasses();
      const other = stuck();
      const otherOutputs = FOUR.map((p) => forward(other.network, inputsOf(p)).output);
      /** Vrai si le neurone a un poids positif au coin du carré : il cherche des coins clairs. */
      const bright = (j: number) => network.hiddenWeights[j][9] > 0;
      const neuron = (j: number): Line => ({
        name: t(`Neurone caché ${j + 1}`, `Hidden neuron ${j + 1}`),
        value: t(`répond à ${nameOf(t, strongest(j))}`, `responds to ${nameOf(t, strongest(j))}`),
        note: bright(j)
          ? t(`Ses 64 {{or:poids}}, rangés comme l’image : positifs près des coins du carré, négatifs ailleurs. Il répond quand ces coins sont clairs sur un fond sombre. Son {{or:biais}} : ${dec(t, network.hiddenBiases[j], 2)}.`, `Its 64 {{or:weights}}, laid out like the image: positive near the corners of the square, negative elsewhere. It responds when these corners are light on a dark background. Its {{or:bias}}: ${dec(t, network.hiddenBiases[j], 2)}.`)
          : t(`Ses 64 {{or:poids}}, rangés comme l’image : négatifs près des coins du carré, positifs ailleurs. Il répond quand ces coins sont sombres sur un fond clair. Son {{or:biais}} : ${dec(t, network.hiddenBiases[j], 2)}.`, `Its 64 {{or:weights}}, laid out like the image: negative near the corners of the square, positive elsewhere. It responds when these corners are dark on a light background. Its {{or:bias}}: ${dec(t, network.hiddenBiases[j], 2)}.`),
        blocks: [{ kind: 'pictures', large: true, items: [{ image: weightGrid(network.hiddenWeights[j]), alt: t(`Les 64 poids du neurone caché ${j + 1}, rangés comme l’image.`, `The 64 weights of hidden neuron ${j + 1}, laid out like the image.`), signed: true, caption: t('or : poids positifs · gris-bleu : poids négatifs', 'gold: positive weights · grey-blue: negative weights') }] }],
      });
      const lines: Line[] = [
        neuron(0),
        neuron(1),
        {
          name: t('Quatre images, vues par la couche cachée', 'Four images, seen by the hidden layer'),
          value: t('deux nombres par image', 'two numbers per image'),
          note: t('Pour chaque image : ce que répondent les deux neurones cachés, puis la {{vert:sortie}}. Ces deux nombres sont la nouvelle représentation de l’image.', 'For each image: what the two hidden neurons answer, then the {{vert:output}}. These two numbers are the new representation of the image.'),
          blocks: [
            {
              kind: 'rows',
              rows: FOUR.map((p, k) => ({ left: nameOf(t, p), right: `{{violet:${dec(t, passes[k].hidden[0], 2)} ${t('et', 'and')} ${dec(t, passes[k].hidden[1], 2)}}} → {{vert:${dec(t, passes[k].output, 2)}}}` })),
            },
          ],
        },
        {
          name: t('Le neurone de sortie', 'The output neuron'),
          value: t(`{{or:poids}} ${dec(t, network.outputWeights[0], 2)} et ${dec(t, network.outputWeights[1], 2)}, {{or:biais}} ${dec(t, network.outputBias, 2)}`, `{{or:weights}} ${dec(t, network.outputWeights[0], 2)} and ${dec(t, network.outputWeights[1], 2)}, {{or:bias}} ${dec(t, network.outputBias, 2)}`),
          note: t('Les deux Ball donnent à peu près 0 aux deux neurones cachés ; chaque Crate en fait répondre un. Une somme suffit alors à les séparer. Deux neurones cachés aux poids opposés, puis une somme : c’est le réseau du OU exclusif du premier cas, trouvé cette fois par l’entraînement.', 'Both Balls give about 0 to the two hidden neurons; each Crate makes one of them respond. A sum is then enough to separate them. Two hidden neurons with opposite weights, then a sum: it is the XOR network of the first case, found this time by training.'),
          blocks: [{ kind: 'drawing', name: 'hiddenphotos', alt: t('Un graphique : neurone caché 1 vers la droite, neurone caché 2 vers le haut. Ball et Ball inversée sont au même point, en bas à gauche. Une Crate est à droite, l’autre en haut. Une droite passe entre les Ball et les Crate : d’un côté la zone Ball, de l’autre la zone Crate.', 'A chart: hidden neuron 1 to the right, hidden neuron 2 upwards. Ball and inverted Ball are on the same point, bottom left. One Crate is on the right, the other at the top. A straight line runs between the Balls and the Crates: on one side the Ball zone, on the other the Crate zone.') }],
        },
        {
          name: t('Un autre tirage au départ', 'Another draw at the start'),
          value: t(`{{rouge:loss ${dec(t, other.losses[STEPS], 3)}}}, ${rightOf(other.network, TRAINING)} / ${TRAINING.length}`, `{{rouge:loss ${dec(t, other.losses[STEPS], 3)}}}, ${rightOf(other.network, TRAINING)} / ${TRAINING.length}`),
          note: t(`Mêmes images, même réseau, même nombre de pas : seules les valeurs de départ changent (tirage ${STUCK_DRAW} au lieu du tirage ${DRAW}). La descente s’arrête dans un autre creux : seule Crate telle quelle fait monter la sortie, les trois autres images reçoivent la même réponse.`, `Same images, same network, same number of steps: only the starting values change (draw ${STUCK_DRAW} instead of draw ${DRAW}). The descent stops in another hollow: only Crate as it is raises the output, the three other images get the same answer.`),
          blocks: [
            {
              kind: 'rows',
              rows: FOUR.map((p, k) => ({ left: nameOf(t, p), right: `{{vert:${t('sortie', 'output')} ${dec(t, otherOutputs[k], 2)}}} · {{rose:label ${p.label}}}` })),
            },
          ],
        },
      ];
      return lines;
    },
  },

  history: [
    {
      date: '1962',
      source: { label: 'Wikipedia, Multilayer perceptron', url: 'https://en.wikipedia.org/wiki/Multilayer_perceptron#Timeline' },
      figure: 'rosenblatt',
      texts: {
        fr: { title: 'Rosenblatt : une couche du milieu que personne ne sait corriger', text: "Le perceptron décrit par [Frank Rosenblatt](https://fr.wikipedia.org/wiki/Frank_Rosenblatt) en 1958 a déjà une couche entre l'entrée et la sortie, mais ses poids sont tirés au hasard et jamais corrigés : seule la dernière couche apprend. Dans son livre de 1962, Principles of Neurodynamics, il essaie des variantes où deux couches apprennent. Il n'en tire pas de méthode générale pour entraîner plusieurs couches." },
        en: { title: 'Rosenblatt: a middle layer nobody knows how to correct', text: 'The perceptron described by [Frank Rosenblatt](https://en.wikipedia.org/wiki/Frank_Rosenblatt) in 1958 already has a layer between the input and the output, but its weights are drawn at random and never corrected: only the last layer learns. In his 1962 book, Principles of Neurodynamics, he tries variants in which two layers learn. He does not get a general method for training several layers out of them.' },
      },
    },
    {
      date: '1967',
      source: { label: 'Wikipedia, Multilayer perceptron', url: 'https://en.wikipedia.org/wiki/Multilayer_perceptron#Timeline' },
      figure: 'amari',
      texts: {
        fr: { title: 'Amari : plusieurs couches entraînées par descente de gradient', text: "Le mathématicien japonais [Shun'ichi Amari](https://fr.wikipedia.org/wiki/Shun%27ichi_Amari) décrit un réseau à plusieurs couches entraîné par une descente de gradient ; c'est le premier connu. Son étudiant Saito fait les essais sur ordinateur : un réseau à cinq couches, dont deux apprennent, classe des exemples qu'aucune frontière droite ne sépare." },
        en: { title: 'Amari: several layers trained by gradient descent', text: "The Japanese mathematician [Shun'ichi Amari](https://en.wikipedia.org/wiki/Shun%27ichi_Amari) describes a network with several layers trained by a gradient descent; it is the first one known. His student Saito runs the computer experiments: a five-layer network, two layers of which learn, classifies examples that no straight boundary separates." },
      },
    },
    {
      date: '1989',
      source: { label: 'Wikipedia, Universal approximation theorem', url: 'https://en.wikipedia.org/wiki/Universal_approximation_theorem' },
      figure: 'universal',
      texts: {
        fr: { title: 'Une seule couche cachée peut tout approcher', text: "La même année, trois démonstrations arrivent au même résultat, dont celle de [George Cybenko](https://en.wikipedia.org/wiki/George_Cybenko) : un réseau à une seule couche cachée peut approcher n'importe quelle fonction continue, d'aussi près qu'on veut, s'il a assez de neurones cachés. Le théorème dit que les bons poids existent. Il ne dit ni combien de neurones il faut, ni comment trouver ces poids." },
        en: { title: 'A single hidden layer can approximate anything', text: 'In the same year, three proofs reach the same result, among them that of [George Cybenko](https://en.wikipedia.org/wiki/George_Cybenko): a network with a single hidden layer can approximate any continuous function, as closely as wanted, if it has enough hidden neurons. The theorem says that the right weights exist. It says neither how many neurons it takes, nor how to find these weights.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/10_hidden.py' },
  results: () => {
    const { network, losses } = trained();
    const other = stuck();
    const passes = fourPasses();
    return {
      xor: { sums: XOR_ROWS.map((r) => r.sums), hidden: XOR_ROWS.map((r) => r.hidden), outputs: XOR_ROWS.map((r) => r.output), without: XOR_ROWS.map((r) => r.without), merged: MERGED },
      single: single(),
      network: {
        loss: MARKS.map((step) => losses[step]),
        'hidden weights': network.hiddenWeights,
        'hidden biases': network.hiddenBiases,
        'output weights': network.outputWeights,
        'output bias': network.outputBias,
        right: rightOf(network, TRAINING),
        test: rightOf(network, TEST),
        moved: rightOf(network, MOVED),
        hidden: passes.map((pass) => pass.hidden),
        outputs: passes.map((pass) => pass.output),
      },
      stuck: { loss: MARKS.map((step) => other.losses[step]), right: rightOf(other.network, TRAINING), test: rightOf(other.network, TEST) },
    };
  },
  lexicon: ['hidden-layer', 'neural-network', 'activation-function', 'relu', 'representation', 'gradient-descent', 'xor'],

  texts: {
    fr: {
      title: 'Les couches cachées',
      ideas: [
        "**Une {{terme:couche cachée}} est une rangée de neurones placée entre les entrées et la sortie ; l'ensemble est un {{terme:réseau de neurones}}.**\n\nChaque neurone caché calcule sa propre somme pondérée des entrées. Le neurone de sortie ne lit plus les entrées : il lit les neurones cachés.",
        "**Une {{terme:fonction d'activation}} transforme la somme de chaque neurone caché ; l'une des plus courantes, {{terme:ReLU}}, remplace une somme négative par zéro.**\n\nSans elle, deux couches à la suite valent une seule somme pondérée, et la frontière reste droite. En compositing, ReLU est un Clamp dont seul le minimum est actif, réglé à zéro.",
        "**Les sorties des neurones cachés forment une nouvelle {{terme:représentation}} de l'entrée, et personne ne l'écrit.**\n\nLes poids cachés s'apprennent par la même descente de gradient que ceux de la sortie, en même temps. Ce que mesure chaque neurone caché se lit après l'entraînement, dans ses poids.",
        "**Les poids d'une couche cachée partent de petites valeurs tirées au hasard.**\n\nS'ils partaient tous de zéro, les neurones cachés feraient le même calcul, recevraient la même correction et resteraient identiques. Selon le tirage, la descente n'arrive pas au même réglage.",
      ],
      formulaSection: {
        expr: '{{violet:h}} = ReLU( somme des {{or:w}} × {{ciel:x}} + {{or:b}} )\n\n{{vert:sortie}} = somme des {{or:v}} × {{violet:h}} + {{or:c}}',
        read: "La première ligne vaut pour chaque neurone caché, avec ses propres poids et son propre biais. La seconde est le neurone des leçons 7 et 8 ; seul ce qu'il lit a changé : les {{violet:h}} à la place des {{ciel:x}}.",
        terms: [
          { sym: 'x', name: 'entrée', text: "Un nombre par entrée : un pixel de l'image divisé par 10, ou une entrée du OU exclusif." },
          { sym: 'w', name: "poids d'un neurone caché", text: 'Un par entrée, pour chaque neurone caché : avec 64 entrées et 2 neurones cachés, 128 poids.' },
          { sym: 'b', name: "biais d'un neurone caché", text: 'Un par neurone caché, ajouté à sa somme avant ReLU.' },
          { sym: 'ReLU', name: "fonction d'activation", text: 'ReLU(s) vaut s quand s est positive, 0 sinon.' },
          { sym: 'h', name: "sortie d'un neurone caché", text: 'Ce que le neurone caché envoie à la couche suivante. Avec ReLU, jamais négative.' },
          { sym: 'v', name: 'poids de sortie', text: 'Un par neurone caché.' },
          { sym: 'c', name: 'biais de sortie', text: 'Un seul, ajouté à la somme du neurone de sortie.' },
        ],
      },
      cases: [
        { title: 'Le OU exclusif, avec deux neurones cachés', text: "Le OU exclusif de la leçon 5, qu'aucun neurone seul ne calcule. Ici, deux neurones cachés dont les {{or:poids}} sont écrits à la main, puis un neurone de sortie.", worked: 'xor' },
        { title: 'Des images inversées, sans écrire la représentation', text: "Ball, Crate et leurs images inversées : le cas que le perceptron de la leçon 5 ne classait pas. Un neurone seul d'abord, puis deux neurones cachés entraînés par descente de gradient.", worked: 'photos' },
        { title: 'Ce que la couche cachée a trouvé', text: "Le réseau entraîné du cas précédent, ouvert : les {{or:poids}} de chaque neurone caché, ce que ces neurones répondent à quatre images, et ce qui arrive avec un autre départ.", worked: 'inside' },
      ],
      code: "`relu` est la {{terme:fonction d'activation}}. Les parties 2 et 3 calculent le OU exclusif avec deux neurones cachés réglés à la main, puis sans ReLU.\n\n`forward` fait passer des images dans le réseau : les sommes des neurones cachés, leurs sorties après ReLU, puis la {{vert:sortie}}. `start` tire les poids de départ. `gradients` calcule le gradient de tous les réglages ; la leçon 11 explique d'où viennent ses lignes. `train` répète le pas de la leçon 8 sur tous les réglages. La partie 9 relance le même entraînement avec un autre tirage.",
      demo: { title: 'À toi : combien de neurones cachés ?', text: "Choisis le nombre de neurones cachés et un tirage de départ : le réseau s'entraîne aussitôt sur les seize images. Avec un seul neurone caché, aucun tirage ne les classe toutes. Avec deux, certains y arrivent ; compare avec trois et quatre." },
      history: {
        problem: "À la leçon 6, décrire l'image autrement rendait simple un problème qu'un neurone seul ne résolvait pas. Mais quelqu'un devait écrire cette description, problème par problème. La leçon 5 l'a dit : un réseau à plusieurs couches peut calculer le OU exclusif. Il reste à trouver ses poids.",
        open: "En 1962 comme en 1989, la même question revient : les bons poids existent, comment les trouver ? Pour un poids de la sortie, l'erreur dit quoi corriger. Pour un poids caché, aucun label ne dit ce que le neurone caché aurait dû répondre.\n\n**L'étape suivante, l'Idée, montre ce que calcule une couche cachée et pourquoi elle a besoin d'une fonction d'activation.**",
      },
      params: {},
    },
    en: {
      title: 'Hidden layers',
      ideas: [
        '**A {{terme:hidden layer}} is a row of neurons placed between the inputs and the output; the whole is a {{terme:neural network}}.**\n\nEach hidden neuron computes its own weighted sum of the inputs. The output neuron no longer reads the inputs: it reads the hidden neurons.',
        '**An {{terme:activation function}} transforms the sum of each hidden neuron; one of the most common, {{terme:ReLU}}, replaces a negative sum by zero.**\n\nWithout it, two layers in a row are worth a single weighted sum, and the boundary stays straight. In compositing, ReLU is a Clamp with only its minimum active, set to zero.',
        '**The outputs of the hidden neurons form a new {{terme:representation}} of the input, and nobody writes it.**\n\nThe hidden weights are learned by the same gradient descent as those of the output, at the same time. What each hidden neuron measures is read after training, in its weights.',
        '**The weights of a hidden layer start from small values drawn at random.**\n\nIf they all started from zero, the hidden neurons would do the same computation, get the same correction and stay identical. Depending on the draw, the descent does not end at the same setting.',
      ],
      formulaSection: {
        expr: '{{violet:h}} = ReLU( sum of the {{or:w}} × {{ciel:x}} + {{or:b}} )\n\n{{vert:output}} = sum of the {{or:v}} × {{violet:h}} + {{or:c}}',
        read: 'The first line holds for each hidden neuron, with its own weights and its own bias. The second one is the neuron of lessons 7 and 8; only what it reads has changed: the {{violet:h}} instead of the {{ciel:x}}.',
        terms: [
          { sym: 'x', name: 'input', text: 'One number per input: a pixel of the image divided by 10, or an input of the XOR.' },
          { sym: 'w', name: 'weight of a hidden neuron', text: 'One per input, for each hidden neuron: with 64 inputs and 2 hidden neurons, 128 weights.' },
          { sym: 'b', name: 'bias of a hidden neuron', text: 'One per hidden neuron, added to its sum before ReLU.' },
          { sym: 'ReLU', name: 'activation function', text: 'ReLU(s) is s when s is positive, 0 otherwise.' },
          { sym: 'h', name: 'output of a hidden neuron', text: 'What the hidden neuron sends to the next layer. With ReLU, never negative.' },
          { sym: 'v', name: 'output weight', text: 'One per hidden neuron.' },
          { sym: 'c', name: 'output bias', text: 'A single one, added to the sum of the output neuron.' },
        ],
      },
      cases: [
        { title: 'The XOR, with two hidden neurons', text: 'The XOR of lesson 5, which no single neuron computes. Here, two hidden neurons whose {{or:weights}} are written by hand, then an output neuron.', worked: 'xor' },
        { title: 'Inverted images, without writing the representation', text: 'Ball, Crate and their inverted images: the case the perceptron of lesson 5 could not classify. A single neuron first, then two hidden neurons trained by gradient descent.', worked: 'photos' },
        { title: 'What the hidden layer found', text: 'The trained network of the previous case, opened up: the {{or:weights}} of each hidden neuron, what these neurons answer to four images, and what happens with another start.', worked: 'inside' },
      ],
      code: '`relu` is the {{terme:activation function}}. Parts 2 and 3 compute the XOR with two hidden neurons set by hand, then without ReLU.\n\n`forward` runs images through the network: the sums of the hidden neurons, their outputs after ReLU, then the {{vert:output}}. `start` draws the starting weights. `gradients` computes the gradient of all the settings; lesson 11 explains where its lines come from. `train` repeats the step of lesson 8 on all the settings. Part 9 runs the same training again with another draw.',
      demo: { title: 'Your turn: how many hidden neurons?', text: 'Choose the number of hidden neurons and a starting draw: the network trains at once on the sixteen images. With a single hidden neuron, no draw classifies them all. With two, some get there; compare with three and four.' },
      history: {
        problem: 'In lesson 6, describing the image differently made simple a problem that a single neuron could not solve. But someone had to write this description, problem by problem. Lesson 5 said it: a network with several layers can compute the XOR. Its weights remain to be found.',
        open: 'In 1962 as in 1989, the same question comes back: the right weights exist, how can they be found? For a weight of the output, the error says what to correct. For a hidden weight, no label says what the hidden neuron should have answered.\n\n**The next step, the Idea, shows what a hidden layer computes and why it needs an activation function.**',
      },
      params: {},
    },
  },
};
