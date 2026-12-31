"""Quiz de la leçon 2, « Des règles écrites à la main ».

Niveau 1 : reconnaître ce que sont l'IA symbolique, une règle, un fait.
Niveau 2 : prédire ce que lisent et concluent les règles.
Niveau 3 : diagnostiquer une réponse fausse ou absente.
"""

from quiz.model import API, api_question, question, statements

LESSON = "rules"

STOP = """
import numpy as np

crate = np.zeros((8, 8), dtype=int)
crate[1:7, 1:7] = 9
darker = crate // 2
print(darker[1, 1])
"""

ENCHAINER = """
RULES = [
    ({"center is light"}, "object"),
    ({"object", "corner is dark"}, "ball"),
    ({"object", "corner is light"}, "crate"),
]
facts = ["corner is dark", "center is light"]
for conditions, conclusion in RULES:
    if conditions <= set(facts):
        facts.append(conclusion)
print(facts[2:])
"""

UN_PASSAGE = """
RULES = [
    ({"object", "corner is dark"}, "ball"),
    ({"center is light"}, "object"),
]
facts = ["corner is dark", "center is light"]
for conditions, conclusion in RULES:
    if conditions <= set(facts):
        facts.append(conclusion)
print(len(facts))
"""

DECALEE = """
import numpy as np

crate = np.zeros((8, 8), dtype=int)
crate[1:7, 1:7] = 9
shifted = np.roll(crate, (1, 1), axis=(0, 1))
corner, center = shifted[1, 1], shifted[4, 4]
"""

DECALEE_EXACT = DECALEE + "print(corner > 4, center > 4)  # False True\n"

INVERSEE = """
import numpy as np

crate = np.zeros((8, 8), dtype=int)
crate[1:7, 1:7] = 9
inverted = 9 - crate
corner, center = inverted[1, 1], inverted[4, 4]
"""

INVERSEE_EXACT = INVERSEE + "print(corner > 4, center > 4)  # False False\n"


def ask(id, level, source, figure, fr, en):
    """Une situation, puis des affirmations à trier."""
    def texts(prompts, reverse, context, truths, falsehoods, card, explanation):
        return statements(context=context, prompts=prompts, reverse=reverse, truths=truths, falsehoods=falsehoods, card=card, explanation=explanation)
    return question(
        id=f"rules-{id}", level=level, source=source, figure=figure,
        fr=texts(["Laquelle de ces affirmations est vraie ?", "Une seule de ces affirmations est juste. Laquelle ?"], "Laquelle de ces affirmations est fausse ?", *fr),
        en=texts(["Which of these statements is true?", "Only one of these statements is right. Which one?"], "Which of these statements is false?", *en),
    )


