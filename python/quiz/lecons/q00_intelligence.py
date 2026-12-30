"""Quiz de la leçon 0, « Qu'est-ce que l'intelligence ? ».

Niveau 1 : reconnaître la définition de travail, ses capacités, les mesures et leurs mots.
Niveau 2 : appliquer ces notions à un humain, un animal ou un groupe.
Niveau 3 : juger une comparaison entre deux équipes ou deux espèces.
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
    ask("definition", 1, "history", "word", (
        "En 1986, on demande à deux douzaines de spécialistes de définir l'intelligence.",
        [
            "Ils donnent des définitions un peu différentes.",
            "Le mot latin d'origine veut dire comprendre.",
            "On retrouve dans ce mot l'idée de choisir entre plusieurs.",
            "Les spécialistes ne s'accordent pas sur le sens du mot.",
        ],
        [
            "Ils se mettent d'accord sur une définition.",
            "Le mot latin d'origine veut dire calculer vite.",
            "On retrouve dans ce mot l'idée de retenir par cœur.",
            "Leur définition commune sert depuis de référence aux tests de QI.",
            "Ils concluent que ce mot ne désigne rien de précis.",
            "Ils reprennent chacun la définition donnée autrefois par Binet.",
        ],
        "Aucune définition de l'intelligence n'est admise par tous ; le mot vient du latin « intellegere », comprendre.",
        "En 1986, deux douzaines de spécialistes donnent deux douzaines de définitions, un peu différentes : aucune n'est admise par tous. Le mot vient du latin « intellegere », comprendre, où l'on retrouve « inter » (entre) et « legere » (choisir) : l'intelligence, c'est d'abord savoir discerner.",
    ), (
        "In 1986, two dozen experts are asked to define intelligence.",
        [
            "They give somewhat different definitions.",
            "The original Latin word means to understand.",
            "The word carries the idea of choosing between several things.",
            "Experts do not agree on what the word means.",
        ],
        [
            "They agree on a single definition.",
            "The original Latin word means to calculate fast.",
            "The word carries the idea of memorising things by heart.",
            "Their shared definition has since been the reference for IQ tests.",
            "They conclude that the word refers to nothing precise.",
            "Each of them repeats the definition given long before by Binet.",
        ],
        "No definition of intelligence is accepted by everyone; the word comes from the Latin “intellegere”, to understand.",
        "In 1986, two dozen experts give two dozen somewhat different definitions: none is accepted by everyone. The word comes from the Latin “intellegere”, to understand, which contains “inter” (between) and “legere” (to choose): intelligence is first about being able to discern.",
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
    ask("echelle", 2, "history", "grades", (
        "L'idée d'une intelligence unique, classée sur une seule échelle, a une histoire.",
        [
            "Aristote décrit cinq dispositions.",
            "Descartes dit la raison égale chez chaque homme.",
            "Galton range les hommes par niveaux sur une courbe.",
            "Le QI résume un test par un nombre.",
        ],
        [
            "Aristote classe les hommes par niveaux.",
            "Descartes classe les hommes selon leur part de raison.",
            "Galton refuse de comparer l'aptitude à la taille.",
            "Le QI date du temps de Descartes.",
            "Le facteur g vient de l'Antiquité grecque.",
            "Binet présente son test comme la mesure d'une quantité fixe.",
            "Descartes sépare cinq raisons distinctes.",
        ],
        "Plusieurs dispositions chez Aristote, une raison égale chez Descartes, un classement à partir de Galton.",
        "Aristote décrit cinq dispositions distinctes. Descartes nomme raison une seule puissance, qu'il dit égale chez tous : il ne classe personne. Le classement sur une seule échelle vient plus tard, avec Galton, puis le facteur g de Spearman et le QI de Stern et Terman.",
    ), (
        "The idea of a single intelligence, ranked on a single scale, has a history.",
        [
            "Aristotle describes five dispositions.",
            "Descartes calls reason equal in every man.",
            "Galton ranks men by levels on a curve.",
            "IQ sums up a test with one number.",
        ],
        [
            "Aristotle ranks men on a single scale.",
            "Descartes ranks men by their share of reason.",
            "Galton refuses to compare ability with height.",
            "IQ dates from the time of Descartes.",
            "The g factor comes from ancient Greece.",
            "Binet presents his test as the measure of a fixed quantity.",
            "Descartes separates five reasons.",
        ],
        "Several dispositions in Aristotle, an equal reason in Descartes, a ranking from Galton onwards.",
        "Aristotle describes five distinct dispositions. Descartes gives the name reason to a single power, which he calls equal in everyone: he ranks nobody. Ranking on a single scale comes later, with Galton, then Spearman's g factor and the IQ of Stern and Terman.",
    )),
    ask("quotient", 2, "history", "quotient", (
        "Binet et Simon créent un test ; Stern puis Terman en tirent le QI.",
        [
            "Le test de Binet sert à repérer un retard.",
            "Stern divise l'âge mental par l'âge réel.",
            "Terman multiplie le quotient de Stern par cent.",
            "Pour Binet, l'intelligence peut se développer.",
        ],
        [
            "Le test de Binet sert à recruter des soldats pour l'armée.",
            "Stern additionne l'âge mental et l'âge réel.",
            "Terman divise le quotient de Stern par cent.",
            "Pour Binet, l'intelligence est fixée à la naissance.",
            "Binet invente lui-même le mot QI.",
            "Terman crée son test avant celui de Binet et Simon.",
            "Stern refuse de résumer le test par un nombre.",
        ],
        "Binet crée le test, Stern propose le quotient, Terman le multiplie par cent.",
        "Binet et Simon veulent repérer un retard chez l'enfant, et ne prétendent pas mesurer une quantité fixe. Stern propose de diviser l'âge mental par l'âge réel, puis Terman multiplie ce quotient par cent : c'est le QI des premiers tests. Le calcul a changé depuis.",
    ), (
        "Binet and Simon create a test; Stern then Terman derive IQ from it.",
        [
            "Binet's test serves to detect a delay in children.",
            "Stern divides mental age by real age.",
            "Terman multiplies Stern's quotient by a hundred.",
            "For Binet, intelligence can develop.",
        ],
        [
            "Binet's test serves to recruit soldiers for the army.",
            "Stern adds mental age and real age.",
            "Terman divides Stern's quotient by a hundred.",
            "For Binet, intelligence is fixed at birth.",
            "Binet coins the word IQ himself.",
            "Terman creates his test before that of Binet and Simon.",
            "Stern refuses to sum up the test with a number.",
        ],
        "Binet creates the test, Stern proposes the quotient, Terman multiplies it by a hundred.",
        "Binet and Simon want to detect a delay in children, and do not claim to measure a fixed quantity. Stern proposes dividing mental age by real age, then Terman multiplies this quotient by a hundred: this is the IQ of the first tests. The calculation has changed since.",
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
    ask("equipe", 3, "history", "team", (
        "Deux équipes ont des membres de même QI. Dans la première, une personne parle presque tout le temps ; dans la seconde, la parole circule.",
        [
            "L'étude de Woolley donne l'avantage à la seconde équipe.",
            "Le QI des membres départage mal ces deux équipes.",
            "La façon de travailler ensemble compte dans le résultat.",
            "Percevoir ce que ressentent les autres aide l'équipe.",
        ],
        [
            "L'étude de Woolley donne l'avantage à la première équipe.",
            "Le QI des membres suffit à prévoir laquelle réussira.",
            "La façon de travailler ensemble ne change rien au résultat.",
            "Une équipe vaut exactement ce que vaut son meilleur membre.",
            "Un orateur unique rend le groupe plus intelligent.",
            "Ce résultat est admis sans discussion par les chercheurs.",
        ],
        "Une équipe a sa propre intelligence : la parole partagée et l'attention aux autres comptent plus que le QI des membres.",
        "Woolley et ses collègues font passer plusieurs épreuves à des groupes de deux à cinq personnes. Le QI des membres explique peu la réussite du groupe. Les meilleurs groupes partagent bien la parole, et leurs membres perçoivent ce que ressentent les autres. Ce résultat a été retrouvé en 2021, et d'autres chercheurs le contestent.",
    ), (
        "Two teams have members with the same IQ. In the first, one person talks most of the time; in the second, everyone gets to speak.",
        [
            "Woolley's study gives the advantage to the second team.",
            "The IQ of the members tells these two teams apart poorly.",
            "The way of working together matters for the result.",
            "Perceiving what the others feel helps the team.",
        ],
        [
            "Woolley's study gives the advantage to the first team.",
            "The IQ of the members is enough to predict which will succeed.",
            "The way of working together changes nothing in the result.",
            "A team is worth exactly what its best member is worth.",
            "A single speaker makes the group more intelligent.",
            "This result is accepted without debate by researchers.",
        ],
        "A team has its own intelligence: shared speaking time and attention to others matter more than the IQ of its members.",
        "Woolley and her colleagues give several tests to groups of two to five people. The IQ of the members explains little of the success of the group. The best groups share speaking time well, and their members perceive what the others feel. This result was found again in 2021, and other researchers dispute it.",
    )),
    ask("vote", 3, "history", "vote", (
        "Des internautes répondent chacun seul à un test de QI ; on garde la réponse la plus choisie.",
        [
            "À douze, le groupe dépasse presque tous les individus.",
            "Un groupe plus grand ne fait pas un sans-faute.",
            "Une question piège fait échouer le vote.",
            "Dans une reprise, le vote ne dépasse pas le meilleur.",
        ],
        [
            "Un groupe immense répond juste à chaque question.",
            "Le vote fait moins bien que chacun des membres du groupe.",
            "Chacun voit les réponses des autres avant de voter.",
            "Le groupe garde la réponse de son meilleur membre.",
            "À douze, le groupe atteint juste la moyenne des individus.",
            "Un groupe plus grand corrige une question piège.",
            "Le vote exige que l'on se concerte.",
        ],
        "Le vote d'un groupe dépasse presque tous les individus, sans atteindre le sans-faute.",
        "Chacun répond seul et l'on garde la réponse la plus choisie : les erreurs se dispersent, la bonne réponse ressort. À douze, le groupe dépasse presque tous les individus. Mais si une question piège la plupart des gens, la réponse la plus choisie est fausse, et agrandir le groupe n'y change rien.",
    ), (
        "Internet users each answer an IQ test alone; the most chosen answer is kept.",
        [
            "At twelve, the group beats almost every individual.",
            "A larger group does not get a perfect score.",
            "A trick question makes the vote fail.",
            "In a replication, the vote does not beat the best.",
        ],
        [
            "A huge group answers each question correctly.",
            "The vote does worse than each of the members of the group.",
            "Each person sees the other answers before voting.",
            "The group keeps the answer of its best member.",
            "At twelve, the group just reaches the average individual.",
            "A much larger group corrects a trick question.",
            "The vote requires members to confer.",
        ],
        "The vote of a group beats almost every individual, without reaching a perfect score.",
        "Each person answers alone and the most chosen answer is kept: errors scatter, the right answer stands out. With twelve people, the group beats almost every individual. But if a question traps most people, the most chosen answer is wrong, and enlarging the group changes nothing.",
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
    ask("especes", 3, "practice", "cylinder", (
        "Un article annonce : « le corbeau a un QI plus élevé que le chien ».",
        [
            "Il n'existe pas de QI animal.",
            "Chez l'animal on mesure une capacité à la fois.",
            "Le QI situe une personne parmi les autres humains.",
            "Le test du cylindre compare les espèces sur un point précis.",
        ],
        [
            "Le QI se calcule pareil pour chaque espèce.",
            "Le test du cylindre mesure l'intelligence entière d'un animal.",
            "Le QI compte les bonnes réponses du corbeau.",
            "La taille du cerveau classe ces deux espèces.",
            "Un corbeau peut passer le WAIS.",
            "Les chercheurs classent déjà les espèces sur une échelle unique.",
        ],
        "On ne compare pas deux espèces avec un QI : chez l'animal, on mesure une capacité à la fois.",
        "Le QI situe une personne par rapport à la population humaine : il n'a pas de sens pour un corbeau ou un chien. Chez l'animal, on compare une capacité à la fois, par exemple faire le tour d'un cylindre transparent pour atteindre la nourriture. Ce test a comparé 36 espèces sur ce point précis, et non leur intelligence entière.",
    ), (
        "An article claims: “the crow has a higher IQ than the dog”.",
        [
            "There is no such thing as an animal IQ.",
            "In animals we measure one ability at a time.",
            "IQ places a person among other humans.",
            "The cylinder test compares species on one precise point.",
        ],
        [
            "IQ is computed the same way for each species.",
            "The cylinder test measures the whole intelligence of an animal.",
            "IQ counts the right answers of the crow.",
            "Brain size is enough to rank these species.",
            "A crow can take the WAIS like us.",
            "Researchers already rank the species on one single shared scale.",
        ],
        "Two species are not compared with an IQ: in animals, one ability is measured at a time.",
        "IQ places a person relative to the human population: it has no meaning for a crow or a dog. In animals, one ability is compared at a time, for example going round a transparent cylinder to reach the food. This test compared 36 species on this precise point, and not their whole intelligence.",
    )),
]
