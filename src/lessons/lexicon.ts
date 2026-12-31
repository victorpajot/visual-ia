/**
 * Le lexique : la source unique des définitions. Une entrée par mot du parcours, dans l'ordre où les leçons
 * les introduisent ; les leçons citent leurs entrées par id (`lexicon`).
 */
import type { Tone } from './blocks';
import type { Locale } from './types';

export interface LexiconEntry {
  id: string;
  /** La couleur de la notion, si elle en a une (voir theme.css). */
  color?: Tone;
  /** Comment le mot s'écrit dans un script Python. */
  api?: string;
  texts: Record<Locale, { term: string; what: string; /** Ce qui lui correspond en production. */ prod: string }>;
}

export const lexicon: LexiconEntry[] = [
  {
    id: 'intelligence',
    texts: {
      fr: { term: 'intelligence', what: "La capacité générale à comprendre, apprendre, raisonner et s'adapter à des situations nouvelles ou complexes, pour résoudre des problèmes. Aucune définition n'est admise par tous.", prod: "Trouver pourquoi un plan est trop long à rendre, alors qu'aucun cas connu ne lui ressemble." },
      en: { term: 'intelligence', what: "The general ability to understand, learn, reason and adapt to new or complex situations, in order to solve problems. No definition is accepted by everyone.", prod: 'Finding why a shot takes too long to render, when it looks like no known case.' },
    },
  },
  {
    id: 'crystallized-intelligence',
    texts: {
      fr: { term: 'intelligence cristallisée', what: "Les savoirs et les habitudes accumulés avec l'expérience.", prod: "Connaître les réglages d'Arnold et savoir lesquels marchent d'habitude." },
      en: { term: 'crystallized intelligence', what: 'The knowledge and habits built up with experience.', prod: 'Knowing the settings of Arnold, and which ones usually work.' },
    },
  },
  {
    id: 'fluid-intelligence',
    texts: {
      fr: { term: 'intelligence fluide', what: "La capacité à raisonner devant un problème nouveau, sans s'appuyer sur ce que l'on a déjà appris.", prod: "Comprendre un défaut de rendu que personne n'a encore rencontré." },
      en: { term: 'fluid intelligence', what: 'The ability to reason about a new problem, without relying on what one has already learned.', prod: 'Understanding a render defect that nobody has met before.' },
    },
  },
  {
    id: 'collective-intelligence',
    texts: {
      fr: { term: "intelligence collective", what: "La capacité d'un groupe à résoudre des problèmes. Elle dépend de la façon dont ses membres travaillent ensemble, et pas seulement du talent de chacun.", prod: "Un plan fini : modeling, lookdev, lighting et compositing y apportent chacun un savoir que les autres n'ont pas." },
      en: { term: "collective intelligence", what: "The ability of a group to solve problems. It depends on how its members work together, and not only on the talent of each one.", prod: "A finished shot: modeling, lookdev, lighting and compositing each bring knowledge that the others do not have." },
    },
  },
  {
    id: 'skill',
    texts: {
      fr: { term: 'compétence', what: "Ce qu'un système réussit sur une tâche donnée, quelle que soit la façon dont il y est arrivé.", prod: 'Savoir éclairer un plan dans Maya.' },
      en: { term: 'skill', what: 'What a system succeeds at on a given task, however it got there.', prod: 'Knowing how to light a shot in Maya.' },
    },
  },
  {
    id: 'adaptation',
    texts: {
      fr: { term: 'adaptation', what: "Réussir une tâche que l'on n'a pas préparée. Elle se juge au nombre d'exemples nécessaires, et à ce que le système savait déjà.", prod: "Passer de Maya à Houdini : ce qui compte est le temps qu'il faut pour être autonome, et l'expérience déjà acquise." },
      en: { term: 'adaptation', what: 'Succeeding at a task one has not prepared for. It is judged by the number of examples needed, and by what the system already knew.', prod: 'Moving from Maya to Houdini: what matters is the time needed to work on your own, and the experience you already had.' },
    },
  },
  {
    id: 'turing-test',
    texts: {
      fr: { term: "test de Turing", what: "Un jeu proposé par Alan Turing : par écrit, un interrogateur doit distinguer une machine d'un humain. Il juge les réponses, sans regarder comment elles sont produites.", prod: "Un comparatif à l'aveugle entre un rendu et une photo : on juge l'image, sans savoir comment elle a été faite." },
      en: { term: "Turing test", what: "A game proposed by Alan Turing: in writing, an interrogator has to tell a machine from a human. It judges the answers, without looking at how they are produced.", prod: "A blind comparison between a render and a photo: we judge the image, without knowing how it was made." },
    },
  },
  {
    id: 'chinese-room',
    texts: {
      fr: { term: "chambre chinoise", what: "L'objection de John Searle : une personne enfermée peut répondre juste en chinois grâce à un livre de règles, sans comprendre un mot. Suivre un programme ne suffirait donc pas pour comprendre.", prod: "Appliquer un preset à la lettre : le réglage est bon, sans que l'on sache ce que fait chaque paramètre." },
      en: { term: "Chinese room", what: "The objection of John Searle: a person locked in a room can answer right in Chinese thanks to a rule book, without understanding a word. Following a program would therefore not be enough to understand.", prod: "Applying a preset to the letter: the setting is right, without knowing what each parameter does." },
    },
  },
  {
    id: 'agi',
    texts: {
      fr: { term: "AGI", what: "« Artificial general intelligence », intelligence artificielle générale : une IA à l'aise dans un très large éventail de tâches. Les définitions diffèrent sur le niveau exigé et sur les tâches qui comptent.", prod: "Un seul système qui saurait tenir chaque poste d'une production, et en apprendre un nouveau." },
      en: { term: "AGI", what: "Artificial general intelligence: an AI at ease with a very wide range of tasks. Definitions differ on the level required and on the tasks that count.", prod: "A single system that could hold every position in a production, and learn a new one." },
    },
  },
  {
    id: 'g-factor',
    texts: {
      fr: { term: 'facteur g', what: "La capacité générale que Charles Spearman déduit en 1904 : les résultats d'une même personne à des épreuves différentes varient ensemble. Les tests de QI cherchent à l'estimer.", prod: "Une machine lente sur la ferme de rendu l'est sur toutes ses tâches : un seul nombre résume sa vitesse." },
      en: { term: 'g factor', what: "The general ability that Charles Spearman deduces in 1904: the results of one person on different tests vary together. IQ tests try to estimate it.", prod: "A slow machine on the render farm is slow on all its tasks: a single number sums up its speed." },
    },
  },
  {
    id: 'iq',
    texts: {
      fr: { term: "QI", what: "Quotient intellectuel : le résultat d'un test, situé par rapport à la population. La moyenne est fixée à 100, et environ 95 % des gens se trouvent entre 70 et 130.", prod: "Comparer le temps de rendu d'un plan à la moyenne de la séquence, au lieu de le lire seul." },
      en: { term: "IQ", what: "Intelligence quotient: the result of a test, placed relative to the population. The average is set at 100, and about 95% of people are between 70 and 130.", prod: "Comparing the render time of a shot with the average of the sequence, instead of reading it alone." },
    },
  },
  {
    id: 'benchmark',
    texts: {
      fr: { term: "benchmark", what: "Un même jeu d'épreuves, passé par plusieurs systèmes pour comparer leurs scores.", prod: "Une scène de référence, rendue sur plusieurs machines pour comparer les temps." },
      en: { term: "benchmark", what: "The same set of tests, taken by several systems to compare their scores.", prod: "A reference scene, rendered on several machines to compare the times." },
    },
  },
  {
    id: 'pixel',
    color: 'ciel',
    api: 'image[row, column]',
    texts: {
      fr: { term: 'pixel', what: "Une case de l'image, et le nombre qu'elle contient. Dans les premières leçons, il va de 0 (noir) à 9 (blanc).", prod: 'La valeur que donne la pipette du viewer de Nuke, sur un seul canal.' },
      en: { term: 'pixel', what: 'One cell of the image, and the number it holds. In the first lessons, it goes from 0 (black) to 9 (white).', prod: 'The value the colour picker of the Nuke viewer reads, on a single channel.' },
    },
  },
  {
    id: 'threshold',
    color: 'or',
    api: "image[row, column] > THRESHOLD",
    texts: {
      fr: { term: "seuil", what: "Le nombre auquel une valeur est comparée : au-dessus, le résultat est « oui », sinon « non ».", prod: "Le réglage d'un key : au-dessus d'une luminance donnée, le pixel est gardé." },
      en: { term: "threshold", what: "The number a value is compared with: above it, the result is “yes”, otherwise “no”.", prod: "The setting of a luma key: above a given luminance, the pixel is kept." },
    },
  },
  {
    id: 'symbolic-ai',
    texts: {
      fr: { term: "IA symbolique", what: "Une intelligence artificielle faite de règles écrites par des humains, sur des symboles (des mots, des faits). Elle vise des tâches qui semblent demander l'intelligence d'un humain.", prod: "Un outil qui diagnostique un rendu bruité avec les règles d'un superviseur. Un contrôle de nommage, lui, reste un logiciel classique." },
      en: { term: "symbolic AI", what: "Artificial intelligence made of rules written by humans, about symbols (words, facts). It aims at tasks that seem to require human intelligence.", prod: "A tool that diagnoses a noisy render with the rules of a supervisor. A naming check remains ordinary software." },
    },
  },
  {
    id: 'rule',
    api: "({\"object\", \"corner is dark\"}, \"ball\")",
    texts: {
      fr: { term: "règle", what: "Des conditions et une conclusion : si toutes les conditions sont des faits connus, la conclusion devient un fait.", prod: "« Si la passe s'appelle depth, alors l'écrire en 32 bits. »" },
      en: { term: "rule", what: "Conditions and a conclusion: if all the conditions are known facts, the conclusion becomes a fact.", prod: "“If the pass is named depth, then write it in 32 bits.”" },
    },
  },
  {
    id: 'fact',
    api: "facts.add(conclusion)",
    texts: {
      fr: { term: "fait", what: "Ce que le programme tient pour vrai : il l'a lu dans l'image, ou une règle l'a conclu.", prod: "Une information du shot, comme « la frame range est 1001-1050 », lue ou déduite." },
      en: { term: "fact", what: "What the program holds as true: it read it in the image, or a rule concluded it.", prod: "A piece of information about the shot, such as “the frame range is 1001-1050”, read or deduced." },
    },
  },
  {
    id: 'inference-engine',
    api: "infer(facts)",
    texts: {
      fr: { term: "moteur d'inférence", what: "Le programme qui applique les règles aux faits. Il ne connaît aucun sujet : il cherche les règles dont toutes les conditions sont des faits connus, ajoute leurs conclusions aux faits, et recommence jusqu'à ce qu'aucun fait nouveau n'apparaisse.", prod: "« Moteur » a le même sens que dans « moteur de rendu » : un programme général, qui traite les données qu'on lui donne. L'un reçoit une scène, l'autre des règles et des faits." },
      en: { term: "inference engine", what: "The program that applies the rules to the facts. It knows no subject: it looks for the rules whose conditions are all known facts, adds their conclusions to the facts, and starts again until no new fact appears.", prod: "“Engine” has the same sense as in “render engine”: a general program that processes the data it is given. One receives a scene, the other rules and facts." },
    },
  },
  {
    id: 'expert-system',
    texts: {
      fr: { term: "système expert", what: "Un programme qui répond dans un domaine précis, avec les règles recueillies auprès d'un spécialiste.", prod: "Un outil qui choisit les réglages de rendu avec les règles dictées par un lead lighting." },
      en: { term: "expert system", what: "A program that answers in a specific field, with the rules gathered from a specialist.", prod: "A tool that picks the render settings with the rules dictated by a lighting lead." },
    },
  },
];

export function findEntry(id: string): LexiconEntry | undefined {
  return lexicon.find((e) => e.id === id);
}
