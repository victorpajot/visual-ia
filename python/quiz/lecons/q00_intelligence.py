"""Quiz de la leçon 0, « Qu'est-ce que l'intelligence ? ».

Niveau 1 : reconnaître la définition de travail, ses capacités, les mesures et leurs mots.
Niveau 2 : appliquer ces notions à une personne, un test, un mot.
Niveau 3 : juger un cas : un exemple d'Aristote, une conclusion tirée d'un QI.

Les questions sur l'animal et le groupe sont dans q00b_animals_groups.py, avec le complément de la leçon.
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
        "Le mot « intelligence » vient du latin « intellegere ».",
        [
            "Ce verbe latin veut dire comprendre.",
            "On y retrouve « legere », qui veut dire choisir.",
            "Le mot contient l'idée de discerner entre plusieurs choses.",
            "Chez Cicéron, l'« intellegentia » est une partie de la prudence.",
        ],
        [
            "Ce verbe latin veut dire calculer.",
            "Ce verbe latin veut dire se souvenir.",
            "On y retrouve « legere », qui veut dire retenir.",
            "Le mot latin d'origine désignait la vitesse de calcul.",
            "Le mot contient l'idée de retenir beaucoup de choses par cœur.",
            "Chez Cicéron, l'« intellegentia » désigne déjà une capacité générale.",
            "Chez Cicéron, l'« intellegentia » se mesure par une série d'épreuves.",
        ],
        "« Intelligence » vient du latin « intellegere », comprendre : « inter » (entre) et « legere » (choisir).",
        "Le mot vient du latin « intellegere », comprendre, où l'on retrouve « inter » (entre) et « legere » (choisir) : comprendre, c'est d'abord discerner. Chez Cicéron, l'« intellegentia » est l'une des trois parties de la prudence, avec la mémoire et la prévoyance. Le mot ne désigne pas encore une capacité générale.",
    ), (
        "The word “intelligence” comes from the Latin “intellegere”.",
        [
            "This Latin verb means to understand.",
            "It contains “legere”, which means to choose.",
            "The word carries the idea of discerning between several things.",
            "In Cicero, “intellegentia” is one of the parts of prudence.",
        ],
        [
            "This Latin verb means to calculate.",
            "This Latin verb means to remember.",
            "It contains “legere”, which means to retain.",
            "The original Latin word named the speed of calculation.",
            "The word carries the idea of retaining many things by heart.",
            "In Cicero, “intellegentia” already names a general ability.",
            "In Cicero, “intellegentia” is measured by a series of tasks.",
        ],
        "“Intelligence” comes from the Latin “intellegere”, to understand: “inter” (between) and “legere” (to choose).",
        "The word comes from the Latin “intellegere”, to understand, which contains “inter” (between) and “legere” (to choose): to understand is first to discern. In Cicero, “intellegentia” is one of the three parts of prudence, with memory and foresight. The word does not yet name a general ability.",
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
        "Spearman, Cattell et Gardner ne comptent pas le même nombre d'intelligences.",
        [
            "Cattell sépare deux intelligences.",
            "Spearman trouve une capacité générale.",
            "Gardner en propose sept, séparées les unes des autres.",
            "Les tests confirment peu la séparation proposée par Gardner.",
        ],
        [
            "Cattell n'en voit qu'une seule.",
            "Gardner a inventé le premier test de QI.",
            "Spearman en compte sept, dont la musicale.",
            "Les trois auteurs arrivent au même compte.",
            "Gardner réunit tout dans une capacité générale unique.",
            "Cattell reprend telle quelle la capacité générale de Spearman.",
            "Les tests confirment nettement la séparation proposée par Gardner.",
        ],
        "Une capacité générale pour Spearman, deux pour Cattell, sept pour Gardner.",
        "Spearman remarque que les résultats varient ensemble et en déduit une capacité générale. Cattell sépare la fluide et la cristallisée. Gardner en propose sept, mais les tests confirment peu cette séparation : ces capacités varient souvent ensemble.",
    ), (
        "Spearman, Cattell and Gardner do not count the same number of intelligences.",
        [
            "Cattell separates two kinds of intelligence.",
            "Spearman finds one general ability.",
            "Gardner proposes seven, separate from one another.",
            "Tests give little support to the separation Gardner proposes.",
        ],
        [
            "Cattell sees one single kind.",
            "Gardner invented the first IQ test.",
            "Spearman counts seven, music among them.",
            "The three authors reach the same count.",
            "Gardner gathers everything into one general ability.",
            "Cattell takes over Spearman's general ability as it stands.",
            "Tests give clear support to the separation Gardner proposes.",
        ],
        "One general ability for Spearman, two for Cattell, seven for Gardner.",
        "Spearman notices that results vary together and deduces a general ability. Cattell separates the fluid one from the crystallized one. Gardner proposes seven, but tests give little support to this separation: these abilities often vary together.",
    )),
    ask("fluide", 1, "history", "fluid", (
        "Raymond Cattell distingue l'intelligence fluide et l'intelligence cristallisée.",
        [
            "La fluide sert devant un cas nouveau.",
            "La cristallisée s'appuie sur l'expérience.",
            "Connaître un logiciel par cœur est cristallisé.",
            "Savoir beaucoup ne suffit pas devant un cas nouveau.",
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
        "En 1869, Francis Galton traite l'aptitude d'un homme comme sa taille.",
        [
            "Il range les hommes par niveaux.",
            "Il croit l'aptitude héritée des parents.",
            "Il répartit les hommes autour d'une moyenne.",
            "Il place peu de gens aux deux extrémités de l'échelle.",
        ],
        [
            "Il refuse de classer les hommes.",
            "Il invente le premier test de QI.",
            "Il croit l'aptitude égale chez tous.",
            "Il décrit cinq dispositions séparées.",
            "Il mesure l'aptitude en divisant un âge par un autre.",
            "Il place la plupart des gens aux deux extrémités de l'échelle.",
            "Il pense que l'aptitude d'un homme ne doit rien à ses parents.",
        ],
        "Galton, 1869 : l'aptitude répartie comme la taille, autour d'une moyenne, et les hommes rangés par niveaux.",
        "Dans « Hereditary Genius », Galton traite l'aptitude comme la taille : héritée des parents, selon lui, et répartie autour d'une moyenne, avec peu de gens aux deux extrémités. Il range ainsi les hommes par niveaux, sur une seule échelle. Avant lui, Aristote décrivait plusieurs dispositions et Descartes disait la raison égale chez tous.",
    ), (
        "In 1869, Francis Galton treats a man's ability like his height.",
        [
            "He ranks men by their level.",
            "He spreads men around an average.",
            "He believes ability is inherited from the parents.",
            "He places few people at the two ends of the scale.",
        ],
        [
            "He refuses to rank men by level.",
            "He invents the first IQ test.",
            "He believes ability is the same in each man.",
            "He describes five separate dispositions.",
            "He measures ability by dividing one age by another.",
            "He places most people at the two ends of the scale.",
            "He thinks the ability of a man owes nothing to his parents.",
        ],
        "Galton, 1869: ability spread like height, around an average, and men ranked by levels.",
        "In “Hereditary Genius”, Galton treats ability like height: inherited from the parents, in his view, and spread around an average, with few people at both ends. He thus ranks men by levels, on a single scale. Before him, Aristotle described several dispositions and Descartes called reason equal in everyone.",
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
    ask("dispositions", 3, "history", "five", (
        "Selon Aristote, Thalès sait des choses admirables et difficiles, mais ignore son propre intérêt.",
        [
            "Il lui manque la sagesse pratique.",
            "Aristote lui reconnaît pourtant la sagesse.",
            "Savoir démontrer ne garantit pas de bien décider.",
            "Sagesse et sagesse pratique sont deux dispositions distinctes.",
        ],
        [
            "Aristote donne un QI à Thalès.",
            "Une seule qualité explique donc tout.",
            "Thalès n'a pas la moindre disposition.",
            "La sagesse pratique se mesure par un test.",
            "Qui sait démontrer sait aussi bien décider.",
            "Aristote place Thalès en bas d'une échelle unique.",
            "Pour Aristote, bien fabriquer et bien décider sont une même qualité.",
            "Aristote en conclut que Thalès ne mérite pas d'être appelé sage.",
        ],
        "Chez Aristote, on peut avoir une disposition sans une autre : il n'y a pas une intelligence unique.",
        "Aristote distingue cinq dispositions qui mènent au vrai. Thalès et Anaxagore sont son exemple de sagesse sans sagesse pratique : ils savent des choses admirables et difficiles, mais ignorent leur propre intérêt. Une personne ne se range donc pas sur une seule échelle.",
    ), (
        "According to Aristotle, Thales knows admirable and difficult things, but is ignorant of his own advantage.",
        [
            "Thales lacks practical wisdom.",
            "Aristotle still credits him with wisdom.",
            "Knowing how to demonstrate does not ensure deciding well.",
            "Wisdom and practical wisdom are two distinct dispositions.",
        ],
        [
            "Aristotle gives Thales an IQ.",
            "One quality therefore explains the whole.",
            "Thales has not the slightest disposition.",
            "Practical wisdom is measured by a test.",
            "Whoever can demonstrate can decide just as well.",
            "Aristotle puts Thales at the bottom of a single scale.",
            "For Aristotle, making well and deciding well are the same quality.",
            "Aristotle concludes that Thales does not deserve to be called wise.",
        ],
        "In Aristotle, one can have a disposition without another: there is no single intelligence.",
        "Aristotle distinguishes five dispositions that lead to truth. Thales and Anaxagoras are his example of wisdom without practical wisdom: they know admirable and difficult things, but are ignorant of their own advantage. So a person is not ranked on a single scale.",
    )),
    ask("mots", 2, "practice", "comprehend", (
        "Une lampe ne s'allume plus. Quatre personnes réagissent chacune à sa façon.",
        [
            "Trouver la panne relève de l'intelligence.",
            "Connaître tous les modèles d'ampoules relève de l'érudition.",
            "Essayer l'ampoule sur une autre lampe relève de la rationalité.",
            "Se demander s'il faut de la lumière à cet endroit relève de la sagesse.",
        ],
        [
            "Trouver la panne relève surtout de la sagesse.",
            "Connaître tous les modèles d'ampoules relève de la sagesse.",
            "Essayer l'ampoule sur une autre lampe relève de l'érudition.",
            "Connaître tous les modèles d'ampoules suffit à trouver la panne.",
            "Garder son premier avis sans rien essayer relève de la rationalité.",
            "Se demander s'il faut de la lumière à cet endroit relève de l'érudition.",
            "Se demander s'il faut de la lumière à cet endroit relève de la rationalité.",
        ],
        "Intelligence : atteindre le but. Érudition : ce que l'on sait déjà. Rationalité : se fier aux faits. Sagesse : choisir le bon but.",
        "Trouver la cause de la panne, c'est atteindre le but : l'intelligence. Connaître tous les modèles d'ampoules est de l'érudition : cela aide, sans garantir de trouver la cause. La rationalité consiste à se fier aux faits, par exemple en essayant l'ampoule sur une autre lampe. La sagesse porte sur le but lui-même : faut-il de la lumière à cet endroit ?",
    ), (
        "A lamp no longer lights up. Four people each react in their own way.",
        [
            "Finding the fault is a matter of intelligence.",
            "Knowing every model of bulb is a matter of erudition.",
            "Trying the bulb in another lamp is a matter of rationality.",
            "Asking whether light is needed in that place is a matter of wisdom.",
        ],
        [
            "Finding the fault is mostly a matter of wisdom.",
            "Knowing every model of bulb is a matter of wisdom.",
            "Trying the bulb in another lamp is a matter of erudition.",
            "Knowing every model of bulb is enough to find the fault.",
            "Keeping a first opinion without trying anything is a matter of rationality.",
            "Asking whether light is needed in that place is a matter of erudition.",
            "Asking whether light is needed in that place is a matter of rationality.",
        ],
        "Intelligence: reaching the goal. Erudition: what we already know. Rationality: trusting the facts. Wisdom: choosing the right goal.",
        "Finding the cause of the fault means reaching the goal: intelligence. Knowing every model of bulb is erudition: it helps, without ensuring that the cause is found. Rationality means trusting the facts, for example by trying the bulb in another lamp. Wisdom is about the goal itself: is light needed there?",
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
    ask("conclusion", 3, "practice", "iq", (
        "Un candidat a un QI de 130. Le recruteur en conclut que cette personne sera aussi la plus créative et la plus sage.",
        [
            "Le QI ne mesure pas la créativité.",
            "Ce score est bien au-dessus de la moyenne.",
            "Le recruteur va au-delà de ce que le test mesure.",
            "Le test laisse de côté la sagesse et le sens pratique.",
        ],
        [
            "Ce score est dans la moyenne.",
            "Le QI mesure aussi le sens pratique.",
            "La conclusion du recruteur est démontrée.",
            "Un QI élevé garantit une grande créativité.",
            "Le test note la sagesse sur la même échelle.",
            "La plupart des gens ont un score plus élevé.",
            "Ce score compte ses bonnes réponses au test.",
            "Le recruteur conclut exactement ce que le test a mesuré.",
            "Le QI résume chacune des qualités utiles dans un métier.",
        ],
        "Un QI élevé ne dit rien de la créativité, de la sagesse ni du sens pratique.",
        "Un QI de 130 situe cette personne bien au-dessus de la moyenne : environ 95 % des gens se trouvent entre 70 et 130. Mais le test porte sur le raisonnement, les connaissances, la mémoire et la vitesse. Il laisse de côté la créativité, la sagesse et le sens pratique : le recruteur conclut plus que ce que le test mesure.",
    ), (
        "A candidate has an IQ of 130. The recruiter concludes that this person will also be the most creative and the wisest.",
        [
            "IQ does not measure creativity.",
            "This score is well above the average.",
            "The recruiter goes beyond what the test measures.",
            "The test leaves aside both wisdom and practical sense.",
        ],
        [
            "This score is in the average.",
            "IQ also measures practical sense.",
            "The recruiter's conclusion is proven.",
            "A high IQ ensures great creativity.",
            "The test rates wisdom on the same scale.",
            "Most people have a higher score than this.",
            "This score counts the right answers on the test.",
            "The recruiter concludes exactly what the test has measured.",
            "IQ sums up each one of the qualities that are useful in a job.",
        ],
        "A high IQ says nothing about creativity, wisdom or practical sense.",
        "An IQ of 130 places this person well above the average: about 95% of people are between 70 and 130. But the test covers reasoning, knowledge, memory and speed. It leaves out creativity, wisdom and practical sense: the recruiter concludes more than what the test measures.",
    )),
]
