/**
 * Leçon 5 : la limite du perceptron. Un seul neurone sépare ses entrées par une frontière droite. Le OU
 * exclusif, puis Ball et Crate avec leurs images inversées, ne se séparent par aucune : l'entraînement de la
 * leçon 4 ne s'arrête jamais. Fin du chapitre 1.
 */
import source from '../../../python/lecons/05_limit.py?raw';
import { WHITE, type Image } from '../../engine/images';
import { bestScore, errorsPerPass, modelAfter, NEGATIVE_SAMPLES, NEGATIVES, settings, XOR_SAMPLES, type Negative } from '../../engine/limit';
import { blank, gridOf, OR_SAMPLES, predict, score, train, type Correction, type Model } from '../../engine/perceptron';
import type { Block, Env, Line, Picture } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

/** Le nombre de passages laissés à l'entraînement, et le nombre de passages montrés. */
const PASSES = 100;
const SHOWN = 6;
/** Les réglages essayés un par un : poids et seuil entiers de −REACH à REACH. */
const REACH = 3;

const OR_ERRORS = errorsPerPass(OR_SAMPLES, PASSES);
const XOR_ERRORS = errorsPerPass(XOR_SAMPLES, PASSES);
const XOR_MODEL = modelAfter(XOR_SAMPLES, PASSES);
/** Un passage du OU exclusif, une fois la suite installée : ses quatre corrections ramènent au réglage de départ. */
const LOOP_PASS = 3;
const LOOP: Correction[] = train(XOR_SAMPLES, blank(2), LOOP_PASS).corrections.filter((c) => c.pass === LOOP_PASS);
const IMAGE_ERRORS = errorsPerPass(NEGATIVE_SAMPLES, PASSES);
const IMAGE_MODEL = modelAfter(NEGATIVE_SAMPLES, PASSES);

const num = (n: number) => (n < 0 ? `−${-n}` : String(n));
const signed = (n: number) => (n > 0 ? `+${n}` : num(n));
const nameOfLabel = (label: number) => (label ? 'Crate' : 'Ball');
const white: Image = Array.from({ length: 8 }, () => Array<number>(8).fill(WHITE));

const nameOf = (t: T, item: Negative) => `${item.object === 'ball' ? 'Ball' : 'Crate'}${item.inverted ? t(' inversée', ' inverted') : ''}`;
const altOf = (t: T, item: Negative) => `${item.object === 'ball' ? t('Un disque', 'A disc') : t('Un carré', 'A square')}${item.inverted ? t(' sombre sur fond clair', ', dark on a light background') : t(' clair sur fond sombre', ', light on a dark background')}`;
/** Une image et son label, en rose : la réponse attendue. */
const labelled = (t: T, item: Negative): Picture => ({ image: item.image, alt: altOf(t, item), caption: `{{rose:${nameOfLabel(item.label)}}}${item.inverted ? t(', inversée', ', inverted') : ''}` });
/** Une image et la réponse du modèle : verte si elle est juste, rouge sinon. */
const judged = (t: T, item: Negative, model: Model): Picture => {
  const out = predict(model, item.image.flat());
  return { image: item.image, alt: altOf(t, item), caption: `{{${out === item.label ? 'vert' : 'rouge'}:${nameOfLabel(out)}}}` };
};
const errorsText = (t: T, errors: number) => t(`${errors} erreur${errors > 1 ? 's' : ''}`, `${errors} error${errors === 1 ? '' : 's'}`);
/** Les erreurs des premiers passages, puis celles du dernier. */
const passRows = (t: T, errors: number[]): Block => ({
  kind: 'rows',
  title: t('Erreurs à chaque passage sur les exemples', 'Errors at each pass over the examples'),
  rows: [
    ...errors.slice(0, SHOWN).map((n, k) => ({ left: t(`passage ${k + 1}`, `pass ${k + 1}`), right: errorsText(t, n), ...(n === 0 ? { tag: t('fin', 'end'), tone: 'vert' as const } : {}) })),
    ...(errors.length > SHOWN ? [{ left: t(`passage ${errors.length}`, `pass ${errors.length}`), right: errorsText(t, errors[errors.length - 1]), tag: t('toujours pas fini', 'still not finished'), tone: 'rouge' as const }] : []),
  ],
});

