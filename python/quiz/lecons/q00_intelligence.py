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
    ask("definition", 1, "concept", "map", (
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
    ask("mesure", 1, "concept", "measure", (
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
    ask("fluide", 1, "concept", "measure", (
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
    ask("animaux", 2, "concept", "animals", (
        "Un insecte répond toujours de la même façon à un signal. Un poulpe essaie plusieurs gestes, puis ouvre un bocal qu'il n'avait jamais vu.",
        [
            "Le poulpe montre une forme d'adaptation.",
            "La réponse de l'insecte ressemble à un réflexe.",
            "Le poulpe cherche une réponse à un cas nouveau.",
            "Un réflexe peut suffire quand rien ne change.",
        ],
        [
            "Le poulpe suit un réflexe prévu pour les bocaux.",
            "La réponse de l'insecte montre une adaptation.",
            "Il faut un langage pour résoudre un problème.",
            "Un réflexe change sans cesse.",
            "Il faut un cerveau humain pour cela.",
            "Un geste réussi du premier coup prouve plus.",
        ],
        "Un réflexe redonne la même réponse ; l'adaptation en cherche une autre quand la situation change.",
        "L'insecte de cet exemple donne une réponse fixe : elle suffit tant que la situation ne change pas. Le poulpe rencontre un objet nouveau et cherche une réponse qu'il n'avait pas : c'est une forme d'adaptation, sans langage ni cerveau humain.",
    ), (
        "An insect always responds to a signal in the same way. An octopus tries several gestures, then opens a jar it had never seen.",
        [
            "The octopus shows a form of adaptation.",
            "The response of the insect looks like a reflex.",
            "The octopus looks for a response to a new case.",
            "A reflex can be enough when nothing changes.",
        ],
        [
            "The octopus follows a reflex made for jars.",
            "The response of the insect shows adaptation.",
            "It takes a language to solve a problem.",
            "A reflex changes with each new situation.",
            "Intelligence requires a human brain to exist.",
            "A gesture that works at once proves more.",
        ],
        "A reflex gives the same response again; adaptation looks for another one when the situation changes.",
        "The insect in this example gives a fixed response: it is enough as long as the situation does not change. The octopus meets a new object and looks for a response it did not have: this is a form of adaptation, without a language or a human brain.",
    )),
    ask("groupe", 2, "concept", "group", (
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
    ask("reussir", 2, "concept", "learn", (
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
    ask("chollet", 1, "concept", "learn", (
        "Chollet propose de juger un programme sur sa façon d'apprendre.",
        [
            "Sa mesure propose au programme une tâche nouvelle.",
            "Sa mesure regarde combien d'exemples ont été nécessaires.",
            "Sa mesure tient compte de ce que le programme savait déjà.",
            "Sa mesure préfère un programme qui apprend avec peu d'exemples.",
        ],
        [
            "Sa mesure propose une tâche que le programme connaît par cœur.",
            "Sa mesure préfère un programme qui a vu le plus d'exemples.",
            "Sa mesure ignore ce que le programme savait au départ.",
            "Sa mesure regarde combien de règles un humain a écrites.",
            "Sa mesure s'arrête au score obtenu sur une tâche connue.",
            "Sa mesure demande au programme de battre un humain.",
        ],
        "Pour Chollet : apprendre vite une tâche nouvelle, avec peu d'exemples, compte tenu de ce que l'on savait déjà.",
        "Pour Chollet, l'intelligence se voit devant une tâche nouvelle. Un bon score ne suffit pas : on compte les exemples qu'il a fallu, et on tient compte de ce que le système savait déjà. À résultat égal, celui qui a eu besoin de moins s'adapte mieux.",
    ), (
        "Chollet proposes to judge a program by the way it learns.",
        [
            "His measure gives the program a new task.",
            "His measure looks at how many examples were needed.",
            "His measure takes into account what the program already knew.",
            "His measure prefers a program that learns with few examples.",
        ],
        [
            "His measure gives a task that the program knows by heart.",
            "His measure prefers a program that has seen the most examples.",
            "His measure leaves aside everything that the program knew before.",
            "His measure looks at how many rules a human has written.",
            "His measure stops at the score on a known task.",
            "His measure asks for a win against a human.",
        ],
        "For Chollet: quickly learning a new task, with few examples, given what was already known.",
        "For Chollet, intelligence shows when facing a new task. A good score is not enough: we count the examples it took, and take into account what the system already knew. For the same result, the one that needed less adapts better.",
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
    ask("searle", 2, "concept", "room", (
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
    ask("agi", 1, "concept", "agi", (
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
        "Égaler un adulte instruit, faire la plupart des métiers, tout pouvoir apprendre : le même mot recouvre des exigences différentes. Un test réussi ne tranche pas non plus : les auteurs d'ARC-AGI-3 précisent qu'un score presque parfait n'est pas une preuve d'AGI.",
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
        "Matching an educated adult, doing most jobs, being able to learn anything: the same word covers different requirements. Passing a test does not settle it either: the authors of ARC-AGI-3 state that a nearly perfect score is not a proof of AGI.",
    )),
    ask("mots", 2, "practice", "map", (
        "Un plan est trop long à rendre. Une personne connaît chaque réglage du moteur de rendu, mais ne trouve pas ce qui ralentit ce plan.",
        [
            "Elle montre de l'érudition sur le moteur.",
            "Ses savoirs ne suffisent pas devant ce cas.",
            "Trouver la cause demanderait de relier ses savoirs.",
            "Se demander si le plan vaut ce temps serait de la sagesse.",
        ],
        [
            "Elle montre ainsi une grande sagesse.",
            "Ses savoirs garantissent qu'elle trouvera la cause.",
            "Apprendre un réglage de plus serait de la rationalité.",
            "Elle s'adapte forcément vite.",
            "Garder son premier avis sans test serait rationnel.",
            "Le temps de rendu mesure l'intelligence du moteur.",
        ],
        "Savoir beaucoup, raisonner juste et choisir un bon but sont trois choses différentes de l'intelligence.",
        "Connaître chaque réglage est de l'érudition : cela aide, sans garantir de trouver la cause d'un cas nouveau. La rationalité consiste à se fier aux faits, par exemple en faisant un test. La sagesse porte sur le but lui-même : ce plan mérite-t-il ces heures de calcul ?",
    ), (
        "A shot takes too long to render. Someone knows every setting of the renderer, but cannot find what slows this shot down.",
        [
            "They show erudition about the renderer.",
            "Their knowledge is not enough for this case.",
            "Finding the cause would require linking what they know.",
            "Asking whether the shot is worth it would be wisdom.",
        ],
        [
            "They show great wisdom by doing so.",
            "Their knowledge ensures they will find the cause.",
            "Learning one more setting would be called rationality.",
            "They surely adapt fast to new cases.",
            "Keeping a first opinion without a test is rational.",
            "The render time measures how intelligent it is.",
        ],
        "Knowing a lot, reasoning soundly and choosing a good goal are three things that differ from intelligence.",
        "Knowing every setting is erudition: it helps, without ensuring that the cause of a new case is found. Rationality means trusting the facts, for example by running a test. Wisdom is about the goal itself: is this shot worth these hours of computing?",
    )),
    ask("regles", 2, "practice", "learn", (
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
    ask("exemples", 2, "practice", "learn", (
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
    ask("comparer", 3, "concept", "learn", (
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
    ask("annonce", 3, "concept", "agi", (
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
