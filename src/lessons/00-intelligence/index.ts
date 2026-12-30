/**
 * Leçon 0 : « qu'est-ce que l'intelligence ? », chez l'humain (refonte validée par Victor, 2026-12-29 ; la partie
 * sur les machines est devenue la leçon 1 le 2026-12-30, celle sur l'animal et le groupe un complément,
 * 00b-animals-groups, le même jour : elle alourdissait la page). L'Histoire porte les débats et
 * leurs dessins : chez l'humain, elle va de plusieurs facultés (Aristote) à une seule échelle (1869 à 1916), puis
 * au retour du pluriel (demande de Victor, 2026-12-30) ; l'Idée part d'une définition de travail et décrit ses quatre capacités ; les mesures admises
 * sont le premier cas pratique, la démo fait reconnaître les quatre capacités. Les sources et la carte des
 * positions sont dans positions.ts. Ni formule ni script Python.
 */
import type { LessonModule } from '../types';
import { SOURCES as S } from './positions';

export const lesson: LessonModule = {
  id: 'intelligence',
  order: 0,
  params: [],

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
    five: ({ t }) => [{ kind: 'drawing', name: 'five', alt: t("Cinq cases séparées, une par disposition selon Aristote : savoir-faire, science, sagesse, sagesse pratique, saisie des principes. Une case choisie affiche ce qu'elle désigne et l'exemple d'Aristote", "Five separate tiles, one per disposition according to Aristotle: craft, knowledge, wisdom, practical wisdom, grasp of principles. A chosen tile shows what it names and Aristotle's example") }],
    onereason: ({ t }) => [{ kind: 'drawing', name: 'onereason', alt: t("Trois personnes, chacune avec le même disque : une seule raison, égale chez chacun", "Three people, each with the same disc: a single reason, equal in everyone") }],
    grades: ({ t }) => [{ kind: 'drawing', name: 'grades', alt: t("Une courbe en cloche découpée en niveaux : la plupart des gens au milieu, peu de gens aux deux extrémités", "A bell curve cut into levels: most people in the middle, few people at both ends") }],
    quotient: ({ t }) => [{ kind: 'drawing', name: 'quotient', alt: t("Un âge mental de 12 ans divisé par un âge réel de 10 ans, multiplié par 100 : un QI de 120", "A mental age of 12 divided by a real age of 10, multiplied by 100: an IQ of 120") }],
    gfactor: ({ t }) => [{ kind: 'drawing', name: 'gfactor', alt: t("Quatre matières scolaires reliées à un seul disque, g, la capacité générale", "Four school subjects linked to a single disc, g, the general ability") }],
    fluid: ({ t }) => [{ kind: 'drawing', name: 'fluid', alt: t("Une vague pour l'intelligence fluide, un cristal pour l'intelligence cristallisée", "A wave for fluid intelligence, a crystal for crystallized intelligence") }],
    multiple: ({ t }) => [{ kind: 'drawing', name: 'multiple', alt: t("Sept disques, un par intelligence selon Gardner", "Seven discs, one per intelligence according to Gardner") }],
    iq: ({ t }) => [{ kind: 'drawing', name: 'iq', alt: t("Une courbe en cloche centrée sur 100 : environ 95 % des gens se trouvent entre 70 et 130", "A bell curve centred on 100: about 95% of people are between 70 and 130") }],
    cylinder: ({ t }) => [{ kind: 'drawing', name: 'cylinder', alt: t("Un cylindre transparent avec de la nourriture dedans : aller tout droit échoue, passer par le côté ouvert réussit", "A transparent cylinder with food inside: going straight fails, going round to the open side succeeds") }],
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
      date: 'IVe s. av. J.-C.',
      dateText: { fr: 'IVe s. av. J.-C.', en: '4th c. BC' },
      source: S.aristotle,
      figure: 'five',
      period: { fr: "Plusieurs facultés", en: "Several faculties" },
      texts: {
        fr: { title: "Cinq façons d'atteindre le vrai", text: "Dans l'« Éthique à Nicomaque », Aristote ne décrit pas une intelligence unique. Il distingue cinq dispositions qui mènent au vrai : le savoir-faire, la science, la sagesse pratique, la saisie des principes et la sagesse. Bien fabriquer, bien démontrer et bien décider sont pour lui des qualités différentes." },
        en: { title: "Five ways of reaching truth", text: "In the “Nicomachean Ethics”, Aristotle does not describe a single intelligence. He distinguishes five dispositions that lead to truth: craft, knowledge, practical wisdom, the grasp of principles, and wisdom. Making well, demonstrating well and deciding well are, for him, different qualities." },
      },
    },
    {
      date: 'Ier s. av. J.-C.',
      dateText: { fr: 'Ier s. av. J.-C.', en: '1st c. BC' },
      source: S.cicero,
      figure: 'word',
      texts: {
        fr: { title: "Le mot latin", text: "Le mot vient [du latin](https://www.etymonline.com/word/intelligence) « intellegere », comprendre. On y retrouve « inter » (entre) et « legere » (choisir) : comprendre, c'est d'abord discerner. Chez Cicéron, l'« intellegentia » est l'une des trois parties de la prudence, avec la mémoire et la prévoyance : celle qui voit les choses telles qu'elles sont. {{plus:Le mot ne désigne pas encore une capacité générale.|Au XIIIe siècle, Thomas d'Aquin [sépare encore](https://www.newadvent.org/summa/1079.htm#article8) comprendre, qui saisit une vérité d'un coup, et raisonner, qui passe d'une vérité à une autre. Il y voit pourtant une seule faculté.}}" },
        en: { title: "The Latin word", text: "The word comes [from the Latin](https://www.etymonline.com/word/intelligence) “intellegere”, to understand. It contains “inter” (between) and “legere” (to choose): to understand is first to discern. In Cicero, “intellegentia” is one of the three parts of prudence, with memory and foresight: the one that sees things as they are. {{plus:The word does not yet name a general ability.|In the 13th century, Thomas Aquinas [still separates](https://www.newadvent.org/summa/1079.htm#article8) understanding, which grasps a truth at once, from reasoning, which moves from one truth to another. Yet he sees a single power in them.}}" },
      },
    },
    {
      date: '1637',
      source: S.descartes,
      figure: 'onereason',
      texts: {
        fr: { title: "Une seule raison, égale chez tous", text: "Dans le « Discours de la méthode », René Descartes nomme « bon sens » ou « raison » une seule puissance : celle « de bien juger et distinguer le vrai d'avec le faux ». Il la dit « naturellement égale en tous les hommes ». Il n'y a donc qu'une raison, mais personne n'est classé." },
        en: { title: "A single reason, equal in everyone", text: "In the “Discourse on the Method”, René Descartes gives the name “good sense” or “reason” to a single power: that “of judging aright and of distinguishing truth from error”. He calls it “by nature equal in all men”. So there is only one reason, but nobody is ranked." },
      },
    },
    {
      date: '1869',
      source: S.galton1869,
      figure: 'grades',
      period: { fr: "Une seule échelle", en: "A single scale" },
      texts: {
        fr: { title: "Classer les esprits comme les tailles", text: "Dans « Hereditary Genius », Francis Galton traite l'aptitude d'un homme comme sa taille : héritée des parents, selon lui, et répartie autour d'une moyenne, avec peu de gens aux deux extrémités. Il range ainsi les hommes par niveaux, et se dit le premier à traiter le sujet par les statistiques. {{plus:Il en tire un projet pour la société.|En 1883, il [invente le mot « eugénisme »](https://en.wikipedia.org/wiki/Francis_Galton) : améliorer une population en agissant sur les naissances.}}" },
        en: { title: "Ranking minds like heights", text: "In “Hereditary Genius”, Francis Galton treats a man's ability like his height: inherited from the parents, in his view, and spread around an average, with few people at both ends. He thus ranks men by levels, and calls himself the first to treat the subject with statistics. {{plus:He draws a project for society from it.|In 1883, he [coins the word “eugenics”](https://en.wikipedia.org/wiki/Francis_Galton): improving a population by acting on births.}}" },
      },
    },
    {
      date: '1904',
      source: S.spearman,
      figure: 'gfactor',
      texts: {
        fr: { title: "Une capacité commune : le facteur g", text: "Le psychologue Charles Spearman compare les résultats d'écoliers dans plusieurs matières. Ils varient ensemble : il en déduit une capacité générale unique, le {{terme:facteur g}}. {{plus:Cette capacité unique est contestée très tôt.|En 1938, [Louis Thurstone](https://en.wikipedia.org/wiki/Two-factor_theory_of_intelligence) fait passer 56 épreuves et y voit sept aptitudes distinctes. Mais ceux qui réussissent dans l'une réussissent souvent dans les autres : g résiste.}}" },
        en: { title: "A shared ability: the g factor", text: "The psychologist Charles Spearman compares the results of school pupils in several subjects. They vary together: he deduces a single general ability, the {{terme:g factor}}. {{plus:This single ability is disputed very early.|In 1938, [Louis Thurstone](https://en.wikipedia.org/wiki/Two-factor_theory_of_intelligence) gives 56 tests and sees seven distinct abilities in them. But those who do well in one often do well in the others: g holds.}}" },
      },
    },
    {
      date: '1905',
      source: S.binet,
      texts: {
        fr: { title: "Les premiers tests d'intelligence", text: "Alfred Binet et Théodore Simon créent une série d'épreuves pour repérer un retard chez l'enfant. L'essentiel, pour Binet : bien juger, bien comprendre, bien raisonner. Ils ne prétendent pas mesurer une quantité fixe : pour eux, l'intelligence est [diverse et peut se développer](https://en.wikipedia.org/wiki/Alfred_Binet)." },
        en: { title: "The first intelligence tests", text: "Alfred Binet and Théodore Simon create a series of tests to detect a delay in children. What matters, for Binet: to judge well, to comprehend well, to reason well. They do not claim to measure a fixed quantity: for them, intelligence is [diverse and can develop](https://en.wikipedia.org/wiki/Alfred_Binet)." },
      },
    },
    {
      date: '1912',
      source: S.stern,
      figure: 'quotient',
      texts: {
        fr: { title: "Un seul nombre : le QI", text: "William Stern propose de résumer le test de Binet par un quotient : l'âge mental divisé par l'âge réel. En 1916, à Stanford, Lewis Terman adapte le test aux États-Unis et multiplie ce quotient par 100 : c'est le {{terme:QI}}. Un enfant de 10 ans qui réussit les épreuves des enfants de 12 ans obtient 120. Le calcul a changé depuis, le nombre unique est resté." },
        en: { title: "A single number: IQ", text: "William Stern proposes to sum up Binet's test with a quotient: mental age divided by real age. In 1916, at Stanford, Lewis Terman adapts the test for the United States and multiplies this quotient by 100: this is {{terme:IQ}}. A 10-year-old child who passes the tests of 12-year-olds gets 120. The calculation has changed since; the single number has stayed." },
      },
    },
    {
      date: '1943',
      source: S.cattell,
      figure: 'fluid',
      period: { fr: "Le retour du pluriel", en: "Back to several" },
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
  ],

  lexicon: ['intelligence', 'crystallized-intelligence', 'fluid-intelligence', 'adaptation', 'g-factor', 'iq'],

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
      cases: [
        { title: "Comment on la mesure", text: "Une seule mesure est largement admise, et seulement chez l'humain.", worked: 'measures' },
        { title: "Ce que l'intelligence n'est pas", text: "Quatre mots que l'on confond, devant un même problème : une lampe qui ne s'allume plus.", worked: 'words' },
      ],
      demo: { title: "À toi : quelle capacité ?", text: "Huit situations de tous les jours. Chacune met surtout en avant une des quatre capacités : touche celle que tu reconnais." },
      history: {
        problem: "On dit d'une personne, d'un animal, d'une équipe ou d'une machine qu'ils sont intelligents. Mais {{plus:les spécialistes ne s'accordent pas sur ce que désigne le mot « intelligence ».|En 1986, on a demandé une définition à deux douzaines de spécialistes. Ils en ont donné [deux douzaines, un peu différentes](https://webspace.ship.edu/cgboer/iku.html).}}\n\nL'idée d'une intelligence unique, que l'on classe sur une seule échelle, paraît aller de soi. Elle est pourtant récente : elle s'installe entre 1869 et 1916.",
        open: "Une seule échelle suffit-elle à décrire l'intelligence ? Le facteur g résiste aux mesures, mais des chercheurs refusent d'y réduire toute l'intelligence. On peut y lire un retour à l'idée d'Aristote : plusieurs qualités, que l'on ne range pas sur une même échelle.\n\n**Une question plus récente s'y ajoute : une machine peut-elle être intelligente ? C'est le sujet de la leçon suivante.**",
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
      cases: [
        { title: "How it is measured", text: "A single measure is widely accepted, and only in humans.", worked: 'measures' },
        { title: "What intelligence is not", text: "Four words that get mixed up, in front of the same problem: a lamp that no longer lights up.", worked: 'words' },
      ],
      demo: { title: "Your turn: which ability?", text: "Eight everyday situations. Each one mainly brings out one of the four abilities: tap the one you recognise." },
      history: {
        problem: "We say that a person, an animal, a team or a machine is intelligent. But {{plus:experts do not agree on what the word “intelligence” means.|In 1986, two dozen experts were asked for a definition. They gave [two dozen, somewhat different ones](https://webspace.ship.edu/cgboer/iku.html).}}\n\nThe idea of a single intelligence, ranked on a single scale, seems obvious. Yet it is recent: it settles in between 1869 and 1916.",
        open: "Is a single scale enough to describe intelligence? The g factor holds up in measurements, but some researchers refuse to reduce all of intelligence to it. One can read this as a return to Aristotle's idea: several qualities, which are not ranked on one scale.\n\n**A more recent question comes on top: can a machine be intelligent? This is the subject of the next lesson.**",
      },
      params: {},
    },
  },
};
