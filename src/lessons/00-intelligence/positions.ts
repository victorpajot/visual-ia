/**
 * Les publications de la leçon 0, les positions de la carte finale, et l'avis de cinq définitions sur quatre
 * candidats. Chaque avis dit d'où il vient : de l'auteur, d'une mesure publiée, ou de notre déduction.
 */
import type { Tone } from '../blocks';

type L = { fr: string; en: string };
export interface Source { label: string; url: string }

export const SOURCES = {
  etymology: { label: 'Online Etymology Dictionary', url: 'https://www.etymonline.com/word/intelligence' },
  spearman: { label: 'Spearman, 1904', url: 'https://psychclassics.yorku.ca/Spearman/chap5.htm' },
  binet: { label: 'Binet, 1905', url: 'https://psychclassics.yorku.ca/Binet/binet1.htm' },
  cattell: { label: 'Brown, 2016', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5156710/' },
  gardner: { label: 'Wikipedia, Theory of multiple intelligences', url: 'https://en.wikipedia.org/wiki/Theory_of_multiple_intelligences' },
  neisser: { label: 'Neisser et al., 1996', url: 'https://webspace.ship.edu/cgboer/iku.html' },
  chc: { label: 'Wikipedia, Cattell–Horn–Carroll theory', url: 'https://en.wikipedia.org/wiki/Cattell%E2%80%93Horn%E2%80%93Carroll_theory' },
  maclean: { label: 'MacLean et al., 2014', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4034204' },
  oneCognition: { label: 'There Is Not “One Cognition”, 2020', url: 'https://pubmed.ncbi.nlm.nih.gov/32630788/' },
  safety: { label: 'International AI Safety Report 2026', url: 'https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026' },
  aiIndex: { label: 'Stanford AI Index 2026', url: 'https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf' },
  goodall: { label: 'History, Jane Goodall observes a chimpanzee making and using tools', url: 'https://www.history.com/this-day-in-history/november-4/jane-goodall-observes-a-chimpanzee-making-and-using-tools' },
  roth: { label: 'Roth, Dicke, 2005', url: 'https://pubmed.ncbi.nlm.nih.gov/15866152/' },
  octopus: { label: 'Scientific American, The Mind of an Octopus', url: 'https://scientificamerican.com/article/the-mind-of-an-octopus' },
  bees: { label: 'Cornell University, How 10,000 bees decide where to go', url: 'https://news.cornell.edu/node/276432' },
  galton: { label: 'Galton, 1907', url: 'https://gwern.net/doc/statistics/prediction/1907-galton.pdf' },
  lorenz: { label: 'Lorenz et al., 2011', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3107299' },
  woolley: { label: 'Woolley et al., 2010', url: 'https://pubmed.ncbi.nlm.nih.gov/20929725/' },
  riedl: { label: 'Riedl et al., 2021', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8166150' },
  turing: { label: 'Turing, 1950', url: 'https://www.cs.princeton.edu/courses/archive/fall13/cos402/readings/turing.pdf' },
  searle: { label: 'Searle, 1980', url: 'https://cse.buffalo.edu/~rapaport/Papers/Papers.by.Others/Searle/searle80.html' },
  sep: { label: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/chinese-room' },
  minsky: { label: 'Chollet, 2019, I.2.1', url: 'https://arxiv.org/abs/1911.01547' },
  chollet: { label: 'Chollet, On the Measure of Intelligence, 2019', url: 'https://arxiv.org/abs/1911.01547' },
  leggHutter: { label: 'Legg, Hutter, 2007', url: 'https://arxiv.org/abs/0706.3639' },
  universal: { label: 'Legg, Hutter, Universal Intelligence, 2007', url: 'https://arxiv.org/abs/0712.3329' },
  lake: { label: 'Lake et al., 2016', url: 'https://arxiv.org/abs/1604.00289' },
  morris: { label: 'Morris et al., 2023', url: 'https://arxiv.org/abs/2311.02462' },
  mitchell: { label: 'Mitchell, 2024', url: 'https://klab.tch.harvard.edu/academia/classes/BAI/pdfs/Mitchell_Science2024.pdf' },
  hendrycks: { label: 'Hendrycks et al., 2025', url: 'https://arxiv.org/abs/2510.18212' },
  jones: { label: 'Jones, Bergen, 2025', url: 'https://arxiv.org/abs/2503.23674v1' },
  arc: { label: 'ARC Prize, 2026', url: 'https://arcprize.org/blog/astra' },
} satisfies Record<string, Source>;

export type Family = 'succeed' | 'learn' | 'understand' | 'many';
/** Une couleur par famille, le temps de cette leçon. */
export const FAMILIES: { id: Family; tone?: Tone; name: L; question: L }[] = [
  { id: 'succeed', tone: 'turquoise', name: { fr: 'réussir', en: 'succeeding' }, question: { fr: 'Que sait-il faire ?', en: 'What can it do?' } },
  { id: 'learn', tone: 'orange', name: { fr: 'apprendre', en: 'learning' }, question: { fr: 'Comment aborde-t-il du nouveau ?', en: 'How does it face something new?' } },
  { id: 'understand', tone: 'violet', name: { fr: 'comprendre', en: 'understanding' }, question: { fr: 'Saisit-il le sens ?', en: 'Does it grasp the meaning?' } },
  { id: 'many', name: { fr: 'pas une seule échelle', en: 'not a single scale' }, question: { fr: 'Et si la question était mal posée ?', en: 'What if it were the wrong question?' } },
];

export const POSITIONS: { id: string; family: Family; name: string; date: string; text: L; source: Source }[] = [
  { id: 'spearman', family: 'succeed', name: 'Spearman', date: '1904', source: SOURCES.spearman, text: { fr: "Qui réussit une épreuve réussit souvent les autres : une capacité générale l'expliquerait.", en: 'Those who succeed at one test often succeed at the others: a general ability would explain it.' } },
  { id: 'turing', family: 'succeed', name: 'Turing', date: '1950', source: SOURCES.turing, text: { fr: "Une machine que l'on ne distingue pas d'un humain, par écrit, a passé l'épreuve.", en: 'A machine that cannot be told from a human, in writing, has passed the test.' } },
  { id: 'minsky', family: 'succeed', name: 'Minsky', date: '1968', source: SOURCES.minsky, text: { fr: "L'IA fait réaliser par des machines des tâches qui demanderaient de l'intelligence à un humain.", en: 'AI makes machines perform tasks that would require intelligence from a human.' } },
  { id: 'legg', family: 'succeed', name: 'Legg, Hutter', date: '2007', source: SOURCES.leggHutter, text: { fr: "La capacité d'un agent à atteindre des buts dans un large éventail d'environnements.", en: 'The ability of an agent to achieve goals in a wide range of environments.' } },
  { id: 'morris', family: 'succeed', name: 'Morris', date: '2023', source: SOURCES.morris, text: { fr: "Deux mesures à croiser : le niveau atteint, et l'éventail des tâches.", en: 'Two measures to combine: the level reached, and the range of tasks.' } },
  { id: 'hendrycks', family: 'succeed', name: 'Hendrycks', date: '2025', source: SOURCES.hendrycks, text: { fr: "L'AGI égalerait un adulte instruit dans dix domaines tirés de la psychologie, dont la mémoire et le raisonnement.", en: 'AGI would match a well-educated adult in ten domains taken from psychology, memory and reasoning among them.' } },
  { id: 'cattell', family: 'learn', name: 'Cattell', date: '1943', source: SOURCES.cattell, text: { fr: "Raisonner devant du nouveau est une capacité à part, distincte de ce que l'on sait déjà.", en: 'Reasoning about something new is a separate ability, distinct from what one already knows.' } },
  { id: 'lake', family: 'learn', name: 'Lake', date: '2016', source: SOURCES.lake, text: { fr: "Un humain apprend avec très peu d'exemples, parce qu'il se construit un modèle de ce qui cause quoi.", en: 'A human learns from very few examples, by building a model of what causes what.' } },
  { id: 'chollet', family: 'learn', name: 'Chollet', date: '2019', source: SOURCES.chollet, text: { fr: "L'efficacité avec laquelle on acquiert une compétence nouvelle, compte tenu de ce que l'on savait et de l'expérience reçue.", en: 'How efficiently one acquires a new skill, given what was already known and the experience received.' } },
  { id: 'latin', family: 'understand', name: 'Intelligere', date: 'latin', source: SOURCES.etymology, text: { fr: 'Comprendre : choisir entre plusieurs choses.', en: 'To understand: to choose between several things.' } },
  { id: 'binet', family: 'understand', name: 'Binet', date: '1905', source: SOURCES.binet, text: { fr: 'Bien juger, bien comprendre, bien raisonner.', en: 'To judge well, to comprehend well, to reason well.' } },
  { id: 'searle', family: 'understand', name: 'Searle', date: '1980', source: SOURCES.searle, text: { fr: "Un programme manipule des symboles sans en saisir le sens. Bien répondre ne prouve pas que l'on comprend.", en: 'A program handles symbols without grasping their meaning. Answering well does not prove understanding.' } },
  { id: 'gardner', family: 'many', name: 'Gardner', date: '1983', source: SOURCES.gardner, text: { fr: 'Il y en a plusieurs, séparées : musicale, corporelle, sociale…', en: 'There are several, separate from one another: musical, bodily, social…' } },
  { id: 'woolley', family: 'many', name: 'Woolley', date: '2010', source: SOURCES.woolley, text: { fr: "Un groupe a la sienne, que l'intelligence de ses membres explique mal.", en: 'A group has its own, which the intelligence of its members explains poorly.' } },
  { id: 'mitchell', family: 'many', name: 'Mitchell', date: '2024', source: SOURCES.mitchell, text: { fr: "Ce n'est pas une quantité que l'on augmente à volonté. Celle de l'humain tient aussi à son corps, à ses émotions et à la vie en société.", en: 'It is not a quantity to be dialled up at will. That of humans also relies on their body, their emotions and life in society.' } },
];

export type Verdict = 'yes' | 'part' | 'no' | 'none';
export type Basis = 'author' | 'measured' | 'deduced';
export type Candidate = 'deepblue' | 'octopus' | 'child' | 'llm';
export const CANDIDATES: { id: Candidate; name: L; short: L }[] = [
  { id: 'deepblue', name: { fr: "Deep Blue, vainqueur de Kasparov aux échecs en 1997", en: 'Deep Blue, which beat Kasparov at chess in 1997' }, short: { fr: 'Deep Blue', en: 'Deep Blue' } },
  { id: 'octopus', name: { fr: 'Un poulpe', en: 'An octopus' }, short: { fr: 'Poulpe', en: 'Octopus' } },
  { id: 'child', name: { fr: 'Un enfant', en: 'A child' }, short: { fr: 'Enfant', en: 'Child' } },
  { id: 'llm', name: { fr: 'Un LLM : un programme qui écrit du texte, comme ChatGPT', en: 'An LLM: a program that writes text, such as ChatGPT' }, short: { fr: 'LLM', en: 'LLM' } },
];

type Cell = [Verdict, Basis, string, string];
export const JURY: { id: string; name: string; test: L; by: L; about: L; /** Ce que cette façon de juger regarde, dans les mots de l'Idée. */ looks: L; tone: Tone; question: L; source: Source; cells: Record<Candidate, Cell> }[] = [
  {
    id: 'turing', test: { fr: "Test de Turing", en: "Turing test" }, by: { fr: "Turing, 1950", en: "Turing, 1950" },
    about: { fr: "Un juge discute par écrit avec un humain et avec une machine, sans les voir. Si le juge ne sait pas dire lequel des deux est la machine, elle réussit le test.", en: "A judge chats in writing with a human and with a machine, without seeing them. If the judge cannot tell which of the two is the machine, it passes the test." },
    looks: { fr: "le résultat d'une conversation, sans regarder comment il est obtenu", en: "the result of a conversation, without looking at how it is obtained" },
    name: 'Turing', tone: 'turquoise', source: SOURCES.turing, question: { fr: 'Le prend-on pour un humain, par écrit ?', en: 'Is it taken for a human, in writing?' },
    cells: {
      deepblue: ['none', 'deduced', "Il ne converse pas. Et Turing admet qu'une machine pourrait penser autrement que nous : rater le jeu ne trancherait pas.", 'It does not converse. And Turing admits that a machine could think differently from us: failing the game would not settle it.'],
      octopus: ['none', 'deduced', "Le jeu se joue par écrit : il n'est pas fait pour un animal.", 'The game is played in writing: it is not made for an animal.'],
      child: ['yes', 'deduced', "L'humain est justement le point de comparaison du jeu.", 'Humans are precisely the point of comparison of the game.'],
      llm: ['yes', 'measured', 'En 2025, dans des échanges de cinq minutes, GPT-4.5 a été pris pour l’humain [73 % du temps](https://arxiv.org/abs/2503.23674v1), quand on lui demandait de jouer un personnage.', 'In 2025, in five-minute chats, GPT-4.5 was taken for the human [73% of the time](https://arxiv.org/abs/2503.23674v1), when asked to play a character.'],
    },
  },
  {
    id: 'minsky', test: { fr: "Tâche réussie", en: "Task done" }, by: { fr: "Minsky, 1968", en: "Minsky, 1968" },
    about: { fr: "Ce n'est pas un test, c'est une définition : est intelligente une machine qui fait ce qui demanderait de l'intelligence à un humain. Seul le résultat compte, pas la façon de l'obtenir.", en: "This is a definition, not a test: a machine is intelligent if it does what would require intelligence from a human. Only the result counts, not the way it is obtained." },
    looks: { fr: "le résultat d'une tâche, sans regarder comment il est obtenu", en: "the result of a task, without looking at how it is obtained" },
    name: 'Minsky', tone: 'turquoise', source: SOURCES.minsky, question: { fr: "Réussit-il une tâche qui demande de l'intelligence à un humain ?", en: 'Does it succeed at a task that requires intelligence from a human?' },
    cells: {
      deepblue: ['yes', 'deduced', "Battre un champion d'échecs demande de l'intelligence à un humain.", 'Beating a chess champion requires intelligence from a human.'],
      octopus: ['none', 'deduced', 'Sa définition ne parle que des machines.', 'His definition only speaks of machines.'],
      child: ['none', 'deduced', 'Sa définition ne parle que des machines.', 'His definition only speaks of machines.'],
      llm: ['yes', 'deduced', "Résumer un texte ou écrire un script demande de l'intelligence à un humain.", 'Summing up a text or writing a script requires intelligence from a human.'],
    },
  },
  {
    id: 'legg', test: { fr: "Intelligence universelle", en: "Universal intelligence" }, by: { fr: "Legg et Hutter, 2007", en: "Legg and Hutter, 2007" },
    about: { fr: "Une formule qui note un agent sur sa capacité à atteindre ses buts dans un très grand nombre d'environnements différents. Elle est théorique : on ne peut pas la calculer en pratique.", en: "A formula that scores an agent on its ability to reach its goals in a very large number of different environments. It is theoretical: it cannot be computed in practice." },
    looks: { fr: "s'adapter : réussir dans des situations très variées", en: "adapting: succeeding in very different situations" },
    name: 'Legg, Hutter', tone: 'turquoise', source: SOURCES.universal, question: { fr: 'Atteint-il ses buts dans des situations très variées ?', en: 'Does it reach its goals in very different situations?' },
    cells: {
      deepblue: ['no', 'author', "Ils le citent en exemple : si les règles des échecs changent, un humain doit l'adapter.", 'They cite it as an example: if the rules of chess change, a human has to adapt it.'],
      octopus: ['part', 'deduced', "Il ouvre un bocal, s'oriente dans un labyrinthe simple. L'éventail existe, plus étroit que le nôtre.", 'It opens a jar, finds its way in a simple maze. The range is there, narrower than ours.'],
      child: ['yes', 'deduced', "Il poursuit des buts très différents, et s'en donne de nouveaux.", 'It pursues very different goals, and sets itself new ones.'],
      llm: ['part', 'deduced', "L'éventail est large pour ce qui passe par du texte, plus étroit dans le monde physique.", 'The range is wide for what goes through text, narrower in the physical world.'],
    },
  },
  {
    id: 'chollet', test: { fr: "ARC", en: "ARC" }, by: { fr: "Chollet, 2019", en: "Chollet, 2019" },
    about: { fr: "Des puzzles de grilles colorées, tous inédits. Quelques exemples montrent une règle, qu'il faut trouver puis appliquer à une nouvelle grille. Le test mesure l'apprentissage du nouveau, pas ce qui a été appris par cœur.", en: "Puzzles made of coloured grids, all brand new. A few examples show a rule, which has to be found and then applied to a new grid. The test measures learning something new, not what was learned by heart." },
    looks: { fr: "apprendre et s'adapter : réussir du nouveau avec peu d'exemples", en: "learning and adapting: succeeding at something new with few examples" },
    name: 'Chollet', tone: 'orange', source: SOURCES.chollet, question: { fr: "Apprend-il du nouveau avec peu d'expérience ?", en: 'Does it learn something new with little experience?' },
    cells: {
      deepblue: ['no', 'author', "Il ne sait rien faire en dehors de jeux de plateau proches des échecs. Des règles et du calcul ont acheté sa compétence.", 'It can do nothing outside board games close to chess. Rules and computing bought its skill.'],
      octopus: ['none', 'deduced', "Sa mesure prend l'humain pour repère. Elle ne dit pas comment comparer d'autres espèces.", 'His measure takes humans as the reference. It does not say how to compare other species.'],
      child: ['yes', 'deduced', 'Quelques essais lui suffisent souvent, à partir de notions déjà là, comme les objets et les nombres.', 'A few tries are often enough, starting from notions already there, such as objects and numbers.'],
      llm: ['part', 'deduced', "En 2026, les meilleurs modèles réussissent des [tâches inédites](https://arcprize.org/blog/astra), mais après un entraînement sur une énorme quantité de données.", 'In 2026, the best models succeed at [brand-new tasks](https://arcprize.org/blog/astra), but after training on a huge amount of data.'],
    },
  },
  {
    id: 'searle', test: { fr: "Chambre chinoise", en: "Chinese room" }, by: { fr: "Searle, 1980", en: "Searle, 1980" },
    about: { fr: "Une expérience de pensée : une personne qui ne lit pas le chinois suit un manuel de règles pour répondre à des questions en chinois. Ses réponses sont justes et elle ne comprend rien. Pour Searle, exécuter un programme ne suffit donc pas pour comprendre.", en: "A thought experiment: a person who cannot read Chinese follows a rule book to answer questions in Chinese. The answers are right and the person understands nothing. For Searle, running a program is therefore not enough to understand." },
    looks: { fr: "comprendre : saisir le sens, au-delà de la bonne réponse", en: "understanding: grasping the meaning, beyond the right answer" },
    name: 'Searle', tone: 'violet', source: SOURCES.searle, question: { fr: "Comprend-il ce qu'il fait ?", en: 'Does it understand what it does?' },
    cells: {
      deepblue: ['no', 'deduced', 'Il exécute un programme, et cela ne suffit pas pour comprendre.', 'It runs a program, and that is not enough to understand.'],
      octopus: ['none', 'deduced', 'Il prête des états mentaux aux grands singes et aux chiens, faits de la même matière que nous. Il ne parle pas du poulpe.', 'He grants mental states to apes and dogs, made of similar stuff to us. He does not mention the octopus.'],
      child: ['yes', 'deduced', 'Un cerveau est, pour lui, ce qui rend la compréhension possible.', 'A brain is, for him, what makes understanding possible.'],
      llm: ['no', 'deduced', 'Il traite des symboles en suivant un programme, comme la personne dans la chambre chinoise.', 'It handles symbols by following a program, like the person in the Chinese room.'],
    },
  },
];