export const lesson: LessonModule = {
  id: 'limit',
  order: 5,
  params: [],
  controls: { xorStep: 1 },

  ideaFigures: ['lineor', 'linemove', 'linexor', 'cause'],
  figures: {
    lineor: ({ t }) => [{ kind: 'drawing', name: 'lineor', alt: t('Un graphique à deux entrées avec les quatre exemples du OU. Une droite laisse d’un côté l’exemple 0 et 0, de label 0, et de l’autre les trois exemples de label 1.', 'A graph with two inputs and the four examples of the OR. A straight line leaves on one side the example 0 and 0, of label 0, and on the other the three examples of label 1.') }],
    linemove: ({ t }) => [{ kind: 'drawing', name: 'linemove', alt: t('Le même graphique avec trois droites : la frontière, la même décalée par un seuil plus haut, et une autre orientée autrement par d’autres poids.', 'The same graph with three lines: the boundary, the same one shifted by a higher threshold, and another one turned by other weights.') }],
    linexor: ({ t }) => [{ kind: 'drawing', name: 'linexor', alt: t('Les quatre exemples du OU exclusif : les deux exemples de label 1 sont sur une diagonale, les deux de label 0 sur l’autre. La droite tracée en classe trois sur quatre.', 'The four examples of the XOR: the two examples of label 1 are on one diagonal, the two of label 0 on the other. The line drawn classifies three out of four.') }],
    cause: ({ t }) => [
      {
        kind: 'rows',
        title: t('Le perceptron se trompe encore : que faire ?', 'The perceptron is still wrong: what to do?'),
        rows: [
          { left: t('ses exemples ne montraient pas ce cas', 'its examples did not show this case'), right: t('ajouter des exemples', 'add examples') },
          { left: t('aucune frontière droite ne sépare les exemples', 'no straight boundary separates the examples'), right: t('changer la description des entrées, ou le calcul', 'change the description of the inputs, or the computation'), on: true },
        ],
      },
    ],
    promise: ({ t }) => [
      {
        kind: 'rows',
        title: t('Ce que la machine saura faire, selon l’article de 1958', 'What the machine will be able to do, according to the 1958 article'),
        rows: [
          { left: t('marcher', 'walk') },
          { left: t('parler', 'talk') },
          { left: t('voir', 'see') },
          { left: t('écrire', 'write') },
          { left: t('se reproduire', 'reproduce itself') },
          { left: t('avoir conscience de son existence', 'be conscious of its existence') },
        ],
      },
      {
        kind: 'rows',
        title: t('Ce qu’elle fait en 1958', 'What it does in 1958'),
        rows: [{ left: t('ranger des exemples en deux groupes', 'sort examples into two groups'), on: true }],
      },
    ],
    book: ({ t }) => [
      {
        kind: 'rows',
        title: t('En 1969', 'In 1969'),
        rows: [
          { left: t('un perceptron à une seule couche', 'a single-layer perceptron'), right: t('ne peut pas apprendre le OU exclusif', 'cannot learn the XOR'), tag: t('démontré', 'proved'), tone: 'rouge' },
          { left: t('un réseau à plusieurs couches', 'a network with several layers'), right: t('peut le calculer, mais personne ne sait l’entraîner', 'can compute it, but nobody knows how to train it'), tag: t('ouvert', 'open'), tone: 'or' },
        ],
      },
    ],
    after: ({ t }) => [
      {
        kind: 'rows',
        title: t('Après le livre', 'After the book'),
        rows: [
          { left: '1969', right: t('parution de « Perceptrons »', '“Perceptrons” is published') },
          { left: '1971', right: t('mort de Frank Rosenblatt', 'death of Frank Rosenblatt') },
          { left: t('années 1970', '1970s'), right: t('peu de financements pour les réseaux de neurones', 'little funding for neural networks') },
          { left: t('milieu des années 1980', 'mid-1980s'), right: t('l’intérêt revient', 'interest comes back'), on: true },
        ],
      },
    ],
  },

  worked: {
    xor: ({ t, ui }) => {
      const k = Math.min(LOOP.length, Math.max(1, Number(ui.xorStep)));
      const c = LOOP[k - 1];
      const s = XOR_SAMPLES[c.sample];
      const pairText = (inputs: number[]) => `{{ciel:${inputs[0]}}} ${t('et', 'and')} {{ciel:${inputs[1]}}}`;
      const modelText = (m: Model) => `${t('poids', 'weights')} {{or:${num(m.weights[0])}}} ${t('et', 'and')} {{or:${num(m.weights[1])}}}, ${t('seuil', 'threshold')} {{or:${num(m.threshold)}}}`;
      const right = score(c.after, XOR_SAMPLES);
      /** Les exemples que la correction a déréglés : justes avant, faux après. */
      const broken = XOR_SAMPLES.filter((x) => predict(c.before, x.inputs) === x.label && predict(c.after, x.inputs) !== x.label).length;
      const effect =
        broken === 0
          ? t('L’exemple corrigé est maintenant juste. Les trois autres ne changent pas.', 'The corrected example is now right. The three others do not change.')
          : broken === 1
            ? t('L’exemple corrigé est maintenant juste, mais un autre ne l’est plus.', 'The corrected example is now right, but another one no longer is.')
            : t('L’exemple corrigé est maintenant juste, mais deux autres ne le sont plus.', 'The corrected example is now right, but two others no longer are.');
      const lines: Line[] = [
        {
          name: t('Les exemples', 'The examples'),
          value: t('label {{rose:1}} quand une seule entrée vaut 1', 'label {{rose:1}} when exactly one input is 1'),
          blocks: [{ kind: 'rows', rows: XOR_SAMPLES.map((x) => ({ left: pairText(x.inputs), right: `label {{rose:${x.label}}}` })) }],
        },
        {
          name: t('L’entraînement', 'The training'),
          value: t('{{rouge:il ne s’arrête pas}}', '{{rouge:it does not stop}}'),
          note: t(`Le script s’arrête de lui-même après ${PASSES} passages. Avec les exemples du OU, ${OR_ERRORS.length} passages suffisaient.`, `The script stops by itself after ${PASSES} passes. With the examples of the OR, ${OR_ERRORS.length} passes were enough.`),
          blocks: [passRows(t, XOR_ERRORS)],
        },
        {
          name: t(`Le passage ${LOOP_PASS}, correction par correction`, `Pass ${LOOP_PASS}, correction by correction`),
          value: t(`n° ${k} sur ${LOOP.length}`, `no. ${k} of ${LOOP.length}`),
          blocks: [{ kind: 'stepper', id: 'xorStep', label: t('Correction n°', 'Correction no.'), min: 1, max: LOOP.length, tone: 'rouge' }],
        },
        { name: t('Avant', 'Before'), value: modelText(c.before), blocks: [] },
        {
          name: t('L’exemple qui fait erreur', 'The example that goes wrong'),
          value: `${t('somme', 'sum')} ${num(c.total)} ${c.total >= c.before.threshold ? '≥' : '<'} {{or:${num(c.before.threshold)}}} → {{vert:${c.output}}}`,
          note: `${t('Entrées :', 'Inputs:')} ${pairText(s.inputs)}. ${t('Label :', 'Label:')} {{rose:${s.label}}}. ${t('Erreur :', 'Error:')} {{rouge:${signed(c.error)}}}.`,
          blocks: [],
        },
        {
          name: t('Après la correction', 'After the correction'),
          value: modelText(c.after),
          note:
            k === LOOP.length
              ? `${effect} ${t('Ce réglage est celui du début du passage : les passages suivants referont les mêmes corrections, sans fin.', 'This setting is the one at the start of the pass: the next passes will make the same corrections again, without end.')}`
              : effect,
          blocks: [
            {
              kind: 'rows',
              title: t(`Avec ce réglage : ${right} exemple${right > 1 ? 's' : ''} juste${right > 1 ? 's' : ''} sur 4`, `With this setting: ${right} example${right === 1 ? '' : 's'} right out of 4`),
              rows: XOR_SAMPLES.map((x) => {
                const out = predict(c.after, x.inputs);
                return { left: `${pairText(x.inputs)}, label {{rose:${x.label}}}`, right: `${t('sortie', 'output')} {{vert:${out}}}`, tag: out === x.label ? t('✓ juste', '✓ right') : t('✗ faux', '✗ wrong'), tone: out === x.label ? ('vert' as const) : ('rouge' as const) };
              }),
            },
          ],
        },
        {
          name: t('Pourquoi aucun réglage ne convient', 'Why no setting works'),
          value: t('les quatre exemples se contredisent', 'the four examples contradict one another'),
          note: t(
            'Les trois premières lignes donnent {{or:w₁}} + {{or:w₂}} ≥ 2 × {{or:seuil}}, avec un seuil au-dessus de 0 : la somme dépasse donc le seuil. La quatrième ligne demande le contraire.',
            'The first three lines give {{or:w₁}} + {{or:w₂}} ≥ 2 × {{or:threshold}}, with a threshold above 0: so the sum is above the threshold. The fourth line asks for the opposite.',
          ),
          blocks: [
            {
              kind: 'rows',
              title: t('Ce que chaque exemple demande aux poids et au seuil', 'What each example asks of the weights and the threshold'),
              rows: [
                { left: `${pairText([0, 0])}, label {{rose:0}}`, right: `0 < {{or:${t('seuil', 'threshold')}}}` },
                { left: `${pairText([0, 1])}, label {{rose:1}}`, right: `{{or:w₂}} ≥ {{or:${t('seuil', 'threshold')}}}` },
                { left: `${pairText([1, 0])}, label {{rose:1}}`, right: `{{or:w₁}} ≥ {{or:${t('seuil', 'threshold')}}}` },
                { left: `${pairText([1, 1])}, label {{rose:0}}`, right: `{{or:w₁}} + {{or:w₂}} < {{or:${t('seuil', 'threshold')}}}`, tag: t('impossible', 'impossible'), tone: 'rouge' },
              ],
            },
          ],
        },
        {
          name: t(`Tous les réglages entiers de −${REACH} à ${REACH}`, `Every whole setting from −${REACH} to ${REACH}`),
          value: t(`au mieux {{rouge:${bestScore(XOR_SAMPLES, REACH)} / 4}}`, `at best {{rouge:${bestScore(XOR_SAMPLES, REACH)} / 4}}`),
          note: t(`Le script essaie les ${settings(REACH).length} réglages un par un. Sur le OU, le meilleur classe ${bestScore(OR_SAMPLES, REACH)} exemples sur 4.`, `The script tries the ${settings(REACH).length} settings one by one. On the OR, the best one classifies ${bestScore(OR_SAMPLES, REACH)} examples out of 4.`),
          blocks: [],
        },
      ];
      return lines;
    },

    negative: ({ t }) => {
      const [ball, crate, ballInverted, crateInverted] = NEGATIVES;
      const plus = (item: Negative, sign: string): Picture => ({ image: item.image, alt: altOf(t, item), caption: `${sign}${nameOf(t, item)}` });
      const whitePicture: Picture = { image: white, alt: t('Une image toute blanche', 'An all-white image'), caption: t('= blanc partout', '= white everywhere') };
      return [
        {
          name: t('Les exemples', 'The examples'),
          value: t('4 images, chacune avec son {{rose:label}}', '4 images, each with its {{rose:label}}'),
          note: t('La question reste « est-ce Crate ? » : le label vaut 1 pour Crate, 0 pour Ball, que l’image soit inversée ou non.', 'The question is still “is it Crate?”: the label is 1 for Crate, 0 for Ball, whether the image is inverted or not.'),
          blocks: [{ kind: 'pictures', even: true, items: NEGATIVES.map((item) => labelled(t, item)) }],
        },
        {
          name: t('L’entraînement', 'The training'),
          value: t(`{{rouge:${IMAGE_ERRORS[0]} erreurs}} à chaque passage`, `{{rouge:${IMAGE_ERRORS[0]} errors}} at each pass`),
          note: t('À la fin de chaque passage, les 64 poids et le seuil sont revenus à 0 : les quatre corrections s’annulent.', 'At the end of each pass, the 64 weights and the threshold are back at 0: the four corrections cancel out.'),
          blocks: [passRows(t, IMAGE_ERRORS)],
        },
        {
          name: t(`Après ${PASSES} passages`, `After ${PASSES} passes`),
          value: `{{rouge:${score(IMAGE_MODEL, NEGATIVE_SAMPLES)} / 4}}`,
          note: t('Avec des poids et un seuil à 0, le perceptron répond Crate à tout. Sous chaque image, sa réponse.', 'With weights and a threshold at 0, the perceptron answers Crate to everything. Under each image, its answer.'),
          blocks: [{ kind: 'pictures', even: true, items: NEGATIVES.map((item) => judged(t, item, IMAGE_MODEL)) }],
        },
        {
          name: t('Pourquoi aucun réglage ne convient', 'Why no setting works'),
          value: t('une image et son inverse se complètent', 'an image and its inverse complete each other'),
          note: t(
            'Pixel par pixel, Ball plus Ball inversée donne une image toute blanche, et Crate plus Crate inversée donne la même. Pour répondre Crate aux deux images de Crate, la somme pondérée de cette image blanche doit atteindre deux fois le seuil. Pour répondre Ball aux deux images de Ball, elle doit rester en dessous.',
            'Pixel by pixel, Ball plus inverted Ball gives an all-white image, and Crate plus inverted Crate gives the same one. To answer Crate to both images of Crate, the weighted sum of this white image has to reach twice the threshold. To answer Ball to both images of Ball, it has to stay below.',
          ),
          blocks: [
            { kind: 'pictures', items: [plus(ball, ''), plus(ballInverted, '+ '), whitePicture] },
            { kind: 'pictures', items: [plus(crate, ''), plus(crateInverted, '+ '), whitePicture] },
          ],
        },
        {
          name: t('Ce qui a changé', 'What has changed'),
          value: t('un pixel clair ne veut plus dire la même chose', 'a light pixel no longer means the same thing'),
          note: t(
            'Dans Crate, les coins du carré sont clairs ; dans Crate inversée, ils sont sombres. Un poids fixe par pixel ne peut pas servir les deux images. La forme, elle, se lit toujours : décrire l’image autrement est le sujet de la leçon suivante.',
            'In Crate, the corners of the square are light; in inverted Crate, they are dark. One fixed weight per pixel cannot serve both images. The shape, though, can still be read: describing the image differently is the subject of the next lesson.',
          ),
          blocks: [],
        },
      ];
    },
  },

  history: [
    {
      date: '1958',
      source: { label: 'Wikipedia, Perceptron, History', url: 'https://en.wikipedia.org/wiki/Perceptron#History' },
      figure: 'promise',
      texts: {
        fr: { title: 'Une machine qui saura marcher, parler, voir', text: "En juillet 1958, la Navy, qui finance les travaux de Rosenblatt, présente le perceptron à la presse. Le New York Times du 8 juillet le décrit comme l'embryon d'un ordinateur dont la Navy attend qu'il sache « marcher, parler, voir, écrire, se reproduire et avoir conscience de son existence ». Ces déclarations déclenchent une vive controverse parmi les chercheurs en IA." },
        en: { title: 'A machine that will walk, talk, see', text: 'In July 1958, the Navy, which funds the work of Rosenblatt, presents the perceptron to the press. The New York Times of July 8 describes it as the embryo of a computer that the Navy expects “will be able to walk, talk, see, write, reproduce itself and be conscious of its existence”. These statements set off a heated controversy among AI researchers.' },
      },
    },
    {
      date: '1969',
      source: { label: 'Wikipedia, Perceptrons (book)', url: 'https://en.wikipedia.org/wiki/Perceptrons_(book)' },
      figure: 'book',
      texts: {
        fr: { title: '« Perceptrons » : ce qu’un perceptron ne peut pas apprendre', text: "Marvin Minsky et Seymour Papert publient « Perceptrons », un livre dédié à Rosenblatt. Ils y démontrent qu'un [perceptron à une seule couche](https://en.wikipedia.org/wiki/Perceptron) ne peut pas apprendre certaines fonctions, dont le OU exclusif : répondre oui quand une seule de deux entrées est active. Un réseau à plusieurs couches peut calculer cette fonction, mais personne ne sait alors comment l'entraîner." },
        en: { title: '“Perceptrons”: what a perceptron cannot learn', text: 'Marvin Minsky and Seymour Papert publish “Perceptrons”, a book dedicated to Rosenblatt. In it they prove that a [single-layer perceptron](https://en.wikipedia.org/wiki/Perceptron) cannot learn some functions, among them the XOR: answering yes when exactly one of two inputs is active. A network with several layers can compute this function, but nobody knows at the time how to train it.' },
      },
    },
    {
      date: '1971',
      source: { label: 'Wikipedia, AI winter', url: 'https://en.wikipedia.org/wiki/AI_winter' },
      figure: 'after',
      texts: {
        fr: { title: 'L’intérêt pour les réseaux de neurones retombe', text: "[Frank Rosenblatt](https://en.wikipedia.org/wiki/Frank_Rosenblatt) meurt en 1971, deux ans après la parution du livre. Pendant les années 1970 et le début des années 1980, les projets de réseaux de neurones trouvent difficilement des financements importants. L'intérêt revient au milieu des années 1980, quand des chercheurs montrent comment entraîner des réseaux à plusieurs couches." },
        en: { title: 'Interest in neural networks drops', text: '[Frank Rosenblatt](https://en.wikipedia.org/wiki/Frank_Rosenblatt) dies in 1971, two years after the book comes out. During the 1970s and the early 1980s, neural network projects find it hard to get major funding. Interest comes back in the mid-1980s, when researchers show how to train networks with several layers.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/05_limit.py' },
  results: () => ({
    'or errors': OR_ERRORS,
    xor: { errors: XOR_ERRORS.slice(0, SHOWN), 'last errors': XOR_ERRORS[XOR_ERRORS.length - 1], weights: XOR_MODEL.weights, threshold: XOR_MODEL.threshold, right: score(XOR_MODEL, XOR_SAMPLES) },
    settings: settings(REACH).length,
    'best or': bestScore(OR_SAMPLES, REACH),
    'best xor': bestScore(XOR_SAMPLES, REACH),
    images: { errors: IMAGE_ERRORS.slice(0, SHOWN), 'last errors': IMAGE_ERRORS[IMAGE_ERRORS.length - 1], weights: gridOf(IMAGE_MODEL.weights), threshold: IMAGE_MODEL.threshold, right: score(IMAGE_MODEL, NEGATIVE_SAMPLES) },
  }),
  lexicon: ['decision-boundary', 'linearly-separable', 'xor', 'perceptron', 'weight', 'threshold', 'training'],

  texts: {
    fr: {
      title: 'La limite du perceptron',
      ideas: [
        "**Un perceptron range tout ce qu'on lui montre en deux groupes, séparés par une {{terme:frontière de décision}} droite.**\n\nAvec deux entrées, cette frontière est une droite sur un graphique : d'un côté il répond oui, de l'autre non. Avec les pixels d'une image, on ne peut plus la dessiner, mais elle reste droite, sans courbe ni coude.",
        "**Les {{or:poids}} orientent la frontière, le {{or:seuil}} la décale.**\n\nEntraîner un perceptron, c'est déplacer cette frontière jusqu'à ce que chaque exemple soit du bon côté.",
        "**Le {{terme:OU exclusif}} n'est pas {{terme:linéairement séparable}} : aucune frontière droite ne range ses exemples.**\n\nIl demande de répondre oui quand une seule des deux entrées est active. C'est la limite d'un luma key à un seul seuil : il garde ce qui dépasse le seuil, jamais les seules valeurs moyennes.",
        "**Dans ce cas, l'entraînement ne s'arrête jamais, et ajouter des exemples n'y change rien.**\n\nLa limite ne vient pas des exemples mais du calcul : une seule somme pondérée, comparée à un seul seuil.",
      ],
      cases: [
        { title: 'Le OU exclusif', text: "Quatre exemples, deux {{ciel:entrées}}, et la règle de correction de la leçon précédente. Cette fois, l'entraînement ne trouve aucun réglage.", worked: 'xor' },
        { title: 'Ball, Crate et leurs images inversées', text: 'La même question, « est-ce Crate ? », sur quatre images : Ball et Crate, puis les deux mêmes inversées. Un œil humain les reconnaît sans peine.', worked: 'negative' },
      ],
      code: "`train` est la fonction de la leçon précédente, avec une limite, `max_passes` : sur certains exemples, elle ne s'arrêterait jamais. Elle rend le nombre d'{{rouge:erreurs}} de chaque passage.\n\nSur le OU, les erreurs tombent à 0. Sur le OU exclusif et sur les images inversées, elles ne baissent pas. La partie 5 essaie un par un tous les réglages à poids et seuil entiers de −3 à 3 : aucun ne classe les quatre exemples du OU exclusif.",
      demo: { title: 'À toi : chercher la frontière', text: "Choisis ce que le neurone doit apprendre, puis règle ses deux {{or:poids}} et son {{or:seuil}}. La zone verte est celle où il répond 1. Cherche un réglage qui met les quatre exemples du bon côté : pour le OU, pour le ET, puis pour le OU exclusif." },
      history: {
        problem: "Le perceptron corrige ses poids à chaque erreur. En 1962, il est démontré qu'il finit par classer tous ses exemples sans erreur, à une condition : que des poids capables de le faire existent. Pour certains problèmes, ces poids n'existent pas. Lesquels ?",
        open: "Un perceptron à une seule couche n'apprend que ce qu'une frontière droite peut séparer. Deux pistes restent ouvertes : décrire autrement les entrées, ou relier plusieurs couches de neurones, ce que personne ne sait entraîner avant les années 1980. Les chapitres suivants les prennent l'une après l'autre.\n\n**L'étape suivante, l'Idée, montre ce qu'est cette frontière droite, et ce qu'elle ne peut pas séparer.**",
      },
      params: {},
    },
    en: {
      title: 'The limit of the perceptron',
      ideas: [
        '**A perceptron sorts everything it is shown into two groups, separated by a straight {{terme:decision boundary}}.**\n\nWith two inputs, this boundary is a straight line on a graph: on one side it answers yes, on the other no. With the pixels of an image, it can no longer be drawn, but it stays straight, with no curve and no bend.',
        '**The {{or:weights}} turn the boundary, the {{or:threshold}} shifts it.**\n\nTraining a perceptron means moving this boundary until each example is on the right side.',
        '**The {{terme:XOR}} is not {{terme:linearly separable}}: no straight boundary sorts its examples.**\n\nIt asks to answer yes when exactly one of the two inputs is active. This is the limit of a luma key with a single threshold: it keeps what is above the threshold, never the middle values alone.',
        '**In that case, training never stops, and adding examples changes nothing.**\n\nThe limit does not come from the examples but from the computation: a single weighted sum, compared with a single threshold.',
      ],
      cases: [
        { title: 'The XOR', text: 'Four examples, two {{ciel:inputs}}, and the correction rule of the previous lesson. This time, training finds no setting.', worked: 'xor' },
        { title: 'Ball, Crate and their inverted images', text: 'The same question, “is it Crate?”, on four images: Ball and Crate, then the same two inverted. A human eye recognizes them without effort.', worked: 'negative' },
      ],
      code: '`train` is the function of the previous lesson, with a limit, `max_passes`: on some examples, it would never stop. It returns the number of {{rouge:errors}} of each pass.\n\nOn the OR, the errors drop to 0. On the XOR and on the inverted images, they do not go down. Part 5 tries one by one every setting with whole weights and threshold from −3 to 3: none classifies the four examples of the XOR.',
      demo: { title: 'Your turn: look for the boundary', text: 'Choose what the neuron has to learn, then set its two {{or:weights}} and its {{or:threshold}}. The green area is where it answers 1. Look for a setting that puts the four examples on the right side: for the OR, for the AND, then for the XOR.' },
      history: {
        problem: 'The perceptron corrects its weights at each error. In 1962, it is proved that it ends up classifying all its examples without error, on one condition: that weights able to do so exist. For some problems, no such weights exist. Which ones?',
        open: 'A single-layer perceptron learns only what a straight boundary can separate. Two paths remain open: describing the inputs differently, or linking several layers of neurons, which nobody knows how to train before the 1980s. The next chapters take them one after the other.\n\n**The next step, the Idea, shows what this straight boundary is, and what it cannot separate.**',
      },
      params: {},
    },
  },
};
