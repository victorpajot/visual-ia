"""Un petit fichier de questions, pour les tests du générateur, de l'audit et du moteur.

Il produit tests/quiz/exemple.json (python/tests/test_quiz.py vérifie que ce fichier est à jour).
Les vraies questions des leçons sont dans python/quiz/lecons/.
"""

from quiz.model import api_question, question, statements

LESSON = "exemple"

COMPTER = """
import numpy as np

image = np.array([[0, 9, 9], [0, 9, 0]])
bright = image > 4
print(bright.sum())
"""

FORME = """
import numpy as np

image = np.array([[0, 9, 9], [0, 9, 0]])
print(image.shape, image[0, 2])  # (2, 3) 9
"""

QUESTIONS = [
    question(
        id="exemple-pixel",
        level=1,
        source="concept",
        figure="grille",
        fr=statements(
            prompts=["Laquelle de ces affirmations sur les {{ciel:pixels}} est vraie ?", "Une seule de ces phrases décrit correctement un {{ciel:pixel}}. Laquelle ?"],
            reverse="Laquelle de ces affirmations sur les {{ciel:pixels}} est fausse ?",
            truths=[
                "Deux pixels d'une image n'ont jamais la même adresse.",
                "La valeur d'un pixel se lit avec sa ligne et sa colonne.",
                "La valeur d'un pixel gris tient dans un seul nombre.",
                "Un pixel noir et un pixel blanc diffèrent par leur valeur.",
            ],
            falsehoods=[
                "Deux pixels de la même image ont parfois la même adresse.",
                "La valeur d'un pixel gris est toujours celle de son voisin.",
                "Changer la valeur d'un pixel déplace ce pixel dans l'image.",
                "Un pixel noir ne contient aucune valeur que l'on puisse lire.",
                "La colonne d'un pixel se déduit de sa seule valeur.",
                "La valeur d'un pixel est le nombre de lignes de l'image.",
            ],
            why=(
                "Pourquoi deux pixels ne partagent-ils pas la même adresse ?",
                "Une ligne et une colonne se croisent à un seul endroit.",
                [
                    "La valeur de chaque pixel est différente des autres valeurs.",
                    "L'image range ses pixels du plus sombre au plus clair.",
                    "L'adresse est tirée au hasard à l'ouverture de l'image.",
                    "L'adresse contient la valeur du pixel et celle du fond.",
                ],
            ),
            card="Un {{ciel:pixel}} a une adresse, sa ligne et sa colonne, et une valeur.",
            explanation="L'adresse d'un {{ciel:pixel}} est faite de sa ligne et de sa colonne, qui ne se croisent qu'à un endroit de l'image. Sa valeur est une information à part : la changer ne déplace pas le pixel, et deux pixels peuvent avoir la même.",
        ),
        en=statements(
            prompts=["Which of these statements about {{ciel:pixels}} is true?", "Only one of these sentences describes a {{ciel:pixel}} correctly. Which one?"],
            reverse="Which of these statements about {{ciel:pixels}} is false?",
            truths=[
                "Two pixels of one image never have the same address.",
                "The value of a pixel is read with its row and its column.",
                "The value of a gray pixel fits in a single number.",
                "A black pixel and a white one have different values.",
            ],
            falsehoods=[
                "Two pixels of the same image can share the same address.",
                "The value of a gray pixel is always that of its neighbour.",
                "Changing the value of a pixel moves that pixel in the image.",
                "A black pixel holds no value that anyone can read.",
                "The column of a pixel is deduced from its value alone.",
                "The value of a pixel is the number of rows of the image.",
            ],
            why=(
                "Why do two pixels not share the same address?",
                "A row and a column cross at a single image cell.",
                [
                    "The value of each pixel differs from all of the others.",
                    "The image sorts its pixels from dark to bright.",
                    "The address is drawn at random on opening the image.",
                    "The address holds the value of the pixel and its row.",
                ],
            ),
            card="A {{ciel:pixel}} has an address, its row and its column, and a value.",
            explanation="The address of a {{ciel:pixel}} is made of its row and its column, which cross at a single place in the image. Its value is a separate piece of information: changing it does not move the pixel, and two pixels can have the same one.",
        ),
    ),
    api_question(
        id="exemple-compter",
        level=2,
        source="practice",
        figure="grille",
        code=COMPTER,
        numeric=True,
        decoys=["0", "1", "2", "4", "5", "6"],
        truths=["image.size == 6", "bright[0, 1] == True", "image[1, 1] == 9", "image.max() == 9"],
        falsehoods=["image.size == 9", "bright[0, 0] == True", "image[1, 2] == 9"],
        fr=dict(
            prompts=["Quel nombre ce script affiche-t-il ?", "Que vaut `bright.sum()` à la fin de ce script ?"],
            reverse="Après ce script, laquelle de ces comparaisons est fausse ?",
            card="`(image > 4).sum()` compte les {{ciel:pixels}} dont la valeur dépasse le seuil.",
            explanation="`image > 4` rend un tableau de la même taille, avec `True` pour chaque {{ciel:pixel}} au-dessus du seuil. `sum()` compte les `True` : deux sur la première ligne et un sur la seconde.",
        ),
        en=dict(
            prompts=["What number does this script print?", "What is `bright.sum()` at the end of this script?"],
            reverse="After this script, which of these comparisons is false?",
            card="`(image > 4).sum()` counts the {{ciel:pixels}} whose value is above the threshold.",
            explanation="`image > 4` returns an array of the same size, with `True` for each {{ciel:pixel}} above the threshold. `sum()` counts the `True` values: two on the first row and one on the second.",
        ),
    ),
    question(
        id="exemple-forme",
        level=3,
        source="practice",
        figure="grille",
        code=FORME.replace("  # (2, 3) 9", ""),
        checks=["image.shape == (2, 3)", "bool(image[0, 2] == 9)"],
        explanation_code=FORME,
        fr=statements(
            context="Ce script affiche `(2, 3) 9`, alors qu'un collègue attendait `(3, 2) 0`.",
            prompts=["Laquelle de ces affirmations l'explique ?", "Une seule de ces affirmations sur ce script est vraie. Laquelle ?"],
            reverse="Laquelle de ces affirmations sur ce script est fausse ?",
            truths=[
                "NumPy donne le nombre de lignes avant celui des colonnes.",
                "L'écriture `image[0, 2]` lit la première ligne et la troisième colonne.",
                "L'image a deux lignes de trois pixels chacune.",
            ],
            falsehoods=[
                "NumPy donne le nombre de colonnes avant celui des lignes.",
                "L'écriture `image[0, 2]` lit la troisième ligne et la première colonne.",
                "L'image a trois lignes de deux pixels chacune.",
                "NumPy range les dimensions de la plus petite à la plus grande.",
                "L'écriture `image[0, 2]` lit la somme des deux premières colonnes de l'image.",
                "L'image a six lignes d'un seul pixel, rangées par valeur.",
            ],
            card="Dans NumPy, la ligne vient avant la colonne.",
            explanation="`shape` donne d'abord le nombre de lignes, puis le nombre de colonnes. `image[0, 2]` suit le même ordre : la ligne d'indice zéro, puis la colonne d'indice deux, donc le dernier {{ciel:pixel}} de la première ligne.",
        ),
        en=statements(
            context="This script prints `(2, 3) 9`, while a colleague expected `(3, 2) 0`.",
            prompts=["Which of these statements explains it?", "Only one of these statements about this script is true. Which one?"],
            reverse="Which of these statements about this script is false?",
            truths=[
                "NumPy gives the number of rows before that of columns.",
                "The call `image[0, 2]` reads the first row and the third column.",
                "The image has two rows of three pixels each.",
            ],
            falsehoods=[
                "NumPy gives the number of columns before that of rows.",
                "The call `image[0, 2]` reads the third row and the first column.",
                "The image has three rows of two pixels each.",
                "NumPy sorts the dimensions from the smallest to the largest.",
                "The call `image[0, 2]` reads the sum of the first two columns of the image.",
                "The image has six rows of a single pixel, sorted by value.",
            ],
            card="In NumPy, the row comes before the column.",
            explanation="`shape` gives the number of rows first, then the number of columns. `image[0, 2]` follows the same order: the row of index zero, then the column of index two, so the last {{ciel:pixel}} of the first row.",
        ),
    ),
]
