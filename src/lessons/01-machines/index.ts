/**
 * Leçon 1 : l'intelligence des machines (demandée par Victor le 2026-12-30, à partir de la dernière période de
 * la leçon 0). L'Histoire suit les façons de juger une machine, du test de Turing à l'AGI, avec un dessin par
 * repère ; l'Idée dit ce que le mot « intelligence artificielle » regarde et ce qu'il laisse de côté ; les cas
 * pratiques lisent un benchmark puis une annonce ; la démo est la grille des candidats. Chaque position est
 * attribuée à son auteur ; la leçon ne tranche pas. Les sources et la grille sont dans
 * ../00-intelligence/positions.ts. Ni formule ni script Python.
 */
import type { LessonModule } from '../types';
import { SOURCES as S } from '../00-intelligence/positions';

export const lesson: LessonModule = {
  id: 'machines',
  order: 1,
  params: [],
  controls: { jury: 'deepblue-chollet' },

  ideaFigures: ['task', 'answer', 'learn'],
  figures: {
    task: ({ t }) => [{ kind: 'drawing', name: 'task', alt: t("Une tâche, une machine dont la méthode n'est pas regardée, un résultat jugé", "A task, a machine whose method is not looked at, a result that is judged") }],
    answer: ({ t }) => [
      {
        kind: 'flow',
        vertical: true,
        steps: [
          { label: t('une question', 'a question'), sub: t('en chinois, par exemple', 'in Chinese, for example'), arrow: t('des règles suivies une à une', 'rules followed one by one') },
          { label: t('une réponse juste', 'a right answer'), sub: t('le sens de la question n’a servi à aucune étape', 'the meaning of the question was used at no step') },
        ],
      },
    ],
    learn: ({ t }) => [{ kind: 'drawing', name: 'learn', alt: t("Deux courbes atteignent le même niveau : l'une avec peu d'exemples, l'autre avec beaucoup", "Two curves reach the same level: one with few examples, the other with many") }],
    proposal: ({ t }) => [{ kind: 'drawing', name: 'proposal', alt: t("Une page datée du 31 août 1955, signée McCarthy, Minsky, Rochester et Shannon : le terme artificial intelligence y apparaît pour la première fois", "A page dated 31 August 1955, signed McCarthy, Minsky, Rochester and Shannon: the term artificial intelligence appears there for the first time") }],
    imitation: ({ t }) => [{ kind: 'drawing', name: 'imitation', alt: t("Un interrogateur échange par écrit avec deux interlocuteurs qu'il ne voit pas, A et B : un humain et une machine", "An interrogator exchanges written messages with two parties that cannot be seen, A and B: a human and a machine") }],
    room: ({ t }) => [{ kind: 'drawing', name: 'room', alt: t("Une question en chinois entre dans une pièce, une personne suit un livre de règles, une réponse juste en sort", "A question in Chinese enters a room, a person follows a rule book, a right answer comes out") }],
    range: ({ t }) => [{ kind: 'drawing', name: 'range', alt: t("Quatre environnements : Deep Blue n'atteint son but qu'aux échecs, la définition demande de l'atteindre dans tous", "Four environments: Deep Blue reaches its goal only at chess, the definition asks for reaching it in all of them") }],
    arctask: ({ t }) => [{ kind: 'drawing', name: 'arctask', alt: t("Deux exemples : une case colorée devient une ligne colorée jusqu'au bord droit. Une troisième grille est à compléter", "Two examples: a coloured cell becomes a coloured line up to the right edge. A third grid is left to complete") }],
    agi: ({ t }) => [{ kind: 'drawing', name: 'agi', alt: t("Une grille : cinq niveaux, pour une tâche ou pour un large éventail. Sur le large éventail, seul le premier niveau est atteint, par ChatGPT", "A grid: five levels, for one task or for a wide range. On the wide range, only the first level is reached, by ChatGPT") }],
    scale: ({ t }) => [{ kind: 'drawing', name: 'scale', alt: t("Une échelle graduée, de moins à plus ; dessous, trois choses dont dépend l'intelligence humaine : le corps, les émotions, les autres", "A graduated scale, from less to more; below, three things human intelligence relies on: the body, emotions, other people") }],
    passed: ({ t }) => [{ kind: 'drawing', name: 'passed', alt: t("GPT-4.5 est pris pour l'humain 73 % du temps ; au hasard, ce serait 50 %", "GPT-4.5 is taken for the human 73% of the time; by chance, it would be 50%") }],
    arc3: ({ t }) => [{ kind: 'drawing', name: 'arc3', alt: t("ARC-AGI-3 : 100 % pour les humains, moins de 1 % pour les meilleures IA en mars, plus de 60 % pour un modèle en septembre", "ARC-AGI-3: 100% for humans, less than 1% for the best AIs in March, more than 60% for one model in September") }],
    benchmark: ({ t }) => [{ kind: 'drawing', name: 'benchmark', alt: t("Lire l'heure sur un cadran : 90,1 % pour les humains, 50,6 % pour le meilleur modèle", "Reading an analog clock: 90.1% for humans, 50.6% for the best model") }],
    jury: ({ t }) => [{ kind: 'drawing', name: 'jury', alt: t("Une grille : cinq façons de juger, quatre candidats", "A grid: five ways of judging, four candidates") }],
  },

  worked: {
    benchmarks: ({ t }) => [
      {
        name: t('Le principe', 'The principle'),
        value: t('le même examen pour toutes les IA', 'the same exam for all AIs'),
        note: t("Un {{terme:benchmark}} fait passer le même examen à toutes les IA, souvent avec un score humain pour repère.", 'A {{terme:benchmark}} gives the same exam to all AIs, often with a human score as the reference.'),
        blocks: [{ kind: 'drawing', name: 'benchmark', alt: t("Lire l'heure sur un cadran : 90,1 % pour les humains, 50,6 % pour le meilleur modèle", 'Reading an analog clock: 90.1% for humans, 50.6% for the best model') }],
      },
      {
        name: t('Sa durée de vie', 'Its lifespan'),
        value: t('courte', 'short'),
        blocks: [{ kind: 'text', text: t("Les benchmarks sont [vite dépassés](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf) : quand les IA approchent du score maximal, l'examen ne les départage plus.", 'Benchmarks are [soon outgrown](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf): when AIs get close to the top score, the exam no longer tells them apart.') }],
      },
      {
        name: t('Sa portée', 'Its reach'),
        value: t('un examen, pas le monde réel', 'an exam, not the real world'),
        blocks: [{ kind: 'text', text: t("Un bon score [ne garantit pas](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) la réussite dans le monde réel. Aucun benchmark ne fait l'unanimité.", 'A good score [does not ensure](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) success in the real world. No benchmark has everyone’s agreement.') }],
      },
    ],

    claim: ({ t }) =>
      (
        [
          [t('La tâche', 'The task'), t('Sur quoi est-il jugé ?', 'What is it judged on?'), t('un examen : une seule tâche, donc une compétence', 'an exam: a single task, hence a skill')],
          [t("Ce qu'il avait vu", 'What it had seen'), t('Connaissait-il déjà ces questions ?', 'Did it already know these questions?'), t('si oui, il a pu retenir les réponses', 'if so, it may have memorised the answers')],
          [t("Ce qu'il a fallu", 'What it took'), t("Combien d'exemples pour apprendre ?", 'How many examples to learn?'), t('moins il en faut, mieux il s’adapte', 'the fewer it takes, the better it adapts')],
          [t('Le mot employé', 'The word used'), t('« Intelligent » selon quelle définition ?', '“Intelligent” by which definition?'), t('réussir une tâche, comprendre, s’adapter : trois exigences différentes', 'succeeding at a task, understanding, adapting: three different requirements')],
        ] as [string, string, string][]
      ).map(([name, value, example]) => ({ name, value, blocks: [{ kind: 'text' as const, text: `**${example}**` }] })),
  },

  history: [
    {
      date: '1950',
      source: S.turing,
      figure: 'imitation',
      period: { fr: 'Juger sur le résultat', en: 'Judging by the result' },
      texts: {
        fr: { title: "Une machine peut-elle penser ?", text: "Alan Turing juge la question trop vague. Il la remplace par un jeu, le {{terme:test de Turing}} : par écrit, un interrogateur doit distinguer la machine d'un humain. Seules les réponses comptent, pas la façon dont la machine est faite." },
        en: { title: "Can machines think?", text: "Alan Turing finds the question too vague. He replaces it with a game, the {{terme:Turing test}}: in writing, an interrogator has to tell the machine from a human. Only the answers count, not the way the machine is built." },
      },
    },
    {
      date: '1955',
      source: { label: 'McCarthy, Minsky, Rochester, Shannon, A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence', url: 'https://aitopics.org/doc/journals:F8602CA7' },
      figure: 'proposal',
      texts: {
        fr: { title: 'Le nom « intelligence artificielle »', text: "John McCarthy, Marvin Minsky, Nathaniel Rochester et Claude Shannon proposent un atelier de recherche au Dartmouth College pour l'été 1956. Leur texte, daté du 31 août 1955, est le premier à employer le terme." },
        en: { title: 'The name “artificial intelligence”', text: 'John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon propose a research workshop at Dartmouth College for the summer of 1956. Their text, dated 31 August 1955, is the first to use the term.' },
      },
    },
    {
      date: '1968',
      source: S.minsky,
      figure: 'task',
      texts: {
        fr: { title: "Réussir une tâche d'humain", text: "Marvin Minsky définit l'IA comme la science de faire réaliser par des machines des tâches qui demanderaient de l'intelligence à un humain. On juge une {{terme:compétence}}, quelle que soit la méthode." },
        en: { title: "Succeeding at a human task", text: "Marvin Minsky defines AI as the science of making machines perform tasks that would require intelligence from a human. We judge a {{terme:skill}}, whatever the method." },
      },
    },
    {
      date: '1980',
      source: S.searle,
      figure: 'room',
      period: { fr: 'Les objections', en: 'The objections' },
      texts: {
        fr: { title: "La chambre chinoise", text: "Contre le test de Turing, John Searle imagine la {{terme:chambre chinoise}}. Il se voit enfermé dans une pièce, à répondre en chinois grâce à un livre de règles. Ses réponses sont justes, et il ne comprend pas un mot. D'autres philosophes [lui répondent](https://plato.stanford.edu/entries/chinese-room) que c'est la pièce entière qui comprend, pas la personne seule." },
        en: { title: "The Chinese room", text: "Against the Turing test, John Searle imagines the {{terme:Chinese room}}. He sees himself locked in a room, answering in Chinese thanks to a rule book. His answers are right, and he does not understand a word. Other philosophers [reply](https://plato.stanford.edu/entries/chinese-room) that the whole room understands, not the person alone." },
      },
    },
    {
      date: '2007',
      source: S.leggHutter,
      figure: 'range',
      texts: {
        fr: { title: "Réussir dans beaucoup de situations", text: "Shane Legg et Marcus Hutter rassemblent environ 70 définitions de l'intelligence, puis les résument : la capacité d'un agent à atteindre des buts dans un large éventail d'environnements. Deep Blue, champion d'échecs, ne sait pas s'adapter si les règles du jeu changent." },
        en: { title: "Succeeding in many situations", text: "Shane Legg and Marcus Hutter gather about 70 definitions of intelligence, then sum them up: the ability of an agent to achieve goals in a wide range of environments. Deep Blue, the chess champion, cannot adapt if the rules of the game change." },
      },
    },
    {
      date: '2019',
      source: S.chollet,
      figure: 'arctask',
      texts: {
        fr: { title: "Mesurer la vitesse d'apprentissage", text: "Un score élevé peut « s'acheter » avec des règles ou beaucoup de données. François Chollet propose de mesurer l'efficacité avec laquelle un système acquiert de nouvelles compétences : son {{terme:adaptation}} au nouveau. Il publie ARC, un test fait de petites tâches inédites : quelques exemples montrent une règle, qu'il faut trouver puis appliquer." },
        en: { title: "Measuring how fast it learns", text: "A high score can be “bought” with rules or a lot of data. François Chollet proposes to measure how efficiently a system acquires new skills: its {{terme:adaptation}} to the new. He publishes ARC, a test made of small, brand-new tasks: a few examples show a rule, which has to be found and then applied." },
      },
    },
    {
      date: '2023',
      source: S.morris,
      figure: 'agi',
      period: { fr: "Le mot AGI", en: 'The word AGI' },
      texts: {
        fr: { title: "L'AGI : des niveaux plutôt qu'une ligne d'arrivée", text: "Le mot {{terme:AGI}}, « artificial general intelligence », désigne une IA capable d'un très large éventail de tâches ; il se répand au début des années 2000. Meredith Morris et ses collègues en comparent neuf définitions, puis croisent deux mesures : le niveau atteint, et l'éventail des tâches. ChatGPT, un programme qui écrit du texte, y reçoit alors le premier niveau, « émergent »." },
        en: { title: "AGI: levels rather than a finish line", text: "The word {{terme:AGI}}, “artificial general intelligence”, refers to an AI capable of a very wide range of tasks; it spreads in the early 2000s. Meredith Morris and her colleagues compare nine definitions of it, then combine two measures: the level reached, and the range of tasks. ChatGPT, a program that writes text, then gets the first level, “emerging”." },
      },
    },
    {
      date: '2024',
      source: S.mitchell,
      figure: 'scale',
      texts: {
        fr: { title: "Et si ce n'était pas une quantité ?", text: "Melanie Mitchell rappelle que, pour la plupart des chercheurs en cognition, l'intelligence ne se règle pas sur une seule échelle. Celle de l'humain tient aussi à son corps, à ses émotions et à la vie avec les autres." },
        en: { title: "What if it were not a quantity?", text: "Melanie Mitchell recalls that, for most cognitive scientists, intelligence cannot be dialled on a single scale. That of humans also relies on their body, their emotions and life with others." },
      },
    },
    {
      date: '2025',
      source: S.jones,
      figure: 'passed',
      texts: {
        fr: { title: "Le test de Turing est réussi", text: "Cameron Jones et Benjamin Bergen font jouer le jeu de Turing en échanges de cinq minutes. Quand on lui demande de jouer un personnage, le programme GPT-4.5 est pris pour l'humain 73 % du temps. Le test est réussi, et l'objection de Searle reste entière : ce résultat ne dit pas si le programme comprend." },
        en: { title: "The Turing test is passed", text: "Cameron Jones and Benjamin Bergen run the game of Turing in five-minute exchanges. When asked to play a character, the program GPT-4.5 is taken for the human 73% of the time. The test is passed, and the objection of Searle still stands: this result does not say whether the program understands." },
      },
    },
    {
      date: '2026',
      source: S.arc,
      figure: 'arc3',
      texts: {
        fr: { title: "Un test réussi, la question reste", text: "ARC-AGI-3, un test fait de jeux sans mode d'emploi, sort [en mars](https://arcprize.org/blog/arc-agi-3-launch) : les humains le réussissent en entier, les meilleures IA obtiennent moins de 1 %. En septembre, un modèle dépasse 60 %. Les auteurs du test précisent que ce n'est pas une AGI." },
        en: { title: "A test passed, the question remains", text: "ARC-AGI-3, a test made of games without instructions, comes out [in March](https://arcprize.org/blog/arc-agi-3-launch): humans pass all of it, the best AIs get less than 1%. In September, a model goes above 60%. The authors of the test state that this is not an AGI." },
      },
    },
  ],

  lexicon: ['skill', 'adaptation', 'turing-test', 'chinese-room', 'agi', 'benchmark'],

  texts: {
    fr: {
      title: "L'intelligence des machines",
      ideaIntro: "**Dans ce parcours, « intelligence artificielle » désigne un programme qui réussit une tâche demandant de l'intelligence à un humain.**\n\nCette définition regarde un résultat. Elle laisse deux questions de côté : le programme comprend-il, et sait-il s'adapter ?",
      ideas: [
        "**Une machine se juge d'abord sur une tâche.**\n\nGagner aux échecs, résumer un texte : on regarde le résultat, quelle que soit la méthode. Ce que l'on constate ainsi est une {{terme:compétence}}.",
        "**Réussir n'est pas comprendre.**\n\nUn programme peut donner la bonne réponse en suivant des règles, sans saisir le sens de la question. C'est l'objection de la {{terme:chambre chinoise}}.",
        "**Réussir n'est pas s'adapter.**\n\nUn score élevé peut venir de règles écrites à la main ou d'une énorme quantité d'exemples. Pour juger l'{{terme:adaptation}}, on regarde ce qu'il a fallu pour apprendre une tâche nouvelle.",
      ],
      ideaOutro: "**Pour la suite du parcours.** Devant chaque technique, on se demandera ce qu'elle fait des quatre capacités de la leçon précédente : comprendre, apprendre, raisonner, s'adapter.",
      cases: [
        { title: "Lire un benchmark", text: "Pour comparer des machines, on leur fait passer le même examen.", worked: 'benchmarks' },
        { title: "Lire une annonce", text: "« Notre programme est intelligent : il réussit cet examen mieux que la plupart des candidats. » Quatre questions à se poser.", worked: 'claim' },
      ],
      demo: { title: "À toi : qui est intelligent ?", text: "Quatre candidats, cinq façons de juger : deux tests, une définition, une formule et une expérience de pensée. Touche une case pour lire la raison, ou un nom à gauche pour lire ce qu'il recouvre." },
      history: {
        problem: "Dès les premiers ordinateurs, une question se pose : une machine peut-elle être intelligente ?\n\nPour y répondre, il faut d'abord dire comment on en jugerait. Chaque repère propose une façon de juger une machine, ou montre la limite de la précédente.",
        open: "Comment savoir qu'une machine comprend ? Faut-il un corps, des besoins, une vie avec les autres ? Ces questions restent ouvertes.\n\n**Ce parcours a pourtant besoin d'une définition de travail. L'étape suivante, l'Idée, en retient une et dit ce qu'elle laisse de côté.**",
      },
      params: {},
    },
    en: {
      title: 'Machine intelligence',
      ideaIntro: "**In this course, “artificial intelligence” means a program that succeeds at a task requiring intelligence from a human.**\n\nThis definition looks at a result. It leaves two questions aside: does the program understand, and can it adapt?",
      ideas: [
        "**A machine is first judged on a task.**\n\nWinning at chess, summing up a text: we look at the result, whatever the method. What we observe this way is a {{terme:skill}}.",
        "**Succeeding is not understanding.**\n\nA program can give the right answer by following rules, without grasping the meaning of the question. This is the objection of the {{terme:Chinese room}}.",
        "**Succeeding is not adapting.**\n\nA high score can come from rules written by hand or from a huge amount of examples. To judge {{terme:adaptation}}, we look at what it took to learn a new task.",
      ],
      ideaOutro: "**For the rest of the course.** For each technique, we will ask what it does with the four abilities of the previous lesson: understanding, learning, reasoning, adapting.",
      cases: [
        { title: "Reading a benchmark", text: "To compare machines, we give them the same exam.", worked: 'benchmarks' },
        { title: "Reading a claim", text: "“Our program is intelligent: it passes this exam better than most candidates.” Four questions to ask.", worked: 'claim' },
      ],
      demo: { title: "Your turn: who is intelligent?", text: "Four candidates, five ways of judging: two tests, a definition, a formula and a thought experiment. Tap a cell to read the reason, or a name on the left to read what it covers." },
      history: {
        problem: "From the very first computers, one question comes up: can a machine be intelligent?\n\nTo answer it, we first have to say how we would judge. Each milestone proposes a way of judging a machine, or shows the limit of the previous one.",
        open: "How can we know that a machine understands? Does it take a body, needs, a life with others? These questions remain open.\n\n**Yet this course needs a working definition. The next step, the Idea, settles on one and says what it leaves aside.**",
      },
      params: {},
    },
  },
};
