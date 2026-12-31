"""Quiz du complément de la leçon 0, « L'intelligence des animaux et des groupes ».

Niveau 1 : reconnaître une expérience (l'outil du chimpanzé, le bœuf de Galton, l'essaim d'abeilles).
Niveau 2 : appliquer ce qu'elle montre à un autre animal ou à un autre groupe.
Niveau 3 : juger une comparaison entre deux espèces ou deux équipes, ou ce qu'un vote peut donner.
"""

from quiz.model import question, statements

LESSON = "animals-groups"

FR = ["Laquelle de ces affirmations est vraie ?", "Une seule de ces affirmations est juste. Laquelle ?"]
FR_REV = "Laquelle de ces affirmations est fausse ?"
EN = ["Which of these statements is true?", "Only one of these statements is right. Which one?"]
EN_REV = "Which of these statements is false?"


def texts(prompts, reverse, context, truths, falsehoods, card, explanation):
    return statements(context=context, prompts=prompts, reverse=reverse, truths=truths, falsehoods=falsehoods, card=card, explanation=explanation)


def ask(id, level, source, figure, fr, en):
    return question(id=f"animals-groups-{id}", level=level, source=source, figure=figure, fr=texts(FR, FR_REV, *fr), en=texts(EN, EN_REV, *en))


