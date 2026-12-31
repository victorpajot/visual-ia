/**
 * Le sommaire du parcours : trois parties, sept chapitres, une ligne par leçon (PRD validé par Victor,
 * 2026-12-28), précédées de la leçon 0 (Victor, 2026-12-29) et de la leçon 1 sur l'intelligence des machines (Victor, 2026-12-30). Une leçon est « prête » dès qu'un module du registre porte son numéro ; les autres
 * s'affichent grisées (« bientôt »).
 */
import { lessons } from './registry';
import type { LessonModule, Locale } from './types';

type T = Record<Locale, string>;
const t = (fr: string, en: string): T => ({ fr, en });
const l = (title: T, teaser: T) => ({ title, teaser });

const CHAPTERS: { title: T; lessons: { title: T; teaser: T }[] }[] = [
  {
    title: t('Des règles aux exemples', 'From rules to examples'),
    lessons: [
      l(t("Qu'est-ce que l'intelligence ?", 'What is intelligence?'), t("D'Aristote au QI : une définition de travail, et ce que l'on sait mesurer.", 'From Aristotle to IQ: a working definition, and what can be measured.')),
      l(t("L'intelligence des machines", 'Machine intelligence'), t("Du test de Turing à l'AGI : comment on juge une machine, et ce qu'un score ne dit pas.", 'From the Turing test to AGI: how a machine is judged, and what a score does not say.')),
      l(t('Des règles écrites à la main', 'Rules written by hand'), t("L'IA symbolique : un humain écrit chaque règle, la machine les applique.", 'Symbolic AI: a human writes every rule, the machine applies them.')),
      l(t('Le neurone artificiel', 'The artificial neuron'), t('Pondérer des entrées, les additionner, comparer à un seuil.', 'Weighting inputs, adding them up, comparing with a threshold.')),
      l(t('Le perceptron', 'The perceptron'), t("Les poids se corrigent à chaque erreur : personne ne les écrit.", 'The weights are corrected at each error: nobody writes them.')),
      l(t('La limite du perceptron', 'The limit of the perceptron'), t("Ce qu'une seule somme pondérée ne peut pas séparer.", 'What a single weighted sum cannot separate.')),
    ],
  },
  {
    title: t('Le machine learning', 'Machine learning'),
    lessons: [
      l(t('Changer de représentation', 'Changing the representation'), t("Le même problème devient simple si on décrit autrement l'image.", 'The same problem becomes simple when the image is described differently.')),
      l(t("Mesurer l'erreur", 'Measuring the error'), t('La loss : un seul nombre pour dire à quel point le modèle se trompe.', 'The loss: a single number that says how wrong the model is.')),
      l(t('La descente de gradient', 'Gradient descent'), t('Changer chaque poids dans le sens qui réduit la loss.', 'Changing each weight in the direction that lowers the loss.')),
      l(t('Apprendre ou mémoriser', 'Learning or memorising'), t("Images d'entraînement, de validation et de test, overfitting.", 'Training, validation and test images, overfitting.')),
    ],
  },
  {
    title: t('Le deep learning', 'Deep learning'),
    lessons: [
      l(t('Les couches cachées', 'Hidden layers'), t('Le réseau trouve lui-même la représentation.', 'The network finds the representation by itself.')),
      l(t('La rétropropagation', 'Backpropagation'), t("Trouver la part de chaque poids dans l'erreur, couche par couche.", 'Finding the share of each weight in the error, layer by layer.')),
      l(t('La convolution', 'Convolution'), t("Le même petit filtre sur toute l'image, mais appris.", 'The same small filter over the whole image, but learned.')),
      l(t('Les réseaux profonds', 'Deep networks'), t('Des bords aux formes, et pourquoi 2012.', 'From edges to shapes, and why 2012.')),
      l(t("L'espace latent", 'Latent space'), t('Résumer une image en quelques nombres, puis la reconstruire.', 'Summing up an image in a few numbers, then rebuilding it.')),
    ],
  },
  {
    title: t('Du texte aux nombres', 'From text to numbers'),
    lessons: [
      l(t('Les tokens', 'Tokens'), t('Découper un texte en morceaux numérotés.', 'Cutting a text into numbered pieces.')),
      l(t('Les embeddings', 'Embeddings'), t('Un token devient une liste de nombres.', 'A token becomes a list of numbers.')),
      l(t('Prédire le token suivant', 'Predicting the next token'), t('Un modèle de langage donne une probabilité à chaque suite possible.', 'A language model gives a probability to each possible continuation.')),
      l(t("Lire dans l'ordre", 'Reading in order'), t("Les réseaux récurrents, et ce qu'ils oublient sur un texte long.", 'Recurrent networks, and what they forget over a long text.')),
    ],
  },
  {
    title: t("Du transformer à l'assistant", 'From the transformer to the assistant'),
    lessons: [
      l(t("L'attention", 'Attention'), t('Chaque token pondère les autres pour savoir lesquels lire.', 'Each token weights the others to know which ones to read.')),
      l(t('Le transformer', 'The transformer'), t("L'attention, plus un petit réseau, répétés en couches.", 'Attention, plus a small network, repeated in layers.')),
      l(t('Les LLM', 'LLMs'), t('Le même calcul, avec beaucoup plus de poids et de texte.', 'The same computation, with many more weights and far more text.')),
      l(t('Choisir le token', 'Choosing the token'), t('Température et tirage : pourquoi deux réponses diffèrent.', 'Temperature and sampling: why two answers differ.')),
      l(t("Du modèle à l'assistant", 'From model to assistant'), t('Fine-tuning et préférences humaines.', 'Fine-tuning and human preferences.')),
      l(t('Ce que le modèle ne sait pas', 'What the model does not know'), t('Fenêtre de contexte, hallucinations.', 'Context window, hallucinations.')),
    ],
  },
  {
    title: t('Générer des images', 'Generating images'),
    lessons: [
      l(t('Les GAN', 'GANs'), t('Un réseau fabrique, un autre juge.', 'One network makes, another one judges.')),
      l(t('La diffusion', 'Diffusion'), t('Un denoiser appliqué étape par étape, en partant du bruit seul.', 'A denoiser applied step by step, starting from noise alone.')),
      l(t('Guider par le texte', 'Guiding with text'), t('Relier un prompt et une image.', 'Linking a prompt and an image.')),
      l(t('La diffusion latente', 'Latent diffusion'), t("Débruiter le résumé de l'image plutôt que ses pixels.", 'Denoising the summary of the image rather than its pixels.')),
      l(t("Contrôler l'image", 'Controlling the image'), t("Partir d'une depth ou de contours, spécialiser un modèle.", 'Starting from a depth pass or outlines, specialising a model.')),
      l(t('La vidéo', 'Video'), t("Garder la cohérence d'une image à la suivante.", 'Keeping one frame consistent with the next.')),
    ],
  },
  {
    title: t('Les modèles qui agissent', 'Models that act'),
    lessons: [
      l(t('Raisonner par étapes', 'Reasoning in steps'), t('Écrire les étapes intermédiaires avant la réponse.', 'Writing the intermediate steps before the answer.')),
      l(t('Appeler des outils', 'Calling tools'), t("Le modèle écrit une demande, un programme l'exécute.", 'The model writes a request, a program runs it.')),
      l(t('Les agents', 'Agents'), t('Une boucle : décider, agir, lire le résultat, recommencer.', 'A loop: decide, act, read the result, start again.')),
    ],
  },
];

