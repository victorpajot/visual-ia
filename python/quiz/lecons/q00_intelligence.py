"""Quiz de la leçon 0, « Qu'est-ce que l'intelligence ? ».

Niveau 1 : reconnaître les grandes positions et leurs mots.
Niveau 2 : appliquer une définition à un humain, un animal, un groupe ou un programme.
Niveau 3 : comparer deux programmes, ou juger un résultat annoncé.
"""

from quiz.model import question, statements

LESSON = "intelligence"

FR = ["Laquelle de ces affirmations est vraie ?", "Une seule de ces affirmations est juste. Laquelle ?"]
FR_REV = "Laquelle de ces affirmations est fausse ?"
EN = ["Which of these statements is true?", "Only one of these statements is right. Which one?"]
EN_REV = "Which of these statements is false?"


def texts(prompts, reverse, context, truths, falsehoods, card, explanation):
    return statements(context=context, prompts=prompts, reverse=reverse, truths=truths, falsehoods=falsehoods, card=card, explanation=explanation)


def ask(id, level, source, figure, fr, en):
    return question(id=f"intelligence-{id}", level=level, source=source, figure=figure, fr=texts(FR, FR_REV, *fr), en=texts(EN, EN_REV, *en))


QUESTIONS = [
    ask("definition", 1, "history", "map", (
        "On compare les définitions de l'intelligence données par les chercheurs.",
        [
            "Aucune d'elles n'est admise par tous.",
            "Certaines regardent la tâche réussie.",
            "D'autres regardent la façon d'apprendre du nouveau.",
            "Le mot latin d'origine veut dire comprendre, discerner.",
        ],
        [
            "Les chercheurs se sont accordés sur l'une d'elles.",
            "Elles mesurent toutes la mémoire, et rien d'autre.",
            "Elles reprennent toutes le jeu écrit inventé par Turing.",
            "Le mot latin d'origine veut dire calculer vite et bien.",
            "Elles datent des ordinateurs.",
            "Elles écartent les animaux et les groupes humains.",
        ],
        "Aucune définition n'est admise par tous : elles regardent soit la réussite, soit l'apprentissage, soit la compréhension.",
        "Il existe des dizaines de définitions de l'intelligence, et aucune n'est admise par tous. Les unes regardent ce qui est réussi, d'autres la façon d'apprendre du nouveau, d'autres la compréhension. Devant « ce programme est intelligent », la bonne question est donc : selon quelle définition ?",
    ), (
        "We compare the definitions of intelligence given by researchers.",
        [
            "None is accepted by everyone.",
            "Some of them look at the task that is done.",
            "Others look at how something new is learned.",
            "The Latin word it comes from means to understand, to discern.",
        ],
        [
            "Researchers have agreed on one of these definitions.",
            "They all measure how good the memory is.",
            "They all repeat the test invented by Turing.",
            "The Latin word it comes from means to compute fast.",
            "They date from the arrival of computers.",
            "They leave out animals and human groups.",
        ],
        "No definition is accepted by everyone: they look at success, at learning, or at understanding.",
        "There are dozens of definitions of intelligence, and none is accepted by everyone. Some look at what is achieved, others at how something new is learned, others at understanding. Facing “this program is intelligent”, the right question is therefore: according to which definition?",
    )),
    ask("capacites", 1, "concept", "comprehend", (
        "L'Idée de la leçon définit l'intelligence par quatre capacités.",
        [
            "Comprendre, c'est relier ce que l'on observe à sa cause.",
            "Apprendre, c'est faire mieux grâce à l'expérience.",
            "Raisonner, c'est conclure d'après ce que l'on sait.",
            "S'adapter, c'est trouver une réponse quand la situation change.",
        ],
        [
            "Comprendre, c'est retenir ce que l'on voit.",
            "Apprendre, c'est refaire le même geste sans rien changer.",
            "Raisonner, c'est essayer les cas un par un.",
            "S'adapter, c'est répéter la réponse habituelle, inchangée.",
            "Cette définition fait l'unanimité chez les chercheurs.",
            "Ces capacités servent à réciter, et non à résoudre.",
        ],
        "Comprendre, apprendre, raisonner, s'adapter : quatre capacités, pour résoudre des problèmes.",
        "Devant une lampe éteinte : comprendre, c'est trouver la cause ; apprendre, c'est la trouver plus vite la fois suivante ; raisonner, c'est déduire un fait de ceux que l'on connaît ; s'adapter, c'est trouver une autre réponse quand l'habituelle ne vaut plus. Cette définition de travail n'est pas admise par tous.",
    ), (
        "The Idea of the lesson defines intelligence by four abilities.",
        [
            "Understanding means linking what we observe to its cause.",
            "Learning means doing better thanks to experience.",
            "Reasoning means concluding from what we know.",
            "Adapting means finding a response when the situation changes.",
        ],
        [
            "Understanding means memorising what we see.",
            "Learning means repeating the same gesture without change.",
            "Reasoning means trying cases one by one.",
            "Adapting means repeating the usual response unchanged.",
            "This definition is unanimous among researchers.",
            "These abilities are for reciting and not for solving problems.",
        ],
        "Understanding, learning, reasoning, adapting: four abilities, in order to solve problems.",
        "In front of a lamp that stays off: understanding means finding the cause; learning means finding it faster the next time; reasoning means deducing a fact from those we know; adapting means finding another response when the usual one no longer holds. This working definition is not accepted by everyone.",
    )),
    ask("mesure", 1, "history", "multiple", (
        "Spearman, Cattell et Gardner décrivent l'intelligence humaine chacun à sa façon.",
        [
            "Spearman trouve une capacité générale.",
            "Cattell sépare deux intelligences.",
            "Gardner en propose plusieurs, séparées les unes des autres.",
            "Les tests laissent de côté la créativité.",
        ],
        [
            "Spearman en compte sept, dont la musicale.",
            "Cattell n'en voit qu'une seule.",
            "Gardner réunit tout dans une capacité générale unique.",
            "Les tests mesurent aussi la sagesse.",
            "Les trois auteurs arrivent au même compte.",
            "Gardner a inventé le premier test de QI.",
        ],
        "Une capacité générale pour Spearman, deux pour Cattell, sept pour Gardner.",
        "Spearman remarque que les résultats varient ensemble et en déduit une capacité générale. Cattell sépare la fluide et la cristallisée. Gardner en propose sept, mais les tests confirment peu cette séparation. Ces tests laissent de côté la créativité, la sagesse et le sens pratique.",
    ), (
        "Spearman, Cattell and Gardner each describe human intelligence in their own way.",
        [
            "Spearman finds one general ability.",
            "Cattell separates two kinds.",
            "Gardner proposes several, separate from one another.",
            "Tests leave creativity aside.",
        ],
        [
            "Spearman counts seven, music among them.",
            "Cattell sees a single one.",
            "Gardner gathers everything into one general ability.",
            "Tests measure wisdom as well.",
            "The three authors reach the same count.",
            "Gardner invented the first IQ test.",
        ],
        "One general ability for Spearman, two for Cattell, seven for Gardner.",
        "Spearman notices that results vary together and deduces a general ability. Cattell separates the fluid one from the crystallized one. Gardner proposes seven, but tests give little support to this separation. These tests leave out creativity, wisdom and practical sense.",
    )),
    ask("fluide", 1, "history", "fluid", (
        "Raymond Cattell distingue l'intelligence fluide et l'intelligence cristallisée.",
        [
            "La fluide sert devant l'inédit.",
            "La cristallisée s'appuie sur l'expérience.",
            "Connaître un logiciel par cœur est cristallisé.",
            "Savoir beaucoup ne suffit pas toujours devant l'inédit.",
        ],
        [
            "La fluide regroupe tous les savoirs accumulés avec l'âge.",
            "La cristallisée est là dès la naissance.",
            "La fluide concerne les animaux, la cristallisée l'humain.",
            "La fluide s'apprend dans un manuel.",
            "Les deux mots désignent une seule et même capacité.",
            "Réciter un manuel montre une intelligence fluide.",
        ],
        "Cristallisée : ce que l'on a accumulé. Fluide : raisonner devant un problème nouveau.",
        "L'intelligence cristallisée réunit les savoirs et les habitudes acquis avec l'expérience. L'intelligence fluide sert à raisonner devant un problème nouveau, que ces savoirs ne suffisent pas à résoudre. Les deux se complètent, et avoir l'une ne garantit pas d'avoir l'autre.",
    ), (
        "Raymond Cattell distinguishes fluid intelligence from crystallized intelligence.",
        [
            "The fluid one is for new cases.",
            "The crystallized one relies on experience.",
            "Knowing software by heart is crystallized.",
            "Knowing a lot may not be enough on a new problem.",
        ],
        [
            "The fluid one gathers all the knowledge that was built up.",
            "The crystallized one is mostly for the unknown.",
            "The fluid one is for animals, the other one for humans.",
            "The crystallized one fades as we learn.",
            "Both words refer to one and the same ability.",
            "Reciting a manual is fluid.",
        ],
        "Crystallized: what has been built up. Fluid: reasoning about a new problem.",
        "Crystallized intelligence gathers the knowledge and habits acquired with experience. Fluid intelligence is used to reason about a new problem, which this knowledge is not enough to solve. The two complete each other, and having one does not ensure having the other.",
    )),
    ask("animaux", 2, "history", "animals", (
        "Des chercheurs observent des animaux très différents : un chimpanzé, un poulpe, d'autres vertébrés.",
        [
            "Un chimpanzé fabrique un outil avec une tige.",
            "L'intelligence a évolué plusieurs fois chez les vertébrés.",
            "Le poulpe est un mollusque qui apprend à ouvrir un bocal.",
            "Le nombre de neurones compte plus que la taille du cerveau.",
        ],
        [
            "Seuls les humains sont capables de fabriquer un outil.",
            "L'intelligence est apparue une seule fois, chez les primates.",
            "Le poulpe est un proche parent des grands singes.",
            "La taille du cerveau explique mieux l'intelligence que le nombre de neurones.",
            "Il faut un langage pour résoudre un problème nouveau.",
            "Aucun animal n'apprend un geste qu'il ne connaissait pas.",
        ],
        "L'intelligence n'est pas réservée à l'humain : elle a évolué plusieurs fois, séparément.",
        "Jane Goodall voit un chimpanzé effeuiller une tige pour attraper des termites, alors que l'on croyait les outils réservés à l'humain. Roth et Dicke montrent que l'intelligence a évolué plusieurs fois chez les vertébrés, et que le nombre de neurones du cortex l'explique mieux que la taille du cerveau. Le poulpe, dont la lignée est très éloignée de la nôtre, apprend à ouvrir un bocal.",
    ), (
        "Researchers observe very different animals: a chimpanzee, an octopus, other vertebrates.",
        [
            "A chimpanzee makes a tool out of a stem.",
            "Intelligence evolved several times among vertebrates.",
            "The octopus is a mollusc that learns to open a jar.",
            "The number of neurons matters more than brain size.",
        ],
        [
            "Only humans are able to make a tool by themselves.",
            "Intelligence appeared one single time, among the primates.",
            "The octopus is a close relative of the great apes.",
            "Brain size explains intelligence better than the number of neurons does.",
            "It takes a language to solve a new problem.",
            "No animal learns a gesture that it did not already know.",
        ],
        "Intelligence is not reserved for humans: it evolved several times, separately.",
        "Jane Goodall sees a chimpanzee strip a stem of its leaves to catch termites, when tools were thought to be reserved for humans. Roth and Dicke show that intelligence evolved several times among vertebrates, and that the number of neurons in the cortex explains it better than brain size. The octopus, whose lineage is very distant from ours, learns to open a jar.",
    )),
    ask("groupe", 2, "history", "group", (
        "Vingt personnes estiment le nombre de billes d'un bocal.",
        [
            "La médiane des estimations est souvent proche.",
            "Répondre sans se copier aide le groupe.",
            "Voir les réponses des autres réduit leur diversité.",
            "Une très mauvaise réponse déplace peu la médiane.",
        ],
        [
            "L'estimation la plus haute est souvent la bonne.",
            "Copier son voisin aide le groupe à trouver la bonne valeur.",
            "Voir les réponses des autres augmente leur diversité.",
            "Une très mauvaise réponse fausse la médiane.",
            "Il faut un expert dans le groupe.",
            "Le groupe se trompe autant que son pire membre.",
        ],
        "La médiane de réponses données séparément est souvent une bonne estimation.",
        "Les erreurs vont dans les deux sens : la médiane, qui laisse autant de réponses au-dessus qu'en dessous, tombe souvent près de la vraie valeur, comme pour le bœuf de Galton. Cela demande des réponses données séparément. Quand chacun voit celles des autres, les réponses se ressemblent davantage sans devenir plus justes.",
    ), (
        "Twenty people estimate the number of marbles in a jar.",
        [
            "The median estimate is often close.",
            "Answering without copying helps the group.",
            "Seeing the answers of others reduces their diversity.",
            "One very bad answer hardly moves the median.",
        ],
        [
            "The highest estimate is often the right one.",
            "Copying a neighbour helps the group find the right value.",
            "Seeing the answers of others increases their diversity.",
            "One very bad answer ruins the median.",
            "It takes an expert for the median to be close.",
            "The group is as wrong as its worst member.",
        ],
        "The median of answers given separately is often a good estimate.",
        "Errors go both ways: the median, with as many answers above as below, often falls close to the true value, as with the ox of Galton. This requires answers given separately. When everyone sees those of the others, the answers become more alike without becoming more accurate.",
    )),
    ask("reussir", 2, "history", "learn", (
        "Deep Blue bat le champion du monde d'échecs. Il ne sait rien faire en dehors de ce jeu.",
        [
            "Il répond à la définition de Minsky.",
            "Il ne répond pas à celle de Chollet.",
            "Legg et Hutter lui reprocheraient son domaine étroit.",
            "Sa victoire montre une compétence.",
        ],
        [
            "Il répond à la définition de Chollet.",
            "Il ne répond pas à celle de Minsky.",
            "Legg et Hutter le jugeraient à l'aise partout.",
            "Sa victoire montre une adaptation.",
            "Les quatre auteurs l'accepteraient sans réserve.",
            "Sa victoire prouve qu'il apprendrait vite un métier.",
        ],
        "Réussir une tâche difficile ne dit pas si l'on saurait en apprendre une autre.",
        "Battre un champion demande de l'intelligence à un humain : au sens de Minsky, la tâche est réussie. Legg et Hutter demandent des buts atteints dans beaucoup de situations, et Chollet regarde l'apprentissage du nouveau : pour eux, un programme limité aux échecs ne convient pas.",
    ), (
        "Deep Blue beats the world chess champion. It can do nothing outside this game.",
        [
            "It fits the definition of Minsky.",
            "It does not fit that of Chollet.",
            "Legg and Hutter would point out its narrow field.",
            "Its victory shows a skill.",
        ],
        [
            "It fits the definition of Chollet.",
            "It does not fit that of Minsky.",
            "Legg and Hutter would find it at ease in any field.",
            "Its victory shows adaptation.",
            "The four authors would accept it without reserve.",
            "Its victory proves it would learn a job fast.",
        ],
        "Succeeding at a hard task does not say whether one could learn another.",
        "Beating a champion requires intelligence from a human: in the sense of Minsky, the task is done. Legg and Hutter ask for goals reached in many situations, and Chollet looks at learning something new: for them, a program limited to chess does not fit.",
    )),
    ask("histoire", 3, "history", "room", (
        "En 1950, Alan Turing propose un jeu : par écrit, un interrogateur doit distinguer une machine d'un humain.",
        [
            "Le jeu juge la machine sur ses réponses.",
            "Le jeu ne regarde pas comment la machine est faite.",
            "Le jeu remplace une question jugée trop vague.",
            "Le jeu prend l'humain comme point de comparaison.",
        ],
        [
            "Le jeu juge la machine sur son apparence physique et sa voix.",
            "Le jeu compte les exemples montrés à la machine.",
            "Le jeu donne une définition exacte du mot penser.",
            "Le jeu consiste en une partie d'échecs.",
            "Le jeu demande de lire le code qui fait tourner la machine.",
            "Le jeu se joue entre deux machines.",
        ],
        "Turing remplace « une machine peut-elle penser ? » par une épreuve que l'on peut observer.",
        "Turing juge la question « une machine peut-elle penser ? » trop vague, et la remplace par une épreuve. L'interrogateur ne voit que des réponses écrites : il ne sait pas comment la machine les produit, ni comment elle a appris. Le résultat compte, avec l'humain pour repère.",
    ), (
        "In 1950, Alan Turing proposes a game: in writing, an interrogator has to tell a machine from a human.",
        [
            "The game judges the machine by its answers.",
            "The game does not look at how the machine is made.",
            "The game replaces a question seen as too vague.",
            "The game takes the human as a point of comparison.",
        ],
        [
            "The game judges the machine by its appearance.",
            "The game counts the examples shown to the machine.",
            "The game gives an exact definition of thinking.",
            "The game asks the machine to play chess.",
            "The game compares two machines without any human.",
            "The game requires reading the code of the machine.",
        ],
        "Turing replaces “can machines think?” with a test that can be observed.",
        "Turing finds the question “can machines think?” too vague, and replaces it with a test. The interrogator only sees written answers, without knowing how the machine produces them or how it learned. The result counts, with the human as the reference.",
    )),
    ask("searle", 2, "history", "room", (
        "Dans la chambre chinoise, une personne répond en chinois grâce à un livre de règles.",
        [
            "Vues du dehors, ses réponses sont justes.",
            "Elle ne comprend pas ce qu'elle écrit.",
            "Searle y voit une objection au test de Turing.",
            "Certains répondent que la pièce entière comprend.",
        ],
        [
            "Vues du dehors, ses réponses sont absurdes.",
            "Elle finit par apprendre le chinois en lisant les règles.",
            "Searle y voit une preuve en faveur du test de Turing.",
            "Tous les philosophes ont accepté l'argument de Searle.",
            "Elle échoue parce que le livre a des erreurs.",
            "Elle traduit d'abord chaque question.",
        ],
        "Searle : suivre des règles et bien répondre ne prouve pas que l'on comprend.",
        "Vue du dehors, la pièce semble comprendre le chinois ; dedans, une personne suit des règles sans saisir le sens. Searle en conclut qu'un programme peut réussir le test de Turing sans rien comprendre. D'autres lui répondent que la compréhension serait celle du système entier.",
    ), (
        "In the Chinese room, a person answers in Chinese thanks to a rule book.",
        [
            "Seen from outside, the answers are right.",
            "The person does not understand what they write.",
            "Searle uses it as an objection to the Turing test.",
            "Some reply that the whole room understands.",
        ],
        [
            "Seen from outside, the answers are absurd.",
            "The person learns Chinese by reading the rules.",
            "Searle uses it as a proof in favour of the Turing test.",
            "All philosophers have accepted the argument of Searle.",
            "The person fails because the book has errors.",
            "The person translates each question first.",
        ],
        "Searle: following rules and answering well does not prove understanding.",
        "Seen from outside, the room seems to understand Chinese; inside, a person follows rules without grasping the meaning. Searle concludes that a program can pass the Turing test without understanding anything. Others reply that the understanding would be that of the whole system.",
    )),
    ask("agi", 1, "history", "agi", (
        "Une entreprise annonce qu'elle est proche de l'AGI.",
        [
            "Il faut demander sa définition du mot.",
            "Plusieurs définitions de l'AGI existent.",
            "Réussir un test ne suffit pas à le prouver.",
            "Le mot parle d'un très large éventail de tâches différentes.",
        ],
        [
            "Le mot a le même sens pour tous les chercheurs.",
            "Une seule définition de l'AGI existe à ce jour.",
            "Réussir un test suffit à le prouver.",
            "Le mot parle d'une seule tâche, très difficile.",
            "Le mot désigne un robot dont la forme imite celle d'un humain.",
            "Le mot veut dire que la machine est devenue consciente d'elle-même.",
        ],
        "L'AGI n'a pas de définition commune : demande toujours laquelle est employée.",
        "Meredith Morris et ses collègues comparent neuf définitions de l'AGI : le même mot recouvre des exigences différentes. Un test réussi ne tranche pas non plus : quand un modèle dépasse 60 % à ARC-AGI-3, les auteurs du test précisent que ce n'est pas une AGI.",
    ), (
        "A company announces that it is close to AGI.",
        [
            "We should ask how it defines the word.",
            "Several definitions of AGI exist.",
            "Passing one test is not enough to prove it.",
            "The word is about a wide range of tasks.",
        ],
        [
            "The word has the same meaning for everyone.",
            "A single definition of AGI exists.",
            "Passing one test is enough to prove it.",
            "The word is about one very hard task.",
            "The word refers to a robot that looks like a human.",
            "The word means the machine is conscious.",
        ],
        "AGI has no shared definition: always ask which one is used.",
        "Meredith Morris and her colleagues compare nine definitions of AGI: the same word covers different requirements. Passing a test does not settle it either: when a model goes above 60% on ARC-AGI-3, the authors of the test state that it is not an AGI.",
    )),
    ask("mots", 2, "practice", "comprehend", (
        "Une lampe ne s'allume plus. Une personne connaît tous les modèles d'ampoules, mais ne trouve pas la panne.",
        [
            "Elle montre de l'érudition sur les ampoules.",
            "Ses savoirs ne suffisent pas devant ce cas.",
            "Trouver la cause demanderait de relier ses savoirs.",
            "Se demander s'il faut de la lumière ici serait de la sagesse.",
        ],
        [
            "Elle fait ainsi preuve d'une grande sagesse.",
            "Ses savoirs garantissent qu'elle trouvera la cause.",
            "Apprendre un modèle de plus serait de la rationalité.",
            "Elle s'adaptera vite à toute autre panne.",
            "Garder son premier avis sans test serait rationnel.",
            "La durée de la panne mesure son intelligence.",
        ],
        "Savoir beaucoup, raisonner juste et choisir un bon but sont trois choses différentes de l'intelligence.",
        "Connaître tous les modèles est de l'érudition : cela aide, sans garantir de trouver la cause d'un cas nouveau. La rationalité consiste à se fier aux faits, par exemple en essayant l'ampoule sur une autre lampe. La sagesse porte sur le but lui-même : faut-il de la lumière à cet endroit ?",
    ), (
        "A lamp no longer lights up. Someone knows every model of bulb, but cannot find the fault.",
        [
            "They show erudition about bulbs.",
            "Their knowledge is not enough for this case.",
            "Finding the cause would mean linking what they know.",
            "Asking whether light is needed here would be wisdom.",
        ],
        [
            "They show great wisdom this way.",
            "Their knowledge ensures they will find the cause.",
            "Learning one more model would be rationality.",
            "They will adapt fast to any kind of fault.",
            "Keeping a first opinion without a test would be rational.",
            "How long the fault lasts measures their intelligence.",
        ],
        "Knowing a lot, reasoning soundly and choosing a good goal are three things different from intelligence.",
        "Knowing every model is erudition: it helps, without ensuring that the cause of a new case is found. Rationality means trusting the facts, for example by trying the bulb in another lamp. Wisdom is about the goal itself: is light needed there?",
    )),
    ask("qi", 2, "practice", "iq", (
        "Une personne obtient un QI de 100 à un test récent.",
        [
            "Son résultat est dans la moyenne.",
            "Le score la situe par rapport à la population.",
            "Le test ne dit rien de sa créativité.",
            "La plupart des gens ont un score entre 70 et 130.",
        ],
        [
            "Elle a répondu juste à toutes les questions du test.",
            "Le score compte ses bonnes réponses.",
            "Le test mesure aussi sa sagesse et sa créativité.",
            "La moitié des gens ont un score au-dessus de 130.",
            "Le score se compare à celui d'un poulpe.",
            "Le test prédit le métier qu'elle fera plus tard.",
        ],
        "Un QI situe une personne par rapport à la population : 100 est la moyenne.",
        "Le QI n'est pas un nombre de bonnes réponses : c'est une position dans la population, dont la moyenne est fixée à 100. Environ 95 % des gens se trouvent entre 70 et 130. Le test est la mesure la plus employée chez l'humain, mais il laisse de côté la créativité, la sagesse et le sens pratique.",
    ), (
        "Someone gets an IQ of 100 on a recent test.",
        [
            "Their result is the average one.",
            "The score places them relative to the population.",
            "The test says nothing about their creativity.",
            "Most people have a score between 70 and 130.",
        ],
        [
            "They gave the right answer to every question of the test.",
            "The score is the number of their right answers to the test.",
            "The test also measures their wisdom.",
            "Half of all people have a score above 130.",
            "The score can be compared with that of an octopus.",
            "The test predicts the job they will have.",
        ],
        "An IQ places a person relative to the population: 100 is the average.",
        "IQ is not a number of right answers: it is a position in the population, whose average is set at 100. About 95% of people are between 70 and 130. The test is the most widely used measure in humans, but it leaves out creativity, wisdom and practical sense.",
    )),
    ask("tests", 1, "practice", "iq", (
        "Plusieurs tests de QI sont très connus : le Stanford-Binet, le WISC, le WAIS et les matrices de Raven.",
        [
            "Le WAIS est l'échelle de Wechsler pour les adultes.",
            "Le WISC est l'échelle de Wechsler pour les enfants.",
            "Les matrices de Raven n'emploient pas de mots.",
            "Le Stanford-Binet vient de l'échelle créée par Binet.",
        ],
        [
            "Le WAIS est une échelle destinée aux jeunes enfants.",
            "Le WISC est une échelle réservée aux adultes.",
            "Les matrices de Raven testent surtout le vocabulaire.",
            "Le Stanford-Binet a été créé pour noter les machines.",
            "Les matrices de Raven sont un test très récent.",
            "Ces quatre tests mesurent aussi la créativité.",
        ],
        "WAIS pour les adultes, WISC pour les enfants, Raven sans mots, Stanford-Binet issu de l'échelle de Binet.",
        "David Wechsler a créé une échelle pour les enfants, le WISC, puis une pour les adultes, le WAIS, le test de QI le plus utilisé. Le Stanford-Binet adapte l'échelle de Binet aux États-Unis. Les matrices de Raven demandent de trouver la pièce qui manque à un motif, sans un mot : elles visent le raisonnement.",
    ), (
        "Several IQ tests are well known: the Stanford–Binet, the WISC, the WAIS and Raven's matrices.",
        [
            "The WAIS is the Wechsler scale meant for adults.",
            "The WISC is the Wechsler scale meant for children.",
            "Raven's matrices are taken without any words.",
            "The Stanford–Binet is derived from Binet's scale.",
        ],
        [
            "The WAIS is a scale meant for very young children.",
            "The WISC is a scale that only adults can take.",
            "Raven's matrices are mainly a test of vocabulary.",
            "The Stanford–Binet was made to grade machines.",
            "Raven's matrices are a very recent kind of test.",
            "These four tests also measure a person's creativity.",
        ],
        "WAIS for adults, WISC for children, Raven without words, Stanford–Binet from Binet's scale.",
        "David Wechsler created a scale for children, the WISC, then one for adults, the WAIS, the most widely used IQ test. The Stanford–Binet adapts Binet's scale in the United States. Raven's matrices ask for the piece missing from a pattern, without a word: they target reasoning.",
    )),
    ask("comparer", 3, "history", "learn", (
        "Deux programmes partent sans rien savoir et apprennent la même tâche nouvelle. Au même score, le premier a eu besoin de 10 exemples, le second de 10 000.",
        [
            "Au sens de Chollet, le premier s'adapte mieux.",
            "Au sens de Minsky, ils se valent sur cette tâche.",
            "Le score seul ne les départage pas.",
            "Leur écart se voit dans le nombre d'exemples qu'il a fallu.",
        ],
        [
            "Au sens de Chollet, le second s'adapte mieux.",
            "Au sens de Chollet, ils se valent sur cette tâche.",
            "Le score seul montre que le premier est meilleur que le second.",
            "Avoir vu plus d'exemples prouve que l'on est plus intelligent.",
            "Au sens de Minsky, le second a échoué.",
            "Leur écart vient de la difficulté de la tâche.",
        ],
        "À score égal et savoir de départ égal, celui qui a eu besoin de moins d'exemples s'adapte mieux.",
        "Les deux programmes réussissent aussi bien : Minsky, qui regarde la tâche accomplie, ne les départage pas. Chollet tient compte des exemples nécessaires. Comme ils partent tous les deux sans rien savoir, celui qui a eu besoin de 10 exemples s'est mieux adapté que l'autre.",
    ), (
        "Two programs start without knowing anything and learn the same new task. For the same score, the first needed 10 examples, the second 10,000.",
        [
            "For Chollet, the first one adapts better.",
            "For Minsky, they are equal on this task.",
            "The score alone cannot separate them.",
            "The gap shows in the number of examples that were needed.",
        ],
        [
            "For Chollet, the second one adapts better.",
            "For Chollet, they are equal on this task.",
            "The score alone shows that the first one is the better one.",
            "Having seen more examples proves that it is more intelligent.",
            "For Minsky, the second one failed.",
            "The gap comes from how hard the task is.",
        ],
        "With the same score and the same starting knowledge, the one that needed fewer examples adapts better.",
        "Both programs succeed equally well: Minsky, who looks at the task that is done, does not separate them. Chollet takes into account the examples needed. As they both start without knowing anything, the one that needed 10 examples adapted better than the other.",
    )),
    ask("annonce", 3, "practice", "benchmark", (
        "Une annonce dit : « Notre programme est intelligent, il réussit cet examen mieux que la plupart des candidats. »",
        [
            "L'annonce juge le programme sur une tâche.",
            "On ignore s'il avait déjà vu les questions.",
            "Une épreuve inédite renseignerait sur son adaptation.",
            "L'annonce ne dit rien du nombre d'exemples utilisés.",
        ],
        [
            "L'annonce juge le programme sur son adaptation.",
            "Le score prouve qu'il n'avait pas vu les questions.",
            "Repasser le même examen mesurerait son adaptation.",
            "Le score prouve qu'il réussirait un autre métier.",
            "Minsky refuserait un examen comme tâche.",
            "Le score prouve qu'il a tout compris.",
        ],
        "Devant un score annoncé, demande ce que le programme avait déjà vu.",
        "Un examen réussi montre une compétence. Pour juger l'adaptation, comme le demande Chollet, il manque deux informations : le programme avait-il déjà vu ces questions, et combien d'exemples lui a-t-il fallu ? Une épreuve inédite renseignerait mieux sur son adaptation.",
    ), (
        "An announcement says: “Our program is intelligent, it does better at this exam than most candidates.”",
        [
            "The announcement judges the program by a task.",
            "We do not know if it had seen the questions.",
            "A brand-new test would tell us about its adaptation.",
            "The announcement leaves out the number of examples.",
        ],
        [
            "The announcement judges the program by its adaptation.",
            "The score proves it had not seen the questions.",
            "Taking the same exam again would measure adaptation.",
            "The score proves it would succeed at another job.",
            "Minsky would reject an exam as a task.",
            "The score proves it understood everything.",
        ],
        "When a score is announced, ask what the program had already seen.",
        "Passing an exam shows a skill. To judge adaptation, as Chollet asks, two pieces of information are missing: had the program already seen these questions, and how many examples did it take? A brand-new test would say more about its adaptation.",
    )),
]
