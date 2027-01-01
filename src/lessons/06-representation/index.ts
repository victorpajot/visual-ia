/**
 * Leçon 6 : changer de représentation. Le perceptron ne change pas, seuls changent les nombres qu'il reçoit :
 * le OU exclusif avec une troisième entrée écrite à la main, puis Ball, Crate et leurs images inversées
 * décrites par l'écart de chaque pixel avec le fond. Début du chapitre 2.
 */
import source from '../../../python/lecons/06_representation.py?raw';
import { BALL, CRATE, invert, type Image } from '../../engine/images';
import { errorsPerPass, modelAfter, XOR_SAMPLES } from '../../engine/limit';
import { gridOf, predict, score, total } from '../../engine/perceptron';
import { answer, gapImage, PASSES, SPOT_BALL, SPOT_CRATE, TRAINING_ALL, UNSEEN_ALL, WITH_GAP, WITH_PIXELS, XOR_THREE, type Learned, type Shown } from '../../engine/representation';
import type { Block, Env, Line, Picture } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

/** Le nombre de passages montrés avant le dernier. */
const SHOWN = 6;

const XOR_TWO_ERRORS = errorsPerPass(XOR_SAMPLES, PASSES);
const XOR_THREE_ERRORS = errorsPerPass(XOR_THREE, PASSES);
const XOR_THREE_MODEL = modelAfter(XOR_THREE, PASSES);

const num = (n: number) => (n < 0 ? `−${-n}` : String(n));
const nameOfLabel = (label: number) => (label ? 'Crate' : 'Ball');
const altOf = (t: T, object: 'ball' | 'crate', inverted: boolean) => `${object === 'ball' ? t('Un disque', 'A disc') : t('Un carré', 'A square')}${inverted ? t(' sombre sur fond clair', ', dark on a light background') : t(' clair sur fond sombre', ', light on a dark background')}`;
/** Une image et son label, en rose : la réponse attendue. */
const labelled = (t: T, item: Shown): Picture => ({ image: item.image, alt: altOf(t, item.object, item.inverted), caption: `{{rose:${nameOfLabel(item.label)}}}` });
/** Une image et la réponse d'un perceptron entraîné : verte si elle est juste, rouge sinon. */
const judged = (t: T, item: Shown, learned: Learned): Picture => {
  const out = answer(learned, item.image);
  return { image: item.image, alt: altOf(t, item.object, item.inverted), caption: `{{${out === item.label ? 'vert' : 'rouge'}:${nameOfLabel(out)}}}` };
};
const errorsText = (t: T, errors: number) => t(`${errors} erreur${errors > 1 ? 's' : ''}`, `${errors} error${errors === 1 ? '' : 's'}`);
/** Les erreurs des premiers passages, puis celles du dernier. */
const passRows = (t: T, errors: number[], shown = SHOWN): Block => ({
  kind: 'rows',
  title: t('Erreurs à chaque passage sur les exemples', 'Errors at each pass over the examples'),
  rows: [
    ...errors.slice(0, shown).map((n, k) => ({ left: t(`passage ${k + 1}`, `pass ${k + 1}`), right: errorsText(t, n), ...(n === 0 ? { tag: t('fin', 'end'), tone: 'vert' as const } : {}) })),
    ...(errors.length > shown ? [{ left: t(`passage ${errors.length}`, `pass ${errors.length}`), right: errorsText(t, errors[errors.length - 1]), tag: t('toujours pas fini', 'still not finished'), tone: 'rouge' as const }] : []),
  ],
});

/** Les quatre images du réglage « voir » : Ball, Crate, puis les deux mêmes inversées. */
const SEEN: Record<string, { object: 'ball' | 'crate'; inverted: boolean; image: Image }> = {
  ball: { object: 'ball', inverted: false, image: BALL },
  crate: { object: 'crate', inverted: false, image: CRATE },
  'ball-inverted': { object: 'ball', inverted: true, image: invert(BALL) },
  'crate-inverted': { object: 'crate', inverted: true, image: invert(CRATE) },
};
const seenName = (t: T, key: string) => `${SEEN[key].object === 'ball' ? 'Ball' : 'Crate'}${SEEN[key].inverted ? t(' inversée', ' inverted') : ''}`;

