"""Quiz de la leçon 1, « L'intelligence des machines ».

Niveau 1 : reconnaître la définition employée, le mot AGI, ce qu'est un benchmark.
Niveau 2 : appliquer une façon de juger à un programme.
Niveau 3 : comparer deux programmes, ou juger un résultat annoncé.
"""

from quiz.model import question, statements

LESSON = "machines"

FR = ["Laquelle de ces affirmations est vraie ?", "Une seule de ces affirmations est juste. Laquelle ?"]
FR_REV = "Laquelle de ces affirmations est fausse ?"
EN = ["Which of these statements is true?", "Only one of these statements is right. Which one?"]
EN_REV = "Which of these statements is false?"


def texts(prompts, reverse, context, truths, falsehoods, card, explanation):
    return statements(context=context, prompts=prompts, reverse=reverse, truths=truths, falsehoods=falsehoods, card=card, explanation=explanation)


def ask(id, level, source, figure, fr, en):
    return question(id=f"machines-{id}", level=level, source=source, figure=figure, fr=texts(FR, FR_REV, *fr), en=texts(EN, EN_REV, *en))


QUESTIONS = [
    ask("tache", 1, "concept", "task", (
        "Dans ce parcours, « intelligence artificielle » désigne un programme qui réussit une tâche demandant de l'intelligence à un humain.",
        [
            "Cette définition regarde le résultat.",
            "Elle ne dit pas si le programme comprend.",
            "Elle ne dit pas si le programme sait s'adapter.",
            "Gagner aux échecs suffit pour y répondre.",
        ],
        [
            "Cette définition regarde la méthode employée.",
            "Elle exige que le programme comprenne.",
            "Elle exige que le programme apprenne vite.",
            "Gagner aux échecs ne suffit pas pour y répondre.",
            "Elle demande un corps au programme.",
            "Elle vaut pour les animaux comme pour les machines.",
        ],
        "« Intelligence artificielle » : un programme qui réussit une tâche d'humain. La définition regarde le résultat, pas la compréhension ni l'adaptation.",
        "La définition rapportée à Minsky juge une compétence : un résultat, quelle que soit la méthode. Un programme qui gagne aux échecs y répond. Elle laisse deux questions de côté : le programme comprend-il ce qu'il fait, et saurait-il apprendre une tâche nouvelle ?",
    ), (
        "In this course, “artificial intelligence” means a program that succeeds at a task requiring intelligence from a human.",
        [
            "This definition looks at the result.",
            "It does not say whether the program understands.",
            "It does not say whether the program can adapt.",
            "Winning at chess is enough to meet it.",
        ],
        [
            "This definition looks at the method that the program uses.",
            "It requires the program to understand.",
            "It requires the program to learn fast.",
            "Winning at chess is not enough to meet it.",
            "It requires the program to have a body.",
            "It applies to animals in the same way as to machines.",
        ],
        "“Artificial intelligence”: a program that succeeds at a human task. The definition looks at the result, not at understanding or adaptation.",
        "The definition attributed to Minsky judges a skill: a result, whatever the method. A program that wins at chess meets it. It leaves two questions aside: does the program understand what it does, and could it learn a new task?",
    )),
    ask("histoire", 3, "history", "imitation", (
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
    ask("reussir", 2, "history", "learn", (
        "Deep Blue bat le champion du monde d'échecs. Il ne sait rien faire en dehors de ce jeu. Trois définitions de la leçon le jugent.",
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
        "Deep Blue beats the world chess champion. It can do nothing outside this game. Three definitions from the lesson judge it.",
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
    ask("searle", 2, "history", "room", (
        "Dans la chambre chinoise, une personne répond en chinois grâce à un livre de règles.",
        [
            "Vues du dehors, ses réponses sont justes.",
            "Elle ne comprend pas ce qu'elle écrit.",
            "Searle y voit une objection au test de Turing.",
            "Pour certains, l'ensemble de la pièce répond.",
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
        "Vue du dehors, la pièce semble comprendre le chinois ; dedans, une personne suit des règles sans saisir le sens. Searle en conclut qu'un programme peut réussir le test de Turing sans rien comprendre. D'autres lui répondent que ce qui répond, c'est l'ensemble de la pièce : la personne, le livre de règles et ses notes. Ce serait cet ensemble qui comprend.",
    ), (
        "In the Chinese room, a person answers in Chinese thanks to a rule book.",
        [
            "Seen from outside, the answers are right.",
            "The person does not understand what they write.",
            "Searle uses it as an objection to the Turing test.",
            "Some reply that the room as a whole answers.",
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
        "Seen from outside, the room seems to understand Chinese; inside, a person follows rules without grasping the meaning. Searle concludes that a program can pass the Turing test without understanding anything. Others reply that what answers is the room as a whole: the person, the rule book and the notes. That whole would be what understands.",
    )),
    ask("passe", 2, "history", "passed", (
        "En 2025, dans des échanges écrits de cinq minutes, un programme est pris pour l'humain plus de sept fois sur dix.",
        [
            "Le programme réussit le test de Turing.",
            "Ce résultat ne dit pas si le programme comprend.",
            "L'objection de Searle reste entière.",
            "Le test juge des réponses écrites.",
        ],
        [
            "Le programme échoue au test de Turing.",
            "Ce résultat prouve que le programme comprend.",
            "L'objection de Searle est réfutée.",
            "Le test juge la façon dont le programme est fait.",
            "Ce résultat prouve que le programme est une AGI.",
            "Au hasard il aurait obtenu le même score.",
        ],
        "Réussir le test de Turing montre que les réponses trompent un humain, pas que le programme comprend.",
        "En 2025, GPT-4.5 est pris pour l'humain 73 % du temps, bien plus que les 50 % du hasard : le test de Turing est réussi. Mais ce test ne juge que des réponses écrites. L'objection de Searle reste entière : bien répondre ne prouve pas que l'on comprend.",
    ), (
        "In 2025, in five-minute written exchanges, a program is taken for the human more than seven times out of ten.",
        [
            "The program passes the Turing test.",
            "This result does not say whether the program understands.",
            "The objection of Searle still stands.",
            "The test judges written answers.",
        ],
        [
            "The program fails the Turing test.",
            "This result proves that the program understands what it writes.",
            "The objection of Searle is refuted.",
            "The test judges the way in which the program has been built.",
            "This result proves that the program is an AGI.",
            "By chance it would have got the same score.",
        ],
        "Passing the Turing test shows that the answers fool a human, not that the program understands.",
        "In 2025, GPT-4.5 is taken for the human 73% of the time, far more than the 50% of chance: the Turing test is passed. But this test judges written answers and nothing else. The objection of Searle still stands: answering well does not prove understanding.",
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
    ask("benchmark", 1, "practice", "benchmark", (
        "Un benchmark fait passer le même examen à plusieurs IA.",
        [
            "Un score humain peut servir de repère.",
            "Les benchmarks sont vite dépassés par les IA.",
            "Un bon score ne garantit pas la réussite dans le monde réel.",
            "Il permet de comparer des IA sur une même épreuve.",
        ],
        [
            "Un bon score suffit à garantir la réussite dans le monde réel.",
            "Un benchmark reste utile aux chercheurs pendant des dizaines d'années.",
            "Un benchmark fait l'unanimité chez les chercheurs.",
            "Chaque IA y passe son propre examen.",
            "Un benchmark mesure la compréhension du programme.",
            "Le score humain y est par définition le maximum.",
        ],
        "Un benchmark : le même examen pour toutes les IA. Vite dépassé, et un bon score ne garantit pas la réussite dans le monde réel.",
        "Un benchmark fait passer le même examen à toutes les IA, souvent avec un score humain pour repère : il sert à les comparer. Aucun ne fait l'unanimité. Ils sont vite dépassés, et un bon score ne garantit pas la réussite dans le monde réel.",
    ), (
        "A benchmark gives the same exam to several AIs.",
        [
            "A human score can serve as the reference.",
            "Benchmarks are soon outgrown.",
            "A good score does not ensure success in the real world.",
            "It makes it possible to compare AIs on the same test.",
        ],
        [
            "A good score is enough to ensure success in the real world.",
            "A benchmark stays useful to researchers for several decades.",
            "A benchmark has the agreement of researchers.",
            "Each AI takes a different exam.",
            "A benchmark measures what the program understands.",
            "The human score is by definition the maximum.",
        ],
        "A benchmark: the same exam for all AIs. Soon outgrown, and a good score does not ensure success in the real world.",
        "A benchmark gives the same exam to all AIs, often with a human score as the reference: it is used to compare them. None has everyone's agreement. They are soon outgrown, and a good score does not ensure success in the real world.",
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
