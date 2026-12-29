"""Quiz de la leçon 0, « Définir l'intelligence ».

Niveau 1 : reconnaître les deux visions.
Niveau 2 : appliquer chaque vision à un programme.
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
    ask("definition", 1, "concept", "visions", (
        "On cherche une définition de l'intelligence qui serve en IA.",
        [
            "Les chercheurs utilisent plusieurs définitions.",
            "Deux visions reviennent souvent en IA.",
            "Une vision juge la tâche, l'autre l'adaptation.",
            "Le verdict dépend de la vision que l'on choisit.",
        ],
        [
            "Les chercheurs se sont accordés sur une définition.",
            "Une machine rapide est intelligente.",
            "La définition dépend du langage de programmation.",
            "Chaque programme est intelligent par définition.",
            "Les deux visions donnent le même verdict partout.",
            "Le mot a été inventé pour parler des machines.",
        ],
        "Aucune définition de l'intelligence n'est admise par tous. En IA, deux visions reviennent : la tâche réussie, ou l'adaptation.",
        "Il existe des dizaines de définitions de l'intelligence, et aucune n'est admise par tous. En IA, deux visions reviennent souvent : juger la tâche réussie, ou juger l'adaptation à une tâche nouvelle. Dire « ce programme est intelligent » demande donc de préciser selon laquelle.",
    ), (
        "We are looking for a definition of intelligence that is useful in AI.",
        [
            "Researchers use several definitions.",
            "Two visions often come back in AI.",
            "One vision judges the task, the other adaptation.",
            "The verdict depends on the vision we choose.",
        ],
        [
            "Researchers have agreed on a single definition.",
            "A fast machine is intelligent.",
            "The definition depends on the programming language.",
            "Each program is intelligent by definition.",
            "The two visions give the same verdict everywhere.",
            "The word was invented to speak of machines.",
        ],
        "No definition of intelligence is accepted by everyone. In AI, two visions come back: the task that is done, or adaptation.",
        "There are dozens of definitions of intelligence, and none is accepted by everyone. In AI, two visions often come back: judging the task that is done, or judging the adaptation to a new task. Saying “this program is intelligent” therefore requires saying according to which one.",
    )),
    ask("tache", 1, "concept", "task", (
        "La première vision juge un programme sur la tâche qu'il réussit.",
        [
            "Elle regarde le résultat obtenu.",
            "Elle ne tient pas compte de la méthode suivie.",
            "Elle accepte un programme qui ne sait faire qu'une chose.",
            "Elle prend le travail d'un humain comme repère.",
        ],
        [
            "Elle compte les exemples nécessaires au programme.",
            "Elle demande que le programme apprenne sans aide.",
            "Elle refuse les règles écrites par un humain.",
            "Elle demande de réussir plusieurs tâches différentes.",
            "Elle juge la clarté du code.",
            "Elle mesure la vitesse de calcul.",
        ],
        "Première vision : une tâche qui demanderait de l'intelligence à un humain est réussie. Seul le résultat compte.",
        "Selon la première vision, une machine fait preuve d'intelligence quand elle réussit une tâche qui en demanderait à un humain. On regarde le résultat, sans juger la façon d'y arriver : des règles écrites à la main conviennent, et une seule tâche suffit.",
    ), (
        "The first vision judges a program by the task it succeeds at.",
        [
            "It looks at the result obtained.",
            "It does not take the method into account.",
            "It accepts a program that can do a single thing.",
            "It takes the work of a human as its reference.",
        ],
        [
            "It counts the examples needed by the program.",
            "It asks the program to learn without any help.",
            "It rejects rules that were written by a human.",
            "It asks for success at several different tasks.",
            "It judges how clear the code is.",
            "It measures the computing speed.",
        ],
        "First vision: a task that would require intelligence from a human is done. Only the result counts.",
        "According to the first vision, a machine shows intelligence when it succeeds at a task that would require some from a human. We look at the result, without judging the way to get there: rules written by hand are fine, and a single task is enough.",
    )),
    ask("adaptation", 1, "concept", "adapt", (
        "La seconde vision juge un programme sur son adaptation.",
        [
            "Elle propose au programme une tâche nouvelle.",
            "Elle regarde combien d'exemples ont été nécessaires.",
            "Elle tient compte de ce que le programme savait déjà.",
            "Elle préfère un programme qui apprend avec peu d'exemples.",
        ],
        [
            "Elle propose une tâche que le programme connaît par cœur.",
            "Elle préfère un programme qui a vu le plus d'exemples.",
            "Elle ignore ce que le programme savait au départ.",
            "Elle regarde combien de règles un humain a écrites.",
            "Elle s'arrête au score obtenu sur une tâche connue.",
            "Elle demande au programme de battre un humain.",
        ],
        "Seconde vision : apprendre vite une tâche nouvelle, avec peu d'exemples, compte tenu de ce que l'on savait déjà.",
        "Selon la seconde vision, l'intelligence se voit devant une tâche nouvelle. Un bon score ne suffit pas : on compte les exemples qu'il a fallu, et on tient compte de ce que le système savait déjà. À résultat égal, celui qui a eu besoin de moins s'adapte mieux.",
    ), (
        "The second vision judges a program by its adaptation.",
        [
            "It gives the program a new task.",
            "It looks at how many examples were needed.",
            "It takes into account what the program already knew.",
            "It prefers a program that learns with few examples.",
        ],
        [
            "It gives a task that the program knows by heart.",
            "It prefers a program that has seen the most examples.",
            "It leaves aside everything that the program knew before.",
            "It looks at how many rules a human has written.",
            "It stops at the score on a known task.",
            "It asks for a win against a human.",
        ],
        "Second vision: quickly learning a new task, with few examples, given what was already known.",
        "According to the second vision, intelligence shows when facing a new task. A good score is not enough: we count the examples it took, and take into account what the system already knew. For the same result, the one that needed less adapts better.",
    )),
    ask("echecs", 2, "concept", "verdicts", (
        "Un programme bat les meilleurs joueurs d'échecs. Il ne sait rien faire d'autre, et ne peut rien apprendre.",
        [
            "La première vision accepte ce programme.",
            "La seconde vision refuse ce programme.",
            "Les deux visions sont en désaccord sur lui.",
            "Il a une compétence, mais aucune adaptation.",
        ],
        [
            "La première vision refuse ce programme.",
            "La seconde vision accepte ce programme.",
            "Les deux visions sont d'accord sur lui.",
            "Sa victoire prouve qu'il apprendrait vite les dames.",
            "Il s'adapte, puisque chaque partie est différente.",
            "Il lui manque une compétence pour la première vision.",
        ],
        "Réussir une tâche difficile ne dit pas si l'on saurait en apprendre une autre.",
        "Le programme réussit une tâche qui demanderait de l'intelligence à un humain : la première vision l'accepte. Devant un autre jeu, il ne saurait rien faire et ne pourrait pas apprendre : la seconde vision le refuse. Une victoire montre une compétence, pas une adaptation.",
    ), (
        "A program beats the best chess players. It can do nothing else, and cannot learn anything.",
        [
            "The first vision accepts this program.",
            "The second vision rejects this program.",
            "The two visions disagree about it.",
            "It has a skill, but no adaptation.",
        ],
        [
            "The first vision rejects this program.",
            "The second vision accepts this program.",
            "The two visions agree about it.",
            "Its victory proves it would learn checkers fast.",
            "It adapts, since each game is different.",
            "It lacks a skill for the first vision.",
        ],
        "Succeeding at a hard task does not say whether one could learn another.",
        "The program succeeds at a task that would require intelligence from a human: the first vision accepts it. Facing another game, it could do nothing and could not learn: the second vision rejects it. A victory shows a skill, not adaptation.",
    )),
    ask("regles", 2, "practice", "adapt", (
        "Le programme à règles reconnaît Ball et Crate. On lui donne maintenant des images de Croix et de Cadre.",
        [
            "Il peut répondre Ball devant une croix.",
            "Lui montrer dix croix ne change pas ses réponses.",
            "Un humain devrait lui écrire de nouvelles règles.",
            "Il reste capable de reconnaître Ball et Crate.",
        ],
        [
            "Il répond Croix après avoir vu un exemple.",
            "Lui montrer dix croix finit par changer ses règles.",
            "Il écrit lui-même la règle qui lui manquait pour répondre.",
            "Il oublie Ball et Crate aussitôt.",
            "Il remarque tout seul que la tâche demandée a changé.",
            "Il compare chaque croix à une image de Ball.",
        ],
        "Un programme aux règles fixes ne change pas quand on lui montre des exemples.",
        "Les règles de ce programme ne parlent que de Ball et Crate. Devant une croix, il les applique telles quelles : le centre est clair et le coin sombre, donc il répond Ball. Aucun exemple ne modifie ses règles ; pour la tâche nouvelle, un humain devrait en écrire d'autres.",
    ), (
        "The program with rules recognizes Ball and Crate. We now give it images of Cross and Frame.",
        [
            "It can answer Ball when it gets a cross.",
            "Showing it ten crosses does not change its answers.",
            "A human would have to write new rules for it.",
            "It can still recognize Ball and Crate.",
        ],
        [
            "It answers Cross after seeing one example.",
            "Showing it ten crosses ends up changing its rules.",
            "It writes by itself the rule that was missing to answer.",
            "It forgets Ball and Crate when it sees the crosses.",
            "It notices that the task changed.",
            "It refuses to answer for a cross.",
        ],
        "A program with fixed rules does not change when it is shown examples.",
        "The rules of this program only speak of Ball and Crate. Facing a cross, it applies them as they are: the center is light and the corner dark, so it answers Ball. No example changes its rules; for the new task, a human would have to write others.",
    )),
    ask("exemples", 2, "practice", "adapt", (
        "Le programme à exemples garde une image de Croix et une de Cadre. Une nouvelle image diffère de Croix par 12 pixels, et de Cadre par 28.",
        [
            "Il donne le nom Croix à cette image.",
            "Croix est l'exemple le plus proche.",
            "Il répond sans que l'image soit identique à un exemple.",
            "Avec 12 pixels des deux côtés, il hésiterait.",
        ],
        [
            "Il donne le nom Cadre à cette image.",
            "Cadre est l'exemple le plus proche.",
            "Il attend une image identique à un exemple pour répondre.",
            "Avec 12 pixels des deux côtés, il répondrait Croix.",
            "Il donne le nom Ball à cette image.",
            "Il additionne les 12 et les 28 pixels avant de choisir un nom.",
        ],
        "Le programme à exemples donne le nom de l'exemple qui a le moins de pixels différents.",
        "Ce programme compte les pixels qui diffèrent de chaque exemple, puis prend le nom du plus proche. Ici, 12 est plus petit que 28 : il répond Croix, même si l'image n'est identique à aucun exemple. À égalité entre deux noms, rien ne les départage et il hésite.",
    ), (
        "The program with examples keeps one image of Cross and one of Frame. A new image differs from Cross by 12 pixels, and from Frame by 28.",
        [
            "It gives the name Cross to this image.",
            "Cross is the closest example.",
            "It answers although the image matches no example.",
            "With 12 pixels on both sides, it would hesitate.",
        ],
        [
            "It gives the name Frame to this image.",
            "Frame is the closest example.",
            "It waits for an image that matches an example.",
            "With 12 pixels on both sides, it would answer Cross.",
            "It gives the name Ball to this image.",
            "It adds up the 12 and the 28 pixels before it picks a name.",
        ],
        "The program with examples gives the name of the example with the fewest different pixels.",
        "This program counts the pixels that differ from each example, then takes the name of the closest one. Here, 12 is smaller than 28: it answers Cross, even though the image is identical to no example. When two names are tied, nothing separates them and it hesitates.",
    )),
    ask("comparer", 3, "concept", "adapt", (
        "Deux programmes partent sans rien savoir et apprennent la même tâche nouvelle. Au même score, le premier a eu besoin de 10 exemples, le second de 10 000.",
        [
            "Selon la seconde vision, le premier s'adapte mieux.",
            "Selon la première vision, ils se valent sur cette tâche.",
            "Le score seul ne permet pas de les départager.",
            "Leur écart se voit dans le nombre d'exemples.",
        ],
        [
            "Selon la seconde vision, le second s'adapte mieux.",
            "Selon la seconde vision, ils se valent sur cette tâche.",
            "Le score seul montre que le premier est meilleur.",
            "Avoir vu plus d'exemples prouve plus d'intelligence.",
            "Selon la première vision, le second a échoué.",
            "Leur écart vient de la difficulté de la tâche.",
        ],
        "À score égal et savoir de départ égal, celui qui a eu besoin de moins d'exemples s'adapte mieux.",
        "Les deux programmes réussissent aussi bien : la première vision, qui regarde le résultat, ne les départage pas. La seconde compte les exemples nécessaires. Comme ils partent tous les deux sans rien savoir, celui qui a eu besoin de 10 exemples s'est mieux adapté que l'autre.",
    ), (
        "Two programs start without knowing anything and learn the same new task. For the same score, the first needed 10 examples, the second 10,000.",
        [
            "By the second vision, the first one adapts better.",
            "By the first vision, they are equal on this task.",
            "The score alone cannot separate them.",
            "The gap shows in the number of examples.",
        ],
        [
            "By the second vision, the second one adapts better.",
            "By the second vision, they are equal on this task.",
            "The score alone shows that the first one is better.",
            "Having seen more examples proves more intelligence.",
            "By the first vision, the second failed.",
            "The gap comes from the task.",
        ],
        "With the same score and the same starting knowledge, the one that needed fewer examples adapts better.",
        "Both programs succeed equally well: the first vision, which looks at the result, does not separate them. The second counts the examples needed. As they both start without knowing anything, the one that needed 10 examples adapted better than the other.",
    )),
    ask("annonce", 3, "concept", "visions", (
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
            "La première vision refuse les examens.",
            "Un bon score suffit aux deux visions.",
        ],
        "Devant un score annoncé, demande ce que le programme avait déjà vu.",
        "Un examen réussi montre une compétence : c'est la première vision. Pour la seconde, il manque deux informations : le programme avait-il déjà vu ces questions, et combien d'exemples lui a-t-il fallu ? Une épreuve inédite renseignerait mieux sur son adaptation.",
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
            "The first vision rejects any written exam.",
            "A good score is enough for both visions.",
        ],
        "When a score is announced, ask what the program had already seen.",
        "Passing an exam shows a skill: this is the first vision. For the second, two pieces of information are missing: had the program already seen these questions, and how many examples did it take? A brand-new test would say more about its adaptation.",
    )),
    ask("histoire", 3, "history", "visions", (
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
]
