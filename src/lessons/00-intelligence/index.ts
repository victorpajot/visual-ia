/**
 * Leçon 0 : un tour d'horizon de la question « qu'est-ce que l'intelligence ? » (refonte validée par Victor,
 * 2026-12-29). L'Histoire porte les débats et leurs dessins ; l'Idée part d'une définition de travail et décrit ses
 * quatre capacités ; les mesures admises sont le premier cas pratique, la grille des candidats est la démo. Chaque position est attribuée à son auteur ; la leçon ne tranche pas. Les positions et la grille des candidats sont dans positions.ts. Ni formule ni script Python.
 */
import type { LessonModule } from '../types';
import { SOURCES as S } from './positions';

export const lesson: LessonModule = {
  id: 'intelligence',
  order: 0,
  params: [],
  controls: { map: 'searle', jury: 'deepblue-chollet' },

  historyFigure: 'word',
  ideaFigures: ['comprehend', 'improve', 'reason', 'adapt'],
  figures: {
    comprehend: ({ t }) => [{ kind: 'drawing', name: 'comprehend', alt: t("Parmi les causes possibles, une seule est reliée à la lampe qui reste éteinte : la cause", "Among the possible causes, a single one is linked to the lamp that stays off: the cause") }],
    improve: ({ t }) => [{ kind: 'drawing', name: 'improve', alt: t("Des barres de plus en plus courtes : panne après panne, on trouve la cause plus vite", "Bars getting shorter: failure after failure, the cause is found faster") }],
    adapt: ({ t }) => [{ kind: 'drawing', name: 'adapt', alt: t("Situation connue : un chemin direct vers le but. Situation nouvelle : un obstacle, et un détour qui mène au but", "Known situation: a direct path to the goal. New situation: an obstacle, and a detour that leads to the goal") }],
    reason: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('ce que l’on sait', 'what we know'), sub: t('les autres lampes de la pièce s’allument', 'the other lamps in the room light up'), arrow: t('donc', 'so') },
          { label: t('ce que l’on en déduit', 'what we deduce'), sub: t('le courant arrive : la panne vient de cette lampe', 'the power is on: the fault is in this lamp') },
        ],
      },
    ],
    word: ({ t }) => [{ kind: 'drawing', name: 'word', alt: t("Des éléments alignés ; l'un d'eux est choisi parmi les autres", "A row of items; one of them is chosen among the others") }],
    gfactor: ({ t }) => [{ kind: 'drawing', name: 'gfactor', alt: t("Quatre matières scolaires reliées à un seul disque, g, la capacité générale", "Four school subjects linked to a single disc, g, the general ability") }],
    fluid: ({ t }) => [{ kind: 'drawing', name: 'fluid', alt: t("Deux disques : l'intelligence fluide, l'intelligence cristallisée", "Two discs: fluid intelligence, crystallized intelligence") }],
    multiple: ({ t }) => [{ kind: 'drawing', name: 'multiple', alt: t("Sept disques, un par intelligence selon Gardner", "Seven discs, one per intelligence according to Gardner") }],
    animals: ({ t }) => [{ kind: 'drawing', name: 'animals', alt: t("Un arbre : grands singes et humains, éléphants, baleines et dauphins chez les vertébrés, poulpes chez les mollusques", "A tree: great apes and humans, elephants, whales and dolphins among vertebrates, octopuses among molluscs") }],
    group: ({ t }) => [{ kind: 'drawing', name: 'group', alt: t("Des réponses dispersées de part et d'autre de la vraie valeur ; la médiane en est tout près", "Answers scattered on both sides of the true value; the median is very close to it") }],
    influence: ({ t }) => [{ kind: 'drawing', name: 'influence', alt: t("Deux lignes d'estimations : dispersées quand chacun répond seul, resserrées quand chacun a vu les réponses des autres, sans être plus près de la vraie valeur", "Two rows of estimates: spread out when each one answers alone, tightened when each one has seen the answers of the others, without being closer to the true value") }],
    learn: ({ t }) => [{ kind: 'drawing', name: 'learn', alt: t("Deux courbes atteignent le même niveau : l'une avec peu d'exemples, l'autre avec beaucoup", "Two curves reach the same level: one with few examples, the other with many") }],
    room: ({ t }) => [{ kind: 'drawing', name: 'room', alt: t("Une question en chinois entre dans une pièce, une personne suit un livre de règles, une réponse juste en sort", "A question in Chinese enters a room, a person follows a rule book, a right answer comes out") }],
    agi: ({ t }) => [{ kind: 'drawing', name: 'agi', alt: t("Une grille : cinq niveaux, pour une tâche ou pour un large éventail. Sur le large éventail, seul le premier niveau est atteint, par ChatGPT", "A grid: five levels, for one task or for a wide range. On the wide range, only the first level is reached, by ChatGPT") }],
    map: ({ t }) => [{ kind: 'drawing', name: 'map', alt: t("Les positions rangées en familles", "The positions sorted into families") }],
    iq: ({ t }) => [{ kind: 'drawing', name: 'iq', alt: t("Une courbe en cloche centrée sur 100 : environ 95 % des gens se trouvent entre 70 et 130", "A bell curve centred on 100: about 95% of people are between 70 and 130") }],
    cylinder: ({ t }) => [{ kind: 'drawing', name: 'cylinder', alt: t("Un cylindre transparent avec de la nourriture dedans : aller tout droit échoue, passer par le côté ouvert réussit", "A transparent cylinder with food inside: going straight fails, going round to the open side succeeds") }],
    benchmark: ({ t }) => [{ kind: 'drawing', name: 'benchmark', alt: t("Lire l'heure sur un cadran : 90,1 % pour les humains, 50,6 % pour le meilleur modèle", "Reading an analog clock: 90.1% for humans, 50.6% for the best model") }],
    jury: ({ t }) => [{ kind: 'drawing', name: 'jury', alt: t("Une grille : cinq façons de juger, quatre candidats", "A grid: five ways of judging, four candidates") }],
  },

  worked: {
    measures: ({ t }) => [
      {
        name: t("Chez l'humain", 'In humans'),
        value: t('le QI', 'IQ'),
        note: t("Le test situe une personne par rapport à la population : raisonnement, connaissances, mémoire, vitesse. C'est la mesure [la plus employée](https://webspace.ship.edu/cgboer/iku.html) ; elle laisse de côté la créativité, la sagesse et le sens pratique.", 'The test places a person relative to the population: reasoning, knowledge, memory, speed. It is the [most widely used](https://webspace.ship.edu/cgboer/iku.html) measure; it leaves out creativity, wisdom and practical sense.'),
        blocks: [{ kind: 'drawing', name: 'iq', alt: t("Une courbe en cloche centrée sur 100 : environ 95 % des gens se trouvent entre 70 et 130", 'A bell curve centred on 100: about 95% of people are between 70 and 130') }],
      },
      {
        name: t('Les tests de QI les plus connus', 'The best-known IQ tests'),
        value: t('quatre tests', 'four tests'),
        note: t("Les trois premiers se passent seul avec un psychologue ; les matrices de Raven peuvent se passer en groupe.", 'The first three are taken one-to-one with a psychologist; Raven’s matrices can be taken in a group.'),
        blocks: [
          { kind: 'text', text: t("**[Stanford-Binet](https://en.wikipedia.org/wiki/Stanford%E2%80%93Binet_Intelligence_Scales), 1916.** L'échelle de Binet, adaptée aux États-Unis par Lewis Terman. Elle sert surtout pour les jeunes enfants.", "**[Stanford–Binet](https://en.wikipedia.org/wiki/Stanford%E2%80%93Binet_Intelligence_Scales), 1916.** Binet's scale, adapted in the United States by Lewis Terman. It is mostly used for young children.") },
          { kind: 'text', text: t("**[WISC](https://en.wikipedia.org/wiki/Wechsler_Intelligence_Scale_for_Children), 1949.** L'échelle de David Wechsler pour les enfants de 6 à 16 ans.", "**[WISC](https://en.wikipedia.org/wiki/Wechsler_Intelligence_Scale_for_Children), 1949.** David Wechsler's scale for children aged 6 to 16.") },
          { kind: 'text', text: t("**[WAIS](https://en.wikipedia.org/wiki/Wechsler_Adult_Intelligence_Scale), 1955.** L'échelle de Wechsler pour les adultes : c'est le test de QI le plus utilisé au monde. Elle fait passer plusieurs épreuves : vocabulaire, raisonnement, mémoire, vitesse.", "**[WAIS](https://en.wikipedia.org/wiki/Wechsler_Adult_Intelligence_Scale), 1955.** Wechsler's scale for adults: it is the most widely used IQ test in the world. It includes several tasks: vocabulary, reasoning, memory, speed.") },
          { kind: 'text', text: t("**[Matrices de Raven](https://en.wikipedia.org/wiki/Raven%27s_Progressive_Matrices), 1938.** Un test sans mots : trouver la pièce qui manque à un motif. Il vise le raisonnement, donc l'{{terme:intelligence fluide}}.", "**[Raven's matrices](https://en.wikipedia.org/wiki/Raven%27s_Progressive_Matrices), 1938.** A test without words: finding the piece missing from a pattern. It targets reasoning, hence {{terme:fluid intelligence}}.") },
        ],
      },
      {
        name: t("Chez l'animal", 'In animals'),
        value: t('une capacité à la fois', 'one ability at a time'),
        note: t("Exemple : faire le tour d'un cylindre transparent pour atteindre la nourriture, au lieu d'aller droit dessus. Ce test a comparé [36 espèces](https://pmc.ncbi.nlm.nih.gov/articles/PMC4034204) sur ce point précis ; il n'existe pas de [QI animal](https://pubmed.ncbi.nlm.nih.gov/32630788/).", 'Example: going round a transparent cylinder to reach the food, instead of heading straight for it. This test compared [36 species](https://pmc.ncbi.nlm.nih.gov/articles/PMC4034204) on this precise point; there is no [animal IQ](https://pubmed.ncbi.nlm.nih.gov/32630788/).'),
        blocks: [{ kind: 'drawing', name: 'cylinder', alt: t("Un cylindre transparent avec de la nourriture dedans : aller tout droit échoue, passer par le côté ouvert réussit", 'A transparent cylinder with food inside: going straight fails, going round to the open side succeeds') }],
      },
      {
        name: t('Pour une machine', 'For a machine'),
        value: t('des benchmarks', 'benchmarks'),
        note: t("Un {{terme:benchmark}} fait passer le même examen à toutes les IA, souvent avec un score humain pour repère. Aucun ne fait l'unanimité : ils sont [vite dépassés](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf), et un bon score [ne garantit pas](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) la réussite dans le monde réel.", 'A {{terme:benchmark}} gives the same exam to all AIs, often with a human score as the reference. None has everyone’s agreement: they are [soon outgrown](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf), and a good score [does not ensure](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) success in the real world.'),
        blocks: [{ kind: 'drawing', name: 'benchmark', alt: t("Lire l'heure sur un cadran : 90,1 % pour les humains, 50,6 % pour le meilleur modèle", 'Reading an analog clock: 90.1% for humans, 50.6% for the best model') }],
      },
    ],

    words: ({ t }) =>
      (
        [
          [t("L'intelligence", 'Intelligence'), t('Sait-on atteindre le but ?', 'Can we reach the goal?'), t('trouver pourquoi la lampe ne s’allume plus', 'finding why the lamp no longer lights up')],
          [t("L'érudition", 'Erudition'), t('Que sait-on déjà ?', 'What do we already know?'), t('connaître tous les modèles d’ampoules', 'knowing every model of bulb')],
          [t('La rationalité', 'Rationality'), t('Se fie-t-on aux faits ?', 'Do we trust the facts?'), t('essayer l’ampoule sur une autre lampe, même si on croit savoir', 'trying the bulb in another lamp, even if we think we know'), t('[Keith Stanovich](https://www.scientificamerican.com/article/rational-and-irrational-thought/) ne trouve qu’un lien modeste avec le QI : des corrélations de 0,20 à 0,35.', '[Keith Stanovich](https://www.scientificamerican.com/article/rational-and-irrational-thought/) finds only a modest link with IQ: correlations of 0.20 to 0.35.')],
          [t('La sagesse', 'Wisdom'), t('Le but est-il le bon ?', 'Is it the right goal?'), t('se demander s’il faut de la lumière à cet endroit', 'asking whether light is needed there')],
        ] as [string, string, string, string?][]
      ).map(([name, value, example, note]) => ({ name, value, note, blocks: [{ kind: 'text' as const, text: `**${example}**` }] })),
  },

  history: [
    {
      date: '1904',
      source: S.spearman,
      figure: 'gfactor',
      period: { fr: "Chez l'humain", en: "In humans" },
      texts: {
        fr: { title: "Une capacité commune : le facteur g", text: "Le psychologue Charles Spearman compare les résultats d'écoliers dans plusieurs matières. Ils varient ensemble : il en déduit une capacité générale, que les tests de QI cherchent à estimer." },
        en: { title: "A shared ability: the g factor", text: "The psychologist Charles Spearman compares the results of school pupils in several subjects. They vary together: he deduces a general ability, which IQ tests try to estimate." },
      },
    },
    {
      date: '1905',
      source: S.binet,
      texts: {
        fr: { title: "Les premiers tests d'intelligence", text: "Alfred Binet et Théodore Simon créent une série d'épreuves pour repérer un retard chez l'enfant. L'essentiel, pour Binet : bien juger, bien comprendre, bien raisonner." },
        en: { title: "The first intelligence tests", text: "Alfred Binet and Théodore Simon create a series of tests to detect a delay in children. What matters, for Binet: to judge well, to comprehend well, to reason well." },
      },
    },
    {
      date: '1943',
      source: S.cattell,
      figure: 'fluid',
      texts: {
        fr: { title: "Fluide ou cristallisée", text: "Raymond Cattell sépare deux intelligences. L'{{terme:intelligence fluide}} saisit des relations nouvelles, l'{{terme:intelligence cristallisée}} s'appuie sur des habitudes acquises dans un domaine." },
        en: { title: "Fluid or crystallized", text: "Raymond Cattell separates two kinds of intelligence. {{terme:Fluid intelligence}} perceives new relations, {{terme:crystallized intelligence}} relies on habits acquired in a field." },
      },
    },
    {
      date: '1983',
      source: S.gardner,
      figure: 'multiple',
      texts: {
        fr: { title: "Les intelligences multiples", text: "Howard Gardner en propose sept, séparées les unes des autres. L'idée est populaire, mais les tests la confirment peu : ces capacités varient souvent ensemble." },
        en: { title: "Multiple intelligences", text: "Howard Gardner proposes seven, separate from one another. The idea is popular, but tests give it little support: these abilities often vary together." },
      },
    },
    {
      date: '1996',
      source: S.neisser,
      texts: {
        fr: { title: "Ce que les tests disent, et ne disent pas", text: "Un groupe de psychologues, réuni par leur association américaine, fait le point. Le QI explique environ un quart des écarts de notes à l'école. Les tests laissent de côté la créativité, la sagesse et le sens pratique." },
        en: { title: "What tests say, and do not say", text: "A group of psychologists, gathered by their American association, takes stock. IQ explains about a quarter of the differences in school grades. Tests leave out creativity, wisdom and practical sense." },
      },
    },
    {
      date: '1960',
      source: S.goodall,
      period: { fr: "Chez l'animal", en: "In animals" },
      texts: {
        fr: { title: "Un chimpanzé fabrique un outil", text: "En Tanzanie, Jane Goodall voit un chimpanzé effeuiller une tige pour attraper des termites. On croyait les outils réservés à l'humain." },
        en: { title: "A chimpanzee makes a tool", text: "In Tanzania, Jane Goodall sees a chimpanzee strip a stem of its leaves to catch termites. Tools were thought to be reserved for humans." },
      },
    },
    {
      date: '2005',
      source: S.roth,
      figure: 'animals',
      texts: {
        fr: { title: "Elle est apparue plusieurs fois", text: "Gerhard Roth et Ursula Dicke comparent les vertébrés : l'intelligence y a évolué plusieurs fois, séparément. Le nombre de neurones du cortex l'explique mieux que la taille du cerveau. Plus loin de nous encore, le [poulpe](https://scientificamerican.com/article/the-mind-of-an-octopus), dont la lignée s'est séparée de la nôtre il y a environ 600 millions d'années, apprend à ouvrir un bocal." },
        en: { title: "It appeared several times", text: "Gerhard Roth and Ursula Dicke compare vertebrates: intelligence evolved there several times, separately. The number of neurons in the cortex explains it better than the size of the brain. Even further from us, the [octopus](https://scientificamerican.com/article/the-mind-of-an-octopus), whose lineage split from ours about 600 million years ago, learns to open a jar." },
      },
    },
    {
      date: '1907',
      source: S.galton,
      figure: 'group',
      period: { fr: "Dans un groupe", en: "In a group" },
      texts: {
        fr: { title: "Le poids d'un bœuf", text: "À une foire, près de 800 personnes estiment le poids de viande d'un bœuf. Francis Galton retient la médiane, qui laisse autant de réponses au-dessus qu'en dessous : 1 207 livres, pour un poids réel de 1 198. L'écart est de moins de 1 %." },
        en: { title: "The weight of an ox", text: "At a fair, nearly 800 people estimate the dressed weight of an ox. Francis Galton takes the median, with as many answers above as below: 1,207 pounds, for a real weight of 1,198. The gap is less than 1%." },
      },
    },
    {
      date: '2006',
      source: S.bees,
      texts: {
        fr: { title: "Dix mille abeilles choisissent un nid", text: "Des éclaireuses visitent plusieurs sites, puis dansent d'autant plus que le site est bon. Quand une quinzaine d'entre elles se retrouvent au même endroit, l'essaim se prépare à partir." },
        en: { title: "Ten thousand bees choose a nest", text: "Scouts visit several sites, then dance all the more when the site is good. When about fifteen of them meet at the same place, the swarm gets ready to leave." },
      },
    },
    {
      date: '2010',
      source: S.woolley,
      texts: {
        fr: { title: "L'intelligence d'une équipe", text: "Anita Woolley et ses collègues font passer plusieurs épreuves à 699 personnes, par groupes de deux à cinq. Un groupe qui réussit une épreuve réussit souvent les autres : c'est son {{terme:intelligence collective}}. Le QI de ses membres l'explique peu. Les meilleurs groupes partagent bien la parole, et leurs membres perçoivent ce que ressentent les autres. En 2021, une [analyse de 1 356 groupes](https://pmc.ncbi.nlm.nih.gov/articles/PMC8166150) confirme ce résultat ; d'autres chercheurs le contestent." },
        en: { title: "The intelligence of a team", text: "Anita Woolley and her colleagues give several tests to 699 people, in groups of two to five. A group that succeeds at one test often succeeds at the others: this is its {{terme:collective intelligence}}. The IQ of its members explains little of it. The best groups share speaking time well, and their members perceive what the others feel. In 2021, an [analysis of 1,356 groups](https://pmc.ncbi.nlm.nih.gov/articles/PMC8166150) confirms this result; other researchers dispute it." },
      },
    },
    {
      date: '2011',
      source: S.lorenz,
      figure: 'influence',
      texts: {
        fr: { title: "Voir les réponses des autres", text: "Jan Lorenz et ses collègues posent des questions d'estimation à 144 étudiants, par exemple la longueur de la frontière entre la Suisse et l'Italie. Quand chacun peut corriger sa réponse après avoir vu celles des autres, les réponses se rapprochent entre elles, sans vraiment se rapprocher de la vraie valeur. À la foire de Galton, chacun répondait seul : les erreurs, dans les deux sens, se compensaient." },
        en: { title: "Seeing the answers of the others", text: "Jan Lorenz and his colleagues ask 144 students estimation questions, for example the length of the border between Switzerland and Italy. When everyone can correct their answer after seeing those of the others, the answers move closer to one another, without really getting closer to the true value. At Galton's fair, each person answered alone: the errors, going both ways, cancelled out." },
      },
    },
    {
      date: '1950',
      source: S.turing,
      period: { fr: "Dans la machine", en: "In machines" },
      texts: {
        fr: { title: "Une machine peut-elle penser ?", text: "Alan Turing juge la question trop vague. Il la remplace par un jeu, le {{terme:test de Turing}} : par écrit, un interrogateur doit distinguer la machine d'un humain." },
        en: { title: "Can machines think?", text: "Alan Turing finds the question too vague. He replaces it with a game, the {{terme:Turing test}}: in writing, an interrogator has to tell the machine from a human." },
      },
    },
    {
      date: '1968',
      source: S.minsky,
      texts: {
        fr: { title: "Réussir une tâche d'humain", text: "Marvin Minsky définit l'IA comme la science de faire réaliser par des machines des tâches qui demanderaient de l'intelligence à un humain. On juge une {{terme:compétence}}, quelle que soit la méthode." },
        en: { title: "Succeeding at a human task", text: "Marvin Minsky defines AI as the science of making machines perform tasks that would require intelligence from a human. We judge a {{terme:skill}}, whatever the method." },
      },
    },
    {
      date: '1980',
      source: S.searle,
      figure: 'room',
      texts: {
        fr: { title: "La chambre chinoise", text: "Contre le test de Turing, John Searle imagine la {{terme:chambre chinoise}}. Il se voit enfermé dans une pièce, à répondre en chinois grâce à un livre de règles. Ses réponses sont justes, et il ne comprend pas un mot. D'autres philosophes [lui répondent](https://plato.stanford.edu/entries/chinese-room) que c'est la pièce entière qui comprend, pas la personne seule." },
        en: { title: "The Chinese room", text: "Against the Turing test, John Searle imagines the {{terme:Chinese room}}. He sees himself locked in a room, answering in Chinese thanks to a rule book. His answers are right, and he does not understand a word. Other philosophers [reply](https://plato.stanford.edu/entries/chinese-room) that the whole room understands, not the person alone." },
      },
    },
    {
      date: '2007',
      source: S.leggHutter,
      texts: {
        fr: { title: "Environ 70 définitions", text: "Shane Legg et Marcus Hutter en rassemblent environ 70, puis les résument : la capacité d'un agent à atteindre des buts dans un large éventail d'environnements. Deep Blue, champion d'échecs, ne sait pas s'adapter si les règles du jeu changent." },
        en: { title: "About 70 definitions", text: "Shane Legg and Marcus Hutter gather about 70 of them, then sum them up: the ability of an agent to achieve goals in a wide range of environments. Deep Blue, the chess champion, cannot adapt if the rules of the game change." },
      },
    },
    {
      date: '2019',
      source: S.chollet,
      figure: 'learn',
      texts: {
        fr: { title: "Mesurer la vitesse d'apprentissage", text: "Un score élevé peut « s'acheter » avec des règles ou beaucoup de données. François Chollet propose de mesurer l'efficacité avec laquelle un système acquiert de nouvelles compétences : son {{terme:adaptation}} au nouveau. Il publie ARC, un test fait de petites tâches inédites." },
        en: { title: "Measuring how fast it learns", text: "A high score can be “bought” with rules or a lot of data. François Chollet proposes to measure how efficiently a system acquires new skills: its {{terme:adaptation}} to the new. He publishes ARC, a test made of small, brand-new tasks." },
      },
    },
    {
      date: '2023',
      source: S.morris,
      figure: 'agi',
      texts: {
        fr: { title: "L'AGI : des niveaux plutôt qu'une ligne d'arrivée", text: "Le mot {{terme:AGI}}, « artificial general intelligence », désigne une IA capable d'un très large éventail de tâches ; il se répand au début des années 2000. Meredith Morris et ses collègues en comparent neuf définitions, puis croisent deux mesures : le niveau atteint, et l'éventail des tâches. ChatGPT, un programme qui écrit du texte, y reçoit alors le premier niveau, « émergent »." },
        en: { title: "AGI: levels rather than a finish line", text: "The word {{terme:AGI}}, “artificial general intelligence”, refers to an AI capable of a very wide range of tasks; it spreads in the early 2000s. Meredith Morris and her colleagues compare nine definitions of it, then combine two measures: the level reached, and the range of tasks. ChatGPT, a program that writes text, then gets the first level, “emerging”." },
      },
    },
    {
      date: '2024',
      source: S.mitchell,
      texts: {
        fr: { title: "Et si ce n'était pas une quantité ?", text: "Melanie Mitchell rappelle que, pour la plupart des chercheurs en cognition, l'intelligence ne se règle pas sur une seule échelle. Celle de l'humain tient aussi à son corps, à ses émotions et à la vie avec les autres." },
        en: { title: "What if it were not a quantity?", text: "Melanie Mitchell recalls that, for most cognitive scientists, intelligence cannot be dialled on a single scale. That of humans also relies on their body, their emotions and life with others." },
      },
    },
    {
      date: '2026',
      source: S.arc,
      texts: {
        fr: { title: "Un test réussi, la question reste", text: "ARC-AGI-3, un test fait de jeux sans mode d'emploi, sort [en mars](https://arcprize.org/blog/arc-agi-3-launch) : les humains le réussissent en entier, les meilleures IA obtiennent moins de 1 %. En septembre, un modèle dépasse 60 %. Les auteurs du test précisent que ce n'est pas une AGI." },
        en: { title: "A test passed, the question remains", text: "ARC-AGI-3, a test made of games without instructions, comes out [in March](https://arcprize.org/blog/arc-agi-3-launch): humans pass all of it, the best AIs get less than 1%. In September, a model goes above 60%. The authors of the test state that this is not an AGI." },
      },
    },
  ],

  lexicon: ['intelligence', 'crystallized-intelligence', 'fluid-intelligence', 'collective-intelligence', 'skill', 'adaptation', 'turing-test', 'chinese-room', 'agi', 'iq', 'benchmark'],

  texts: {
    fr: {
      title: "Qu'est-ce que l'intelligence ?",
      ideaIntro: "**L'{{terme:intelligence}} est la capacité générale à comprendre, apprendre, raisonner et s'adapter à des situations nouvelles ou complexes, pour résoudre des problèmes.**\n\nAucune définition n'est admise par tous : celle-ci réunit les capacités que les psychologues [citent le plus souvent](https://webspace.ship.edu/cgboer/iku.html).",
      ideas: [
        "**Comprendre : relier ce que l'on observe à ce qui l'explique.**\n\nUne lampe ne s'allume plus. Comprendre, c'est voir ce qui en est la cause, parmi toutes les causes possibles : ici, l'ampoule est grillée.",
        "**Apprendre : faire mieux grâce à l'expérience.**\n\nÀ la panne suivante, on regarde d'abord l'ampoule, et on trouve la cause plus vite. Ce qui est appris reste disponible la fois d'après.",
        "**Raisonner : tirer une conclusion de ce que l'on sait déjà.**\n\nPas besoin de tout essayer : des faits connus suffisent pour en déduire un nouveau.",
        "**S'adapter : trouver une réponse quand la situation change.**\n\nIl ne reste aucune ampoule de rechange : la réponse habituelle ne vaut plus. L'{{terme:adaptation}} consiste à atteindre le même but par un autre chemin, par exemple en prenant l'ampoule d'une lampe dont on ne se sert pas.",
      ],
      ideaOutro: "**Pour la suite du parcours.** « Intelligence artificielle » y désigne un programme qui réussit une tâche demandant de l'intelligence à un humain. Devant chaque technique, on se demandera ce qu'elle fait de ces quatre capacités : comprendre, apprendre, raisonner, s'adapter.",
      cases: [
        { title: "Comment on la mesure", text: "Une seule mesure est largement admise, et seulement chez l'humain.", worked: 'measures' },
        { title: "Ce que l'intelligence n'est pas", text: "Quatre mots que l'on confond, devant un même problème : une lampe qui ne s'allume plus.", worked: 'words' },
      ],
      demo: { title: "À toi : qui est intelligent ?", text: "Quatre candidats, cinq façons de juger : deux tests, une définition, une formule et une expérience de pensée. Touche une case pour lire la raison, ou un nom à gauche pour lire ce qu'il recouvre." },
      history: {
        problem: "On dit d'une personne, d'un animal, d'une équipe ou d'un logiciel qu'ils sont intelligents. Mais {{plus:les spécialistes ne s'accordent pas sur ce que désigne le mot « intelligence ».|En 1986, on a demandé une définition à deux douzaines de spécialistes. Ils en ont donné [deux douzaines, un peu différentes](https://webspace.ship.edu/cgboer/iku.html).}}\n\nLe mot vient [du latin](https://www.etymonline.com/word/intelligence) « intelligere », comprendre. On y retrouve « inter » (entre) et « legere » (choisir) : l'intelligence, c'est d'abord savoir discerner.",
        open: "Peut-on mesurer l'intelligence sans prendre l'humain pour repère ? Faut-il un corps, des besoins, une vie avec les autres ? Comment savoir qu'une machine comprend ? Ces questions restent ouvertes.\n\n**Les premiers programmes d'IA prennent un chemin plus simple : réussir une seule tâche, avec des règles écrites par un humain.**",
      },
      params: {},
    },
    en: {
      title: "What is intelligence?",
      ideaIntro: "**{{terme:Intelligence}} is the general ability to understand, learn, reason and adapt to new or complex situations, in order to solve problems.**\n\nNo definition is accepted by everyone: this one gathers the abilities that psychologists [mention most often](https://webspace.ship.edu/cgboer/iku.html).",
      ideas: [
        "**Understanding: linking what we observe to what explains it.**\n\nA lamp no longer lights up. Understanding means seeing what the cause is, among all the possible causes: here, the bulb has blown.",
        "**Learning: doing better thanks to experience.**\n\nAt the next failure, we look at the bulb first, and find the cause faster. What is learned stays available the time after.",
        "**Reasoning: drawing a conclusion from what we already know.**\n\nNo need to try everything: known facts are enough to deduce a new one.",
        "**Adapting: finding a response when the situation changes.**\n\nThere is no spare bulb left: the usual response no longer holds. {{terme:Adaptation}} means reaching the same goal by another path, for example by taking the bulb from a lamp that is not in use.",
      ],
      ideaOutro: "**For the rest of the course.** “Artificial intelligence” here means a program that succeeds at a task requiring intelligence from a human. For each technique, we will ask what it does with these four abilities: understanding, learning, reasoning, adapting.",
      cases: [
        { title: "How it is measured", text: "A single measure is widely accepted, and only in humans.", worked: 'measures' },
        { title: "What intelligence is not", text: "Four words that get mixed up, in front of the same problem: a lamp that no longer lights up.", worked: 'words' },
      ],
      demo: { title: "Your turn: who is intelligent?", text: "Four candidates, five ways of judging: two tests, a definition, a formula and a thought experiment. Tap a cell to read the reason, or a name on the left to read what it covers." },
      history: {
        problem: "We say that a person, an animal, a team or a piece of software is intelligent. But {{plus:experts do not agree on what the word “intelligence” means.|In 1986, two dozen experts were asked for a definition. They gave [two dozen, somewhat different ones](https://webspace.ship.edu/cgboer/iku.html).}}\n\nThe word comes [from the Latin](https://www.etymonline.com/word/intelligence) “intelligere”, to understand. It contains “inter” (between) and “legere” (to choose): intelligence is first about being able to discern.",
        open: "Can intelligence be measured without taking humans as the reference? Does it take a body, needs, a life with others? How can we know that a machine understands? These questions remain open.\n\n**The first AI programs take a simpler path: succeeding at a single task, with rules written by a human.**",
      },
      params: {},
    },
  },
};