export const lesson: LessonModule = {
  id: 'representation',
  order: 6,
  params: [],
  controls: { see: 'crate-inverted' },

  ideaFigures: ['describe', 'hsv', 'same', 'separable'],
  figures: {
    describe: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('une image', 'an image'), sub: t('ce qu’on veut reconnaître', 'what is to be recognized'), arrow: t('décrite par des nombres', 'described by numbers') },
          { label: t('sa représentation', 'its representation'), sub: t('une liste de nombres : les features', 'a list of numbers: the features'), tone: 'ciel', arrow: t('le perceptron ne voit que cela', 'the perceptron sees only this') },
          { label: t('le perceptron', 'the perceptron'), sub: t('poids, somme, seuil', 'weights, sum, threshold'), tone: 'or' },
          { label: t('sa réponse', 'its answer'), tone: 'vert' },
        ],
      },
    ],
    hsv: ({ t }) => [
      {
        kind: 'rows',
        title: t('Le même pixel orange, décrit de deux façons', 'The same orange pixel, described in two ways'),
        rows: [
          { left: 'RGB', right: t('rouge {{ciel:1}} · vert {{ciel:0,5}} · bleu {{ciel:0}}', 'red {{ciel:1}} · green {{ciel:0.5}} · blue {{ciel:0}}') },
          { left: 'HSV', right: t('teinte {{ciel:30°}} · saturation {{ciel:1}} · valeur {{ciel:1}}', 'hue {{ciel:30°}} · saturation {{ciel:1}} · value {{ciel:1}}') },
        ],
      },
      {
        kind: 'rows',
        title: t('Isoler les oranges', 'Isolating the oranges'),
        rows: [
          { left: t('en RGB', 'in RGB'), right: t('une condition sur les trois canaux à la fois', 'a condition on the three channels at once') },
          { left: t('en HSV', 'in HSV'), right: t('une teinte entre 20° et 40°', 'a hue between 20° and 40°'), on: true },
        ],
      },
    ],
    same: ({ t }) => [
      { kind: 'text', text: t('Décrites par la valeur de chaque pixel : deux listes de nombres opposées.', 'Described by the value of each pixel: two opposite lists of numbers.') },
      {
        kind: 'pictures',
        items: [
          { image: CRATE, alt: altOf(t, 'crate', false), caption: 'Crate' },
          { image: invert(CRATE), alt: altOf(t, 'crate', true), caption: t('Crate inversée', 'Crate inverted') },
        ],
      },
      { kind: 'text', text: t('Décrites par l’écart de chaque pixel avec le fond : la même liste.', 'Described by the gap between each pixel and the background: the same list.') },
      {
        kind: 'pictures',
        items: [
          { image: gapImage(CRATE), alt: t('L’écart avec le fond pour Crate : un carré clair sur fond sombre', 'The gap to the background for Crate: a light square on a dark background'), caption: 'Crate' },
          { image: gapImage(invert(CRATE)), alt: t('L’écart avec le fond pour Crate inversée : le même carré clair sur fond sombre', 'The gap to the background for inverted Crate: the same light square on a dark background'), caption: t('Crate inversée', 'Crate inverted') },
        ],
      },
    ],
    separable: ({ t }) => [
      {
        kind: 'rows',
        title: t('Mêmes exemples, mêmes labels, même perceptron', 'Same examples, same labels, same perceptron'),
        rows: [
          { left: t('il reçoit la valeur des pixels', 'it receives the value of the pixels'), right: t('l’entraînement ne s’arrête pas', 'training does not stop'), tag: '✗', tone: 'rouge' },
          { left: t('il reçoit l’écart avec le fond', 'it receives the gap to the background'), right: t('l’entraînement se termine', 'training ends'), tag: '✓', tone: 'vert' },
        ],
      },
      {
        kind: 'rows',
        title: t('Qui a trouvé la seconde représentation ?', 'Who found the second representation?'),
        rows: [{ left: t('un humain, qui savait que des images seraient inversées', 'a human, who knew that some images would be inverted'), on: true }],
      },
    ],
    iris: ({ t }) => [
      {
        kind: 'rows',
        title: t('Une fleur, dans le calcul de 1936 : quatre mesures en centimètres', 'A flower, in the 1936 computation: four measurements in centimetres'),
        rows: [
          { left: t('longueur du sépale', 'sepal length') },
          { left: t('largeur du sépale', 'sepal width') },
          { left: t('longueur du pétale', 'petal length') },
          { left: t('largeur du pétale', 'petal width') },
        ],
      },
      {
        kind: 'flow',
        steps: [
          { label: t('4 mesures', '4 measurements'), tone: 'ciel', arrow: t('somme pondérée', 'weighted sum') },
          { label: t('l’espèce', 'the species'), tone: 'vert' },
        ],
      },
    ],
    random: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('400 cellules photoélectriques', '400 photocells'), sub: t('l’image', 'the image'), tone: 'ciel', arrow: t('câblage tiré au hasard, fixe', 'wiring drawn at random, fixed') },
          { label: t('512 unités intermédiaires', '512 intermediate units'), sub: t('une autre description de l’image', 'another description of the image'), tone: 'ciel', arrow: t('poids corrigés à chaque erreur', 'weights corrected at each error') },
          { label: t('8 unités de sortie', '8 output units'), sub: t('la réponse', 'the answer'), tone: 'vert' },
        ],
      },
    ],
    hog: ({ t }) => [{ kind: 'drawing', name: 'hog', alt: t('À gauche, la silhouette d’un piéton dans une photo. Au milieu, la même image découpée en cases : dans chaque case, un trait suit l’orientation du contour à cet endroit. À droite, un classifieur linéaire reçoit cette description et répond piéton ou non.', 'On the left, the outline of a pedestrian in a photo. In the middle, the same image cut into cells: in each cell, a stroke follows the orientation of the contour at that place. On the right, a linear classifier receives this description and answers pedestrian or not.') }],
  },

  worked: {
    xor: ({ t }) => {
      const pairText = (inputs: number[]) => `{{ciel:${inputs[0]}}} ${t('et', 'and')} {{ciel:${inputs[1]}}}`;
      const m = XOR_THREE_MODEL;
      const threshold = `{{or:${t('seuil', 'threshold')}}}`;
      const lines: Line[] = [
        {
          name: t('Les exemples', 'The examples'),
          value: t('label {{rose:1}} quand une seule entrée vaut 1', 'label {{rose:1}} when exactly one input is 1'),
          note: t(`Décrits par leurs deux entrées, ils ne sont pas linéairement séparables : après ${PASSES} passages, le perceptron fait encore ${XOR_TWO_ERRORS[XOR_TWO_ERRORS.length - 1]} erreurs par passage.`, `Described by their two inputs, they are not linearly separable: after ${PASSES} passes, the perceptron still makes ${XOR_TWO_ERRORS[XOR_TWO_ERRORS.length - 1]} errors per pass.`),
          blocks: [{ kind: 'rows', rows: XOR_SAMPLES.map((x) => ({ left: pairText(x.inputs), right: `label {{rose:${x.label}}}` })) }],
        },
        {
          name: t('Une troisième entrée', 'A third input'),
          value: t('« les deux » = {{ciel:entrée 1}} × {{ciel:entrée 2}}', '“both” = {{ciel:input 1}} × {{ciel:input 2}}'),
          note: t('Elle vaut 1 quand les deux entrées valent 1 : c’est le ET de la leçon 3, calculé avant le perceptron. Les labels ne changent pas.', 'It is 1 when both inputs are 1: it is the AND of lesson 3, computed before the perceptron. The labels do not change.'),
          blocks: [
            {
              kind: 'rows',
              title: t('Chaque exemple, avec sa nouvelle description', 'Each example, with its new description'),
              rows: XOR_THREE.map((x) => ({ left: `{{ciel:${x.inputs[0]}}} · {{ciel:${x.inputs[1]}}} · {{ciel:${x.inputs[2]}}}`, right: `label {{rose:${x.label}}}`, ...(x.inputs[2] ? { on: true } : {}) })),
            },
          ],
        },
        {
          name: t('L’entraînement', 'The training'),
          value: t(`{{vert:terminé au passage ${XOR_THREE_ERRORS.length}}}`, `{{vert:finished at pass ${XOR_THREE_ERRORS.length}}}`),
          note: t('La règle de correction est celle de la leçon 4, sans une ligne de plus.', 'The correction rule is the one of lesson 4, without one more line.'),
          blocks: [passRows(t, XOR_THREE_ERRORS, XOR_THREE_ERRORS.length)],
        },
        {
          name: t('Le réglage trouvé', 'The setting found'),
          value: `${t('poids', 'weights')} {{or:${num(m.weights[0])}}}, {{or:${num(m.weights[1])}}} ${t('et', 'and')} {{or:${num(m.weights[2])}}}, ${t('seuil', 'threshold')} {{or:${num(m.threshold)}}}`,
          note: t('Les deux premiers poids calculent un OU. Le poids négatif de la troisième entrée retire le cas où les deux entrées valent 1.', 'The first two weights compute an OR. The negative weight of the third input removes the case where both inputs are 1.'),
          blocks: [
            {
              kind: 'rows',
              title: t(`Avec ce réglage : ${score(m, XOR_THREE)} exemples justes sur 4`, `With this setting: ${score(m, XOR_THREE)} examples right out of 4`),
              rows: XOR_THREE.map((x) => {
                const sum = total(m, x.inputs);
                const out = predict(m, x.inputs);
                return { left: `${pairText(x.inputs)} : ${t('somme', 'sum')} ${num(sum)} ${sum >= m.threshold ? '≥' : '<'} {{or:${num(m.threshold)}}}`, right: `${t('sortie', 'output')} {{vert:${out}}}`, tag: out === x.label ? t('✓ juste', '✓ right') : t('✗ faux', '✗ wrong'), tone: out === x.label ? ('vert' as const) : ('rouge' as const) };
              }),
            },
          ],
        },
        {
          name: t('Pourquoi un réglage existe maintenant', 'Why a setting now exists'),
          value: t('la quatrième demande a son propre poids', 'the fourth demand has its own weight'),
          note: t('Dans la leçon précédente, la quatrième ligne contredisait les trois autres. Ici, {{or:w₃}} n’apparaît que dans cette ligne : assez négatif, il la satisfait sans toucher aux autres.', 'In the previous lesson, the fourth line contradicted the three others. Here, {{or:w₃}} appears only in this line: negative enough, it satisfies it without touching the others.'),
          blocks: [
            {
              kind: 'rows',
              title: t('Ce que chaque exemple demande aux poids et au seuil', 'What each example asks of the weights and the threshold'),
              rows: [
                { left: `${pairText([0, 0])}, label {{rose:0}}`, right: `0 < ${threshold}` },
                { left: `${pairText([0, 1])}, label {{rose:1}}`, right: `{{or:w₂}} ≥ ${threshold}` },
                { left: `${pairText([1, 0])}, label {{rose:1}}`, right: `{{or:w₁}} ≥ ${threshold}` },
                { left: `${pairText([1, 1])}, label {{rose:0}}`, right: `{{or:w₁}} + {{or:w₂}} + {{or:w₃}} < ${threshold}`, tag: t('possible', 'possible'), tone: 'vert' },
              ],
            },
          ],
        },
        {
          name: t('Ce que la troisième entrée a demandé', 'What the third input required'),
          value: t('savoir d’avance où était la difficulté', 'knowing in advance where the difficulty was'),
          note: t('Le perceptron a appris ses trois poids seul. La troisième entrée, elle, a été écrite à la main par quelqu’un qui savait que le cas « les deux » posait problème.', 'The perceptron learned its three weights by itself. The third input, though, was written by hand by someone who knew that the “both” case was the problem.'),
          blocks: [],
        },
      ];
      return lines;
    },

    gap: ({ t, ui }) => {
      const key = String(ui.see) in SEEN ? String(ui.see) : 'crate-inverted';
      const seen = SEEN[key];
      const lines: Line[] = [
        {
          name: t('Les exemples', 'The examples'),
          value: t(`${TRAINING_ALL.length} images, chacune avec son {{rose:label}}`, `${TRAINING_ALL.length} images, each with its {{rose:label}}`),
          note: t('Les huit exemples de la leçon 4 (tels quels, décalés, assombris), puis les huit mêmes inversés. La question reste « est-ce Crate ? ».', 'The eight examples of lesson 4 (as they are, shifted, darkened), then the same eight inverted. The question is still “is it Crate?”.'),
          blocks: [{ kind: 'pictures', even: true, items: TRAINING_ALL.map((item) => labelled(t, item)) }],
        },
        {
          name: t('Première représentation : la valeur de chaque pixel', 'First representation: the value of each pixel'),
          value: t('{{rouge:l’entraînement ne s’arrête pas}}', '{{rouge:training does not stop}}'),
          note: t(`Après ${PASSES} passages, le perceptron classe ${WITH_PIXELS.right} exemples sur ${TRAINING_ALL.length}, et ${WITH_PIXELS.unseen} images jamais vues sur ${UNSEEN_ALL.length}.`, `After ${PASSES} passes, the perceptron classifies ${WITH_PIXELS.right} examples out of ${TRAINING_ALL.length}, and ${WITH_PIXELS.unseen} images never seen out of ${UNSEEN_ALL.length}.`),
          blocks: [passRows(t, WITH_PIXELS.errors)],
        },
        {
          name: t('Seconde représentation : l’écart avec le fond', 'Second representation: the gap to the background'),
          value: t('écart = | {{ciel:pixel}} − {{ciel:fond}} |', 'gap = | {{ciel:pixel}} − {{ciel:background}} |'),
          note: t('Le fond est lu sur le pixel en haut à gauche. L’écart est la différence entre le pixel et le fond, sans son signe : c’est un Merge en mode difference entre l’image et la couleur de son fond.', 'The background is read on the top-left pixel. The gap is the difference between the pixel and the background, without its sign: it is a Merge in difference mode between the image and the colour of its background.'),
          blocks: [
            { kind: 'choice', id: 'see', label: t('Image', 'Image'), options: Object.keys(SEEN).map((value) => ({ value, label: seenName(t, value) })) },
            {
              kind: 'pictures',
              items: [
                { image: seen.image, alt: altOf(t, seen.object, seen.inverted), caption: t(`valeur des pixels, fond = ${seen.image[0][0]}`, `value of the pixels, background = ${seen.image[0][0]}`), numbers: 'all', mark: [[0, 0]] },
                { image: gapImage(seen.image), alt: t('La même image décrite par l’écart de chaque pixel avec le fond : l’objet est clair, le fond sombre', 'The same image described by the gap between each pixel and the background: the object is light, the background dark'), caption: t('écart avec le fond', 'gap to the background'), numbers: 'all' },
              ],
            },
          ],
        },
        {
          name: t('L’entraînement, avec cette représentation', 'The training, with this representation'),
          value: t(`{{vert:terminé au passage ${WITH_GAP.errors.length}}}`, `{{vert:finished at pass ${WITH_GAP.errors.length}}}`),
          note: t('Même perceptron, mêmes exemples, mêmes labels. Une image et son inverse ont maintenant la même description : il ne reste que les huit exemples de la leçon 4, chacun montré deux fois.', 'Same perceptron, same examples, same labels. An image and its inverse now have the same description: only the eight examples of lesson 4 remain, each shown twice.'),
          blocks: [passRows(t, WITH_GAP.errors)],
        },
        {
          name: t('Les poids appris', 'The weights learned'),
          value: t(`64 {{or:poids}}, {{or:seuil}} ${num(WITH_GAP.model.threshold)}`, `64 {{or:weights}}, {{or:threshold}} ${num(WITH_GAP.model.threshold)}`),
          note: t('Ce sont les poids de la leçon 4 : positifs dans les coins du carré, négatifs au centre.', 'These are the weights of lesson 4: positive in the corners of the square, negative in the centre.'),
          blocks: [{ kind: 'pictures', large: true, items: [{ image: gridOf(WITH_GAP.model.weights), alt: t('Les 64 poids appris, rangés comme l’image', 'The 64 weights learned, laid out like the image'), signed: true, numbers: 'all' }] }],
        },
        {
          name: t(`${UNSEEN_ALL.length} images jamais vues`, `${UNSEEN_ALL.length} images never seen`),
          value: `{{vert:${WITH_GAP.unseen} / ${UNSEEN_ALL.length}}}`,
          note: t('Les huit images jamais vues de la leçon 4 et leurs inverses. Sous chaque image, la réponse du perceptron.', 'The eight images never seen of lesson 4 and their inverses. Under each image, the answer of the perceptron.'),
          blocks: [{ kind: 'pictures', even: true, items: UNSEEN_ALL.map((item) => judged(t, item, WITH_GAP)) }],
        },
        {
          name: t('Ce que cette représentation ne prévoit pas', 'What this representation does not foresee'),
          value: t('{{rouge:un pixel clair dans le coin}}', '{{rouge:a light pixel in the corner}}'),
          note: t('Le fond est lu sur un seul pixel. Si ce pixel est faux, toute la description l’est : Ball est alors décrite comme une image inversée, et le perceptron répond Crate. Cette représentation répond à la difficulté prévue par son auteur, l’inversion, et à elle seule.', 'The background is read on a single pixel. If this pixel is wrong, the whole description is: Ball is then described like an inverted image, and the perceptron answers Crate. This representation answers the difficulty its author foresaw, inversion, and that one alone.'),
          blocks: [
            {
              kind: 'pictures',
              items: [
                { image: SPOT_BALL, alt: t('Ball avec un pixel clair dans le coin en haut à gauche', 'Ball with a light pixel in the top-left corner'), caption: t('Ball, un pixel clair dans le coin', 'Ball, a light pixel in the corner'), mark: [[0, 0]] },
                { image: gapImage(SPOT_BALL), alt: t('Sa description : le fond paraît clair et le disque sombre', 'Its description: the background looks light and the disc dark'), caption: `${t('sa description ; réponse :', 'its description; answer:')} {{${answer(WITH_GAP, SPOT_BALL) === 0 ? 'vert' : 'rouge'}:${nameOfLabel(answer(WITH_GAP, SPOT_BALL))}}}` },
              ],
            },
          ],
        },
      ];
      return lines;
    },
  },

  history: [
    {
      date: '1936',
      source: { label: 'Wikipedia, Iris flower data set', url: 'https://en.wikipedia.org/wiki/Iris_flower_data_set' },
      figure: 'iris',
      texts: {
        fr: { title: 'Une fleur décrite par quatre mesures', text: "Le botaniste Edgar Anderson mesure 150 iris de trois espèces : la longueur et la largeur de leurs sépales et de leurs pétales. En 1936, le statisticien [Ronald Fisher](https://en.wikipedia.org/wiki/Ronald_Fisher) se sert de ces mesures pour construire une règle qui distingue les espèces en combinant les quatre nombres. La fleur n'entre pas dans le calcul : seules y entrent quatre mesures, choisies par un botaniste." },
        en: { title: 'A flower described by four measurements', text: 'The botanist Edgar Anderson measures 150 irises of three species: the length and the width of their sepals and of their petals. In 1936, the statistician [Ronald Fisher](https://en.wikipedia.org/wiki/Ronald_Fisher) uses these measurements to build a rule that distinguishes the species by combining the four numbers. The flower does not enter the computation: only four measurements do, chosen by a botanist.' },
      },
    },
    {
      date: '1960',
      source: { label: 'Wikipedia, Perceptron, Mark I Perceptron machine', url: 'https://en.wikipedia.org/wiki/Perceptron#Mark_I_Perceptron_machine' },
      figure: 'random',
      texts: {
        fr: { title: 'Le Mark I n’apprend pas sur ses cellules', text: "Dans le Mark I Perceptron, les poids appris ne sont pas reliés aux 400 cellules photoélectriques. Les cellules passent d'abord par 512 unités intermédiaires, câblées au hasard d'après une table de nombres aléatoires, et ce câblage reste fixe. Seuls les poids placés après ces unités sont corrigés pendant l'apprentissage : la machine apprend sur une autre description de l'image, que personne n'a choisie." },
        en: { title: 'The Mark I does not learn on its photocells', text: 'In the Mark I Perceptron, the learned weights are not connected to the 400 photocells. The photocells first go through 512 intermediate units, wired at random from a table of random numbers, and this wiring stays fixed. Only the weights placed after these units are corrected during learning: the machine learns on another description of the image, which nobody chose.' },
      },
    },
    {
      date: '2005',
      source: { label: 'Wikipedia, Histogram of oriented gradients', url: 'https://en.wikipedia.org/wiki/Histogram_of_oriented_gradients' },
      figure: 'hog',
      texts: {
        fr: { title: 'Décrire une photo par l’orientation de ses contours', text: "À l'INRIA, Navneet Dalal et Bill Triggs cherchent à détecter les piétons dans des photos. Ils découpent l'image en petites cases et comptent, dans chacune, les orientations des contours : c'est le descripteur HOG. Un classifieur linéaire entraîné sur cette description dépasse les méthodes de détection existantes. La représentation a été conçue à la main, essai après essai." },
        en: { title: 'Describing a photo by the orientation of its contours', text: 'At INRIA, Navneet Dalal and Bill Triggs try to detect pedestrians in photos. They cut the image into small cells and count, in each one, the orientations of the contours: this is the HOG descriptor. A linear classifier trained on this description outperforms the existing detection methods. The representation was designed by hand, trial after trial.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/06_representation.py' },
  results: () => ({
    'xor two': { errors: XOR_TWO_ERRORS.slice(0, SHOWN), 'last errors': XOR_TWO_ERRORS[XOR_TWO_ERRORS.length - 1] },
    'xor three': { errors: XOR_THREE_ERRORS, weights: XOR_THREE_MODEL.weights, threshold: XOR_THREE_MODEL.threshold, right: score(XOR_THREE_MODEL, XOR_THREE) },
    pixels: { errors: WITH_PIXELS.errors.slice(0, SHOWN), 'last errors': WITH_PIXELS.errors[WITH_PIXELS.errors.length - 1], passes: WITH_PIXELS.errors.length, right: WITH_PIXELS.right, unseen: WITH_PIXELS.unseen },
    gap: { errors: WITH_GAP.errors, weights: gridOf(WITH_GAP.model.weights), threshold: WITH_GAP.model.threshold, right: WITH_GAP.right, unseen: WITH_GAP.unseen },
    spot: [answer(WITH_GAP, SPOT_BALL), answer(WITH_GAP, SPOT_CRATE)],
  }),
  lexicon: ['representation', 'feature', 'feature-engineering', 'linearly-separable', 'perceptron', 'xor'],

  texts: {
    fr: {
      title: 'Changer de représentation',
      ideas: [
        "**Un modèle ne reçoit pas un objet, mais des nombres qui le décrivent : sa {{terme:représentation}}.**\n\nChacun de ces nombres est une {{terme:feature}}. Jusqu'ici, les features du perceptron étaient les pixels de l'image, tels quels.",
        "**Les mêmes données peuvent se décrire par d'autres nombres, calculés à partir des premiers.**\n\nPasser de RGB à HSV ne change pas l'image, seulement les nombres qui décrivent chaque pixel. Isoler une teinte demandait une condition sur trois canaux à la fois ; elle tient alors sur un seul.",
        "**Une bonne représentation efface ce qui ne compte pas pour la question posée.**\n\nDécrites par l'écart de chaque pixel avec le fond, une image et son inverse donnent la même liste de nombres. Que l'objet soit clair ou sombre ne change plus rien.",
        "**Le perceptron ne change pas : avec la bonne représentation, le même problème devient {{terme:linéairement séparable}}.**\n\nCette représentation, un humain a dû la trouver : c'est le {{terme:feature engineering}}. Elle ne répond qu'aux difficultés qu'il a prévues.",
      ],
      cases: [
        { title: 'Le OU exclusif, avec une entrée de plus', text: "Les quatre exemples de la leçon précédente, et le même perceptron. Une troisième {{ciel:entrée}}, écrite à la main, s'ajoute aux deux premières.", worked: 'xor' },
        { title: 'Ball, Crate et leurs images inversées', text: "Le même perceptron reçoit les mêmes images décrites de deux façons : par la valeur de chaque pixel, puis par l'écart de chaque pixel avec le fond.", worked: 'gap' },
      ],
      code: "`neuron`, `train` et `score` sont ceux des leçons précédentes, sans changement. Les deux représentations sont les fonctions `pixels` et `gap`, une ligne chacune ; `learn` entraîne le même perceptron avec l'une ou l'autre.\n\nDans la partie 3, le OU exclusif reçoit sa troisième {{ciel:entrée}}, `a * b`. Dans la partie 9, un seul pixel clair dans le coin suffit à fausser `gap`.",
      demo: { title: 'À toi : tromper les deux perceptrons', text: "Les deux perceptrons ont vu les mêmes seize exemples. Le premier reçoit la valeur de chaque pixel, le second l'écart de chaque pixel avec le fond. Compose une image et compare leurs réponses : cherche celle qui trompe encore le second." },
      history: {
        problem: "Un perceptron n'apprend que ce qu'une frontière droite peut séparer. Mais ce qu'il sépare, ce sont les nombres qu'on lui donne, et ces nombres, quelqu'un les a choisis.",
        open: "Dans ces trois repères, la représentation ne vient pas de l'apprentissage : elle est choisie par un botaniste, tirée au hasard, ou conçue par des chercheurs. Reste à la faire apprendre par la machine elle-même, à partir des exemples.\n\n**L'étape suivante, l'Idée, montre ce qu'est une représentation, et ce qu'elle change pour le perceptron.**",
      },
      params: {},
    },
    en: {
      title: 'Changing the representation',
      ideas: [
        '**A model does not receive an object, but numbers that describe it: its {{terme:representation}}.**\n\nEach of these numbers is a {{terme:feature}}. So far, the features of the perceptron were the pixels of the image, as they are.',
        '**The same data can be described by other numbers, computed from the first ones.**\n\nGoing from RGB to HSV does not change the image, only the numbers that describe each pixel. Isolating a hue required a condition on three channels at once; it then fits on a single one.',
        '**A good representation erases what does not matter for the question asked.**\n\nDescribed by the gap between each pixel and the background, an image and its inverse give the same list of numbers. Whether the object is light or dark no longer changes anything.',
        '**The perceptron does not change: with the right representation, the same problem becomes {{terme:linearly separable}}.**\n\nA human had to find this representation: this is {{terme:feature engineering}}. It answers only the difficulties that this human foresaw.',
      ],
      cases: [
        { title: 'The XOR, with one more input', text: 'The four examples of the previous lesson, and the same perceptron. A third {{ciel:input}}, written by hand, is added to the first two.', worked: 'xor' },
        { title: 'Ball, Crate and their inverted images', text: 'The same perceptron receives the same images described in two ways: by the value of each pixel, then by the gap between each pixel and the background.', worked: 'gap' },
      ],
      code: '`neuron`, `train` and `score` are those of the previous lessons, unchanged. The two representations are the functions `pixels` and `gap`, one line each; `learn` trains the same perceptron with one or the other.\n\nIn part 3, the XOR receives its third {{ciel:input}}, `a * b`. In part 9, a single light pixel in the corner is enough to make `gap` wrong.',
      demo: { title: 'Your turn: fool the two perceptrons', text: 'The two perceptrons have seen the same sixteen examples. The first one receives the value of each pixel, the second one the gap between each pixel and the background. Compose an image and compare their answers: look for the one that still fools the second.' },
      history: {
        problem: 'A perceptron learns only what a straight boundary can separate. But what it separates are the numbers it is given, and somebody chose these numbers.',
        open: 'In these three milestones, the representation does not come from learning: it is chosen by a botanist, drawn at random, or designed by researchers. What remains is to have the machine itself learn it, from the examples.\n\n**The next step, the Idea, shows what a representation is, and what it changes for the perceptron.**',
      },
      params: {},
    },
  },
};