QUESTIONS = [
    question(
        id="rules-symbolique",
        level=1,
        source="concept",
        figure="symbolic",
        fr=statements(
            prompts=["Laquelle de ces affirmations sur l'IA symbolique est vraie ?", "Une seule de ces phrases décrit l'IA symbolique. Laquelle ?"],
            reverse="Laquelle de ces affirmations sur l'IA symbolique est fausse ?",
            truths=[
                "Un humain écrit les règles que le programme applique.",
                "Le programme peut répondre sans avoir vu d'exemples.",
                "Le savoir du programme vient de l'auteur des règles.",
                "On peut retrouver les règles qui ont mené à une réponse.",
            ],
            falsehoods=[
                "Le programme écrit ses règles en regardant des exemples.",
                "Le programme corrige ses règles après chaque erreur.",
                "Les règles sont tirées au hasard puis triées par la machine.",
                "Le programme a besoin de milliers d'images pour démarrer.",
                "La machine choisit les règles et l'humain les applique.",
                "Le programme devine les règles à partir des réponses.",
            ],
            why=(
                "Pourquoi peut-on expliquer chaque réponse d'un tel programme ?",
                "Chaque conclusion vient d'une règle que l'on peut relire.",
                [
                    "Le programme demande à son auteur de valider sa réponse.",
                    "Chaque image est comparée à toutes celles déjà reconnues.",
                    "Le programme garde la moyenne des réponses précédentes.",
                    "La machine rédige une nouvelle règle à chaque réponse.",
                ],
            ),
            card="Dans l'IA symbolique, un humain écrit les règles et la machine les applique.",
            explanation="Dans l'IA symbolique, tout le savoir du programme vient des règles qu'un humain a écrites. La machine les applique telles quelles : elle n'en ajoute pas, n'en corrige pas, et n'a pas besoin d'exemples pour démarrer. C'est ce qui permet d'expliquer une réponse, en relisant les règles appliquées.",
        ),
        en=statements(
            prompts=["Which of these statements about symbolic AI is true?", "Only one of these sentences describes symbolic AI. Which one?"],
            reverse="Which of these statements about symbolic AI is false?",
            truths=[
                "A human writes the rules that the program applies.",
                "The program can answer without having seen examples.",
                "The knowledge of the program comes from the rule author.",
                "One can trace the rules that led to an answer.",
            ],
            falsehoods=[
                "The program writes its rules by looking at examples.",
                "The program corrects its rules after each error.",
                "The rules are drawn at random then sorted by the machine.",
                "The program needs thousands of images to get started.",
                "The machine picks the rules and the human then applies them.",
                "The program guesses the rules from the answers.",
            ],
            why=(
                "Why can each answer of such a program be explained?",
                "Each conclusion comes from a rule that can be read again.",
                [
                    "The program asks its author to approve the answer.",
                    "Each image is compared with all those already recognized.",
                    "The program keeps the average of the previous answers.",
                    "The machine writes a new rule for each of its answers.",
                ],
            ),
            card="In symbolic AI, a human writes the rules and the machine applies them.",
            explanation="In symbolic AI, all the knowledge of the program comes from the rules a human wrote. The machine applies them as they are: it adds none, corrects none, and needs no examples to get started. This is what makes an answer explainable, by reading the applied rules again.",
        ),
    ),
    question(
        id="rules-regle",
        level=1,
        source="concept",
        figure="rule",
        fr=statements(
            prompts=["Laquelle de ces affirmations sur une règle est vraie ?", "Une seule de ces phrases décrit correctement une règle. Laquelle ?"],
            reverse="Laquelle de ces affirmations sur une règle est fausse ?",
            truths=[
                "Une règle associe des conditions à une conclusion.",
                "Une règle attend que toutes ses conditions soient remplies.",
                "Une règle peut avoir une seule condition.",
                "La conclusion d'une règle peut servir à une autre règle.",
            ],
            falsehoods=[
                "Une règle s'applique dès que l'une de ses conditions est remplie.",
                "Une règle associe une image à une autre image.",
                "Une règle doit lire tous les pixels de l'image avant de conclure.",
                "Une règle disparaît une fois qu'elle est appliquée.",
                "La conclusion d'une règle efface ses conditions.",
                "Une règle change ses conditions quand sa réponse est mauvaise.",
            ],
            card="Une règle associe des conditions à une conclusion : SI… ALORS.",
            explanation="Une règle dit : SI ces conditions sont remplies, ALORS cette conclusion est vraie. Il faut que toutes les conditions soient remplies pour qu'elle s'applique. Sa conclusion s'ajoute à ce que le programme sait déjà, sans rien effacer, et peut remplir la condition d'une autre règle.",
        ),
        en=statements(
            prompts=["Which of these statements about a rule is true?", "Only one of these sentences describes a rule correctly. Which one?"],
            reverse="Which of these statements about a rule is false?",
            truths=[
                "A rule links conditions to a conclusion.",
                "A rule waits for all its conditions to be met.",
                "A rule can have a single condition.",
                "The conclusion of a rule can be used by another rule.",
            ],
            falsehoods=[
                "A rule applies as soon as one of its conditions is met.",
                "A rule links an image to another image.",
                "A rule has to read all the pixels of the image.",
                "A rule disappears once applied.",
                "The conclusion of a rule erases its conditions.",
                "A rule changes its conditions when its answer is wrong.",
            ],
            card="A rule links conditions to a conclusion: IF… THEN.",
            explanation="A rule says: IF these conditions are met, THEN this conclusion is true. All the conditions have to be met for it to apply. Its conclusion is added to what the program already knows, without erasing anything, and can meet the condition of another rule.",
        ),
    ),
    question(
        id="rules-fait",
        level=1,
        source="concept",
        figure="rule",
        fr=statements(
            prompts=["Laquelle de ces affirmations sur les faits est vraie ?", "Une seule de ces phrases sur les faits est correcte. Laquelle ?"],
            reverse="Laquelle de ces affirmations sur les faits est fausse ?",
            truths=[
                "Un fait est une chose que le programme tient pour vraie.",
                "Un fait peut être lu dans l'image.",
                "Un fait peut être ajouté par une règle.",
                "Un nouveau fait peut remplir la condition d'une règle.",
            ],
            falsehoods=[
                "Un fait est une règle dont la conclusion a changé.",
                "Un fait est forcément écrit à la main par un humain.",
                "Un fait est supprimé dès qu'une règle l'a utilisé.",
                "Un fait est une image rangée dans la mémoire.",
                "Un fait est une erreur du programme.",
                "Un fait est la valeur du seuil.",
            ],
            why=(
                "Pourquoi le moteur d'inférence relit-il les règles après un nouveau fait ?",
                "Ce fait peut remplir la condition d'une autre règle.",
                [
                    "Ce fait peut changer la valeur des pixels de l'image.",
                    "Ce fait peut effacer les règles déjà appliquées.",
                    "Ce fait peut contenir une erreur que la règle corrige.",
                    "Ce fait peut remplacer le seuil choisi par l'auteur.",
                ],
            ),
            card="Un fait est ce que le programme sait à un moment donné : lu dans l'image ou conclu par une règle.",
            explanation="Les premiers faits sont lus dans l'image, comme « centre clair ». Les règles en ajoutent d'autres, comme « objet ». Un fait reste disponible une fois utilisé, et chaque nouveau fait peut remplir la condition d'une autre règle : c'est ainsi que les règles s'enchaînent.",
        ),
        en=statements(
            prompts=["Which of these statements about facts is true?", "Only one of these sentences about facts is correct. Which one?"],
            reverse="Which of these statements about facts is false?",
            truths=[
                "A fact is a thing that the program holds as true.",
                "A fact can be read in the image.",
                "A fact can be added by a rule.",
                "A new fact can meet a condition.",
            ],
            falsehoods=[
                "A fact is a rule whose conclusion has changed.",
                "A fact has to be written by hand by a human.",
                "A fact is removed as soon as a rule has used it.",
                "A fact is an image kept in memory.",
                "A fact is a program error.",
                "A fact is the threshold of a rule.",
            ],
            why=(
                "Why does the inference engine read the rules again after a new fact?",
                "This fact can meet the condition of another rule.",
                [
                    "This fact can change the value of the image pixels.",
                    "This fact can erase the rules already applied.",
                    "This fact can hold an error that the rule corrects.",
                    "This fact can replace the threshold set by the author.",
                ],
            ),
            card="A fact is what the program knows at a given moment: read in the image or concluded by a rule.",
            explanation="The first facts are read in the image, such as “center is light”. The rules add others, such as “object”. A fact stays available once used, and each new fact can meet the condition of another rule: this is how rules chain.",
        ),
    ),
    question(
        id="rules-logiciel",
        level=1,
        source="concept",
        figure="software",
        fr=statements(
            context="Un contrôle de nommage avant un publish et un système expert médical appliquent tous les deux des règles écrites par des humains.",
            prompts=["Laquelle de ces affirmations sur les deux programmes est vraie ?", "Une seule de ces affirmations les compare correctement. Laquelle ?"],
            reverse="Laquelle de ces affirmations sur les deux programmes est fausse ?",
            truths=[
                "Le système expert vise une tâche de spécialiste.",
                "Le système expert range ses règles à part du moteur.",
                "Le contrôle de nommage reste un logiciel classique.",
                "Un programme à règles n'est pas forcément une IA.",
            ],
            falsehoods=[
                "Le contrôle de nommage est une IA puisqu'il a des règles.",
                "Le système expert est une IA puisqu'il écrit ses règles.",
                "Le contrôle de nommage apprend les noms déjà publiés.",
                "Le système expert fonctionne sans aucune règle.",
                "Un logiciel devient une IA à partir de cent règles.",
                "Le moteur d'inférence invente les règles qui manquent.",
            ],
            card="Le mot IA désigne surtout la tâche visée : elle semble demander l'intelligence d'un humain.",
            explanation="Aucune frontière technique nette ne sépare les deux : presque tous les logiciels appliquent des règles. On parle d'IA symbolique quand la tâche semble demander l'intelligence d'un humain, comme un diagnostic. La forme aide aussi à la reconnaître : les règles sont rangées à part, et un moteur d'inférence choisit lesquelles appliquer d'après les faits connus.",
        ),
        en=statements(
            context="A naming check before a publish and a medical expert system both apply rules written by humans.",
            prompts=["Which of these statements about the two programs is true?", "Only one of these statements compares them correctly. Which one?"],
            reverse="Which of these statements about the two programs is false?",
            truths=[
                "The expert system aims at the task of a specialist.",
                "The expert system keeps its rules apart from the engine.",
                "The naming check remains ordinary software.",
                "A program can apply rules without being AI.",
            ],
            falsehoods=[
                "The naming check is AI because it has rules.",
                "The expert system is AI because it writes its own rules.",
                "The naming check learns the names already published.",
                "The expert system works without any rule.",
                "Software becomes AI once it has one hundred rules.",
                "The inference engine makes up the rules that are missing.",
            ],
            card="The word AI is mostly about the task: it seems to require human intelligence.",
            explanation="No sharp technical boundary separates the two: almost all software applies rules. We speak of symbolic AI when the task seems to require human intelligence, like a diagnosis. The form also helps to recognize it: the rules are kept apart, and an inference engine picks which ones to apply from the known facts.",
        ),
    ),
    api_question(
        id="rules-stop",
        level=2,
        source="practice",
        figure="unforeseen",
        code=STOP,
        numeric=True,
        decoys=["0", "2", "3", "5", "7", "9"],
        truths=["darker[4, 4] == 4", "darker[0, 0] == 0", "crate[1, 1] == 9", "darker.max() == 4"],
        falsehoods=["darker[4, 4] > 4", "darker[0, 0] == 4", "crate[1, 1] == 4"],
        fr=dict(
            prompts=["Quel nombre ce script affiche-t-il ?", "Que vaut `darker[1, 1]` à la fin de ce script ?"],
            reverse=API["fr"]["reverse"],
            card="Un stop de moins divise chaque {{ciel:pixel}} par deux : 9 devient 4, qui ne dépasse plus un {{or:seuil}} de 4.",
            explanation="Le {{ciel:pixel}} du coin de Crate vaut 9, et `// 2` donne la division entière : 4. Avec un {{or:seuil}} de 4, la comparaison `4 > 4` est fausse : le pixel est lu comme sombre, et les règles ne reconnaissent plus Crate.",
        ),
        en=dict(
            prompts=["What number does this script print?", "What is `darker[1, 1]` at the end of this script?"],
            reverse=API["en"]["reverse"],
            card="One stop down divides each {{ciel:pixel}} by two: 9 becomes 4, which is no longer above a {{or:threshold}} of 4.",
            explanation="The corner {{ciel:pixel}} of Crate is 9, and `// 2` gives the integer division: 4. With a {{or:threshold}} of 4, the comparison `4 > 4` is false: the pixel is read as dark, and the rules no longer recognize Crate.",
        ),
    ),
    api_question(
        id="rules-enchainer",
        level=2,
        source="code",
        figure="rule",
        code=ENCHAINER,
        decoys=["['object', 'crate']", "['crate', 'object']", "['ball', 'object']", "['ball', 'crate']", "['crate', 'ball']", "['object', 'object']"],
        truths=["'object' in facts", "'ball' in facts", "len(facts) == 4", "facts[-1] == 'ball'"],
        falsehoods=["'crate' in facts", "len(facts) == 5", "facts[-1] == 'object'"],
        fr=dict(
            **API["fr"],
            card="La conclusion d'une règle devient un fait, qui remplit la condition de la règle suivante.",
            explanation="« center is light » remplit la première règle, qui ajoute « object ». Ce fait et « corner is dark » remplissent la deuxième, qui ajoute « ball ». La troisième demande « corner is light », qui n'est pas un fait connu : elle ne s'applique pas.",
        ),
        en=dict(
            **API["en"],
            card="The conclusion of a rule becomes a fact, which meets the condition of the next rule.",
            explanation="“center is light” meets the first rule, which adds “object”. This fact and “corner is dark” meet the second one, which adds “ball”. The third asks for “corner is light”, which is not a known fact: it does not apply.",
        ),
    ),
    question(
        id="rules-decalee",
        level=2,
        source="practice",
        figure="unforeseen",
        code=DECALEE,
        checks=["corner == 0", "center == 9"],
        explanation_code=DECALEE_EXACT,
        fr=statements(
            context="Le {{or:seuil}} vaut 4. Les règles de la leçon reçoivent `shifted`, l'image de Crate décalée d'un pixel vers la droite et vers le bas.",
            prompts=["Laquelle de ces affirmations est vraie ?", "Une seule de ces affirmations décrit ce qui se passe. Laquelle ?"],
            reverse="Laquelle de ces affirmations est fausse ?",
            truths=[
                "Le programme répond Ball.",
                "Le pixel du coin est lu comme sombre.",
                "Le pixel du centre est lu comme clair.",
                "Le programme conclut qu'il y a un objet.",
            ],
            falsehoods=[
                "Le programme répond Crate.",
                "Le pixel du coin est lu comme clair.",
                "Le pixel du centre est lu comme sombre.",
                "Le programme ne trouve aucun objet.",
                "Le programme suit le carré dans l'image.",
                "Le programme ne donne pas de réponse.",
            ],
            card="Les règles lisent des {{ciel:pixels}} à une adresse fixe : un objet décalé d'un pixel change leur réponse.",
            explanation="Après le décalage, le {{ciel:pixel}} du coin tombe sur le fond noir et vaut 0, tandis que celui du centre vaut encore 9. Le programme conclut « objet », puis « Ball », puisque le coin est sombre. Ses règles lisent toujours les deux mêmes adresses, sans suivre l'objet.",
        ),
        en=statements(
            context="The {{or:threshold}} is 4. The rules of the lesson receive `shifted`, the image of Crate shifted by one pixel right and down.",
            prompts=["Which of these statements is true?", "Only one of these statements describes what happens. Which one?"],
            reverse="Which of these statements is false?",
            truths=[
                "The program answers Ball.",
                "The corner pixel is read as dark.",
                "The center pixel is read as light.",
                "The program concludes that there is an object.",
            ],
            falsehoods=[
                "The program says Crate.",
                "The corner pixel is read as light.",
                "The center pixel is read as dark.",
                "The program sees no object.",
                "The program follows the square in the image.",
                "The program is silent.",
            ],
            card="The rules read {{ciel:pixels}} at a fixed address: an object shifted by one pixel changes their answer.",
            explanation="After the shift, the corner {{ciel:pixel}} falls on the black background and is 0, while the center one is still 9. The program concludes “object”, then “Ball”, since the corner is dark. Its rules always read the same two addresses, without following the object.",
        ),
    ),
    question(
        id="rules-inversee",
        level=3,
        source="practice",
        figure="unforeseen",
        code=INVERSEE,
        checks=["corner == 0", "center == 0", "inverted[0, 0] == 9"],
        explanation_code=INVERSEE_EXACT,
        fr=statements(
            context="Les règles de la leçon reçoivent `inverted`, avec un {{or:seuil}} de 4. Le programme ne donne aucune réponse, alors que le carré est bien visible.",
            prompts=["Laquelle de ces affirmations l'explique ?", "Une seule de ces affirmations sur ce résultat est vraie. Laquelle ?"],
            reverse="Laquelle de ces affirmations sur ce résultat est fausse ?",
            truths=[
                "Le centre est lu comme sombre et la règle « objet » ne s'applique pas.",
                "Le fait « objet » manque aux règles qui concluent Ball ou Crate.",
                "L'auteur des règles a supposé un objet clair sur un fond sombre.",
                "Les deux pixels lus par les règles sont noirs.",
            ],
            falsehoods=[
                "Le centre est lu comme clair et la règle « objet » s'applique deux fois.",
                "Le fond blanc est pris pour un second objet et les règles s'annulent entre elles.",
                "Le coin est lu comme clair et la règle de Crate s'applique à tort.",
                "Le carré est trop petit pour que le programme puisse le lire.",
                "Le programme a remarqué que l'image était inversée.",
                "Le fait « objet » est ajouté une fois le coin lu.",
            ],
            card="Une règle porte les suppositions de son auteur : ici, un objet clair sur un fond sombre.",
            explanation="Dans l'image inversée, le carré est noir : le {{ciel:pixel}} du centre vaut 0, donc il est lu comme sombre. La première règle demande « centre clair » et ne s'applique pas. Sans le fait « objet », ni la règle de Ball ni celle de Crate ne peuvent conclure.",
        ),
        en=statements(
            context="The rules of the lesson receive `inverted`, with a {{or:threshold}} of 4. The program gives no answer, although the square is clearly visible.",
            prompts=["Which of these statements explains it?", "Only one of these statements about this result is true. Which one?"],
            reverse="Which of these statements about this result is false?",
            truths=[
                "The center is read as dark and the “object” rule does not apply.",
                "The “object” fact is missing for the rules that conclude Ball or Crate.",
                "The author of the rules assumed a light object on a dark background.",
                "Both pixels read by the rules are black.",
            ],
            falsehoods=[
                "The center is read as light and the “object” rule applies two times over.",
                "The white background is taken for a second object and the rules cancel out.",
                "The corner is read as light and the rule for Crate is wrong.",
                "The square is too small for the program to read it.",
                "The program noticed that the image was inverted.",
                "The “object” fact is added once the corner is read.",
            ],
            card="A rule carries the assumptions of its author: here, a light object on a dark background.",
            explanation="In the inverted image, the square is black: the center {{ciel:pixel}} is 0, so it is read as dark. The first rule asks for “center is light” and does not apply. Without the “object” fact, neither the rule for Ball nor the one for Crate can conclude.",
        ),
    ),
    api_question(
        id="rules-un-passage",
        level=3,
        source="code",
        figure="rule",
        code=UN_PASSAGE,
        numeric=True,
        decoys=["0", "1", "2", "4", "5", "6"],
        truths=["'object' in facts", "'center is light' in facts", "facts[-1] == 'object'"],
        falsehoods=["'ball' in facts", "'corner is light' in facts", "facts[-1] == 'ball'"],
        fr=dict(
            prompts=["Quel nombre ce script affiche-t-il ?", "Combien de faits ce script connaît-il à la fin ?"],
            reverse=API["fr"]["reverse"],
            context="Les règles sont lues une seule fois, dans l'ordre de la liste.",
            card="Le moteur d'inférence relit les règles jusqu'à ce qu'aucun fait nouveau n'apparaisse : leur ordre ne compte plus.",
            explanation="La règle de Ball est lue en premier, avant que « object » soit un fait : elle ne s'applique pas. La seconde règle ajoute « object », mais la boucle est finie : trois faits, et pas de réponse. Dans la leçon, `infer` relit toutes les règles tant qu'un fait nouveau apparaît, et trouve Ball quel que soit l'ordre.",
        ),
        en=dict(
            prompts=["What number does this script print?", "How many facts does this script know at the end?"],
            reverse=API["en"]["reverse"],
            context="The rules are read only once, in the order of the list.",
            card="The inference engine reads the rules again until no new fact appears: their order no longer matters.",
            explanation="The rule for Ball is read first, before “object” is a fact: it does not apply. The second rule adds “object”, but the loop is over: three facts, and no answer. In the lesson, `infer` reads all the rules again as long as a new fact appears, and finds Ball whatever the order.",
        ),
    ),
    question(
        id="rules-ajouter",
        level=3,
        source="history",
        figure="unforeseen",
        fr=statements(
            context="Une équipe veut reconnaître Ball et Crate sur de vraies photos avec des règles écrites à la main. À chaque photo ratée, quelqu'un ajoute une règle.",
            prompts=["Laquelle de ces affirmations sur cette méthode est vraie ?", "Une seule de ces affirmations sur cette équipe est juste. Laquelle ?"],
            reverse="Laquelle de ces affirmations sur cette méthode est fausse ?",
            truths=[
                "Chaque nouvelle situation demande un travail humain.",
                "Une nouvelle règle peut en contredire une autre.",
                "Le programme peut rater la prochaine photo imprévue.",
                "L'équipe doit savoir formuler ce qui distingue les objets.",
            ],
            falsehoods=[
                "Le programme finit par écrire les règles qui lui manquent encore.",
                "Une règle de plus améliore chaque réponse du programme.",
                "Le programme retient les photos ratées et s'y adapte.",
                "Une photo demande moins de règles qu'un dessin.",
                "L'équipe peut ajouter une règle sans savoir la formuler avec des mots.",
                "Le moteur d'inférence corrige les règles qui se trompent.",
            ],
            card="Les règles écrites à la main ne s'améliorent que par le travail de leur auteur.",
            explanation="Un programme à base de règles n'apprend pas de ses erreurs : un humain doit comprendre ce qui a échoué, le formuler, et vérifier que la nouvelle règle ne contredit pas les anciennes. Sur de vraies photos, les situations sont trop variées pour être toutes prévues.",
        ),
        en=statements(
            context="A team wants to recognize Ball and Crate in real photos with rules written by hand. For each missed photo, someone adds a rule.",
            prompts=["Which of these statements about this method is true?", "Only one of these statements about this team is right. Which one?"],
            reverse="Which of these statements about this method is false?",
            truths=[
                "Each new situation requires human work.",
                "A new rule can contradict an older rule.",
                "The program can miss the next unforeseen photo.",
                "The team has to be able to state what separates the objects.",
            ],
            falsehoods=[
                "The program ends up writing the rules it lacks.",
                "One more rule improves each answer.",
                "The program remembers missed photos and adapts.",
                "A photo needs fewer rules than a drawing.",
                "The team can add a rule without being able to state it at all.",
                "The inference engine corrects the rules that gave a wrong answer.",
            ],
            card="Rules written by hand only improve through the work of their author.",
            explanation="A rule-based program does not learn from its errors: a human has to understand what failed, state it, and check that the new rule does not contradict the older ones. In real photos, the situations are too varied to be all foreseen.",
        ),
    ),
    ask("exemples", 2, "practice", "examples", (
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
    ask("hiver", 2, "history", "software", (
        "En 1987, le système expert XCON compte 6 200 règles, dont la moitié change chaque année.",
        [
            "Tenir ses règles à jour coûte très cher.",
            "Il ne sait pas apprendre par lui-même.",
            "Un cas inhabituel peut le faire échouer.",
            "Les financements de l'IA reculent ensuite.",
        ],
        [
            "Ses règles se corrigent d'elles-mêmes.",
            "Il apprend des commandes qu'il traite.",
            "Plus il a de règles, plus il est simple à tenir.",
            "Les financements de l'IA doublent ensuite.",
            "Il est resté un essai de laboratoire.",
            "Son moteur d'inférence écrit les règles.",
        ],
        "Les systèmes experts déclinent : coûteux à tenir à jour, incapables d'apprendre, fragiles devant l'imprévu.",
        "XCON a fait économiser beaucoup d'argent à DEC, mais chaque règle est écrite et corrigée par un humain. À plusieurs milliers de règles, l'entretien devient très lourd, et le programme reste fragile devant un cas que personne n'a prévu. À la fin des années 1980, les financements reculent : c'est un « hiver de l'IA ».",
    ), (
        "In 1987, the expert system XCON has 6,200 rules, half of which change every year.",
        [
            "Keeping its rules up to date is costly.",
            "It is unable to learn by itself.",
            "An unusual case can make it fail.",
            "AI funding recedes afterwards.",
        ],
        [
            "Its rules get corrected all by themselves.",
            "It learns from the orders that it processes.",
            "More rules make it easier to maintain.",
            "AI funding doubles afterwards.",
            "It stayed a laboratory experiment.",
            "Its inference engine writes the rules.",
        ],
        "Expert systems decline: costly to keep up to date, unable to learn, brittle when facing the unforeseen.",
        "XCON saved DEC a lot of money, but every rule is written and corrected by a human. With several thousand rules, maintenance becomes very heavy, and the program stays brittle in front of a case nobody foresaw. In the late 1980s, funding recedes: it is an “AI winter”.",
    )),
    ask("nouvelle", 3, "practice", "examples", (
        "Deux objets nouveaux, Croix et Cadre. Le programme à règles n'a que ses règles pour Ball et Crate ; le programme à exemples reçoit une image de chaque objet.",
        [
            "Le programme à règles ne reconnaît ni Croix ni Cadre.",
            "Le programme à exemples s'est adapté à la tâche.",
            "Deux exemples ont suffi au programme à exemples.",
            "Le premier attend qu'un humain écrive d'autres règles.",
        ],
        [
            "Le programme à règles apprend Croix en la voyant.",
            "Le programme à exemples a reçu de nouvelles règles.",
            "Les deux programmes reconnaissent Croix et Cadre.",
            "Le programme à exemples échoue sans règle écrite.",
            "Le programme à règles s'adapte après quelques essais.",
            "Il a fallu des milliers d'exemples au second.",
        ],
        "Devant une tâche nouvelle, le programme à règles attend son auteur ; le programme à exemples s'adapte.",
        "Les règles ne parlent que de Ball et Crate : montrer d'autres images au programme ne change rien, un humain doit écrire de nouvelles règles. Le programme à exemples n'a aucune règle : il garde une image de chaque objet et répond par le nom de la plus proche. Deux exemples lui suffisent ici.",
    ), (
        "Two new objects, Cross and Frame. The program with rules only has its rules for Ball and Crate; the program with examples gets one image of each object.",
        [
            "The program with rules recognizes neither of them.",
            "The program with examples adapted to the task.",
            "Two examples were enough for the second one.",
            "The first one waits for a human to write new rules.",
        ],
        [
            "The program with rules learns Cross by seeing it.",
            "The program with examples was given new rules.",
            "Both programs recognize Cross and Frame.",
            "The program with examples fails without a rule.",
            "The program with rules adapts after a few tries.",
            "The second one needed thousands of examples.",
        ],
        "Facing a new task, the program with rules waits for its author; the program with examples adapts.",
        "The rules only speak of Ball and Crate: showing the program other images changes nothing, a human has to write new rules. The program with examples has no rule: it keeps one image of each object and answers with the name of the closest one. Two examples are enough here.",
    )),
]
