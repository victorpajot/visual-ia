/**
 * Complément de la leçon 0 : l'intelligence chez l'animal et dans un groupe. Sept de ces repères étaient dans
 * l'Histoire de la leçon 0, le test du cylindre dans son premier cas pratique ; Victor les a fait sortir le 2026-12-30 (« passionnant, mais ça alourdit trop la
 * page »). La page est hors numérotation : la leçon 0 y renvoie à la fin de son Histoire, le sommaire sous sa
 * ligne. Elle n'a que l'Histoire et le quiz : ni Idée, ni cas pratiques, ni Python.
 *
 * Le 2027-01-01, Victor demande de remplacer l'étape Histoire par trois étapes, une par période : les autres
 * civilisations, les animaux, l'intelligence collective (`texts.history.steps`).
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
    hans: ({ t }) => [{ kind: 'drawing', name: 'hans', alt: t("Deux barres : Hans répond juste à 98 % des questions quand la personne qui l'interroge connaît la réponse, à 8 % quand elle l'ignore", "Two bars: Hans answers 98% of the questions right when the person asking knows the answer, 8% when the person does not know it") }],
    boxes: ({ t }) => [{ kind: 'drawing', name: 'boxes', alt: t("Un fruit suspendu hors de portée : sans caisse, le chimpanzé ne l'atteint pas ; monté sur des caisses empilées, il l'atteint", "A fruit hung out of reach: with no box, the chimpanzee cannot reach it; standing on stacked boxes, it reaches it") }],
    mirror: ({ t }) => [{ kind: 'drawing', name: 'mirror', alt: t("Un chimpanzé devant un miroir : il porte la main à la marque rouge peinte au-dessus de son œil, qu'il ne peut voir que dans le miroir", "A chimpanzee in front of a mirror: it brings its hand to the red mark painted above its eye, which it can see in the mirror only") }],
    hook: ({ t }) => [{ kind: 'drawing', name: 'hook', alt: t("Un petit seau au fond d'un tube : avec le fil de fer droit il reste au fond, avec le fil plié en crochet il remonte", "A small bucket at the bottom of a tube: with the straight wire it stays down, with the wire bent into a hook it comes up") }],
    coconut: ({ t }) => [{ kind: 'drawing', name: 'coconut', alt: t("Un poulpe marche sur ses bras en portant deux demi-noix de coco sous son corps ; plus tard, il s'abrite entre les deux", "An octopus walks on its arms carrying two coconut shell halves under its body; later, it shelters between the two") }],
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
      date: '1904',
      source: S.pfungst,
      figure: 'hans',
      period: { fr: "L'intelligence chez les animaux", en: "Intelligence in animals" },
      texts: {
        fr: { title: "Hans, le cheval qui semblait compter", text: "Un cheval, Hans, semble calculer : il donne la réponse en frappant du sabot. Le psychologue Oskar Pfungst compare deux cas. Quand la personne qui interroge connaît la réponse, Hans répond juste à 98 % des questions sur les nombres ; quand elle l'ignore, à 8 %. Hans ne calcule pas : il voit cette personne se pencher, puis relever un peu la tête au bon nombre de coups, sans qu'elle s'en rende compte. Avant de conclure qu'un animal raisonne, il faut écarter ce genre d'indice." },
        en: { title: "Hans, the horse that seemed to count", text: "A horse, Hans, seems to calculate: it gives the answer by tapping its hoof. The psychologist Oskar Pfungst compares two cases. When the person asking knows the answer, Hans is right on 98% of the questions about numbers; when the person does not know it, on 8%. Hans does not calculate: it sees this person lean forward, then raise the head slightly at the right number of taps, without the person being aware of it. Before concluding that an animal reasons, this kind of cue has to be ruled out." },
      },
    },
    {
      date: '1917',
      source: S.kohler,
      figure: 'boxes',
      texts: {
        fr: { title: "Des chimpanzés empilent des caisses", text: "Sur l'île de Tenerife, Wolfgang Köhler place un fruit hors de portée de chimpanzés. Ils se servent d'un bâton, ou empilent des caisses pour grimper. Köhler note que la solution vient après un temps où l'animal regarde autour de lui : pour lui, le chimpanzé ne tâtonne pas au hasard, il comprend la situation." },
        en: { title: "Chimpanzees stack boxes", text: "On the island of Tenerife, Wolfgang Köhler puts fruit out of reach of chimpanzees. They use a stick, or stack boxes to climb. Köhler notes that the solution comes after a moment when the animal looks around: for him, the chimpanzee does not grope at random, it grasps the situation." },
      },
    },
    {
      date: '1960',
      source: S.goodall,
      texts: {
        fr: { title: "Un chimpanzé fabrique un outil", text: "En Tanzanie, Jane Goodall voit un chimpanzé effeuiller une tige pour attraper des termites. On croyait les outils réservés à l'humain." },
        en: { title: "A chimpanzee makes a tool", text: "In Tanzania, Jane Goodall sees a chimpanzee strip a stem of its leaves to catch termites. Tools were thought to be reserved for humans." },
      },
    },
    {
      date: '1970',
      source: S.gallup,
      figure: 'mirror',
      texts: {
        fr: { title: "Se reconnaître dans un miroir", text: "Gordon Gallup laisse un miroir dix jours devant des chimpanzés. Il les endort ensuite et leur peint une marque rouge, sans odeur, au-dessus d'un œil et sur une oreille. Au réveil, devant le miroir, ils portent les doigts à la marque, sur leur propre visage. Pour Gallup, ils se reconnaissent. Les macaques testés de la même façon ne le font pas." },
        en: { title: "Recognizing oneself in a mirror", text: "Gordon Gallup leaves a mirror in front of chimpanzees for ten days. He then puts them to sleep and paints an odourless red mark above one eye and on one ear. When they wake up, in front of the mirror, they bring their fingers to the mark, on their own face. For Gallup, they recognize themselves. The macaques tested in the same way do not do it." },
      },
    },
    {
      date: '2002',
      source: S.betty,
      figure: 'hook',
      texts: {
        fr: { title: "Un corbeau plie un crochet", text: "À Oxford, de la viande est placée dans un petit seau, au fond d'un tube. Betty, un corbeau de Nouvelle-Calédonie, n'a qu'un fil de fer droit. Elle le plie en crochet et remonte le seau : neuf fois sur dix essais. Personne ne lui avait montré comment plier un fil." },
        en: { title: "A crow bends a hook", text: "In Oxford, meat is placed in a small bucket, at the bottom of a tube. Betty, a New Caledonian crow, only has a straight wire. She bends it into a hook and lifts the bucket: nine times out of ten trials. No one had shown her how to bend a wire." },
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
      date: '2009',
      source: S.coconut,
      figure: 'coconut',
      texts: {
        fr: { title: "Un poulpe emporte son abri", text: "Au large de l'Indonésie, des plongeurs observent vingt poulpes veinés. Certains empilent deux demi-noix de coco et les emportent sous leur corps, en marchant sur leurs bras raidis, jusqu'à vingt mètres. Pendant le trajet, les coquilles ne leur servent à rien : elles deviendront un abri plus tard. Pour les auteurs, c'est ce qui en fait un outil, le premier décrit chez un animal sans colonne vertébrale." },
        en: { title: "An octopus carries its shelter", text: "Off Indonesia, divers observe twenty veined octopuses. Some stack two coconut shell halves and carry them under their body, walking on their stiffened arms, for up to twenty metres. During the trip, the shells are of no use to them: they will become a shelter later. For the authors, this is what makes them a tool, the first described in an animal without a backbone." },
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
      teaser: "Quatre civilisations antiques, puis les animaux et les groupes : dix-sept repères.",
      ideas: [],
      cases: [],
      history: {
        steps: [
          {
            label: "Autres civilisations",
            title: "L'intelligence dans les autres civilisations",
            intro: "La leçon 0 suit l'idée d'intelligence d'Aristote au QI. Cette page regarde ailleurs, en trois étapes : d'autres civilisations, les animaux, puis les groupes.\n\nD'autres civilisations de l'Antiquité décrivent l'intelligence par une image : une oreille, un cœur, un cocher, une pousse.",
          },
          {
            label: "Animaux",
            title: "L'intelligence chez les animaux",
            intro: "On ne dit pas seulement d'une personne qu'elle est intelligente : on le dit aussi d'un animal. Or le QI situe une personne parmi les autres humains : il ne dit rien d'un poulpe.\n\nDes chercheurs ont donc observé autrement : ce qu'un animal fait devant un problème.",
            open: "Peut-on mesurer l'intelligence sans prendre l'humain pour repère ? Chez l'animal, on compare une capacité à la fois : il n'existe pas de [QI animal](https://pubmed.ncbi.nlm.nih.gov/32630788/).\n\n**Cette question reste ouverte.**",
          },
          {
            label: "Intelligence collective",
            title: "L'intelligence collective",
            intro: "On dit aussi d'une équipe qu'elle est intelligente. Or le QI situe une personne parmi les autres humains : il ne dit rien d'un groupe.\n\nDes chercheurs ont donc comparé ce qu'un groupe réussit à ce que réussissent ses membres.",
            open: "L'intelligence d'un groupe se résume-t-elle à celle de ses membres ? Ces expériences répondent non, dans les deux sens : un groupe peut dépasser la plupart de ses membres, ou se tromper avec eux.\n\n**Cette question reste ouverte, comme celle de la mesure chez l'animal. Une troisième, plus récente, est le sujet de la leçon 1 : une machine peut-elle être intelligente ?**",
          },
        ],
      },
      params: {},
    },
    en: {
      title: "Other views of intelligence",
      teaser: "Four ancient civilizations, then animals and groups: seventeen milestones.",
      ideas: [],
      cases: [],
      history: {
        steps: [
          {
            label: "Other civilizations",
            title: "Intelligence in other civilizations",
            intro: "Lesson 0 follows the idea of intelligence from Aristotle to IQ. This page looks elsewhere, in three steps: other civilizations, animals, then groups.\n\nOther ancient civilizations describe intelligence with an image: an ear, a heart, a charioteer, a sprout.",
          },
          {
            label: "Animals",
            title: "Intelligence in animals",
            intro: "We do not only say that a person is intelligent: we also say it of an animal. Yet IQ places a person among other humans: it says nothing about an octopus.\n\nSo researchers observed in another way: what an animal does in front of a problem.",
            open: "Can intelligence be measured without taking humans as the reference? In animals, one ability is compared at a time: there is no [animal IQ](https://pubmed.ncbi.nlm.nih.gov/32630788/).\n\n**This question remains open.**",
          },
          {
            label: "Collective intelligence",
            title: "Collective intelligence",
            intro: "We also say that a team is intelligent. Yet IQ places a person among other humans: it says nothing about a group.\n\nSo researchers compared what a group achieves with what its members achieve.",
            open: "Does the intelligence of a group come down to that of its members? These experiments answer no, both ways: a group can do better than most of its members, or be wrong along with them.\n\n**This question remains open, like that of measurement in animals. A third, more recent one is the subject of lesson 1: can a machine be intelligent?**",
          },
        ],
      },
      params: {},
    },
  },
};
