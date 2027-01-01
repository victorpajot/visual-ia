"""Quiz de la leçon 2, « Des règles écrites à la main ».

Niveau 1 : reconnaître ce que sont l'IA symbolique, une règle, un fait.
Niveau 2 : prédire ce que lisent et concluent les règles.
Niveau 3 : diagnostiquer une réponse fausse ou absente.

Des questions directes, comme dans la leçon 0 (demande de Victor, 2027-01-01) : l'énoncé pose une vraie
question et nomme son sujet ; des réponses courtes, de même forme. Les trois questions dont la réponse est
la sortie d'un script gardent leur forme (`api_question`).
"""

from quiz.model import API, api_question, direct, question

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


QUESTIONS = [
    question(
        id="rules-symbolique", level=1, source="concept", figure="symbolic",
        fr=direct(
            context=None,
            prompts=["Dans l'IA symbolique, d'où viennent les règles que le programme applique ?", "D'où une IA symbolique tire-t-elle ses règles ?"],
            answer="D'un humain qui les écrit",
            decoys=[
                "D'exemples montrés au programme",
                "D'un autre programme",
                "Du hasard au démarrage",
                "Des erreurs que fait le programme",
                "De photos étiquetées",
                "Du moteur d'inférence",
            ],
            card="Dans l'IA symbolique, un humain écrit les règles et la machine les applique.",
            explanation="Dans l'IA symbolique, tout le savoir du programme vient des règles qu'un humain a écrites. La machine les applique telles quelles : elle n'en ajoute pas, n'en corrige pas, et n'a pas besoin d'exemples pour démarrer. C'est ce qui permet d'expliquer une réponse, en relisant les règles appliquées.",
        ),
        en=direct(
            context=None,
            prompts=["In symbolic AI, where do the rules applied by the program come from?", "Where does a symbolic AI get its rules from?"],
            answer="From a human who writes them",
            decoys=[
                "From examples shown to the program",
                "From another program",
                "From chance at start-up",
                "From the errors that the program makes",
                "From labelled photos",
                "From the inference engine",
            ],
            card="In symbolic AI, a human writes the rules and the machine applies them.",
            explanation="In symbolic AI, all the knowledge of the program comes from the rules a human wrote. The machine applies them as they are: it adds none, corrects none, and needs no examples to get started. This is what makes an answer explainable, by reading the applied rules again.",
        ),
    ),
    question(
        id="rules-regle", level=1, source="concept", figure="rule",
        fr=direct(
            context=None,
            prompts=["Que fait une règle SI… ALORS ?", "Dans un programme à règles, à quoi sert une règle ?"],
            answer="Elle associe des conditions à une conclusion.",
            decoys=[
                "Elle associe une image à un nom d'objet.",
                "Elle compare deux images pixel par pixel.",
                "Elle choisit l'ordre des autres règles.",
                "Elle apprend une conclusion à partir d'exemples.",
                "Elle efface les faits qui ont déjà servi.",
                "Elle compte les erreurs du programme sur une image.",
            ],
            card="Une règle associe des conditions à une conclusion : SI… ALORS.",
            explanation="Une règle dit : SI ces conditions sont remplies, ALORS cette conclusion est vraie. Il faut que toutes les conditions soient remplies pour qu'elle s'applique. Sa conclusion s'ajoute à ce que le programme sait déjà, sans rien effacer, et peut remplir la condition d'une autre règle.",
        ),
        en=direct(
            context=None,
            prompts=["What does an IF… THEN rule do?", "In a rule-based program, what is a rule for?"],
            answer="It links conditions to a conclusion.",
            decoys=[
                "It links an image to an object name.",
                "It compares two images pixel by pixel.",
                "It picks the order of the other rules.",
                "It learns a conclusion from examples.",
                "It erases the facts already used.",
                "It counts the program's errors.",
            ],
            card="A rule links conditions to a conclusion: IF… THEN.",
            explanation="A rule says: IF these conditions are met, THEN this conclusion is true. All the conditions have to be met for it to apply. Its conclusion is added to what the program already knows, without erasing anything, and can meet the condition of another rule.",
        ),
    ),
    question(
        id="rules-fait", level=1, source="concept", figure="rule",
        fr=direct(
            context=None,
            prompts=["Dans un programme à règles, qu'est-ce qu'un fait ?", "Que désigne le mot « fait » dans un programme à règles ?"],
            answer="Ce que le programme tient pour vrai",
            decoys=[
                "Une règle écrite par un humain",
                "Un exemple gardé en mémoire",
                "Une condition pas encore remplie",
                "Le nom d'un objet à reconnaître",
                "Une erreur relevée dans l'image",
                "Le programme qui applique les règles",
                "Une image que le programme a déjà vue",
            ],
            card="Un fait est ce que le programme sait à un moment donné : lu dans l'image ou conclu par une règle.",
            explanation="Les premiers faits sont lus dans l'image, comme « centre clair ». Les règles en ajoutent d'autres, comme « objet ». Un fait reste disponible une fois utilisé, et chaque nouveau fait peut remplir la condition d'une autre règle : c'est ainsi que les règles s'enchaînent.",
        ),
        en=direct(
            context=None,
            prompts=["In a rule-based program, what is a fact?", "What does the word “fact” refer to in a rule-based program?"],
            answer="What the program holds to be true",
            decoys=[
                "A rule written by a human",
                "An example kept in memory",
                "A condition not yet met",
                "The name of an object to recognize",
                "An error found in the image",
                "The program that applies the rules",
                "An image the program has already seen",
            ],
            card="A fact is what the program knows at a given moment: read in the image or concluded by a rule.",
            explanation="The first facts are read in the image, such as “center is light”. The rules add others, such as “object”. A fact stays available once used, and each new fact can meet the condition of another rule: this is how rules chain.",
        ),
    ),
    question(
        id="rules-logiciel", level=2, source="concept", figure="software",
        fr=direct(
            context="Un contrôle de nommage de fichiers et le système expert MYCIN appliquent tous les deux des règles écrites par des humains.",
            prompts=["Pourquoi parle-t-on d'IA pour MYCIN, et pas pour le contrôle de nommage ?", "Qu'est-ce qui fait ranger MYCIN dans l'IA, et pas le contrôle de nommage ?"],
            answer="Sa tâche demandait un spécialiste.",
            decoys=[
                "Il applique beaucoup plus de règles.",
                "Il apprend à partir d'exemples.",
                "Il est écrit dans un autre langage.",
                "Il répond plus vite qu'un humain.",
                "Il comprend les questions du médecin.",
                "Il se corrige après chaque erreur.",
            ],
            card="Le mot IA désigne surtout la tâche visée : elle semble demander l'intelligence d'un humain.",
            explanation="Aucune frontière technique nette ne sépare les deux : presque tous les logiciels appliquent des règles. On parle d'IA symbolique quand la tâche semble demander l'intelligence d'un humain, comme un diagnostic. La forme aide aussi à la reconnaître : les règles sont rangées à part, et un moteur d'inférence choisit lesquelles appliquer d'après les faits connus.",
        ),
        en=direct(
            context="A file naming check and the expert system MYCIN both apply rules written by humans.",
            prompts=["Why do we speak of AI for MYCIN, and not for the naming check?", "What puts MYCIN under AI, and not the naming check?"],
            answer="Its task required a specialist.",
            decoys=[
                "It applies many more rules.",
                "It learns from examples.",
                "It is written in another language.",
                "It answers faster than a human.",
                "It understands the physician's questions.",
                "It corrects itself after each error.",
            ],
            card="The word AI is mostly about the task: it seems to require human intelligence.",
            explanation="No sharp technical boundary separates the two: almost all software applies rules. We speak of symbolic AI when the task seems to require human intelligence, like a diagnosis. The form also helps to recognize it: the rules are kept apart, and an inference engine picks which ones to apply from the known facts.",
        ),
    ),
    question(
        id="rules-moteur", level=2, source="concept", figure="software",
        fr=direct(
            context=None,
            prompts=["Dans un système expert, que fait le moteur d'inférence ?", "Quel est le rôle du moteur d'inférence dans un système expert ?"],
            answer="Il applique les règles aux faits connus.",
            decoys=[
                "Il écrit les règles à la place du spécialiste.",
                "Il apprend de nouvelles règles par l'exemple.",
                "Il range les règles par ordre d'importance.",
                "Il traduit les questions du médecin.",
                "Il corrige les règles qui se trompent.",
                "Il retient les images déjà vues.",
            ],
            card="Le moteur d'inférence : le programme qui applique les règles aux faits, sans connaître aucun sujet.",
            explanation="Le moteur d'inférence est le programme qui applique les règles aux faits. Il ne connaît aucun sujet : il cherche les règles dont toutes les conditions sont des faits connus, ajoute leurs conclusions aux faits, et recommence. Les règles, elles, sont écrites par un humain.",
        ),
        en=direct(
            context=None,
            prompts=["In an expert system, what does the inference engine do?", "What is the role of the inference engine in an expert system?"],
            answer="It applies the rules to the known facts.",
            decoys=[
                "It writes the rules in place of the specialist.",
                "It learns new rules from examples given to it.",
                "It sorts the rules by order of importance.",
                "It translates the physician's questions.",
                "It corrects the rules that are wrong.",
                "It retains the images already seen.",
            ],
            card="The inference engine: the program that applies the rules to the facts, without knowing any subject.",
            explanation="The inference engine is the program that applies the rules to the facts. It knows no subject: it looks for the rules whose conditions are all known facts, adds their conclusions to the facts, and starts again. The rules themselves are written by a human.",
        ),
    ),
    question(
        id="rules-mycin", level=1, source="history", figure="software",
        fr=direct(
            context=None,
            prompts=["À quoi sert MYCIN, écrit à Stanford dans les années 1970 ?", "Quelle tâche le système expert MYCIN accomplit-il ?"],
            answer="À proposer un antibiotique contre une infection",
            decoys=[
                "À configurer des ordinateurs sur commande",
                "À prouver des théorèmes de logique",
                "À jouer aux échecs contre un champion",
                "À calculer la résistance d'une structure",
                "À vérifier les noms des fichiers d'un projet entier",
                "À reconnaître des objets sur de vraies photographies",
                "À tenir à jour les règles d'un autre programme",
            ],
            card="MYCIN, années 1970 : un système expert qui propose un antibiotique, avec 600 règles environ écrites avec des spécialistes.",
            explanation="MYCIN interroge le médecin sur une infection grave, puis propose les bactéries probables et un antibiotique. Son savoir tient en 600 règles SI… ALORS environ, écrites avec des spécialistes. R1 configure des ordinateurs, la Logic Theory Machine cherche des preuves, Deep Blue joue aux échecs.",
        ),
        en=direct(
            context=None,
            prompts=["What is MYCIN, written at Stanford in the 1970s, for?", "Which task does the expert system MYCIN carry out?"],
            answer="To propose an antibiotic against an infection",
            decoys=[
                "To configure computers to order",
                "To prove theorems of formal logic",
                "To play chess against a champion",
                "To compute the strength of a structure",
                "To check the names of the files of a whole project",
                "To recognize objects in real-world photographs",
                "To keep the rules of another program up to date",
            ],
            card="MYCIN, 1970s: an expert system that proposes an antibiotic, with about 600 rules written with specialists.",
            explanation="MYCIN questions the physician about a serious infection, then proposes the likely bacteria and an antibiotic. Its knowledge fits in about 600 IF… THEN rules, written with specialists. R1 configures computers, the Logic Theory Machine looks for proofs, Deep Blue plays chess.",
        ),
    ),
    question(
        id="rules-tesler", level=2, source="history", figure="software",
        fr=direct(
            context=None,
            prompts=["Douglas Hofstadter rapporte une idée de Larry Tesler. Selon elle, qu'appelle-t-on « IA » ?", "D'après l'idée de Larry Tesler, à quoi donne-t-on le nom d'IA ?"],
            answer="Ce que les machines ne savent pas encore faire",
            decoys=[
                "Ce que les machines font mieux que les humains",
                "Ce que les machines apprennent sans exemples",
                "Tout programme qui applique des règles",
                "Tout logiciel écrit par un spécialiste",
                "Ce que les machines savent faire depuis longtemps",
                "Ce que seuls les médecins savaient faire jusque-là",
            ],
            card="Idée de Larry Tesler : on appelle IA ce que les machines ne savent pas encore faire.",
            explanation="Dans « Gödel, Escher, Bach », Douglas Hofstadter rapporte cette idée de Larry Tesler : on appelle IA ce que les machines ne savent pas encore faire. Une fois la tâche programmée, elle passe pour un logiciel ordinaire : la frontière bouge.",
        ),
        en=direct(
            context=None,
            prompts=["Douglas Hofstadter reports an idea of Larry Tesler. According to it, what do we call “AI”?", "Following Larry Tesler's idea, what gets the name AI?"],
            answer="What machines do not yet know how to do",
            decoys=[
                "What machines do better than humans",
                "What machines learn without examples",
                "Any program that applies rules",
                "Any software written by a specialist",
                "What machines have long been able to do",
                "What physicians alone could do until then",
            ],
            card="Larry Tesler's idea: we call AI what machines do not yet know how to do.",
            explanation="In “Gödel, Escher, Bach”, Douglas Hofstadter reports this idea of Larry Tesler: we call AI what machines do not yet know how to do. Once the task is programmed, it passes for ordinary software: the boundary moves.",
        ),
    ),
    question(
        id="rules-emycin", level=2, source="history", figure="software",
        fr=direct(
            context=None,
            prompts=["EMYCIN reprend MYCIN sans ses règles de médecine. Que garde-t-il ?", "Quelle partie de MYCIN retrouve-t-on dans EMYCIN ?"],
            answer="Le moteur d'inférence",
            decoys=[
                "La liste des règles",
                "Les réponses du médecin",
                "Les noms des bactéries",
                "Le choix de l'antibiotique",
                "Les cas déjà traités",
                "Les faits lus dans l'image",
            ],
            card="EMYCIN : le moteur de MYCIN sans ses règles de médecine. Avec d'autres règles, il donne un autre système expert.",
            explanation="EMYCIN est la partie de MYCIN qui ne dépend pas de la médecine : le moteur d'inférence, le programme qui applique les règles sans connaître aucun sujet. Avec une autre liste de règles, il donne SACON, un système expert en calcul de structures.",
        ),
        en=direct(
            context=None,
            prompts=["EMYCIN takes MYCIN without its medical rules. What does it keep?", "Which part of MYCIN is found again in EMYCIN?"],
            answer="The inference engine",
            decoys=[
                "The list of rules",
                "The physician's answers",
                "The names of the bacteria",
                "The choice of antibiotic",
                "The cases already handled",
                "The facts read in the image",
            ],
            card="EMYCIN: the engine of MYCIN without its medical rules. With other rules, it gives another expert system.",
            explanation="EMYCIN is the part of MYCIN that does not depend on medicine: the inference engine, the program that applies the rules without knowing any subject. With another list of rules, it gives SACON, an expert system for structural analysis.",
        ),
    ),
    question(
        id="rules-hiver", level=2, source="history", figure="software",
        fr=direct(
            context="En 1987, le système expert XCON compte 6 200 règles, dont la moitié change chaque année.",
            prompts=["Quelle difficulté des systèmes experts ce chiffre montre-t-il ?", "Que révèle ce chiffre sur les systèmes experts ?"],
            answer="Ils coûtent cher à tenir à jour.",
            decoys=[
                "Ils apprennent trop lentement.",
                "Ils manquent encore de règles.",
                "Ils répondent trop lentement.",
                "Ils se trompent une fois sur deux.",
                "Ils oublient leurs règles d'une année à l'autre.",
                "Ils refusent les règles nouvelles.",
            ],
            card="Les systèmes experts déclinent : coûteux à tenir à jour, incapables d'apprendre, fragiles devant l'imprévu.",
            explanation="XCON a fait économiser beaucoup d'argent à DEC, mais chaque règle est écrite et corrigée par un humain. À plusieurs milliers de règles, l'entretien devient très lourd, et le programme reste fragile devant un cas que personne n'a prévu. À la fin des années 1980, les financements reculent : c'est un « hiver de l'IA ».",
        ),
        en=direct(
            context="In 1987, the expert system XCON has 6,200 rules, half of which change every year.",
            prompts=["Which difficulty of expert systems does this figure show?", "What does this figure reveal about expert systems?"],
            answer="They are costly to keep up to date.",
            decoys=[
                "They learn too slowly.",
                "They do not have enough rules.",
                "They answer too slowly.",
                "They are wrong one time out of two.",
                "They forget their rules from one year to the next.",
                "They refuse new rules.",
            ],
            card="Expert systems decline: costly to keep up to date, unable to learn, brittle when facing the unforeseen.",
            explanation="XCON saved DEC a lot of money, but every rule is written and corrected by a human. With several thousand rules, maintenance becomes very heavy, and the program stays brittle in front of a case nobody foresaw. In the late 1980s, funding recedes: it is an “AI winter”.",
        ),
    ),
    question(
        id="rules-ajouter", level=3, source="history", figure="unforeseen",
        fr=direct(
            context="Une équipe veut reconnaître Ball et Crate sur de vraies photos avec des règles écrites à la main. À chaque photo ratée, quelqu'un ajoute une règle.",
            prompts=["Qu'est-ce qui limite cette méthode ?", "Pourquoi cette méthode ne suffit-elle pas sur de vraies photos ?"],
            answer="Chaque situation nouvelle demande un travail humain.",
            decoys=[
                "Le programme oublie ses règles les plus anciennes.",
                "Les règles s'écrivent seules après quelques photos.",
                "Une règle ne peut avoir qu'une seule condition.",
                "Le programme ne lit que des images en noir et blanc.",
                "L'ordinateur manque de mémoire pour garder les règles.",
                "Le programme apprend trop vite de ses erreurs.",
            ],
            card="Les règles écrites à la main ne s'améliorent que par le travail de leur auteur.",
            explanation="Un programme à base de règles n'apprend pas de ses erreurs : un humain doit comprendre ce qui a échoué, le formuler, et vérifier que la nouvelle règle ne contredit pas les anciennes. Sur de vraies photos, les situations sont trop variées pour être toutes prévues.",
        ),
        en=direct(
            context="A team wants to recognize Ball and Crate in real photos with rules written by hand. For each missed photo, someone adds a rule.",
            prompts=["What limits this method?", "Why is this method not enough on real photos?"],
            answer="Each new situation requires human work.",
            decoys=[
                "The program forgets old rules.",
                "Rules end up writing themselves.",
                "A rule can have a single condition at most.",
                "The program reads black and white images alone.",
                "The computer lacks memory to keep the rules.",
                "The program learns too fast from its errors.",
            ],
            card="Rules written by hand only improve through the work of their author.",
            explanation="A rule-based program does not learn from its errors: a human has to understand what failed, state it, and check that the new rule does not contradict the older ones. In real photos, the situations are too varied to be all foreseen.",
        ),
    ),
    question(
        id="rules-seuil", level=1, source="practice", figure="rule",
        fr=direct(
            context=None,
            prompts=["Comment le programme lit-il un fait comme « centre clair » dans l'image ?", "D'où vient un fait comme « coin sombre », lu dans l'image ?"],
            answer="Il compare un pixel au seuil.",
            decoys=[
                "Il reconnaît la forme du carré.",
                "Il compte les pixels.",
                "Il compare l'image à un exemple.",
                "Il demande à un humain.",
                "Il additionne deux pixels.",
                "Il cherche le contour de l'objet.",
            ],
            card="Le programme ne voit ni disque ni carré : il compare deux pixels au seuil.",
            explanation="Chaque pixel va de 0 (noir) à 9 (blanc). Le programme ne voit ni disque ni carré : il compare deux de ces nombres au seuil. Un pixel au-dessus du seuil donne un fait comme « centre clair », sinon « centre sombre ».",
        ),
        en=direct(
            context=None,
            prompts=["How does the program read a fact such as “center is light” in the image?", "Where does a fact such as “corner is dark”, read in the image, come from?"],
            answer="It compares a pixel with the threshold.",
            decoys=[
                "It recognizes the shape of the whole square.",
                "It counts the white pixels.",
                "It compares the image with an example.",
                "It asks a human for the name.",
                "It adds the two pixels together.",
                "It looks for the outline of the object.",
            ],
            card="The program sees neither a disc nor a square: it compares two pixels with the threshold.",
            explanation="Each pixel goes from 0 (black) to 9 (white). The program sees neither a disc nor a square: it compares two of these numbers with the threshold. A pixel above the threshold gives a fact such as “center is light”, otherwise “center is dark”.",
        ),
    ),
    question(
        id="rules-boucle", level=2, source="practice", figure="rule",
        fr=direct(
            context=None,
            prompts=["Le moteur d'inférence parcourt la liste des règles, puis recommence. Quand s'arrête-t-il ?", "À quel moment le moteur d'inférence cesse-t-il de relire les règles ?"],
            answer="Quand un passage n'ajoute plus de fait",
            decoys=[
                "Quand la première règle s'est appliquée",
                "Quand chaque règle a servi une fois",
                "Quand la liste a été lue une fois",
                "Quand un humain valide la réponse",
                "Quand deux règles se contredisent",
                "Quand la moitié des règles a servi",
                "Quand l'image a été lue une deuxième fois",
            ],
            card="Le moteur relit la liste des règles tant qu'un fait nouveau apparaît.",
            explanation="Le moteur d'inférence parcourt la liste, applique chaque règle dont toutes les conditions sont des faits connus, et recommence tant qu'un fait nouveau apparaît. Il s'arrête quand un passage entier n'ajoute plus aucun fait.",
        ),
        en=direct(
            context=None,
            prompts=["The inference engine goes through the list of rules, then starts again. When does it stop?", "At which point does the inference engine stop reading the rules again?"],
            answer="When a full pass adds no more facts",
            decoys=[
                "When the first rule has applied",
                "When each rule has been used once",
                "When the list has been read once",
                "When a human approves the answer",
                "When two rules contradict each other",
                "When half of the rules have been used",
                "When the image has been read a second time",
            ],
            card="The engine reads the list of rules again as long as a new fact appears.",
            explanation="The inference engine goes through the list, applies each rule whose conditions are all known facts, and starts again as long as a new fact appears. It stops when a full pass adds no more facts.",
        ),
    ),
    question(
        id="rules-decalee", level=2, source="practice", figure="unforeseen",
        code=DECALEE,
        checks=["corner == 0", "center == 9"],
        explanation_code=DECALEE_EXACT,
        fr=direct(
            context="Le {{or:seuil}} vaut 4. Les règles de la leçon reçoivent `shifted`, l'image de Crate décalée d'un pixel vers la droite et vers le bas.",
            prompts=["Que répond le programme ?", "Que fait le programme devant cette image ?"],
            answer="Il répond Ball.",
            decoys=[
                "Il répond Crate.",
                "Il répond Croix.",
                "Il répond Cadre.",
                "Il hésite.",
                "Il se tait.",
                "Il répond les deux noms.",
            ],
            card="Les règles lisent des {{ciel:pixels}} à une adresse fixe : un objet décalé d'un pixel change leur réponse.",
            explanation="Après le décalage, le {{ciel:pixel}} du coin tombe sur le fond noir et vaut 0, tandis que celui du centre vaut encore 9. Le programme conclut « objet », puis « Ball », puisque le coin est sombre. Ses règles lisent toujours les deux mêmes adresses, sans suivre l'objet.",
        ),
        en=direct(
            context="The {{or:threshold}} is 4. The rules of the lesson receive `shifted`, the image of Crate shifted by one pixel right and down.",
            prompts=["What does the program answer?", "What does the program do with this image?"],
            answer="It answers Ball.",
            decoys=[
                "It answers Crate.",
                "It answers Cross.",
                "It answers Frame.",
                "It hesitates.",
                "It stays silent.",
                "It answers both names.",
            ],
            card="The rules read {{ciel:pixels}} at a fixed address: an object shifted by one pixel changes their answer.",
            explanation="After the shift, the corner {{ciel:pixel}} falls on the black background and is 0, while the center one is still 9. The program concludes “object”, then “Ball”, since the corner is dark. Its rules always read the same two addresses, without following the object.",
        ),
    ),
    question(
        id="rules-inversee", level=3, source="practice", figure="unforeseen",
        code=INVERSEE,
        checks=["corner == 0", "center == 0", "inverted[0, 0] == 9"],
        explanation_code=INVERSEE_EXACT,
        fr=direct(
            context="Les règles de la leçon reçoivent `inverted`, avec un {{or:seuil}} de 4. Le programme ne donne aucune réponse, alors que le carré est bien visible.",
            prompts=["Quelle supposition de l'auteur des règles l'explique ?", "Qu'avait supposé l'auteur des règles, à tort ici ?"],
            answer="Un objet clair sur un fond sombre",
            decoys=[
                "Un objet sombre sur un fond clair",
                "Un objet placé au centre de l'image",
                "Un seuil plus haut que neuf",
                "Une image bien plus grande",
                "Un carré plus petit que le disque",
                "Un fond de la même teinte que l'objet",
            ],
            card="Une règle porte les suppositions de son auteur : ici, un objet clair sur un fond sombre.",
            explanation="Dans l'image inversée, le carré est noir : le {{ciel:pixel}} du centre vaut 0, donc il est lu comme sombre. La première règle demande « centre clair » et ne s'applique pas. Sans le fait « objet », ni la règle de Ball ni celle de Crate ne peuvent conclure.",
        ),
        en=direct(
            context="The rules of the lesson receive `inverted`, with a {{or:threshold}} of 4. The program gives no answer, although the square is clearly visible.",
            prompts=["Which assumption of the author of the rules explains it?", "What had the author of the rules assumed, wrongly here?"],
            answer="A light object on a dark background",
            decoys=[
                "A dark object on a light background",
                "An object placed at the center of the image",
                "A threshold higher than nine",
                "An image that is much larger",
                "A square smaller than the disc",
                "A background of the same shade as the object",
            ],
            card="A rule carries the assumptions of its author: here, a light object on a dark background.",
            explanation="In the inverted image, the square is black: the center {{ciel:pixel}} is 0, so it is read as dark. The first rule asks for “center is light” and does not apply. Without the “object” fact, neither the rule for Ball nor the one for Crate can conclude.",
        ),
    ),
    question(
        id="rules-exemples", level=2, source="practice", figure="examples",
        fr=direct(
            context=None,
            prompts=["Comment le programme à exemples choisit-il sa réponse ?", "Le programme à exemples n'a aucune règle. Comment nomme-t-il une image ?"],
            answer="Il prend le nom de l'exemple le plus proche.",
            decoys=[
                "Il prend le nom de l'exemple le plus éloigné.",
                "Il applique la règle écrite pour cet objet.",
                "Il compare deux pixels au seuil.",
                "Il prend le nom du premier exemple reçu.",
                "Il demande à un humain d'écrire une règle.",
                "Il fait la moyenne des deux exemples.",
                "Il garde le nom qui compte le plus de pixels différents.",
            ],
            card="Le programme à exemples donne le nom de l'exemple qui a le moins de pixels différents.",
            explanation="Ce programme n'a aucune règle. Il compte les pixels qui diffèrent de chaque exemple, puis prend le nom du plus proche, même si l'image n'est identique à aucun exemple. À égalité entre deux noms, rien ne les départage et il hésite.",
        ),
        en=direct(
            context=None,
            prompts=["How does the program with examples choose its answer?", "The program with examples has no rule. How does it name an image?"],
            answer="It takes the name of the closest example.",
            decoys=[
                "It takes the name of the farthest example.",
                "It applies the rule written for this object.",
                "It compares two pixels with the threshold.",
                "It takes the name of the first example received.",
                "It asks a human to write a rule.",
                "It averages the two examples.",
                "It keeps the name with the most differing pixels.",
            ],
            card="The program with examples gives the name of the example with the fewest different pixels.",
            explanation="This program has no rule. It counts the pixels that differ from each example, then takes the name of the closest one, even though the image is identical to no example. When two names are tied, nothing separates them and it hesitates.",
        ),
    ),
    question(
        id="rules-nouvelle", level=3, source="practice", figure="examples",
        fr=direct(
            context="Deux objets nouveaux, Croix et Cadre. Le programme à règles n'a que ses règles pour Ball et Crate ; le programme à exemples reçoit une image de chaque objet.",
            prompts=["Que faut-il au programme à règles pour reconnaître ces deux objets ?", "De quoi le programme à règles a-t-il besoin pour nommer Croix et Cadre ?"],
            answer="Qu'un humain écrive de nouvelles règles",
            decoys=[
                "Qu'on lui montre une image de chaque objet",
                "Qu'on baisse son seuil de moitié",
                "Qu'on relance le moteur d'inférence",
                "Qu'on lui laisse le temps d'apprendre",
                "Qu'on inverse les deux images",
                "Qu'on lui donne beaucoup plus d'exemples",
            ],
            card="Devant une tâche nouvelle, le programme à règles attend son auteur ; le programme à exemples s'adapte.",
            explanation="Les règles ne parlent que de Ball et Crate : montrer d'autres images au programme ne change rien, un humain doit écrire de nouvelles règles. Le programme à exemples n'a aucune règle : il garde une image de chaque objet et répond par le nom de la plus proche. Deux exemples lui suffisent ici.",
        ),
        en=direct(
            context="Two new objects, Cross and Frame. The program with rules only has its rules for Ball and Crate; the program with examples gets one image of each object.",
            prompts=["What does the program with rules need in order to recognize these two objects?", "What does the program with rules require to name Cross and Frame?"],
            answer="To get new rules written by a human",
            decoys=[
                "To be shown one image of each object",
                "To have its threshold halved",
                "To have the inference engine restarted",
                "To be given time to learn",
                "To have the two images inverted",
                "To be given many more examples",
            ],
            card="Facing a new task, the program with rules waits for its author; the program with examples adapts.",
            explanation="The rules only speak of Ball and Crate: showing the program other images changes nothing, a human has to write new rules. The program with examples has no rule: it keeps one image of each object and answers with the name of the closest one. Two examples are enough here.",
        ),
    ),
    question(
        id="rules-donnees", level=2, source="code", figure="rule",
        fr=direct(
            context=None,
            prompts=["Dans le script de la leçon, les règles sont des données, séparées du moteur. Que modifie-t-on pour ajouter une règle ?", "Dans le script de la leçon, que faut-il changer pour ajouter une règle ?"],
            answer="La liste des règles et rien d'autre",
            decoys=[
                "Le moteur qui applique les règles",
                "La fonction qui lit les pixels",
                "Le seuil et la liste des règles",
                "Le moteur et la liste des règles",
                "Les faits lus dans chaque image",
                "Le moteur puis la fonction qui lit les pixels",
                "Le seuil puis le moteur qui applique les règles",
            ],
            card="Les règles sont des données, séparées du code qui les applique : en ajouter une ne change pas le moteur.",
            explanation="Dans le script, `RULES` contient les règles et `infer` est le moteur d'inférence qui les enchaîne. Les règles sont des données, séparées du code qui les applique : pour en ajouter une, on complète la liste, sans toucher à `infer`.",
        ),
        en=direct(
            context=None,
            prompts=["In the script of the lesson, the rules are data, kept apart from the engine. What is changed to add a rule?", "In the script of the lesson, what has to change to add a rule?"],
            answer="The list of rules and nothing else",
            decoys=[
                "The engine that applies the rules",
                "The function that reads the pixels",
                "The threshold and the list of rules",
                "The engine and the list of rules",
                "The facts read in each image",
                "The engine then the function that reads the pixels",
                "The threshold then the engine that applies the rules",
            ],
            card="The rules are data, kept apart from the code that applies them: adding one does not change the engine.",
            explanation="In the script, `RULES` holds the rules and `infer` is the inference engine that chains them. The rules are data, kept apart from the code that applies them: to add one, we extend the list, without touching `infer`.",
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
]
