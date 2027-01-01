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
  {
    id: 'neuron',
    api: "neuron(inputs, weights, threshold)",
    texts: {
      fr: { term: "neurone artificiel", what: "Un calcul qui reçoit plusieurs nombres et en rend un seul : il multiplie chaque entrée par son poids, additionne, et compare la somme à un seuil. Son nom vient du neurone du cerveau, dont il est un modèle très simplifié.", prod: "Un luma key fait ce calcul sur trois entrées : il pondère R, G et B, additionne, et compare à un seuil." },
      en: { term: "artificial neuron", what: "A computation that takes several numbers and gives back a single one: it multiplies each input by its weight, adds up, and compares the sum with a threshold. Its name comes from the neuron of the brain, of which it is a very simplified model.", prod: "A luma key does this computation on three inputs: it weights R, G and B, adds up, and compares with a threshold." },
    },
  },
  {
    id: 'input',
    color: 'ciel',
    api: "inputs",
    texts: {
      fr: { term: "entrée", what: "Un nombre donné au neurone. Pour une image, chaque pixel est une entrée.", prod: "Les canaux R, G et B d'un pixel, à l'entrée d'un node." },
      en: { term: "input", what: "A number given to the neuron. For an image, each pixel is an input.", prod: "The R, G and B channels of a pixel, at the input of a node." },
    },
  },
  {
    id: 'weight',
    color: 'or',
    api: "weights",
    texts: {
      fr: { term: "poids", what: "Le nombre qui multiplie une entrée : il dit combien elle compte, et dans quel sens. Positif, il pousse la réponse vers oui ; négatif, vers non ; nul, l'entrée est ignorée.", prod: "Les coefficients de la luminance Rec. 709 : 0,2126 pour R, 0,7152 pour G, 0,0722 pour B." },
      en: { term: "weight", what: "The number that multiplies an input: it says how much it counts, and in which direction. Positive, it pushes the answer towards yes; negative, towards no; zero, the input is ignored.", prod: "The coefficients of Rec. 709 luminance: 0.2126 for R, 0.7152 for G, 0.0722 for B." },
    },
  },
  {
    id: 'weighted-sum',
    api: "np.sum(inputs * weights)",
    texts: {
      fr: { term: "somme pondérée", what: "Le total obtenu en multipliant chaque entrée par son poids, puis en additionnant tous les produits.", prod: "La luminance Rec. 709 : 0,2126 × R + 0,7152 × G + 0,0722 × B." },
      en: { term: "weighted sum", what: "The total obtained by multiplying each input by its weight, then adding up all the products.", prod: "Rec. 709 luminance: 0.2126 × R + 0.7152 × G + 0.0722 × B." },
    },
  },
  {
    id: 'output',
    color: 'vert',
    texts: {
      fr: { term: "sortie", what: "Le nombre que rend le neurone : ici 1 pour oui, 0 pour non.", prod: "Le matte d'un key à bord dur : 1 là où le pixel est gardé, 0 ailleurs." },
      en: { term: "output", what: "The number the neuron gives back: here 1 for yes, 0 for no.", prod: "The matte of a hard-edged key: 1 where the pixel is kept, 0 elsewhere." },
    },
  },
  {
    id: 'perceptron',
    api: "train(examples, size)",
    texts: {
      fr: { term: "perceptron", what: "Un neurone artificiel qui règle lui-même ses poids et son seuil : il les corrige à chaque erreur, d'après des exemples. Décrit par Frank Rosenblatt en 1958 ; dans ce parcours, sa forme la plus simple, un seul neurone.", prod: "Pas d'équivalent exact : aucun node ne règle seul ses coefficients d'après des images d'exemple." },
      en: { term: "perceptron", what: "An artificial neuron that sets its own weights and threshold: it corrects them at each error, from examples. Described by Frank Rosenblatt in 1958; in this course, its simplest form, a single neuron.", prod: "No exact equivalent: no node sets its own coefficients from example images." },
    },
  },
  {
    id: 'label',
    color: 'rose',
    api: "label",
    texts: {
      fr: { term: "label", what: "La réponse attendue, donnée avec un exemple : ici 1 pour Crate, 0 pour Ball. En français : étiquette.", prod: "Le nom de l'objet rangé avec une image de référence." },
      en: { term: "label", what: "The expected answer, given with an example: here 1 for Crate, 0 for Ball.", prod: "The name of the object stored with a reference image." },
    },
  },
  {
    id: 'error',
    color: 'rouge',
    api: "error = label - neuron(inputs, weights, threshold)",
    texts: {
      fr: { term: "erreur", what: "La différence entre le label et la sortie. Pour le perceptron, elle vaut 0 quand la réponse est juste, +1 quand il a dit non à tort, −1 quand il a dit oui à tort. Quand la sortie est un nombre quelconque, elle dit de combien la sortie manque le label.", prod: "L'écart entre un rendu et sa référence, pour un pixel." },
      en: { term: "error", what: "The difference between the label and the output. For the perceptron, it is 0 when the answer is right, +1 when it wrongly said no, −1 when it wrongly said yes. When the output is any number, it says by how much the output misses the label.", prod: "The gap between a render and its reference, for one pixel." },
    },
  },
  {
    id: 'training',
    api: "train(examples, size)",
    texts: {
      fr: { term: "entraînement", what: "Le réglage des poids à partir d'exemples : le programme repasse sur les exemples et se corrige à chaque erreur, jusqu'à ne plus se tromper.", prod: "Pas d'équivalent exact : c'est le programme qui règle ses valeurs, pas un opérateur." },
      en: { term: "training", what: "Setting the weights from examples: the program goes over the examples again and corrects itself at each error, until it makes no more mistakes.", prod: "No exact equivalent: the program sets its own values, not an operator." },
    },
  },
  {
    id: 'decision-boundary',
    texts: {
      fr: { term: "frontière de décision", what: "La limite entre les entrées pour lesquelles un modèle répond oui et celles pour lesquelles il répond non. Pour un perceptron, elle est droite : c'est là où la somme pondérée vaut exactement le seuil.", prod: "Le seuil d'un luma key : la limite entre les pixels gardés et les pixels coupés." },
      en: { term: "decision boundary", what: "The limit between the inputs for which a model answers yes and those for which it answers no. For a perceptron, it is straight: it is where the weighted sum is exactly the threshold.", prod: "The threshold of a luma key: the limit between the pixels kept and the pixels cut." },
    },
  },
  {
    id: 'linearly-separable',
    texts: {
      fr: { term: "linéairement séparable", what: "Se dit d'un problème dont les exemples peuvent tous être rangés du bon côté d'une seule frontière droite. Un perceptron n'apprend que ces problèmes-là.", prod: "Ce qu'un luma key à un seul seuil sait isoler : les hautes lumières, oui ; les seules valeurs moyennes, non." },
      en: { term: "linearly separable", what: "Said of a problem whose examples can all be put on the right side of a single straight boundary. A perceptron learns only such problems.", prod: "What a luma key with a single threshold can isolate: the highlights, yes; the middle values alone, no." },
    },
  },
  {
    id: 'xor',
    api: "pair[0] != pair[1]",
    texts: {
      fr: { term: "OU exclusif", what: "La fonction logique qui répond 1 quand une seule de ses deux entrées vaut 1. En anglais : XOR. C'est le problème le plus simple qu'un perceptron ne peut pas apprendre.", prod: "Un Merge en mode difference entre deux mattes noir et blanc : blanc là où un seul des deux est blanc." },
      en: { term: "XOR", what: "The logical function that answers 1 when exactly one of its two inputs is 1. Short for exclusive OR. It is the simplest problem that a perceptron cannot learn.", prod: "A Merge in difference mode between two black-and-white mattes: white where just one of the two is white." },
    },
  },
  {
    id: 'representation',
    color: 'ciel',
    api: "pixels(image), gap(image)",
    texts: {
      fr: { term: "représentation", what: "Les nombres donnés à un modèle pour décrire un exemple. Le même exemple a plusieurs représentations possibles : pour une image, la valeur de ses pixels, ou d'autres nombres calculés à partir d'eux.", prod: "Le même pixel en RGB ou en HSV : une seule couleur, deux listes de nombres." },
      en: { term: "representation", what: "The numbers given to a model to describe an example. The same example has several possible representations: for an image, the value of its pixels, or other numbers computed from them.", prod: "The same pixel in RGB or in HSV: one colour, two lists of numbers." },
    },
  },
  {
    id: 'feature',
    color: 'ciel',
    texts: {
      fr: { term: "feature", what: "Un des nombres qui décrivent un exemple. Pour une image décrite par ses pixels, chaque pixel est une feature. En français : caractéristique.", prod: "Un canal d'un pixel : un des nombres qui le décrivent." },
      en: { term: "feature", what: "One of the numbers that describe an example. For an image described by its pixels, each pixel is a feature.", prod: "A channel of a pixel: one of the numbers that describe it." },
    },
  },
  {
    id: 'feature-engineering',
    texts: {
      fr: { term: "feature engineering", what: "Le travail de trouver à la main une représentation qui rend un problème simple pour le modèle. La représentation ne répond qu'aux difficultés que son auteur a prévues.", prod: "Choisir dans quel espace tirer une clé : HSV pour une teinte, la luminance pour les hautes lumières." },
      en: { term: "feature engineering", what: "The work of finding by hand a representation that makes a problem simple for the model. The representation answers only the difficulties its author foresaw.", prod: "Choosing in which space to pull a key: HSV for a hue, luminance for the highlights." },
    },
  },
  {
    id: 'machine-learning',
    texts: {
      fr: { term: "machine learning", what: "Les méthodes par lesquelles un programme règle lui-même ses nombres à partir d'exemples, au lieu de suivre des règles écrites à la main. Le mot vient d'un article d'Arthur Samuel, en 1959. En français : apprentissage automatique.", prod: "Pas d'équivalent exact : en production, un réglage est posé par un opérateur ou par une règle écrite." },
      en: { term: "machine learning", what: "The methods by which a program sets its own numbers from examples, instead of following rules written by hand. The words come from a paper by Arthur Samuel, in 1959.", prod: "No exact equivalent: in production, a setting is made by an operator or by a written rule." },
    },
  },
  {
    id: 'loss',
    color: 'rouge',
    api: "loss(weight, bias)",
    texts: {
      fr: { term: "loss", what: "Un seul nombre qui dit à quel point les sorties d'un modèle s'écartent des labels, sur tous les exemples. Plus il est bas, mieux le modèle est réglé. En français : perte, ou fonction de coût.", prod: "L'écart moyen entre un rendu et sa référence, résumé en un nombre." },
      en: { term: "loss", what: "A single number that says how far the outputs of a model are from the labels, over all the examples. The lower it is, the better the model is set. Also called cost function.", prod: "The mean gap between a render and its reference, summed up in one number." },
    },
  },
  {
    id: 'mse',
    color: 'rouge',
    api: "np.mean(errors ** 2)",
    texts: {
      fr: { term: "MSE", what: "Une loss : la moyenne des carrés des erreurs. Le carré retire le signe et fait compter les grands écarts plus que les petits. En anglais : mean squared error.", prod: "La mesure qui compare deux images pixel par pixel : la moyenne des écarts au carré." },
      en: { term: "MSE", what: "A loss: the mean of the squared errors. The square removes the sign and makes large gaps count more than small ones. Short for mean squared error.", prod: "The measure that compares two images pixel by pixel: the mean of the squared gaps." },
    },
  },
  {
    id: 'bias',
    color: 'or',
    api: "weight * features + bias",
    texts: {
      fr: { term: "biais", what: "Un nombre ajouté à la somme pondérée. Il décale la sortie et se règle comme un poids ; il tient le rôle du seuil du perceptron. En anglais : bias.", prod: "Un offset dans un Grade : il décale toutes les valeurs du même montant." },
      en: { term: "bias", what: "A number added to the weighted sum. It shifts the output and is set like a weight; it plays the part of the threshold of the perceptron.", prod: "An offset in a Grade: it shifts every value by the same amount." },
    },
  },
  {
    id: 'gradient',
    color: 'orange',
    api: "np.mean(-2 * errors * features)",
    texts: {
      fr: { term: "gradient", what: "Pour un réglage, le sens et l'ampleur du changement de la loss quand ce réglage augmente un peu. Négatif : augmenter le réglage fait baisser la loss. Un modèle a un gradient par réglage.", prod: "Une pente : de combien une valeur monte quand on avance d'un cran, comme l'écart entre deux pixels voisins dans une rampe." },
      en: { term: "gradient", what: "For one setting, the direction and the size of the change of the loss when this setting goes up a little. Negative: raising the setting lowers the loss. A model has one gradient per setting.", prod: "A slope: by how much a value goes up when moving one notch, like the gap between two neighbouring pixels in a ramp." },
    },
  },
  {
    id: 'gradient-descent',
    color: 'orange',
    api: "weight = weight - learning_rate * gradient_weight",
    texts: {
      fr: { term: "descente de gradient", what: "La méthode qui règle un modèle : calculer le gradient de chaque réglage, déplacer chaque réglage d'un petit pas dans le sens opposé, recommencer. En anglais : gradient descent.", prod: "Le solve d'un tracking caméra : des corrections répétées, tant que l'erreur de reprojection baisse." },
      en: { term: "gradient descent", what: "The method that sets a model: compute the gradient of each setting, move each setting by a small step the opposite way, start again.", prod: "The solve of a camera track: repeated corrections, as long as the reprojection error goes down." },
    },
  },
  {
    id: 'learning-rate',
    api: "learning_rate = 0.5",
    texts: {
      fr: { term: "learning rate", what: "Le nombre qui fixe la taille de chaque pas de la descente de gradient. Trop petit, l'entraînement est lent ; trop grand, la loss monte. Il est choisi avant l'entraînement, pas appris. En français : taux d'apprentissage.", prod: "Le pas d'un réglage qu'on affine par essais : trop fin, on n'avance pas ; trop gros, on dépasse la valeur cherchée." },
      en: { term: "learning rate", what: "The number that sets the size of each step of gradient descent. Too small, training is slow; too large, the loss goes up. It is chosen before training, not learned.", prod: "The increment of a setting refined by trial: too fine, no progress; too coarse, the value sought is overshot." },
    },
  },
  {
    id: 'overfitting',
    texts: {
      fr: { term: "overfitting", what: "Un modèle qui a retenu ses exemples d'entraînement un par un au lieu d'apprendre ce qui les distingue : sa loss d'entraînement est très basse, et il se trompe devant des exemples nouveaux. En français : surapprentissage.", prod: "Un réglage poussé jusqu'à être parfait sur une seule image de référence, et qui ne tient plus sur les autres." },
      en: { term: "overfitting", what: "A model that has retained its training examples one by one instead of learning what tells them apart: its training loss is very low, and it is wrong on new examples.", prod: "A setting pushed until it is perfect on a single reference image, and that no longer holds on the others." },
    },
  },
  {
    id: 'training-set',
    texts: {
      fr: { term: "jeu d'entraînement", what: "Les exemples sur lesquels la descente de gradient règle les poids. La loss calculée dessus est la loss d'entraînement. En anglais : training set.", prod: "Pas d'équivalent exact." },
      en: { term: "training set", what: "The examples on which gradient descent sets the weights. The loss computed on them is the training loss.", prod: "No exact equivalent." },
    },
  },
  {
    id: 'validation-set',
    texts: {
      fr: { term: "jeu de validation", what: "Des exemples mis de côté, sur lesquels le modèle ne s'entraîne jamais. Ils servent à choisir pendant la mise au point : le learning rate, le nombre de pas, le modèle. En anglais : validation set.", prod: "Pas d'équivalent exact." },
      en: { term: "validation set", what: "Examples set aside, on which the model never trains. They are used to choose during development: the learning rate, the number of steps, the model.", prod: "No exact equivalent." },
    },
  },
  {
    id: 'test-set',
    texts: {
      fr: { term: "jeu de test", what: "Des exemples mis de côté et utilisés une seule fois, à la fin, pour mesurer le modèle retenu. S'ils servent à choisir, ils deviennent un second jeu de validation et leur résultat n'est plus fiable. En anglais : test set.", prod: "Pas d'équivalent exact." },
      en: { term: "test set", what: "Examples set aside and used only once, at the end, to measure the model that was kept. If they are used to choose, they become a second validation set and their result is no longer reliable.", prod: "No exact equivalent." },
    },
  },
  {
    id: 'data-bias',
    texts: {
      fr: { term: "biais des données", what: "Un défaut de la collection d'exemples que le modèle apprend avec le reste : un détail qui accompagne toujours le même label, ou des cas trop rares dans la collection. Sans rapport avec le biais du modèle, le nombre ajouté à la somme pondérée. En anglais : data bias.", prod: "Une bibliothèque de références prise dans une seule lumière : tout ce qui en est tiré porte cette lumière." },
      en: { term: "data bias", what: "A flaw of the collection of examples that the model learns with the rest: a detail that always comes with the same label, or cases that are too rare in the collection. Unrelated to the bias of the model, the number added to the weighted sum.", prod: "A library of references shot under a single light: everything drawn from it carries that light." },
    },
  },
  {
    id: 'hidden-layer',
    color: 'violet',
    api: "forward(network, inputs)",
    texts: {
      fr: { term: "couche cachée", what: "Une rangée de neurones placée entre les entrées et la sortie. Chaque neurone caché calcule sa somme pondérée des entrées ; le neurone de sortie lit les neurones cachés. « Cachée » : ses valeurs ne sont ni des entrées ni des sorties, et aucun label ne dit ce qu'elles devraient être. En anglais : hidden layer.", prod: "Un node intermédiaire d'un script de compositing : ni le plate, ni l'image rendue, un résultat dont la suite se sert." },
      en: { term: "hidden layer", what: "A row of neurons placed between the inputs and the output. Each hidden neuron computes its weighted sum of the inputs; the output neuron reads the hidden neurons. “Hidden”: its values are neither inputs nor outputs, and no label says what they should be.", prod: "An intermediate node of a compositing script: neither the plate nor the rendered image, a result that what follows makes use of." },
    },
  },
  {
    id: 'neural-network',
    texts: {
      fr: { term: "réseau de neurones", what: "Des neurones artificiels rangés en couches, où chaque couche lit les sorties de la précédente. Avec des couches où chaque neurone lit tous ceux de la couche d'avant, on parle aussi de multilayer perceptron (MLP). En anglais : neural network.", prod: "Un graphe de nodes où chaque étage ne reçoit que le résultat de l'étage d'avant." },
      en: { term: "neural network", what: "Artificial neurons arranged in layers, where each layer reads the outputs of the previous one. With layers in which each neuron reads all those of the layer before, it is also called a multilayer perceptron (MLP).", prod: "A node graph in which each stage only receives the result of the stage before." },
    },
  },
  {
    id: 'activation-function',
    texts: {
      fr: { term: "fonction d'activation", what: "La fonction qui transforme la somme pondérée d'un neurone avant de l'envoyer à la couche suivante. Sans elle, plusieurs couches à la suite valent une seule somme pondérée. En anglais : activation function.", prod: "Une courbe de transfert appliquée à chaque valeur, comme une lookup ou un Clamp." },
      en: { term: "activation function", what: "The function that transforms the weighted sum of a neuron before sending it to the next layer. Without it, several layers in a row are worth a single weighted sum.", prod: "A transfer curve applied to each value, like a lookup or a Clamp." },
    },
  },
  {
    id: 'relu',
    api: "relu(values)",
    texts: {
      fr: { term: "ReLU", what: "Une fonction d'activation : elle garde une somme positive telle quelle et remplace une somme négative par 0. Le nom abrège rectified linear unit.", prod: "Un Clamp dont seul le minimum est actif, réglé à 0." },
      en: { term: "ReLU", what: "An activation function: it keeps a positive sum as it is and replaces a negative sum by 0. The name is short for rectified linear unit.", prod: "A Clamp with only its minimum active, set to 0." },
    },
  },
  {
    id: 'backpropagation',
    api: "backward(network)",
    texts: {
      fr: { term: "rétropropagation", what: "La méthode qui calcule le gradient de tous les réglages d'un réseau de neurones en deux passes : une passe avant, qui garde le résultat de chaque neurone, puis une passe arrière, qui part de l'erreur et remonte couche par couche. Elle fournit les gradients ; la descente de gradient s'en sert pour corriger. En anglais : backpropagation.", prod: "Remonter un graphe de nodes depuis l'image finale pour savoir de combien chaque réglage en amont la fait changer." },
      en: { term: "backpropagation", what: "The method that computes the gradient of all the settings of a neural network in two passes: a forward pass, which keeps the result of each neuron, then a backward pass, which starts from the error and goes back layer by layer. It supplies the gradients; gradient descent uses them to correct.", prod: "Going back up a node graph from the final image to find out by how much each upstream setting makes it change." },
    },
  },
  {
    id: 'forward-pass',
    api: "forward(network, inputs)",
    texts: {
      fr: { term: "passe avant", what: "Le calcul d'un réseau de l'entrée vers la sortie, couche après couche. Pour la rétropropagation, le résultat de chaque neurone est gardé. Le calcul inverse, de l'erreur vers l'entrée, est la passe arrière. En anglais : forward pass, backward pass.", prod: "L'évaluation d'un graphe de nodes, du plate jusqu'au Write." },
      en: { term: "forward pass", what: "The computation of a network from the input to the output, layer after layer. For backpropagation, the result of each neuron is kept. The reverse computation, from the error to the input, is the backward pass.", prod: "The evaluation of a node graph, from the plate down to the Write." },
    },
  },
  {
    id: 'chain-rule',
    texts: {
      fr: { term: "chain rule", what: "La règle des calculs à la suite : quand un nombre passe par plusieurs opérations, l'effet d'une petite variation de départ sur le résultat final est le produit des effets de chaque opération. En français : règle de dérivation en chaîne.", prod: "Deux Multiply à la suite, de gain 2 puis 3 : toute variation de l'entrée est multipliée par 6 en sortie." },
      en: { term: "chain rule", what: "The rule for computations in a row: when a number goes through several operations, the effect of a small change at the start on the final result is the product of the effects of each operation.", prod: "Two Multiply nodes in a row, with gain 2 then 3: any change of the input is multiplied by 6 at the output." },
    },
  },
  {
    id: 'convolution',
    api: "convolve(pixels, weights, bias)",
    texts: {
      fr: { term: "convolution", what: "L'opération qui fait glisser un petit filtre sur une image : à chaque position, la somme pondérée des pixels que le filtre recouvre. Les poids du filtre sont les mêmes à toutes les positions.", prod: "Un node Matrix, où l'on tape les poids du filtre. Un Blur, un Sharpen et un EdgeDetect sont des convolutions." },
      en: { term: "convolution", what: "The operation that slides a small filter over an image: at each position, the weighted sum of the pixels the filter covers. The weights of the filter are the same at all the positions.", prod: "A Matrix node, where the weights of the filter are typed in. A Blur, a Sharpen and an EdgeDetect are convolutions." },
    },
  },
  {
    id: 'filter',
    color: 'or',
    texts: {
      fr: { term: "filtre", what: "Le petit carré de poids d'une convolution, ici de trois pixels de côté. Il répond fort là où l'image présente son motif : un bord, un coin. Dans un CNN, ses poids sont appris. En anglais : filter, ou kernel.", prod: "Les neuf valeurs tapées dans un node Matrix, ou le noyau d'un Blur." },
      en: { term: "filter", what: "The small square of weights of a convolution, here three pixels wide. It responds strongly where the image shows its pattern: an edge, a corner. In a CNN, its weights are learned. Also called a kernel.", prod: "The nine values typed into a Matrix node, or the kernel of a Blur." },
    },
  },
  {
    id: 'feature-map',
    color: 'violet',
    texts: {
      fr: { term: "feature map", what: "L'image que produit un filtre : une valeur par position, forte là où le motif du filtre est présent. Un objet déplacé dans l'image déplace de la même façon ses réponses dans la feature map.", prod: "La sortie d'un EdgeDetect : une image qui n'est claire que là où il y a un bord." },
      en: { term: "feature map", what: "The image a filter produces: one value per position, strong where the pattern of the filter is present. An object moved in the image moves its answers in the feature map in the same way.", prod: "The output of an EdgeDetect: an image that is light where there is an edge, and nowhere else." },
    },
  },
  {
    id: 'max-pooling',
    api: "strongest_of(feature_map)",
    texts: {
      fr: { term: "max pooling", what: "Garder la plus grande valeur d'une zone de la feature map. Dans cette leçon, la zone est la carte entière : il reste un seul nombre, qui dit si le motif est présent quelque part, sans dire où.", prod: "Lire la valeur maximale d'une image, comme le fait un outil d'analyse sur une zone." },
      en: { term: "max pooling", what: "Keeping the largest value of a region of the feature map. In this lesson, the region is the whole map: a single number is left, which says whether the pattern is present somewhere, without saying where.", prod: "Reading the maximum value of an image, as an analysis tool does over a region." },
    },
  },
  {
    id: 'cnn',
    texts: {
      fr: { term: "CNN", what: "Convolutional neural network : un réseau de neurones dont les premières couches sont des convolutions aux filtres appris. En français : réseau de neurones convolutif.", prod: "Une suite de nodes Matrix dont personne n'a tapé les valeurs : l'entraînement les a réglées." },
      en: { term: "CNN", what: "Convolutional neural network: a neural network whose first layers are convolutions with learned filters.", prod: "A chain of Matrix nodes whose values nobody typed in: the training set them." },
    },
  },
];

export function findEntry(id: string): LexiconEntry | undefined {
  return lexicon.find((e) => e.id === id);
}