export interface PlanEntry {
  /** Numéro de la leçon dans le parcours, à partir de 0. */
  n: number;
  title: T;
  teaser: T;
  /** Le module, si la leçon est prête. */
  lesson?: LessonModule;
  /** Les compléments de la leçon : des pages hors numérotation, que le sommaire liste tout en bas. */
  complements: LessonModule[];
}
export interface PlanChapter {
  n: number;
  title: T;
  entries: PlanEntry[];
}

const complementsOf = (lesson?: LessonModule): LessonModule[] => (lesson ? lessons.filter((m) => m.complementOf === lesson.id) : []);

let n = 0;
export const plan: PlanChapter[] = CHAPTERS.map((c, k) => ({
  n: k + 1,
  title: c.title,
  entries: c.lessons.map((entry) => {
    const order = n++;
    const lesson = lessons.find((m) => m.order === order && !m.complementOf);
    return { n: order, ...entry, lesson, complements: complementsOf(lesson) };
  }),
}));

export const planEntries: PlanEntry[] = plan.flatMap((c) => c.entries);

/** Le parcours numéroté, dans l'ordre : « leçon suivante » et « leçon précédente » le suivent, sans passer par les compléments. */
export const path: LessonModule[] = lessons.filter((m) => !m.complementOf);

/** Le numéro d'une leçon du parcours. Un complément n'en a pas. */
export function numberOf(lessonId: string): number | undefined {
  return planEntries.find((e) => e.lesson?.id === lessonId)?.n;
}

/** Les leçons voisines. Depuis un complément : sa leçon, puis celle qui la suit dans le parcours. */
export function neighbours(lesson: LessonModule): { prev?: LessonModule; next?: LessonModule } {
  const parent = lesson.complementOf ? path.find((m) => m.id === lesson.complementOf) : undefined;
  const k = path.indexOf(parent ?? lesson);
  return { prev: parent ?? path[k - 1], next: path[k + 1] };
}

/** Les trois parties de la page d'accueil : une tuile et une page chacune. */
export type PartNumber = 1 | 2 | 3;
export interface PlanPart {
  n: PartNumber;
  title: T;
  /** Ce que raconte la partie, en une phrase. */
  lead: T;
  chapters: PlanChapter[];
}
const part = (n: PartNumber, title: T, lead: T, chapters: number[]): PlanPart => ({ n, title, lead, chapters: plan.filter((c) => chapters.includes(c.n)) });
export const parts: PlanPart[] = [
  part(1, t("Apprendre à partir d'exemples", 'Learning from examples'), t('Des règles écrites par un humain aux réseaux qui apprennent à reconnaître une image.', 'From rules written by a human to networks that learn to recognise an image.'), [1, 2, 3]),
  part(2, t('Modéliser le langage', 'Modelling language'), t("Comment un texte devient des nombres, et comment un modèle écrit la suite.", 'How a text becomes numbers, and how a model writes what comes next.'), [4, 5]),
  part(3, t('Fabriquer des images, agir', 'Making images, taking action'), t("Partir du bruit pour obtenir une image, et laisser un modèle se servir d'outils.", 'Starting from noise to get an image, and letting a model use tools.'), [6, 7]),
];
