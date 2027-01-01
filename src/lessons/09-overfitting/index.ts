/**
 * Leçon 9 : apprendre ou mémoriser. Un modèle peut faire tomber sa loss d'entraînement à zéro en retenant ses
 * exemples un par un ; des exemples mis de côté (validation, test) disent s'il a appris. Et il apprend aussi
 * les défauts de sa collection : le biais des données.
 */
import source from '../../../python/lecons/09_overfitting.py?raw';
import { BIASED, BIASED_RESULT, COIN, COIN_TRAINING, ELSEWHERE, END, grain, KEPT, LARGER, LEARN_STEPS, LEARNED, LONG, MEMORISED, RUN, SAME, STOP, TEST, TRAINING, VALIDATION, WATCH_MARKS, type Photo } from '../../engine/overfitting';
import type { Env, Line, Picture } from '../blocks';
import type { LessonModule } from '../types';

type T = Env['t'];

/** Un nombre écrit avec la virgule du lecteur, sans zéros inutiles. */
const dec = (t: T, n: number, digits = 4) => {
  const text = String(Number(n.toFixed(digits))).replace('-', '−');
  return t(text.replace('.', ','), text);
};
const nameOfLabel = (label: number) => (label ? 'Crate' : 'Ball');
const altOf = (t: T, p: Photo) => `${p.object === 'crate' ? t('Un carré', 'A square') : t('Un disque', 'A disc')}${p.dark ? t(' sombre', ', dark') : t(' clair', ', light')}${t(', avec du grain', ', with grain')}`;
/** Une photo et, dessous, le label donné au modèle ; une croix quand ce label est faux. */
const labelled = (t: T, p: Photo): Picture => {
  const wrong = (p.label === 1) !== (p.object === 'crate');
  return { image: p.image, alt: altOf(t, p), caption: `{{rose:${nameOfLabel(p.label)}}}${wrong ? ' {{rouge:✗}}' : ''}` };
};

