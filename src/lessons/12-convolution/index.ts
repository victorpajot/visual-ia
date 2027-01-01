/**
 * Leçon 12 : la convolution. Un même petit filtre glisse sur toute l'image : ses poids sont partagés entre
 * toutes les positions, et un objet déplacé donne les mêmes réponses, déplacées avec lui. Le filtre est d'abord
 * écrit à la main, puis appris par rétropropagation.
 */
import source from '../../../python/lecons/12_convolution.py?raw';
import { CENTRE_BALL, CENTRE_CRATE, DRAW, DRAWS, EDGE, edgeMap, EVERYWHERE, forward, goodDraws, HAND, HIDDEN_STEPS, hiddenLoss, hiddenRight, hiddenTrained, MAP, MARKS, MOVED_CRATE, patchOf, RATE, rightOf, SETTINGS, shownMap, SPOTS, startOf, STEPS, trained, TRAINING, WIDE } from '../../engine/convolution';
import type { Image } from '../../engine/images';
import type { Env, Line } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

/** Un nombre écrit avec la virgule du lecteur, sans zéros inutiles. */
const dec = (t: T, n: number, digits = 4) => {
  const text = String(Number(n.toFixed(digits))).replace('-', '−');
  return t(text.replace('.', ','), text);
};
/** Un grand nombre entier, avec le séparateur de milliers du lecteur. */
const big = (t: T, n: number) => t(String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f'), String(n).replace(/\B(?=(\d{3})+$)/g, ','));
/** Une loss, ou « moins de 0,0001 » quand elle ne se lit plus à quatre décimales. */
const lossText = (t: T, n: number) => (n < 0.0001 ? t('moins de 0,0001', 'under 0.0001') : dec(t, n));
/** Les neuf pixels sous le filtre posé à cette position. */
const under = (row: number, column: number): [number, number][] => [0, 1, 2].flatMap((i) => [0, 1, 2].map((j): [number, number] => [row + i, column + j]));
/** Une position, comptée à partir de 1 comme dans le texte. */
const spot = (t: T, row: number, column: number) => t(`ligne ${row + 1}, colonne ${column + 1}`, `row ${row + 1}, column ${column + 1}`);
const gridCaption = (t: T) => t('or : poids positifs · gris-bleu : poids négatifs', 'gold: positive weights · grey-blue: negative weights');
const filterRows = (t: T, weights: number[][]) => weights.map((row, i) => ({ left: t(`ligne ${i + 1}`, `row ${i + 1}`), right: row.map((w) => `{{or:${dec(t, w, 2)}}}`).join(' · ') }));
const edgeAlt = (t: T) => t('Le filtre écrit à la main, trois lignes identiques : −1 à gauche, rien au milieu, +1 à droite.', 'The filter written by hand, three identical rows: −1 on the left, nothing in the middle, +1 on the right.');
const edgePicture = (t: T) => ({ image: EDGE as Image, alt: edgeAlt(t), signed: true, numbers: 'all' as const, caption: t('le filtre', 'the filter') });
const mapPicture = (t: T, image: Image, name: string) => {
  const map = edgeMap(image);
  return { image: shownMap(map), alt: t(`La feature map de ${name} : une colonne claire là où se trouve son bord gauche, du noir ailleurs.`, `The feature map of ${name}: a light column where its left edge is, black elsewhere.`), caption: t('sa feature map', 'its feature map') };
};

export const lesson: LessonModule = {
  id: 'convolution',
  order: 12,
  params: [],

  ideaFigures: ['slide', 'shared', 'moved', 'learnedfilter'],
  formulaFigure: 'oneposition',
  figures: {
    slide: ({ t }) => [
      {
        kind: 'pictures',
        items: [
          { image: CENTRE_CRATE, alt: t(`Crate dans une image de ${WIDE} pixels de côté. Un carré de neuf pixels est entouré sur son bord gauche.`, `Crate in an image ${WIDE} pixels wide. A square of nine pixels is outlined on its left edge.`), mark: under(HAND[0].row, HAND[0].column), caption: t('l’image, et neuf pixels', 'the image, and nine pixels') },
          edgePicture(t),
          { ...mapPicture(t, CENTRE_CRATE, 'Crate'), caption: t('la feature map', 'the feature map') },
        ],
      },
    ],
    shared: ({ t }) => [
      {
        kind: 'rows',
        title: t('Réglages : un poids par pixel, contre un filtre', 'Settings: one weight per pixel, against one filter'),
        rows: [
          { left: t('8 × 8 pixels', '8 × 8 pixels'), right: t(`${big(t, SETTINGS['hidden 8'])} contre ${SETTINGS.filter}`, `${big(t, SETTINGS['hidden 8'])} against ${SETTINGS.filter}`) },
          { left: t('16 × 16 pixels', '16 × 16 pixels'), right: t(`${big(t, SETTINGS['hidden 16'])} contre ${SETTINGS.filter}`, `${big(t, SETTINGS['hidden 16'])} against ${SETTINGS.filter}`) },
          { left: t('2 048 × 1 080 pixels', '2,048 × 1,080 pixels'), right: t(`${big(t, SETTINGS['hidden 2K'])} contre ${SETTINGS.filter}`, `${big(t, SETTINGS['hidden 2K'])} against ${SETTINGS.filter}`), on: true },
        ],
      },
    ],
    moved: ({ t }) => [
      {
        kind: 'pictures',
        even: true,
        items: [
          { image: CENTRE_CRATE, alt: t('Crate au centre de l’image.', 'Crate in the centre of the image.'), caption: 'Crate' },
          { ...mapPicture(t, CENTRE_CRATE, 'Crate'), caption: t(`plus forte : ${dec(t, HAND[0].value)}`, `strongest: ${dec(t, HAND[0].value)}`) },
          { image: MOVED_CRATE, alt: t('Crate déplacée vers le haut et vers la droite.', 'Crate moved up and to the right.'), caption: t('Crate déplacée', 'Crate moved') },
          { ...mapPicture(t, MOVED_CRATE, t('Crate déplacée', 'Crate moved')), caption: t(`plus forte : ${dec(t, HAND[1].value)}`, `strongest: ${dec(t, HAND[1].value)}`) },
        ],
      },
    ],
    learnedfilter: ({ t }) => {
      const { net } = trained();
      return [
        {
          kind: 'pictures',
          items: [
            { image: startOf(DRAW).weights, alt: t('Le filtre au départ : neuf poids tirés au hasard, positifs et négatifs mêlés.', 'The filter at the start: nine weights drawn at random, positive and negative mixed.'), signed: true, caption: t('au départ', 'at the start') },
            { image: net.weights, alt: t('Le filtre après l’entraînement : un poids positif fort au centre, des poids négatifs au-dessus et à gauche.', 'The filter after training: a strong positive weight in the centre, negative weights above and on the left.'), signed: true, caption: t(`après ${STEPS} pas`, `after ${STEPS} steps`) },
          ],
        },
      ];
    },
    oneposition: ({ t }) => {
      const patch = patchOf(CENTRE_CRATE, HAND[0].row, HAND[0].column);
      const line = (i: number) => EDGE[i].map((w, j) => `{{or:${w < 0 ? `(${dec(t, w)})` : dec(t, w)}}} × {{ciel:${dec(t, patch[i][j] / 10)}}}`).join(' + ');
      const sumOf = (i: number) => EDGE[i].reduce((sum, w, j) => sum + (w * patch[i][j]) / 10, 0);
      return [
        {
          kind: 'rows',
          title: t(`Crate, le filtre posé à la ${spot(t, HAND[0].row, HAND[0].column)}`, `Crate, the filter placed at ${spot(t, HAND[0].row, HAND[0].column)}`),
          rows: [
            ...[0, 1, 2].map((i) => ({ left: t(`ligne ${i + 1}`, `row ${i + 1}`), right: `${line(i)} = ${dec(t, sumOf(i))}` })),
            { left: t('somme', 'sum'), right: `${[0, 1, 2].map((i) => dec(t, sumOf(i))).join(' + ')} = {{violet:${dec(t, HAND[0].value)}}}`, on: true },
          ],
        },
      ];
    },
    hubel: ({ t }) => [
      {
        kind: 'rows',
        title: t('Un neurone du cortex visuel du chat', 'One neuron of the visual cortex of the cat'),
        rows: [
          { left: t('ligne à un certain angle', 'line at a certain angle'), right: t('répond fort', 'responds strongly'), tag: '✓', tone: 'vert' },
          { left: t('même ligne, autre angle', 'same line, other angle'), right: t('répond peu', 'responds little'), tag: '✗', tone: 'rouge' },
          { left: t('ligne hors de sa zone', 'line outside its region'), right: t('ne répond pas', 'does not respond'), tag: '✗', tone: 'rouge' },
        ],
      },
    ],
    neocognitron: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('l’image', 'the image'), tone: 'ciel', arrow: t('lue par', 'read by') },
          { label: t('des cellules S', 'S-cells'), sub: t('chacune regarde une petite zone, avec les mêmes poids partout', 'each looks at a small region, with the same weights everywhere'), tone: 'violet', arrow: t('puis', 'then') },
          { label: t('des cellules C', 'C-cells'), sub: t('elles tolèrent un petit déplacement du motif', 'they tolerate a small shift of the pattern'), tone: 'violet' },
        ],
      },
    ],
    lecun: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('des codes postaux écrits à la main', 'ZIP codes written by hand'), sub: t('fournis par la poste des États-Unis', 'supplied by the US Postal Service'), tone: 'ciel', arrow: t('lus par', 'read by') },
          { label: t('un réseau à convolutions', 'a network with convolutions'), sub: t('ses filtres sont appris par rétropropagation', 'its filters are learned by backpropagation'), tone: 'violet', arrow: t('résultat', 'result') },
          { label: t('1 % d’erreur', '1% of errors'), sub: t('environ 9 % des chiffres sont écartés comme illisibles', 'about 9% of the digits are set aside as unreadable'), tone: 'vert' },
        ],
      },
    ],
  },

  worked: {
    byhand: ({ t }) => {
      const [crate, moved, ball] = HAND;
      const patch = patchOf(CENTRE_CRATE, crate.row, crate.column);
      const lineSum = (i: number) => EDGE[i].reduce((sum, w, j) => sum + (w * patch[i][j]) / 10, 0);
      const lines: Line[] = [
        {
          name: t('L’image', 'The image'),
          value: t(`${WIDE} × ${WIDE} pixels`, `${WIDE} × ${WIDE} pixels`),
          note: t(`Crate, l’image 8 × 8 des leçons précédentes, posée dans une image plus grande. Les neuf pixels entourés sont ceux que le filtre recouvre à la ${spot(t, crate.row, crate.column)}. Comme à la leçon 8, chaque pixel est divisé par 10 avant le calcul.`, `Crate, the 8 × 8 image of the previous lessons, placed in a larger image. The nine outlined pixels are those the filter covers at ${spot(t, crate.row, crate.column)}. As in lesson 8, each pixel is divided by 10 before the computation.`),
          blocks: [{ kind: 'pictures', large: true, items: [{ image: CENTRE_CRATE, alt: t(`Crate dans une image de ${WIDE} pixels de côté. Neuf pixels sont entourés sur son bord gauche : deux colonnes noires, une colonne claire.`, `Crate in an image ${WIDE} pixels wide. Nine pixels are outlined on its left edge: two black columns, one light column.`), mark: under(crate.row, crate.column), numbers: 'marked' }] }],
        },
        {
          name: t('Le filtre', 'The filter'),
          value: t('neuf {{or:poids}}, écrits à la main', 'nine {{or:weights}}, written by hand'),
          note: t('−1 à gauche, +1 à droite : la somme est grande quand les pixels de droite sont plus clairs que ceux de gauche. C’est un filtre de détection de bords, comme celui d’un EdgeDetect.', '−1 on the left, +1 on the right: the sum is large when the pixels on the right are lighter than those on the left. It is an edge detection filter, like that of an EdgeDetect.'),
          blocks: [{ kind: 'pictures', items: [edgePicture(t)] }],
        },
        {
          name: t('Une position', 'One position'),
          value: t(`somme {{violet:${dec(t, crate.value)}}}`, `sum {{violet:${dec(t, crate.value)}}}`),
          note: t('Chaque poids multiplie le pixel qu’il recouvre, et les neuf produits s’additionnent. Ce filtre n’a pas de biais.', 'Each weight multiplies the pixel it covers, and the nine products are added up. This filter has no bias.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                ...[0, 1, 2].map((i) => ({ left: t(`ligne ${i + 1}`, `row ${i + 1}`), right: `${EDGE[i].map((w, j) => `{{or:${w < 0 ? `(${dec(t, w)})` : dec(t, w)}}} × {{ciel:${dec(t, patch[i][j] / 10)}}}`).join(' + ')} = ${dec(t, lineSum(i))}` })),
                { left: t('somme', 'sum'), right: `${[0, 1, 2].map((i) => dec(t, lineSum(i))).join(' + ')} = {{violet:${dec(t, crate.value)}}}`, on: true },
              ],
            },
          ],
        },
        {
          name: t('Toutes les positions', 'All the positions'),
          value: t(`${MAP} × ${MAP} sommes`, `${MAP} × ${MAP} sums`),
          note: t(`Le filtre tient à ${MAP} positions par ligne et sur ${MAP} lignes. Après ReLU, ces sommes forment la {{violet:feature map}} : claire le long du bord gauche de Crate, noire ailleurs. Le bord droit donne des sommes négatives, que ReLU remplace par 0.`, `The filter fits at ${MAP} positions per row and on ${MAP} rows. After ReLU, these sums make up the {{violet:feature map}}: light along the left edge of Crate, black elsewhere. The right edge gives negative sums, which ReLU replaces by 0.`),
          blocks: [{ kind: 'pictures', items: [{ image: CENTRE_CRATE, alt: t('Crate au centre de l’image.', 'Crate in the centre of the image.'), caption: 'Crate' }, mapPicture(t, CENTRE_CRATE, 'Crate')] }],
        },
        {
          name: t('Crate déplacée', 'Crate moved'),
          value: t(`plus forte réponse : {{violet:${dec(t, moved.value)}}}`, `strongest answer: {{violet:${dec(t, moved.value)}}}`),
          note: t(`Les mêmes neuf pixels se retrouvent sous le filtre, à une autre position : la feature map est la même, déplacée comme l’objet. La plus forte réponse passe de la ${spot(t, crate.row, crate.column)} à la ${spot(t, moved.row, moved.column)}, et garde sa valeur.`, `The same nine pixels end up under the filter, at another position: the feature map is the same, moved like the object. The strongest answer goes from ${spot(t, crate.row, crate.column)} to ${spot(t, moved.row, moved.column)}, and keeps its value.`),
          blocks: [{ kind: 'pictures', items: [{ image: MOVED_CRATE, alt: t('Crate déplacée vers le haut et vers la droite.', 'Crate moved up and to the right.'), caption: t('Crate déplacée', 'Crate moved') }, mapPicture(t, MOVED_CRATE, t('Crate déplacée', 'Crate moved'))] }],
        },
        {
          name: t('Et Ball ?', 'And Ball?'),
          value: t(`plus forte réponse : {{violet:${dec(t, ball.value)}}}`, `strongest answer: {{violet:${dec(t, ball.value)}}}`),
          note: t('Ball a aussi un bord gauche : ce filtre lui répond autant qu’à Crate. Il ne sert pas à les distinguer. Quel filtre faut-il ? Le cas suivant laisse l’entraînement le trouver.', 'Ball has a left edge too: this filter responds to it as much as to Crate. It is of no use to tell them apart. Which filter is needed? The next case lets the training find it.'),
          blocks: [{ kind: 'pictures', items: [{ image: CENTRE_BALL, alt: t('Ball au centre de l’image.', 'Ball in the centre of the image.'), caption: 'Ball' }, mapPicture(t, CENTRE_BALL, 'Ball')] }],
        },
      ];
      return lines;
    },

    learned: ({ t }) => {
      const { net, losses } = trained();
      const start = startOf(DRAW);
      const ball = forward(net, CENTRE_BALL);
      const crate = forward(net, CENTRE_CRATE);
      const hidden = hiddenTrained();
      const crateRight = hiddenRight(hidden, EVERYWHERE.filter((e) => e.label === 1));
      const learnedMap = (image: Image, name: string, value: number) => ({ image: shownMap(forward(net, image).map, crate.value), alt: t(`La feature map de ${name} avec le filtre appris, sur la même échelle de gris pour les deux objets.`, `The feature map of ${name} with the learned filter, on the same grey scale for both objects.`), caption: t(`plus forte : ${dec(t, value, 2)}`, `strongest: ${dec(t, value, 2)}`) });
      const lines: Line[] = [
        {
          name: t('Les exemples', 'The examples'),
          value: t(`${TRAINING.length} images`, `${TRAINING.length} images`),
          note: t(`Ball et Crate à ${SPOTS.length} positions de l’image ${WIDE} × ${WIDE}. Le label : 1 pour Crate, 0 pour Ball.`, `Ball and Crate at ${SPOTS.length} positions of the ${WIDE} × ${WIDE} image. The label: 1 for Crate, 0 for Ball.`),
          blocks: [{ kind: 'pictures', even: true, items: [TRAINING[0], TRAINING[1], TRAINING[6], TRAINING[7]].map((e) => ({ image: e.image, alt: t(`${e.label ? 'Crate' : 'Ball'}, à l’une des positions d’entraînement.`, `${e.label ? 'Crate' : 'Ball'}, at one of the training positions.`), caption: e.label ? 'Crate' : 'Ball' })) }],
        },
        {
          name: t('Le réseau', 'The network'),
          value: t(`${SETTINGS.filter} réglages`, `${SETTINGS.filter} settings`),
          note: t('Un filtre de neuf {{or:poids}} et son {{or:biais}}, ReLU, la plus forte réponse de la feature map (max pooling), puis une {{vert:sortie}} avec son poids et son biais.', 'One filter of nine {{or:weights}} and its {{or:bias}}, ReLU, the strongest answer of the feature map (max pooling), then an {{vert:output}} with its weight and its bias.'),
          blocks: [
            {
              kind: 'flow',
              steps: [
                { label: t('image', 'image'), tone: 'ciel' },
                { label: t('filtre', 'filter'), sub: 'ReLU', tone: 'or' },
                { label: 'max', sub: t('pooling', 'pooling'), tone: 'violet' },
                { label: t('sortie', 'output'), tone: 'vert' },
              ],
            },
          ],
        },
        {
          name: t('Le départ', 'The start'),
          value: t(`un tirage au hasard, {{rouge:loss ${dec(t, losses[0])}}}`, `a random draw, {{rouge:loss ${dec(t, losses[0])}}}`),
          note: t('Les neuf poids du filtre et le poids de la sortie sont tirés entre −0,5 et 0,5. Les deux biais partent de 0.', 'The nine weights of the filter and the weight of the output are drawn between −0.5 and 0.5. The two biases start from 0.'),
          blocks: [{ kind: 'pictures', items: [{ image: start.weights, alt: t('Le filtre au départ : neuf poids tirés au hasard, positifs et négatifs mêlés.', 'The filter at the start: nine weights drawn at random, positive and negative mixed.'), signed: true, caption: gridCaption(t) }] }],
        },
        {
          name: t('L’entraînement', 'The training'),
          value: t(`learning rate ${dec(t, RATE)}, ${STEPS} pas`, `learning rate ${dec(t, RATE)}, ${STEPS} steps`),
          note: t('La rétropropagation de la leçon 11. Le max pooling ne fait remonter le signal d’erreur que vers la position de la plus forte réponse : le {{orange:gradient}} du filtre est ce signal multiplié par les neuf pixels de cette position.', 'The backpropagation of lesson 11. Max pooling sends the error signal back to the position of the strongest answer alone: the {{orange:gradient}} of the filter is this signal multiplied by the nine pixels of that position.'),
          blocks: [{ kind: 'rows', rows: MARKS.map((step) => ({ left: step ? t(`après ${step} pas`, `after ${step} steps`) : t('au départ', 'at the start'), right: `{{rouge:loss ${lossText(t, losses[step])}}}` })) }],
        },
        {
          name: t('Le filtre trouvé', 'The filter found'),
          value: t('un coin en haut à gauche', 'a top left corner'),
          note: t(`Un poids fort et positif au centre, des poids négatifs au-dessus et à gauche : la somme est grande quand un pixel clair a du noir au-dessus de lui et à sa gauche. Personne n’a écrit ce filtre. Son {{or:biais}} : ${dec(t, net.bias, 2)}.`, `A strong positive weight in the centre, negative weights above and on the left: the sum is large when a light pixel has black above it and on its left. Nobody wrote this filter. Its {{or:bias}}: ${dec(t, net.bias, 2)}.`),
          blocks: [
            { kind: 'pictures', items: [{ image: net.weights, alt: t('Le filtre après l’entraînement : un poids positif fort au centre, des poids négatifs au-dessus et à gauche.', 'The filter after training: a strong positive weight in the centre, negative weights above and on the left.'), signed: true, caption: gridCaption(t) }] },
            { kind: 'rows', rows: filterRows(t, net.weights) },
          ],
        },
        {
          name: t('Ball et Crate, vues par ce filtre', 'Ball and Crate, seen by this filter'),
          value: t(`{{vert:sorties}} ${dec(t, ball.output, 2)} et ${dec(t, crate.output, 2)}`, `{{vert:outputs}} ${dec(t, ball.output, 2)} and ${dec(t, crate.output, 2)}`),
          note: t(`Le coin de Crate est franc : la plus forte réponse vaut ${dec(t, crate.value, 2)}. Celui de Ball est arrondi : ${dec(t, ball.value, 2)}. La sortie multiplie cette valeur par ${dec(t, net.outputWeight, 2)} et ajoute ${dec(t, net.outputBias, 2)}.`, `The corner of Crate is sharp: the strongest answer is ${dec(t, crate.value, 2)}. That of Ball is rounded: ${dec(t, ball.value, 2)}. The output multiplies this value by ${dec(t, net.outputWeight, 2)} and adds ${dec(t, net.outputBias, 2)}.`),
          blocks: [
            {
              kind: 'pictures',
              even: true,
              items: [
                { image: CENTRE_BALL, alt: t('Ball au centre de l’image.', 'Ball in the centre of the image.'), caption: 'Ball' },
                learnedMap(CENTRE_BALL, 'Ball', ball.value),
                { image: CENTRE_CRATE, alt: t('Crate au centre de l’image.', 'Crate in the centre of the image.'), caption: 'Crate' },
                learnedMap(CENTRE_CRATE, 'Crate', crate.value),
              ],
            },
          ],
        },
        {
          name: t('À toutes les positions', 'At all the positions'),
          value: t(`${rightOf(net, TRAINING)} / ${TRAINING.length} à l’entraînement, ${rightOf(net, EVERYWHERE)} / ${EVERYWHERE.length} partout`, `${rightOf(net, TRAINING)} / ${TRAINING.length} in training, ${rightOf(net, EVERYWHERE)} / ${EVERYWHERE.length} everywhere`),
          note: t(`Le test : Ball et Crate aux ${EVERYWHERE.length / 2} positions qui leur laissent au moins deux pixels de fond de chaque côté. Ce n’est pas une chance : à ces positions, le filtre recouvre les mêmes pixels, donc la plus forte réponse et la sortie sont les mêmes qu’à l’entraînement.`, `The test: Ball and Crate at the ${EVERYWHERE.length / 2} positions that leave them at least two background pixels on each side. This is not luck: at these positions, the filter covers the same pixels, so the strongest answer and the output are the same as in training.`),
          blocks: [],
        },
        {
          name: t('Le réseau de la leçon 10', 'The network of lesson 10'),
          value: t(`${hiddenRight(hidden, TRAINING)} / ${TRAINING.length} à l’entraînement, ${hiddenRight(hidden, EVERYWHERE)} / ${EVERYWHERE.length} partout`, `${hiddenRight(hidden, TRAINING)} / ${TRAINING.length} in training, ${hiddenRight(hidden, EVERYWHERE)} / ${EVERYWHERE.length} everywhere`),
          note: t(`Deux neurones cachés reliés à chaque pixel, soit ${big(t, SETTINGS['hidden 16'])} réglages, entraînés sur les mêmes ${TRAINING.length} images pendant ${HIDDEN_STEPS} pas : {{rouge:loss}} ${lossText(t, hiddenLoss())}. Ses poids tiennent à la place exacte des pixels : ailleurs, il répond Ball presque partout, et ne reconnaît Crate qu’à ${crateRight} positions sur ${EVERYWHERE.length / 2}.`, `Two hidden neurons joined to each pixel, that is ${big(t, SETTINGS['hidden 16'])} settings, trained on the same ${TRAINING.length} images for ${HIDDEN_STEPS} steps: {{rouge:loss}} ${lossText(t, hiddenLoss())}. Its weights depend on the exact place of the pixels: elsewhere, it answers Ball almost everywhere, and recognises Crate at ${crateRight} positions out of ${EVERYWHERE.length / 2}.`),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t(`un filtre, ${SETTINGS.filter} réglages`, `one filter, ${SETTINGS.filter} settings`), right: `${rightOf(net, EVERYWHERE)} / ${EVERYWHERE.length}`, tag: '✓', tone: 'vert' },
                { left: t(`un poids par pixel, ${big(t, SETTINGS['hidden 16'])} réglages`, `one weight per pixel, ${big(t, SETTINGS['hidden 16'])} settings`), right: `${hiddenRight(hidden, EVERYWHERE)} / ${EVERYWHERE.length}`, tag: '✗', tone: 'rouge' },
              ],
            },
          ],
        },
        {
          name: t('D’autres tirages', 'Other draws'),
          value: t(`${goodDraws()} sur ${DRAWS}`, `${goodDraws()} out of ${DRAWS}`),
          note: t(`Sur les ${DRAWS} premiers tirages de départ, ${goodDraws()} donnent un filtre qui classe les ${TRAINING.length} images, donc toutes les positions. Ces filtres ne se lisent pas tous aussi bien que celui-ci.`, `Of the first ${DRAWS} starting draws, ${goodDraws()} give a filter that classifies the ${TRAINING.length} images, hence all the positions. These filters are not all as easy to read as this one.`),
          blocks: [],
        },
      ];
      return lines;
    },

    count: ({ t }) => {
      const row = (left: string, key: 'hidden 8' | 'hidden 16' | 'hidden 2K', on = false) => ({ left, right: t(`${big(t, SETTINGS[key])} contre ${SETTINGS.filter}`, `${big(t, SETTINGS[key])} against ${SETTINGS.filter}`), on });
      const lines: Line[] = [
        {
          name: t('Un poids par pixel', 'One weight per pixel'),
          value: t('le réseau de la leçon 10', 'the network of lesson 10'),
          note: t('Deux neurones cachés, chacun avec un {{or:poids}} par pixel et un biais, puis une sortie à deux poids et un biais : deux fois le nombre de pixels, plus cinq.', 'Two hidden neurons, each with one {{or:weight}} per pixel and a bias, then an output with two weights and a bias: twice the number of pixels, plus five.'),
          blocks: [],
        },
        {
          name: t('Un filtre', 'One filter'),
          value: t(`${SETTINGS.filter} réglages`, `${SETTINGS.filter} settings`),
          note: t('Neuf poids et un biais pour le filtre, un poids et un biais pour la sortie. La taille de l’image n’entre pas dans ce compte.', 'Nine weights and a bias for the filter, one weight and a bias for the output. The size of the image does not enter into this count.'),
          blocks: [],
        },
        {
          name: t('Selon la taille de l’image', 'According to the size of the image'),
          value: t('un poids par pixel contre un filtre', 'one weight per pixel against one filter'),
          note: t('La dernière ligne est une image en 2K, avec une seule valeur par pixel. Avec trois couleurs par pixel, le premier nombre triple encore.', 'The last row is a 2K image, with a single value per pixel. With three colours per pixel, the first number triples again.'),
          blocks: [{ kind: 'rows', rows: [row(t('8 × 8 pixels', '8 × 8 pixels'), 'hidden 8'), row(t('16 × 16 pixels', '16 × 16 pixels'), 'hidden 16'), row(t('2 048 × 1 080 pixels', '2,048 × 1,080 pixels'), 'hidden 2K', true)] }],
        },
      ];
      return lines;
    },
  },

  history: [
    {
      date: '1959',
      source: { label: 'Wikipedia, David H. Hubel', url: 'https://en.wikipedia.org/wiki/David_H._Hubel' },
      figure: 'hubel',
      texts: {
        fr: { title: 'Hubel et Wiesel : des neurones qui regardent une petite zone', text: "[David Hubel](https://fr.wikipedia.org/wiki/David_Hubel) et [Torsten Wiesel](https://en.wikipedia.org/wiki/Torsten_Wiesel) placent une microélectrode dans le cortex visuel d'un chat anesthésié, et projettent des motifs clairs et sombres sur un écran devant lui. Certains neurones répondent fort à une ligne inclinée à un certain angle, d'autres à un autre angle. Chaque neurone ne réagit qu'à une petite zone du champ visuel. Ces travaux leur valent le prix Nobel de médecine en 1981." },
        en: { title: 'Hubel and Wiesel: neurons that look at a small region', text: '[David Hubel](https://en.wikipedia.org/wiki/David_H._Hubel) and [Torsten Wiesel](https://en.wikipedia.org/wiki/Torsten_Wiesel) insert a microelectrode into the visual cortex of an anaesthetised cat, and project patterns of light and dark on a screen in front of it. Some neurons respond strongly to a line at a certain angle, others to another angle. Each neuron only reacts to a small region of the visual field. This work earns them the Nobel Prize in Medicine in 1981.' },
      },
    },
    {
      date: '1980',
      source: { label: 'Wikipedia, Convolutional neural network', url: 'https://en.wikipedia.org/wiki/Convolutional_neural_network#History' },
      figure: 'neocognitron',
      texts: {
        fr: { title: 'Fukushima : les mêmes poids à toutes les positions', text: "Au Japon, [Kunihiko Fukushima](https://en.wikipedia.org/wiki/Kunihiko_Fukushima) publie le néocognitron, un réseau inspiré des travaux de Hubel et Wiesel. Dans ses couches de cellules S, chaque cellule regarde une petite zone de la couche précédente, et toutes partagent les mêmes poids : ce qu'on appellera une couche de convolution. Ses cellules C tolèrent un petit déplacement du motif. Il sert à reconnaître des caractères japonais écrits à la main, mais il n'est pas entraîné par rétropropagation." },
        en: { title: 'Fukushima: the same weights at all the positions', text: 'In Japan, [Kunihiko Fukushima](https://en.wikipedia.org/wiki/Kunihiko_Fukushima) publishes the neocognitron, a network inspired by the work of Hubel and Wiesel. In its layers of S-cells, each cell looks at a small region of the previous layer, and they all share the same weights: what will later be called a convolutional layer. Its C-cells tolerate a small shift of the pattern. It is used to recognise Japanese characters written by hand, but it is not trained by backpropagation.' },
      },
    },
    {
      date: '1989',
      source: { label: 'Wikipedia, LeNet', url: 'https://en.wikipedia.org/wiki/LeNet' },
      figure: 'lecun',
      texts: {
        fr: { title: 'LeCun : des filtres appris par rétropropagation', text: "Aux Bell Labs, [Yann LeCun](https://fr.wikipedia.org/wiki/Yann_Le_Cun) et son équipe entraînent par rétropropagation un réseau à convolutions, filtres compris, pour lire les chiffres de codes postaux écrits à la main, fournis par la poste des États-Unis. Le réseau se trompe sur 1 % des chiffres, après en avoir écarté environ 9 % comme illisibles. À partir de 1996, un réseau de cette famille lit les montants de chèques dans des banques américaines." },
        en: { title: 'LeCun: filters learned by backpropagation', text: 'At Bell Labs, [Yann LeCun](https://en.wikipedia.org/wiki/Yann_LeCun) and his team train by backpropagation a network with convolutions, filters included, to read the digits of ZIP codes written by hand, supplied by the US Postal Service. The network is wrong on 1% of the digits, after setting aside about 9% of them as unreadable. From 1996, a network of this family reads the amounts of cheques in American banks.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/12_convolution.py' },
  results: () => {
    const { net, losses } = trained();
    const seen = [forward(net, CENTRE_BALL), forward(net, CENTRE_CRATE)];
    const start = startOf(DRAW);
    return {
      hand: { sum: HAND[0].value, strongest: HAND.map((s) => s.value), where: HAND.map((s) => [s.row, s.column]) },
      start: { filter: start.weights, 'output weight': start.outputWeight },
      loss: MARKS.map((step) => losses[step]),
      filter: net.weights,
      bias: net.bias,
      'output weight': net.outputWeight,
      'output bias': net.outputBias,
      strongest: seen.map((s) => s.value),
      where: seen.map((s) => [s.row, s.column]),
      outputs: seen.map((s) => s.output),
      right: { training: rightOf(net, TRAINING), everywhere: rightOf(net, EVERYWHERE) },
      draws: goodDraws(),
      hidden: { loss: hiddenLoss(), training: hiddenRight(hiddenTrained(), TRAINING), everywhere: hiddenRight(hiddenTrained(), EVERYWHERE) },
      settings: SETTINGS,
    };
  },
  lexicon: ['convolution', 'filter', 'feature-map', 'max-pooling', 'cnn', 'backpropagation', 'relu'],

  texts: {
    fr: {
      title: 'La convolution',
      ideas: [
        "**Une {{terme:convolution}} fait glisser un petit {{terme:filtre}} sur l'image : à chaque position, la somme pondérée des pixels qu'il recouvre.**\n\nCes sommes forment une nouvelle image, la {{terme:feature map}}, forte là où le motif du filtre est présent. En compositing, c'est un node Matrix : un Blur et un EdgeDetect sont des convolutions.",
        "**Le filtre garde les mêmes poids à toutes les positions : le nombre de réglages ne dépend plus de la taille de l'image.**\n\nUn neurone caché relié à chaque pixel a un poids par pixel. Le filtre en a neuf, pour une vignette comme pour une image en pleine résolution.",
        "**Un objet déplacé donne les mêmes réponses, déplacées avec lui.**\n\nLe {{terme:max pooling}} ne garde que la plus forte réponse de la feature map. Cette valeur ne dépend plus de la place de l'objet.",
        "**Les poids du filtre ne sont plus écrits à la main : ils partent d'un tirage au hasard et s'apprennent par rétropropagation.**\n\nLes poids d'un Blur ont été choisis par la personne qui l'a programmé ; ici, les exemples les fixent. Un réseau fait de tels filtres est un {{terme:CNN}}, convolutional neural network.",
      ],
      formulaSection: {
        expr: "somme en (r, c) = somme des {{or:w}}(i, j) × {{ciel:x}}(r + i, c + j) + {{or:b}}\n\n{{violet:feature map}} = ReLU(somme)\n\n{{violet:plus forte}} = max de la feature map\n\n{{vert:sortie}} = {{or:v}} × {{violet:plus forte}} + {{or:c}}",
        read: "i et j parcourent les trois lignes et les trois colonnes du filtre. Les mêmes neuf poids w servent à toutes les positions (r, c) : c'est ce partage qui fait la convolution.",
        terms: [
          { sym: '(r, c)', name: 'la position du filtre', text: "La ligne et la colonne du pixel sous le coin en haut à gauche du filtre. Sur une image de 16 pixels de côté, un filtre 3 × 3 tient à 14 × 14 positions." },
          { sym: 'x(r + i, c + j)', name: "un pixel de l'image, divisé par 10", text: "L'un des neuf pixels que le filtre recouvre à cette position." },
          { sym: 'w(i, j)', name: 'un poids du filtre', text: "Le poids de la ligne i et de la colonne j du filtre. Il multiplie le pixel qu'il recouvre." },
          { sym: 'b', name: 'le biais du filtre', text: 'Un seul nombre, ajouté à la somme à toutes les positions.' },
          { sym: 'plus forte', name: 'le max pooling', text: "La plus forte réponse : la plus grande valeur de la feature map, où qu'elle se trouve." },
          { sym: 'v, c', name: 'le poids et le biais de la sortie', text: 'Comme à la leçon 10 : la sortie est une somme pondérée de ce que la couche précédente envoie, ici un seul nombre.' },
        ],
      },
      cases: [
        { title: 'Un filtre écrit à la main', text: "Crate dans une image plus grande, et un {{terme:filtre}} de détection de bords. Le calcul à une position, puis la {{terme:feature map}} entière, puis Crate déplacée.", worked: 'byhand' },
        { title: 'Un filtre appris', text: "Ball et Crate à quatre positions. Le filtre part d'un tirage au hasard ; la rétropropagation le règle. Puis le test à toutes les positions, et le réseau de la leçon 10 sur les mêmes images.", worked: 'learned' },
        { title: 'Compter les réglages', text: "Un {{or:poids}} par pixel, ou un filtre pour toute l'image : le compte, pour trois tailles d'image.", worked: 'count' },
      ],
      code: "`convolve` fait glisser le filtre : une boucle sur ses neuf poids, chacun multipliant d'un coup tous les pixels qu'il rencontre. `strongest_of` est le {{terme:max pooling}}. La partie 3 applique le filtre écrit à la main à Crate, à Crate déplacée et à Ball.\n\n`forward` et `backward` sont les deux passes de la leçon 11 pour ce réseau : dans `backward`, le gradient du filtre ne vient que de la position la plus forte. La partie 5 entraîne le filtre, la partie 7 entraîne le réseau de la leçon 10 sur les mêmes images.",
      demo: { title: 'À toi : déplacer l’objet', text: "Choisis Ball ou Crate et déplace-la dans l'image. Regarde la {{terme:feature map}} du filtre appris suivre l'objet, et compare les deux {{vert:sorties}} : celle du filtre, et celle du réseau de la leçon 10." },
      history: {
        problem: "À la leçon 10, chaque neurone caché a un poids par pixel. Ce choix a deux coûts. Le nombre de réglages grandit avec l'image : pour une image en 2K, plus de deux millions de poids par neurone caché. Et ce qu'un poids apprend à un endroit de l'image ne sert pas ailleurs : un objet déplacé n'est plus reconnu.",
        open: "En 1989, un réseau apprend ses propres filtres. Mais un filtre de neuf pixels ne voit qu'un détail : un bord, un coin. Pour reconnaître une forme entière, il faut empiler ces couches, et les réseaux à beaucoup de couches restent longs et difficiles à entraîner.\n\n**L'étape suivante, l'Idée, montre comment un seul petit filtre lit toute l'image.**",
      },
      params: {},
    },
    en: {
      title: 'Convolution',
      ideas: [
        '**A {{terme:convolution}} slides a small {{terme:filter}} over the image: at each position, the weighted sum of the pixels it covers.**\n\nThese sums make up a new image, the {{terme:feature map}}, strong where the pattern of the filter is present. In compositing, it is a Matrix node: a Blur and an EdgeDetect are convolutions.',
        '**The filter keeps the same weights at all the positions: the number of settings no longer depends on the size of the image.**\n\nA hidden neuron joined to each pixel has one weight per pixel. The filter has nine, for a thumbnail as for a full resolution image.',
        '**An object that has moved gives the same answers, moved with it.**\n\n{{terme:Max pooling}} keeps the strongest answer of the feature map and drops the rest. This value no longer depends on the place of the object.',
        '**The weights of the filter are no longer written by hand: they start from a random draw and are learned by backpropagation.**\n\nThe weights of a Blur were chosen by the person who programmed it; here, the examples set them. A network made of such filters is a {{terme:CNN}}, convolutional neural network.',
      ],
      formulaSection: {
        expr: 'sum at (r, c) = sum of the {{or:w}}(i, j) × {{ciel:x}}(r + i, c + j) + {{or:b}}\n\n{{violet:feature map}} = ReLU(sum)\n\n{{violet:strongest}} = max of the feature map\n\n{{vert:output}} = {{or:v}} × {{violet:strongest}} + {{or:c}}',
        read: 'i and j go through the three rows and the three columns of the filter. The same nine weights w are used at all the positions (r, c): this sharing is what makes the convolution.',
        terms: [
          { sym: '(r, c)', name: 'the position of the filter', text: 'The row and the column of the pixel under the top left corner of the filter. On an image 16 pixels wide, a 3 × 3 filter fits at 14 × 14 positions.' },
          { sym: 'x(r + i, c + j)', name: 'a pixel of the image, divided by 10', text: 'One of the nine pixels the filter covers at this position.' },
          { sym: 'w(i, j)', name: 'a weight of the filter', text: 'The weight of row i and column j of the filter. It multiplies the pixel it covers.' },
          { sym: 'b', name: 'the bias of the filter', text: 'A single number, added to the sum at all the positions.' },
          { sym: 'strongest', name: 'max pooling', text: 'The strongest answer: the largest value of the feature map, wherever it is.' },
          { sym: 'v, c', name: 'the weight and the bias of the output', text: 'As in lesson 10: the output is a weighted sum of what the previous layer sends, here a single number.' },
        ],
      },
      cases: [
        { title: 'A filter written by hand', text: 'Crate in a larger image, and an edge detection {{terme:filter}}. The computation at one position, then the whole {{terme:feature map}}, then Crate moved.', worked: 'byhand' },
        { title: 'A learned filter', text: 'Ball and Crate at four positions. The filter starts from a random draw; backpropagation sets it. Then the test at all the positions, and the network of lesson 10 on the same images.', worked: 'learned' },
        { title: 'Counting the settings', text: 'One {{or:weight}} per pixel, or one filter for the whole image: the count, for three image sizes.', worked: 'count' },
      ],
      code: '`convolve` slides the filter: a loop over its nine weights, each one multiplying in one go all the pixels it meets. `strongest_of` is the {{terme:max pooling}}. Part 3 applies the filter written by hand to Crate, to Crate moved and to Ball.\n\n`forward` and `backward` are the two passes of lesson 11 for this network: in `backward`, the gradient of the filter comes from the strongest position alone. Part 5 trains the filter, part 7 trains the network of lesson 10 on the same images.',
      demo: { title: 'Your turn: moving the object', text: 'Choose Ball or Crate and move it in the image. Watch the {{terme:feature map}} of the learned filter follow the object, and compare the two {{vert:outputs}}: that of the filter, and that of the network of lesson 10.' },
      history: {
        problem: 'In lesson 10, each hidden neuron has one weight per pixel. This choice has two costs. The number of settings grows with the image: for a 2K image, more than two million weights per hidden neuron. And what a weight learns at one place of the image is of no use elsewhere: an object that has moved is no longer recognised.',
        open: 'In 1989, a network learns its own filters. But a filter of nine pixels only sees a detail: an edge, a corner. To recognise a whole shape, these layers have to be stacked, and networks with many layers remain slow and hard to train.\n\n**The next step, the Idea, shows how a single small filter reads the whole image.**',
      },
      params: {},
    },
  },
};