QUESTIONS = [
    ask("outil", 1, "history", "animals", (
        "En 1960, en Tanzanie, Jane Goodall observe un chimpanzé près d'une termitière.",
        [
            "Le chimpanzé effeuille une tige.",
            "Il attrape des termites avec cette tige.",
            "On croyait alors les outils réservés à l'humain.",
            "Le chimpanzé fabrique son outil.",
        ],
        [
            "Le chimpanzé casse des noix avec une pierre.",
            "Il attrape des fourmis avec ses doigts, sans outil.",
            "On savait déjà que les singes fabriquaient des outils.",
            "Le chimpanzé imite un geste montré par Goodall.",
            "La scène se passe dans un laboratoire.",
            "Goodall observe un gorille.",
            "L'outil est un bâton trouvé tel quel.",
        ],
        "Un chimpanzé fabrique un outil : on croyait cela réservé à l'humain.",
        "En 1960, en Tanzanie, Jane Goodall voit un chimpanzé effeuiller une tige, puis s'en servir pour attraper des termites. Il ne ramasse pas un objet tel quel : il le prépare. On croyait jusque-là que seul l'humain fabriquait des outils.",
    ), (
        "In 1960, in Tanzania, Jane Goodall watches a chimpanzee near a termite mound.",
        [
            "The chimpanzee strips a stem of its leaves.",
            "It catches termites with this stem.",
            "Tools were then thought to be reserved for humans.",
            "The chimpanzee makes its own tool.",
        ],
        [
            "The chimpanzee cracks nuts with a stone.",
            "It catches ants with its fingers, without a tool.",
            "Apes were already known to be making tools.",
            "The chimpanzee copies a gesture shown by Goodall.",
            "The scene takes place in a laboratory.",
            "Goodall is watching a gorilla.",
            "The tool is a stick used just as found.",
        ],
        "A chimpanzee makes a tool: this was thought to be reserved for humans.",
        "In 1960, in Tanzania, Jane Goodall sees a chimpanzee strip a stem of its leaves, then use it to catch termites. It does not pick up an object as it is: it prepares it. Until then, only humans were thought to make tools.",
    )),
    ask("animaux", 2, "history", "animals", (
        "Des chercheurs comparent des espèces très éloignées : des vertébrés et un mollusque, le poulpe.",
        [
            "Le poulpe apprend à ouvrir un bocal.",
            "L'intelligence a évolué plusieurs fois chez les vertébrés.",
            "La lignée du poulpe s'est séparée de la nôtre il y a très longtemps.",
            "Le nombre de neurones du cortex compte plus que la taille du cerveau.",
        ],
        [
            "Le poulpe ne peut rien apprendre de nouveau.",
            "Seuls les vertébrés apprennent un geste nouveau.",
            "Le poulpe est un proche parent des grands singes.",
            "Un gros cerveau suffit à rendre une espèce intelligente.",
            "L'intelligence est apparue une seule fois, chez les primates.",
            "La taille du cerveau compte plus que le nombre de neurones du cortex.",
            "Les espèces intelligentes descendent d'un seul ancêtre déjà intelligent.",
        ],
        "L'intelligence a évolué plusieurs fois, séparément ; le nombre de neurones compte plus que la taille du cerveau.",
        "Roth et Dicke montrent que l'intelligence a évolué plusieurs fois chez les vertébrés, séparément, et que le nombre de neurones du cortex l'explique mieux que la taille du cerveau. Le poulpe, un mollusque dont la lignée s'est séparée de la nôtre il y a environ 600 millions d'années, apprend à ouvrir un bocal.",
    ), (
        "Researchers compare very distant species: vertebrates and a mollusc, the octopus.",
        [
            "The octopus learns to open a jar.",
            "Intelligence evolved several times among vertebrates.",
            "The lineage of the octopus split from ours a very long time ago.",
            "The number of neurons in the cortex matters more than brain size.",
        ],
        [
            "The octopus cannot learn anything new.",
            "Only vertebrates learn a new gesture.",
            "The octopus is a close relative of the great apes.",
            "A large brain is enough to make a species intelligent.",
            "Intelligence appeared one single time, among the primates.",
            "Brain size matters more than the number of neurons in the cortex.",
            "Intelligent species descend from one ancestor that was already intelligent.",
        ],
        "Intelligence evolved several times, separately; the number of neurons matters more than brain size.",
        "Roth and Dicke show that intelligence evolved several times among vertebrates, separately, and that the number of neurons in the cortex explains it better than brain size. The octopus, a mollusc whose lineage split from ours about 600 million years ago, learns to open a jar.",
    )),
    ask("especes", 3, "history", "cylinder", (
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
        "Le QI situe une personne par rapport à la population humaine : il n'a pas de sens pour un corbeau ou un chien. Chez l'animal, on compare une capacité à la fois, par exemple faire le tour d'un cylindre transparent pour atteindre la nourriture. Une étude a comparé ainsi 32 espèces sur ce point précis, et non leur intelligence entière.",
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
        "IQ places a person relative to the human population: it has no meaning for a crow or a dog. In animals, one ability is compared at a time, for example going round a transparent cylinder to reach the food. A study compared 32 species in this way on this precise point, and not their whole intelligence.",
    )),
    ask("boeuf", 1, "history", "group", (
        "En 1907, à une foire, près de 800 personnes estiment le poids de viande d'un bœuf.",
        [
            "Chaque visiteur répond seul.",
            "La médiane tombe tout près du poids réel.",
            "Francis Galton retient la médiane des réponses.",
            "La médiane laisse autant de réponses de chaque côté.",
        ],
        [
            "Le poids réel reste inconnu.",
            "Les erreurs vont dans le même sens.",
            "La médiane tombe à moitié du poids réel.",
            "Francis Galton retient la réponse la plus haute.",
            "Les visiteurs se concertent avant de répondre.",
            "La médiane est la réponse que l'on donne le plus souvent.",
            "Galton écarte les réponses de ceux qui ne sont pas bouchers.",
        ],
        "La médiane de près de 800 estimations tombe à moins de 1 % du poids réel.",
        "Galton range les réponses et retient la médiane, qui en laisse autant au-dessus qu'en dessous : 1 207 livres, pour un poids réel de 1 198. Chacun répondait seul : les erreurs, dans les deux sens, se compensent.",
    ), (
        "In 1907, at a fair, nearly 800 people estimate the dressed weight of an ox.",
        [
            "Each visitor answers alone.",
            "The median lands close to the real weight.",
            "Francis Galton takes the median of the answers.",
            "The median leaves as many answers above it as below it.",
        ],
        [
            "The real weight stays unknown.",
            "The errors go in the same direction.",
            "The median lands at half the real weight.",
            "Francis Galton takes the highest answer.",
            "The visitors confer before giving an answer.",
            "The median is the answer that people give the most often.",
            "Galton sets aside the answers of those who are not butchers.",
        ],
        "The median of nearly 800 estimates lands within 1% of the real weight.",
        "Galton sorts the answers and takes the median, which leaves as many above as below: 1,207 pounds, for a real weight of 1,198. Each person answered alone: the errors, going both ways, cancel out.",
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
    ask("abeilles", 1, "history", "swarm", (
        "Un essaim d'environ dix mille abeilles doit choisir un nouveau nid.",
        [
            "Des éclaireuses visitent des sites.",
            "Une éclaireuse danse plus pour un bon site.",
            "Le choix du nid passe par les danses des éclaireuses.",
            "Une quinzaine d'éclaireuses au même site lancent les préparatifs.",
        ],
        [
            "La reine choisit seule le nid.",
            "Les éclaireuses ne dansent pas.",
            "L'essaim part sans attendre les éclaireuses.",
            "L'essaim s'installe dans le premier site visité.",
            "Chaque abeille de l'essaim visite chacun des sites.",
            "Une seule éclaireuse suffit à lancer les préparatifs.",
            "Une éclaireuse danse autant pour un mauvais site que pour un très bon site.",
            "L'essaim attend que la moitié de ses abeilles aient vu le site pour partir.",
        ],
        "Des éclaireuses dansent pour les bons sites ; une quinzaine réunies au même endroit lancent le départ.",
        "Des éclaireuses visitent plusieurs sites et dansent d'autant plus que le site est bon. Quand une quinzaine d'entre elles se retrouvent au même site, l'essaim se prépare à partir. Le choix vient de leurs danses, et non d'une seule abeille.",
    ), (
        "A swarm of about ten thousand bees has to choose a new nest.",
        [
            "Some scouts visit several sites.",
            "A scout dances more for a good site.",
            "The choice of the nest goes through the scouts' dances.",
            "About fifteen scouts at the same site start the preparations.",
        ],
        [
            "The queen picks the nest alone.",
            "The scouts do not dance for a site.",
            "The swarm leaves without waiting for the scouts.",
            "The swarm settles in the first site visited.",
            "Each bee of the swarm visits each of the sites.",
            "A single scout is enough to start the preparations.",
            "A scout dances as much for a bad site as for a very good site.",
            "The swarm waits until half of its bees have seen the site to leave.",
        ],
        "Scouts dance for the good sites; about fifteen gathered at the same place start the departure.",
        "Scouts visit several sites and dance all the more when the site is good. When about fifteen of them meet at the same site, the swarm gets ready to leave. The choice comes from their dances, and not from a single bee.",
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
    ask("influence", 2, "history", "influence", (
        "Des étudiants estiment la longueur d'une frontière. Ils peuvent corriger leur réponse après avoir vu celles des autres.",
        [
            "Les réponses finales se resserrent.",
            "La diversité des réponses diminue.",
            "Voir les autres ne rend pas le groupe plus juste.",
            "Elles ne se rapprochent pas vraiment de la vraie valeur.",
        ],
        [
            "Personne ne change sa réponse.",
            "La diversité des réponses augmente.",
            "Les réponses s'écartent les unes des autres.",
            "Voir les autres rend le groupe plus juste.",
            "Le groupe finit par donner la vraie valeur.",
            "Les erreurs se compensent mieux quand chacun voit les autres.",
            "Les réponses finales tombent bien plus près de la vraie valeur.",
        ],
        "Voir les réponses des autres les rapproche entre elles, pas de la vraie valeur.",
        "Jan Lorenz et ses collègues laissent 144 étudiants corriger leur estimation après avoir vu celles des autres. Les réponses se resserrent, sans vraiment se rapprocher de la vraie valeur. Les erreurs ne se compensent que si chacun répond seul, comme à la foire de Galton.",
    ), (
        "Students estimate the length of a border. They can correct their answer after seeing those of the others.",
        [
            "The answers move closer together.",
            "The diversity of the answers goes down.",
            "Seeing the others does not make the group more accurate.",
            "The answers do not really get closer to the true value.",
        ],
        [
            "Nobody changes their answer.",
            "The diversity of the answers goes up.",
            "The answers move away from one another.",
            "Seeing the others makes the group more accurate.",
            "The group ends up giving the true value.",
            "Errors cancel out better when people see the other answers.",
            "The final answers land much closer to the true value than before.",
        ],
        "Seeing the answers of the others brings them closer to one another, not to the true value.",
        "Jan Lorenz and his colleagues let 144 students correct their estimate after seeing those of the others. The answers tighten, without really getting closer to the true value. Errors only cancel out if each person answers alone, as at Galton's fair.",
    )),
    ask("vote", 3, "history", "vote", (
        "Des internautes répondent chacun seul à un test de QI ; on garde la réponse la plus choisie.",
        [
            "À douze, le groupe dépasse presque tous les individus.",
            "Un groupe plus grand ne fait pas un sans-faute.",
            "Le test employé ne contient pas de mots.",
            "Dans une étude plus récente, le vote ne dépasse pas le meilleur.",
        ],
        [
            "Un groupe immense répond juste à chaque question.",
            "Le vote fait moins bien que chacun des membres du groupe.",
            "Chacun voit les réponses des autres avant de voter.",
            "Le groupe garde la réponse de son meilleur membre.",
            "À douze, le groupe atteint juste la moyenne des individus.",
            "Le test employé demande un large vocabulaire.",
            "Le vote exige que l'on se concerte.",
        ],
        "Le vote d'un groupe dépasse presque tous les individus, sans atteindre le sans-faute.",
        "Le test est sans mots : les matrices de Raven. Chacun répond seul et l'on garde la réponse la plus choisie. À douze, le groupe obtient un QI de 145 : une personne sur mille fait mieux. Mais un groupe plus grand ne fait pas un sans-faute, et une reprise de 2019 trouve moins : jamais plus que le meilleur du groupe.",
    ), (
        "Internet users each answer an IQ test alone; the most chosen answer is kept.",
        [
            "At twelve, the group beats almost every individual.",
            "A larger group does not get a perfect score.",
            "The test used contains no words.",
            "In a more recent study, the vote does not beat the best.",
        ],
        [
            "A huge group answers each question correctly.",
            "The vote does worse than each of the members of the group.",
            "Each person sees the other answers before voting.",
            "The group keeps the answer of its best member.",
            "At twelve, the group just reaches the average individual.",
            "The test used requires a wide vocabulary.",
            "The vote requires members to confer.",
        ],
        "The vote of a group beats almost every individual, without reaching a perfect score.",
        "The test has no words: Raven's matrices. Each person answers alone and the most chosen answer is kept. With twelve people, the group gets an IQ of 145: one person in a thousand does better. But a larger group does not get a perfect score, and a 2019 replication finds less: never more than the best of the group.",
    )),
]