export const lesson: LessonModule = {
  id: 'overfitting',
  order: 9,
  params: [],
  controls: {},

  ideaFigures: ['memorise', 'sets', 'curve', 'bias'],
  figures: {
    memorise: ({ t }) => [
      {
        kind: 'rows',
        title: t('Un modèle qui a retenu ses exemples un par un', 'A model that has retained its examples one by one'),
        rows: [
          { left: t('devant ses exemples d’entraînement', 'in front of its training examples'), right: t('tout juste', 'all right'), tone: 'vert', tag: '✓' },
          { left: t('devant des exemples nouveaux', 'in front of new examples'), right: t('une réponse juste sur deux', 'one right answer out of two'), tone: 'rouge', tag: '✗' },
        ],
      },
    ],
    sets: ({ t }) => [
      {
        kind: 'rows',
        title: t('Trois jeux d’exemples, sans aucun exemple en commun', 'Three sets of examples, with no example in common'),
        rows: [
          { left: t('entraînement', 'training'), right: t('la descente de gradient règle les poids dessus', 'gradient descent sets the weights on it') },
          { left: t('validation', 'validation'), right: t('sert à choisir : learning rate, nombre de pas, modèle', 'used to choose: learning rate, number of steps, model') },
          { left: t('test', 'test'), right: t('sert une seule fois, à la fin : le résultat annoncé', 'used only once, at the end: the result announced'), on: true },
        ],
      },
    ],
    curve: ({ t }) => [{ kind: 'drawing', name: 'ucurve', alt: t(`Deux courbes de loss selon le nombre de pas. La loss d’entraînement baisse jusqu’à zéro. La loss de validation baisse jusqu’au pas ${STOP}, puis remonte : c’est là qu’il faut arrêter.`, `Two loss curves against the number of steps. The training loss goes down to zero. The validation loss goes down until step ${STOP}, then goes up again: this is where to stop.`) }],
    bias: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('dans la collection', 'in the collection'), sub: t('chaque Crate est sombre, chaque Ball claire', 'each Crate is dark, each Ball light'), tone: 'ciel', arrow: t('le modèle apprend', 'the model learns') },
          { label: t('sombre → Crate', 'dark → Crate'), sub: t('juste partout dans la collection, validation comprise', 'right everywhere in the collection, validation included'), tone: 'vert', arrow: t('devant une photo d’ailleurs', 'in front of a photo from elsewhere') },
          { label: t('une Crate claire : « Ball »', 'a light Crate: “Ball”'), sub: t('le défaut de la collection est devenu une règle du modèle', 'the flaw of the collection has become a rule of the model'), tone: 'rouge' },
        ],
      },
    ],
    elephant: ({ t }) => [
      {
        kind: 'rows',
        title: t('Ce qu’un calcul peut ajuster, selon von Neumann', 'What a computation can fit, according to von Neumann'),
        rows: [
          { left: t('quatre paramètres libres', 'four free parameters'), right: t('un éléphant', 'an elephant') },
          { left: t('cinq paramètres libres', 'five free parameters'), right: t('un éléphant qui remue la trompe', 'an elephant that wiggles its trunk') },
        ],
      },
    ],
    random: ({ t }) => [
      {
        kind: 'rows',
        title: t('Les mêmes modèles, les mêmes images', 'The same models, the same images'),
        rows: [
          { left: t('avec les vrais labels', 'with the true labels'), right: t('appris sans peine', 'fitted easily'), tone: 'vert', tag: '✓' },
          { left: t('avec des labels tirés au hasard', 'with labels drawn at random'), right: t('appris sans peine aussi', 'fitted easily too'), tone: 'vert', tag: '✓' },
        ],
      },
    ],
    shades: ({ t }) => [
      {
        kind: 'rows',
        title: t('Taux d’erreur le plus élevé des trois logiciels', 'Highest error rate of the three programs'),
        rows: [
          { left: t('hommes à la peau claire', 'lighter-skinned men'), right: t('0,8 %', '0.8%') },
          { left: t('femmes à la peau foncée', 'darker-skinned women'), right: t('34,7 %', '34.7%'), tone: 'rouge', on: true },
        ],
      },
    ],
  },

  worked: {
    byheart: ({ t }) => {
      const coin = COIN_TRAINING.map((p) => labelled(t, p));
      const lines: Line[] = [
        {
          name: t('Huit photos d’entraînement', 'Eight training photos'),
          value: t('les images de la leçon 4, avec du grain', 'the images of lesson 4, with grain'),
          note: t('Chaque pixel reçoit un écart de −2 à +2, différent d’une photo à l’autre, comme le grain d’une pellicule. Deux photos de la même image ne sont donc jamais identiques. Sous chaque photo : son {{rose:label}}.', 'Each pixel gets an offset from −2 to +2, different from one photo to the next, like the grain of film stock. Two photos of the same image are therefore never identical. Under each photo: its {{rose:label}}.'),
          blocks: [{ kind: 'pictures', even: true, items: TRAINING.map((p) => labelled(t, p)) }],
        },
        {
          name: t('Avec les vrais labels', 'With the true labels'),
          value: t(`{{rouge:loss d’entraînement ${dec(t, LEARNED.loss)}}}`, `{{rouge:training loss ${dec(t, LEARNED.loss)}}}`),
          note: t(`Le modèle à 64 {{or:poids}} et un {{or:biais}} de la leçon 8, ${LEARN_STEPS} pas de descente de gradient. Le jeu de validation : ${VALIDATION.length} autres photos, que le modèle ne voit pas pendant l’entraînement.`, `The model with 64 {{or:weights}} and a {{or:bias}} of lesson 8, ${LEARN_STEPS} steps of gradient descent. The validation set: ${VALIDATION.length} other photos, which the model does not see during training.`),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('entraînement', 'training'), right: `${LEARNED.right} / ${TRAINING.length}`, tone: 'vert', tag: '✓' },
                { left: t('validation', 'validation'), right: `${LEARNED.validation} / ${VALIDATION.length}`, tone: 'vert', tag: '✓' },
              ],
            },
          ],
        },
        {
          name: t('Les mêmes photos, avec des labels tirés à pile ou face', 'The same photos, with labels drawn by coin toss'),
          value: t(`{{rouge:loss d’entraînement ${dec(t, MEMORISED.loss)}}}`, `{{rouge:training loss ${dec(t, MEMORISED.loss)}}}`),
          note: t(`${COIN.filter((l, k) => l !== TRAINING[k].label).length} labels sur ${COIN.length} sont maintenant faux, marqués d’une croix : plus rien dans l’image ne relie une photo à son label. Le modèle les apprend quand même tous.`, `${COIN.filter((l, k) => l !== TRAINING[k].label).length} labels out of ${COIN.length} are now wrong, marked with a cross: nothing in the image links a photo to its label any more. The model learns them all the same.`),
          blocks: [
            { kind: 'pictures', even: true, items: coin },
            {
              kind: 'rows',
              rows: [
                { left: t('entraînement', 'training'), right: `${MEMORISED.right} / ${TRAINING.length}`, tone: 'vert', tag: '✓' },
                { left: t('validation', 'validation'), right: `${MEMORISED.validation} / ${VALIDATION.length}`, tone: 'rouge', tag: '✗' },
              ],
            },
          ],
        },
        {
          name: t('Ce que le modèle a retenu', 'What the model has retained'),
          value: t('le grain de chaque photo', 'the grain of each photo'),
          note: t(`Avec 65 réglages pour 8 photos, le grain suffit à reconnaître chaque photo et à lui attacher n’importe quel label. En validation, ${MEMORISED.validation} sur ${VALIDATION.length} : autant qu’en répondant au hasard.`, `With 65 settings for 8 photos, the grain is enough to recognise each photo and attach any label to it. In validation, ${MEMORISED.validation} out of ${VALIDATION.length}: as many as by answering at random.`),
          blocks: [],
        },
        {
          name: t('Ce que l’entraînement seul ne dit pas', 'What training alone does not say'),
          value: t('les deux modèles ont la même loss d’entraînement', 'both models have the same training loss'),
          note: t('L’un a appris, l’autre a mémorisé. Seules les photos mises de côté les distinguent.', 'One has learned, the other has memorised. Only the photos set aside tell them apart.'),
          blocks: [],
        },
      ];
      return lines;
    },

    stop: ({ t }) => {
      const lines: Line[] = [
        {
          name: t('Seize photos d’entraînement, dont une mal étiquetée', 'Sixteen training photos, one of them with a wrong label'),
          value: t('une Ball porte le label Crate', 'one Ball carries the label Crate'),
          note: t('Une erreur de saisie comme il y en a dans toute collection. Elle est marquée d’une croix.', 'A data-entry mistake of the kind found in any collection. It is marked with a cross.'),
          blocks: [{ kind: 'pictures', even: true, items: LARGER.map((p) => labelled(t, p)) }],
        },
        {
          name: t('Les deux loss, pas après pas', 'The two losses, step after step'),
          value: t(`${LONG} pas de descente de gradient`, `${LONG} steps of gradient descent`),
          note: t('La loss d’entraînement ne fait que baisser. La loss de validation, mesurée sur les 16 photos mises de côté, baisse puis remonte.', 'The training loss only goes down. The validation loss, measured on the 16 photos set aside, goes down then up again.'),
          blocks: [
            { kind: 'drawing', name: 'ucurve', alt: t(`La loss d’entraînement baisse jusqu’à zéro ; la loss de validation est la plus basse au pas ${STOP}, puis remonte.`, `The training loss goes down to zero; the validation loss is lowest at step ${STOP}, then goes up again.`) },
            {
              kind: 'rows',
              rows: WATCH_MARKS.map((step) => ({
                left: t(`après ${step} pas`, `after ${step} ${step > 1 ? 'steps' : 'step'}`),
                right: t(`entraînement {{rouge:${dec(t, RUN.trained[step - 1])}}} · validation {{rouge:${dec(t, RUN.watched[step - 1])}}}`, `training {{rouge:${dec(t, RUN.trained[step - 1])}}} · validation {{rouge:${dec(t, RUN.watched[step - 1])}}}`),
                ...(step === STOP ? { on: true, tag: t('la plus basse', 'the lowest'), tone: 'vert' as const } : {}),
              })),
            },
          ],
        },
        {
          name: t('Le pas retenu', 'The step kept'),
          value: t(`${STOP} pas`, `${STOP} steps`),
          note: t(`Après le pas ${STOP}, le modèle continue de réduire sa loss d’entraînement en retenant la photo mal étiquetée, au prix de ses réponses sur les autres.`, `After step ${STOP}, the model keeps lowering its training loss by retaining the wrongly labelled photo, at the cost of its answers on the others.`),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t(`arrêté au pas ${STOP}`, `stopped at step ${STOP}`), right: t(`validation ${KEPT.validation} / ${VALIDATION.length}`, `validation ${KEPT.validation} / ${VALIDATION.length}`), tone: 'vert', tag: '✓' },
                { left: t(`après ${LONG} pas`, `after ${LONG} steps`), right: t(`validation ${END.validation} / ${VALIDATION.length}`, `validation ${END.validation} / ${VALIDATION.length}`), tone: 'rouge', tag: '✗' },
              ],
            },
          ],
        },
        {
          name: t('Le test, une seule fois', 'The test, only once'),
          value: t(`${KEPT.test} / ${TEST.length}`, `${KEPT.test} / ${TEST.length}`),
          note: t(`Le modèle arrêté au pas ${STOP} est mesuré sur ${TEST.length} photos qui n’ont servi ni à régler les poids ni à choisir le nombre de pas. C’est ce résultat qu’on annonce. S’il servait à rechoisir le nombre de pas, le jeu de test deviendrait un second jeu de validation.`, `The model stopped at step ${STOP} is measured on ${TEST.length} photos that were used neither to set the weights nor to choose the number of steps. This is the result that is announced. If it were used to choose the number of steps again, the test set would become a second validation set.`),
          blocks: [],
        },
      ];
      return lines;
    },

    collection: ({ t }) => {
      const lines: Line[] = [
        {
          name: t('La collection', 'The collection'),
          value: t('chaque Crate a été photographiée sombre, chaque Ball claire', 'each Crate was photographed dark, each Ball light'),
          note: t('Personne ne l’a voulu : les photos de Crate ont été prises dans une lumière plus faible. Les labels sont tous justes.', 'Nobody meant it: the photos of Crate were taken in weaker light. The labels are all right.'),
          blocks: [{ kind: 'pictures', even: true, items: BIASED.map((p) => labelled(t, p)) }],
        },
        {
          name: t('Entraînement et validation', 'Training and validation'),
          value: t('aucune erreur', 'no error'),
          note: t('Les photos de validation viennent de la même collection : Crate sombre, Ball claire.', 'The validation photos come from the same collection: dark Crate, light Ball.'),
          blocks: [
            {
              kind: 'rows',
              rows: [
                { left: t('entraînement', 'training'), right: `${BIASED_RESULT.right} / ${BIASED.length}`, tone: 'vert', tag: '✓' },
                { left: t('validation, même collection', 'validation, same collection'), right: `${BIASED_RESULT.validation} / ${SAME.length}`, tone: 'vert', tag: '✓' },
              ],
            },
          ],
        },
        {
          name: t('Des photos venues d’ailleurs', 'Photos from elsewhere'),
          value: t(`${BIASED_RESULT.elsewhere} / ${ELSEWHERE.length}`, `${BIASED_RESULT.elsewhere} / ${ELSEWHERE.length}`),
          note: t('Ici, Crate est claire et Ball sombre. Le modèle s’était appuyé en partie sur la clarté de la photo, qui dans sa collection suffisait à distinguer les deux.', 'Here, Crate is light and Ball dark. The model had partly relied on the brightness of the photo, which in its collection was enough to tell the two apart.'),
          blocks: [{ kind: 'pictures', even: true, items: ELSEWHERE.slice(0, 4).map((p) => labelled(t, p)) }],
        },
        {
          name: t('Ce que la validation ne pouvait pas voir', 'What validation could not see'),
          value: t('le défaut est dans toute la collection', 'the flaw is in the whole collection'),
          note: t('Entraînement, validation et test tirés de la même collection portent le même biais. Il ne se révèle que sur des exemples recueillis autrement. Ce biais des données est sans rapport avec le {{or:biais}} du modèle, le nombre ajouté à la somme pondérée.', 'Training, validation and test drawn from the same collection carry the same bias. It only shows on examples gathered differently. This data bias is unrelated to the {{or:bias}} of the model, the number added to the weighted sum.'),
          blocks: [],
        },
      ];
      return lines;
    },
  },

  history: [
    {
      date: '1953',
      source: { label: 'Wikipedia, Von Neumann’s elephant', url: 'https://en.wikipedia.org/wiki/Von_Neumann%27s_elephant' },
      figure: 'elephant',
      texts: {
        fr: { title: 'L’éléphant de von Neumann', text: "Le physicien Freeman Dyson montre à [Enrico Fermi](https://fr.wikipedia.org/wiki/Enrico_Fermi) un calcul qui colle aux mesures de Fermi. Fermi demande combien de paramètres libres ce calcul contient : quatre. Il cite alors son ami John von Neumann : « Avec quatre paramètres, je peux ajuster un éléphant, et avec cinq, lui faire remuer la trompe. » Un calcul assez souple colle à n'importe quelles mesures : cet accord ne prouve pas qu'il dit vrai." },
        en: { title: 'Von Neumann’s elephant', text: 'The physicist Freeman Dyson shows [Enrico Fermi](https://en.wikipedia.org/wiki/Enrico_Fermi) a computation that matches the measurements of Fermi. Fermi asks how many free parameters this computation contains: four. He then quotes his friend John von Neumann: “With four parameters I can fit an elephant, and with five I can make him wiggle his trunk.” A computation that is flexible enough matches any measurements: this agreement does not prove that it is right.' },
      },
    },
    {
      date: '2017',
      source: { label: 'Zhang et al., Understanding deep learning requires rethinking generalization', url: 'https://arxiv.org/abs/1611.03530' },
      figure: 'random',
      texts: {
        fr: { title: 'Des labels tirés au hasard, appris quand même', text: "Chiyuan Zhang et quatre autres chercheurs prennent des modèles courants de classification d'images et remplacent les labels de leurs images d'entraînement par des labels tirés au hasard. Les modèles apprennent sans peine ces labels, alors que plus rien dans une image ne la relie au sien. Réussir sur ses exemples d'entraînement ne dit donc pas si un modèle a appris." },
        en: { title: 'Labels drawn at random, learned all the same', text: 'Chiyuan Zhang and four other researchers take common image classification models and replace the labels of their training images with labels drawn at random. The models easily fit these labels, although nothing in an image links it to its own any more. Succeeding on its training examples therefore does not say whether a model has learned.' },
      },
    },
    {
      date: '2018',
      source: { label: 'Buolamwini & Gebru, Gender Shades', url: 'https://proceedings.mlr.press/v81/buolamwini18a.html' },
      figure: 'shades',
      texts: {
        fr: { title: 'Gender Shades : le biais d’une collection', text: "Joy Buolamwini et Timnit Gebru testent trois logiciels commerciaux qui classent le genre d'une personne d'après son visage. Le taux d'erreur ne dépasse pas 0,8 % pour les hommes à la peau claire et monte jusqu'à 34,7 % pour les femmes à la peau foncée. Les collections de visages qui servaient de référence contenaient surtout des visages à la peau claire." },
        en: { title: 'Gender Shades: the bias of a collection', text: 'Joy Buolamwini and Timnit Gebru test three commercial programs that classify the gender of a person from their face. The error rate does not exceed 0.8% for lighter-skinned men and goes up to 34.7% for darker-skinned women. The collections of faces used as benchmarks contained mostly lighter-skinned faces.' },
      },
    },
  ],

  python: { source, file: 'python/lecons/09_overfitting.py' },
  results: () => ({
    grain: grain(110),
    learned: LEARNED,
    memorised: MEMORISED,
    stop: { step: STOP, watched: WATCH_MARKS.map((step) => RUN.watched[step - 1]), kept: KEPT, end: END },
    biased: BIASED_RESULT,
  }),
  lexicon: ['overfitting', 'training-set', 'validation-set', 'test-set', 'data-bias', 'loss', 'gradient-descent', 'label'],

  texts: {
    fr: {
      title: 'Apprendre ou mémoriser',
      ideas: [
        "**Un modèle qui a assez de réglages peut retenir ses exemples un par un, sans apprendre ce qui distingue une réponse de l'autre : c'est l'{{terme:overfitting}}.**\n\nSa loss d'entraînement tombe à zéro, mais il se trompe devant des exemples nouveaux. Réviser un examen en apprenant par cœur les corrigés donne le même résultat : tout juste sur les questions déjà vues, rien sur les autres.",
        "**Pour le voir, des exemples sont mis de côté avant l'entraînement : le modèle ne s'entraîne jamais dessus.**\n\nLe {{terme:jeu de validation}} sert à choisir pendant la mise au point : le learning rate, le nombre de pas, le modèle. Le {{terme:jeu de test}} ne sert qu'une fois, à la fin, pour le résultat annoncé.",
        "**La loss de validation dit quand arrêter l'entraînement.**\n\nElle baisse d'abord avec la loss d'entraînement, puis remonte pendant que l'autre continue de baisser. À partir de là, le modèle ne fait plus que retenir ses exemples.",
        "**Un modèle apprend ce que ses exemples contiennent, défauts de la collection compris : c'est le {{terme:biais des données}}.**\n\nSi un détail sans rapport accompagne toujours le même label, le modèle s'en sert. Des exemples de validation tirés de la même collection portent le même défaut et ne le révèlent pas.",
      ],
      cases: [
        { title: 'Apprendre, ou retenir par cœur', text: "Le même modèle est entraîné deux fois sur les mêmes huit photos : avec leurs vrais {{rose:labels}}, puis avec des labels tirés à pile ou face. Compare ce que disent l'entraînement et la validation.", worked: 'byheart' },
        { title: "Quand arrêter l'entraînement", text: "Seize photos d'entraînement, dont une mal étiquetée. La {{rouge:loss}} est relevée après chaque pas sur deux jeux : celui d'entraînement et celui de validation.", worked: 'stop' },
        { title: 'Un biais dans la collection', text: "Cette fois les {{rose:labels}} sont tous justes, mais la collection a un défaut : toutes les photos de Crate sont sombres.", worked: 'collection' },
      ],
      code: "`grain` fabrique le grain d'une photo à partir d'un numéro : le même numéro redonne toujours le même grain. `photos` fabrique les trois jeux, `train` est la descente de gradient de la leçon 8.\n\nLa partie 5 entraîne le modèle sur de vrais {{rose:labels}}, puis sur des labels tirés à pile ou face. La partie 6 relève la {{rouge:loss}} de validation après chaque pas et cherche le pas où elle est la plus basse ; la partie 7 n'utilise le jeu de test qu'une fois. La partie 8 entraîne le modèle sur une collection biaisée.",
      demo: { title: "À toi : choisir quand arrêter", text: "Choisis le nombre de pas de l'entraînement à seize photos, avec les deux {{rouge:loss}} sous les yeux. Quand ton choix est fait, passe le test : il ne sert qu'une fois." },
      history: {
        problem: "La descente de gradient fait baisser la loss sur les exemples d'entraînement. Rien ne dit encore si le modèle répondra juste devant une image qu'il n'a jamais vue, et c'est pour celles-là qu'il est entraîné.",
        open: "Ces trois repères disent ce qu'une réussite à l'entraînement ne prouve pas. Ils ne disent pas comment s'en assurer, ni comment repérer un défaut présent dans toute une collection.\n\n**L'étape suivante, l'Idée, montre comment des exemples mis de côté révèlent si un modèle a appris ou mémorisé.**",
      },
      params: {},
    },
    en: {
      title: 'Learning or memorising',
      ideas: [
        '**A model that has enough settings can retain its examples one by one, without learning what tells one answer from the other: this is {{terme:overfitting}}.**\n\nIts training loss drops to zero, but it is wrong in front of new examples. Revising for an exam by learning the answer keys by heart gives the same result: all right on the questions already seen, nothing on the others.',
        '**To see it, some examples are set aside before training: the model never trains on them.**\n\nThe {{terme:validation set}} is used to choose during development: the learning rate, the number of steps, the model. The {{terme:test set}} is used only once, at the end, for the result announced.',
        '**The validation loss says when to stop training.**\n\nIt first goes down with the training loss, then goes up again while the other keeps going down. From there on, the model only retains its examples.',
        '**A model learns what its examples contain, flaws of the collection included: this is {{terme:data bias}}.**\n\nIf an unrelated detail always comes with the same label, the model uses it. Validation examples drawn from the same collection carry the same flaw and do not reveal it.',
      ],
      cases: [
        { title: 'Learning, or retaining by heart', text: 'The same model is trained twice on the same eight photos: with their true {{rose:labels}}, then with labels drawn by coin toss. Compare what training and validation say.', worked: 'byheart' },
        { title: 'When to stop training', text: 'Sixteen training photos, one of them with a wrong label. The {{rouge:loss}} is recorded after each step on two sets: the training set and the validation set.', worked: 'stop' },
        { title: 'A bias in the collection', text: 'This time the {{rose:labels}} are all right, but the collection has a flaw: all the photos of Crate are dark.', worked: 'collection' },
      ],
      code: '`grain` makes the grain of a photo from a number: the same number always gives the same grain back. `photos` makes the three sets, `train` is the gradient descent of lesson 8.\n\nPart 5 trains the model on true {{rose:labels}}, then on labels drawn by coin toss. Part 6 records the validation {{rouge:loss}} after each step and looks for the step where it is lowest; part 7 uses the test set only once. Part 8 trains the model on a biased collection.',
      demo: { title: 'Your turn: choose when to stop', text: 'Choose the number of steps of the training on sixteen photos, with the two {{rouge:losses}} in front of you. When your choice is made, take the test: it is used only once.' },
      history: {
        problem: 'Gradient descent lowers the loss on the training examples. Nothing says yet whether the model will answer right in front of an image it has never seen, and it is for those that it is trained.',
        open: 'These three milestones say what a success in training does not prove. They do not say how to make sure of it, nor how to spot a flaw present in a whole collection.\n\n**The next step, the Idea, shows how examples set aside reveal whether a model has learned or memorised.**',
      },
      params: {},
    },
  },
};
