/**
 * Complément de la leçon 0 : l'intelligence chez l'animal et dans un groupe. Sept de ces repères étaient dans
 * l'Histoire de la leçon 0, le test du cylindre dans son premier cas pratique ; Victor les a fait sortir le 2026-12-30 (« passionnant, mais ça alourdit trop la
 * page »). La page est hors numérotation : la leçon 0 y renvoie à la fin de son Histoire, le sommaire sous sa
 * ligne. Elle n'a que l'Histoire et le quiz : ni Idée, ni cas pratiques, ni Python.
 *
 * Le 2026-12-31, Victor demande d'y parler de l'intelligence dans les autres civilisations antiques (choix sur la
 * carte : dans cette page, en tête). Quatre repères, chacun lu dans une source : Mésopotamie, Égypte, Inde, Chine.
 * L'adresse de la page (`animals-groups`) ne change pas, pour garder les liens et la progression des quiz.
 */
import type { LessonModule } from '../types';
import { SOURCES as S } from '../00-intelligence/positions';

export const lesson: LessonModule = {
  id: 'animals-groups',
  order: 0.5,
  complementOf: 'intelligence',
  params: [],

  ideaFigures: [],
  figures: {
    animals: ({ t }) => [{ kind: 'drawing', name: 'animals', alt: t("Un arbre : grands singes et humains, éléphants, baleines et dauphins chez les vertébrés, poulpes chez les mollusques", "A tree: great apes and humans, elephants, whales and dolphins among vertebrates, octopuses among molluscs") }],
    group: ({ t }) => [{ kind: 'drawing', name: 'group', alt: t("Des réponses dispersées de part et d'autre de la vraie valeur ; la médiane en est tout près", "Answers scattered on both sides of the true value; the median is very close to it") }],
    team: ({ t }) => [{ kind: 'drawing', name: 'team', alt: t("Deux groupes : dans l'un une personne parle presque tout le temps, dans l'autre la parole est partagée et le groupe réussit mieux", "Two groups: in one a single person talks most of the time, in the other speaking time is shared and the group does better") }],
    influence: ({ t }) => [{ kind: 'drawing', name: 'influence', alt: t("Deux lignes d'estimations : dispersées quand chacun répond seul, resserrées quand chacun a vu les réponses des autres, sans être plus près de la vraie valeur", "Two rows of estimates: spread out when each one answers alone, tightened when each one has seen the answers of the others, without being closer to the true value") }],
    vote: ({ t }) => [{ kind: 'drawing', name: 'vote', alt: t("Deux questions : à la première, la bonne réponse est la plus choisie et le vote a raison ; à la seconde, un piège attire plus de monde et le vote se trompe", "Two questions: in the first, the right answer is the most chosen and the vote is right; in the second, a trap attracts more people and the vote is wrong") }],
    cylinder: ({ t }) => [{ kind: 'drawing', name: 'cylinder', alt: t("Un cylindre transparent avec de la nourriture dedans : aller tout droit échoue, passer par le côté ouvert réussit", "A transparent cylinder with food inside: going straight fails, going round to the open side succeeds") }],
    ear: ({ t }) => [{ kind: 'drawing', name: 'ear', alt: t("Le mot akkadien uznu relié à deux sens : l'oreille et la sagesse", "The Akkadian word uznu linked to two meanings: the ear and wisdom") }],
    heart: ({ t }) => [{ kind: 'drawing', name: 'heart', alt: t("Une silhouette : le cerveau est retiré et jeté, le cœur reste dans le corps comme siège de l'intelligence", "A figure: the brain is removed and thrown away, the heart stays in the body as the seat of intelligence") }],
    chariot: ({ t }) => [{ kind: 'drawing', name: 'chariot', alt: t("Un char : les sens sont les chevaux, le mental les rênes, l'intelligence le cocher, le soi le maître du char, le corps le char", "A chariot: the senses are the horses, the mind the reins, intelligence the charioteer, the self the lord of the chariot, the body the chariot") }],
    sprouts: ({ t }) => [{ kind: 'drawing', name: 'sprouts', alt: t("Quatre pousses pour quatre vertus : bienveillance, droiture, rites et sagesse ; la sagesse part du sentiment d'approuver ou de désapprouver", "Four sprouts for four virtues: benevolence, righteousness, propriety and wisdom; wisdom starts from the feeling of approving or disapproving") }],
    swarm: ({ t }) => [{ kind: 'drawing', name: 'swarm', alt: t("Trois sites visités par des éclaireuses : à l'un d'eux, une quinzaine d'éclaireuses sont réunies et l'essaim se prépare à partir", "Three sites visited by scouts: at one of them, about fifteen scouts are gathered and the swarm gets ready to leave") }],
  },
  worked: {},

  history: [
    {
      date: '-1750',
      dateText: { fr: 'XVIIIe s. av. J.-C.', en: '18th c. BC' },
      source: S.panayotov,
      figure: 'ear',
      period: { fr: "L'intelligence dans les autres civilisations", en: "Intelligence in other civilizations" },
      texts: {
        fr: { title: "En Mésopotamie, l'oreille", text: "En akkadien, la langue de Babylone, un même mot, « uznu », désigne [l'oreille et la sagesse](https://assyrianlanguages.org/akkadian/dosearch.php?language=id&searchkey=91). Une personne « à l'oreille large » est une personne intelligente : comprendre, c'est d'abord bien entendre. Dans l'épopée d'Atrahasis, les dieux façonnent les humains avec de l'argile et la chair d'un dieu [« qui avait l'intelligence »](https://en.wikipedia.org/wiki/Geshtu-E)." },
        en: { title: "In Mesopotamia, the ear", text: "In Akkadian, the language of Babylon, one word, “uznu”, means both [the ear and wisdom](https://assyrianlanguages.org/akkadian/dosearch.php?language=id&searchkey=91). A person “large of ear” is an intelligent person: to understand is first to hear well. In the Atrahasis epic, the gods shape humans out of clay and the flesh of a god [“who had intelligence”](https://en.wikipedia.org/wiki/Geshtu-E)." },
      },
    },
    {
      date: '-440',
      dateText: { fr: 'Ve s. av. J.-C.', en: '5th c. BC' },
      source: S.mummification,
      figure: 'heart',
      texts: {
        fr: { title: "En Égypte, le cœur", text: "Pour embaumer un mort, les Égyptiens retirent le cerveau par le nez et le jettent. Le cœur, lui, reste le plus souvent dans le corps : il est tenu pour le siège de l'intelligence. L'historien grec Hérodote donne de ces gestes la description la plus détaillée." },
        en: { title: "In Egypt, the heart", text: "To embalm a dead person, the Egyptians remove the brain through the nose and throw it away. The heart is usually left in the body: it is held to be the seat of intelligence. The Greek historian Herodotus gives the most detailed description of these steps." },
      },
    },
    {
      date: '-400',
      dateText: { fr: 'Ve-Ier s. av. J.-C.', en: '5th-1st c. BC' },
      source: S.katha,
      figure: 'chariot',
      texts: {
        fr: { title: "En Inde, le cocher", text: "La Katha Upanishad, un texte sanskrit de date discutée, compare l'être humain à un char. Le corps est le char, les sens sont les chevaux, le mental (« manas ») sert de rênes. L'intelligence (« buddhi ») est le cocher : c'est elle qui dirige. Le maître du char est le soi (« atman »)." },
        en: { title: "In India, the charioteer", text: "The Katha Upanishad, a Sanskrit text of debated date, compares a human being to a chariot. The body is the chariot, the senses are the horses, the mind (“manas”) is the reins. Intelligence (“buddhi”) is the charioteer: it is the one that steers. The lord of the chariot is the self (“atman”)." },
      },
    },
    {
      date: '-320',
      dateText: { fr: 'IVe s. av. J.-C.', en: '4th c. BC' },
      source: S.mencius,
      figure: 'sprouts',
      texts: {
        fr: { title: "En Chine, une pousse", text: "Pour le philosophe Mencius, chaque humain naît avec quatre tendances, qu'il appelle des « pousses ». Elles mènent à quatre vertus : la bienveillance, la droiture, le respect des rites et la sagesse (« zhi »). La sagesse part d'un sentiment : celui d'approuver ou de désapprouver. Pour devenir une vertu, une pousse doit être développée." },
        en: { title: "In China, a sprout", text: "For the philosopher Mencius, each human is born with four tendencies, which he calls “sprouts”. They lead to four virtues: benevolence, righteousness, propriety and wisdom (“zhi”). Wisdom starts from a feeling: that of approving or disapproving. To become a virtue, a sprout has to be developed." },
      },
    },
    {
      date: '1960',
      source: S.goodall,
      period: { fr: "L'intelligence chez les animaux", en: "Intelligence in animals" },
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
      date: '2014',
      source: S.maclean,
      figure: 'cylinder',
      texts: {
        fr: { title: "Une même épreuve pour des espèces très différentes", text: "Evan MacLean et ses collègues comparent 36 espèces de mammifères et d'oiseaux sur la maîtrise de soi. Dans l'une des deux épreuves, passée par 32 espèces, de la nourriture est visible dans un cylindre transparent : il faut passer par le côté, au lieu d'aller droit dessus. L'épreuve compare les espèces sur ce point précis, et non leur intelligence entière." },
        en: { title: "The same task for very different species", text: "Evan MacLean and his colleagues compare 36 species of mammals and birds on self-control. In one of the two tasks, taken by 32 species, food is visible inside a transparent cylinder: the animal has to go round to the side, instead of going straight at it. The task compares species on this precise point, and not their whole intelligence." },
      },
    },
    {
      date: '1907',
      source: S.galton,
      figure: 'group',
      period: { fr: "L'intelligence collective", en: "Collective intelligence" },
      texts: {
        fr: { title: "Le poids d'un bœuf", text: "À une foire, près de 800 personnes estiment le poids de viande d'un bœuf. Francis Galton retient la médiane, qui laisse autant de réponses au-dessus qu'en dessous : 1 207 livres, pour un poids réel de 1 198. L'écart est de moins de 1 %." },
        en: { title: "The weight of an ox", text: "At a fair, nearly 800 people estimate the dressed weight of an ox. Francis Galton takes the median, with as many answers above as below: 1,207 pounds, for a real weight of 1,198. The gap is less than 1%." },
      },
    },
    {
      date: '2006',
      source: S.bees,
      figure: 'swarm',
      texts: {
        fr: { title: "Dix mille abeilles choisissent un nid", text: "Des éclaireuses visitent plusieurs sites, puis dansent d'autant plus que le site est bon. Quand une quinzaine d'entre elles se retrouvent au même endroit, l'essaim se prépare à partir." },
        en: { title: "Ten thousand bees choose a nest", text: "Scouts visit several sites, then dance all the more when the site is good. When about fifteen of them meet at the same place, the swarm gets ready to leave." },
      },
    },
    {
      date: '2010',
      source: S.woolley,
      figure: 'team',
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
      date: '2012',
      source: S.kosinski,
      figure: 'vote',
      texts: {
        fr: { title: "Un groupe passe un test de QI", text: "Michal Kosinski et ses collègues posent en ligne les questions d'un test de QI sans mots, les matrices de Raven. Chacun répond seul, et l'on garde pour chaque question la réponse la plus choisie. À douze, le groupe obtient un QI de 145 : une personne sur mille fait mieux. Mais un groupe plus grand ne fait pas un sans-faute. Une [reprise de 2019](https://dlab.sauder.ubc.ca/sjdm/journal/18/18813/jdm18813.html) trouve moins : entre 114 et 132 à vingt, et jamais plus que le meilleur du groupe. {{plus:Condorcet en donne la raison dès 1785.|Selon son [théorème](https://en.wikipedia.org/wiki/Condorcet%27s_jury_theorem), la majorité tend vers la bonne réponse si chacun, seul, a plus d'une chance sur deux de la trouver. Sinon, agrandir le groupe aggrave l'erreur : à une question qui piège la plupart des gens, la réponse la plus choisie reste fausse.}}" },
        en: { title: "A group takes an IQ test", text: "Michal Kosinski and his colleagues put online the questions of an IQ test without words, Raven's matrices. Each person answers alone, and for each question the most chosen answer is kept. With twelve people, the group gets an IQ of 145: one person in a thousand does better. But a larger group does not get a perfect score. A [2019 replication](https://dlab.sauder.ubc.ca/sjdm/journal/18/18813/jdm18813.html) finds less: between 114 and 132 with twenty people, and never more than the best of the group. {{plus:Condorcet gives the reason as early as 1785.|According to his [theorem](https://en.wikipedia.org/wiki/Condorcet%27s_jury_theorem), the majority tends towards the right answer if each person, alone, has more than one chance in two of finding it. Otherwise, enlarging the group makes the error worse: on a question that traps most people, the most chosen answer stays wrong.}}" },
      },
    },
  ],

  lexicon: ['collective-intelligence', 'iq'],

  texts: {
    fr: {
      title: "Autres regards sur l'intelligence",
      teaser: "Quatre civilisations antiques, puis les animaux et les groupes : douze repères.",
      ideas: [],
      cases: [],
      history: {
        problem: "La leçon 0 suit l'idée d'intelligence d'Aristote au QI. Cette page regarde ailleurs.\n\nD'autres civilisations de l'Antiquité décrivent l'intelligence par une image : une oreille, un cœur, un cocher, une pousse.\n\nOn ne dit pas seulement d'une personne qu'elle est intelligente : on le dit aussi d'un animal, ou d'une équipe. Or le QI situe une personne parmi les autres humains : il ne dit rien d'un poulpe, ni d'un groupe.\n\nDes chercheurs ont donc observé autrement : ce qu'un animal fait devant un problème, puis ce qu'un groupe réussit, comparé à ses membres.",
        open: "Peut-on mesurer l'intelligence sans prendre l'humain pour repère ? Chez l'animal, on compare une capacité à la fois : il n'existe pas de [QI animal](https://pubmed.ncbi.nlm.nih.gov/32630788/).\n\nL'intelligence d'un groupe se résume-t-elle à celle de ses membres ? Ces expériences répondent non, dans les deux sens : un groupe peut dépasser la plupart de ses membres, ou se tromper avec eux.\n\n**Ces deux questions restent ouvertes. Une troisième, plus récente, est le sujet de la leçon 1 : une machine peut-elle être intelligente ?**",
      },
      params: {},
    },
    en: {
      title: "Other views of intelligence",
      teaser: "Four ancient civilizations, then animals and groups: twelve milestones.",
      ideas: [],
      cases: [],
      history: {
        problem: "Lesson 0 follows the idea of intelligence from Aristotle to IQ. This page looks elsewhere.\n\nOther ancient civilizations describe intelligence with an image: an ear, a heart, a charioteer, a sprout.\n\nWe do not only say that a person is intelligent: we also say it of an animal, or of a team. Yet IQ places a person among other humans: it says nothing about an octopus, or about a group.\n\nSo researchers observed in another way: what an animal does in front of a problem, then what a group achieves, compared with its members.",
        open: "Can intelligence be measured without taking humans as the reference? In animals, one ability is compared at a time: there is no [animal IQ](https://pubmed.ncbi.nlm.nih.gov/32630788/).\n\nDoes the intelligence of a group come down to that of its members? These experiments answer no, both ways: a group can do better than most of its members, or be wrong along with them.\n\n**These two questions remain open. A third, more recent one is the subject of lesson 1: can a machine be intelligent?**",
      },
      params: {},
    },
  },
};
