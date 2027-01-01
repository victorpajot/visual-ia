# Visual IA

Comprendre l'intelligence artificielle visuellement, une notion à la fois, en suivant son histoire.

Une web app pour les graphistes et les gens de production : chaque leçon part du problème que la précédente
laisse ouvert, des règles écrites à la main jusqu'aux agents et à la génération d'images. Des schémas à
manipuler, de petits nombres calculés pas à pas, et le code Python qui fait la même chose.

Site : https://ia.victorpajot.com

Même philosophie et même gabarit de leçon que [visual-raytracing](https://github.com/victorpajot/visual-raytracing)
et [visual-usd](https://github.com/victorpajot/visual-usd).

## Licence

[CC0 1.0](LICENSE). Aucun crédit requis.

## Développement

```sh
npm install
npm run dev        # app sur http://localhost:5173
npm test           # tests unitaires (Vitest), dont « fixtures à jour »
npm run fixtures   # régénère fixtures/lecons.json après avoir modifié une leçon ou le moteur

npm run test:quiz  # les tests du moteur du quiz seuls (lancés avant chaque commit, voir .githooks)
npm run quiz       # régénère le JSON des questions du quiz, puis lance l'audit des QCM

cd python
pip install -r requirements.txt
pytest -q          # scripts des leçons, parité avec le moteur TypeScript, contenu et audit du quiz
```

## Organisation

- `src/engine/` : les petits modèles en TypeScript qui font tourner les schémas et les démos. `images.ts` : les images 8 x 8 du fil rouge.
- `src/lessons/` : une leçon = un dossier `src/lessons/<nn>-<id>/index.ts` (contrat dans `types.ts`), découvert automatiquement.
  - `plan.ts` : le sommaire (parties, chapitres et leçons, prêtes ou à venir).
  - Un complément (`complementOf: '<id de sa leçon>'`, ex. `00b-animals-groups`) est une page hors numérotation : Histoire et quiz seulement. Elle peut découper son Histoire en plusieurs étapes du menu « Étape », une par période (`texts.history.steps` : `label`, `title`, `intro`, `open` ; les repères d'une étape sont ceux de la période de même rang). Sa leçon y renvoie à la fin de son Histoire ; le sommaire et le menu Chapitre le listent tout en bas, sous « Pour aller plus loin », et « leçon suivante » ne passe pas par lui.
  - `blocks.ts` : les schémas qu'une leçon déclare dans son module (`figures`, `worked`, `controls`). `src/app/figures/Blocks.svelte` les dessine.
  - `lexicon.ts` : le lexique, source unique des définitions ; les leçons citent ses entrées par id.
- `src/app/` : le shell (Svelte 5) : routes `/fr` et `/en`, en-tête « Chapitre › Étape », onglets, panneau de réglages.
  - `demos/` : la démo de chaque leçon, un composant par leçon (`demos/index.ts`).
- `src/quiz/` : le moteur du quiz (tirage, rappels, séances, sauvegarde), sans dépendance à l'interface.
- `python/lecons/` : le script Python de chaque leçon, affiché dans l'app. En anglais, identique sur les pages françaises et anglaises.
- `python/quiz/` : les questions du quiz, écrites en Python, et l'audit des QCM (voir « Le quiz »).
- `fixtures/lecons.json` : ce que le moteur TypeScript trouve pour chaque leçon, avec ses réglages par défaut.

## Parité entre Python et TypeScript

Le lecteur lit du Python, mais les schémas et les démos tournent dans le navigateur, en TypeScript. Pour
qu'ils montrent la même chose, chaque leçon expose ses résultats des deux côtés : `results()` dans son
module, `results` dans son script. `npm run fixtures` écrit les premiers dans `fixtures/lecons.json`, et
`python/tests/test_lecons.py` lance le script, puis compare.

Les scripts utilisent NumPy, puis PyTorch à partir des réseaux profonds.

## Le fil rouge

Toutes les leçons travaillent sur les deux mêmes objets, Ball et Crate, repris du `shot.usda` de visual-usd :
des images de 8 x 8 pixels, de 0 (noir) à 9 (blanc). La partie 1 les reconnaît, la partie 2 écrit leur
légende, la partie 3 les génère.

| Leçon | Ce qu'elle ajoute |
| --- | --- |
| 0. Qu'est-ce que l'intelligence ? | les images `cross` et `frame`, une tâche que les règles n'ont pas prévue, et un programme qui répond d'après l'exemple le plus proche ; pas de script Python, ses calculs sont vérifiés par `tests/examples.test.ts` |
| 1. Des règles écrites à la main | les images `ball` et `crate`, les faits lus sur deux pixels, trois règles et le moteur qui les enchaîne ; trois images que les règles ratent |

## La page d'accueil

Une bannière, le bandeau des onglets, quatre tuiles (trois parties et le quiz) et les crédits. Les parties
regroupent les chapitres du sommaire (`parts` dans `src/lessons/plan.ts`) ; chacune a sa page, `/fr/partie-1`.
Les images (`public/home/*.webp`) sont dessinées par `tools/home-images/draw.py`.

Le bouton de la bannière dit « Commencer » à la première visite, puis « Continuer » : il rouvre la dernière
leçon et la dernière étape lues, gardées dans le navigateur (`localStorage`, clé `visual-ia:last`,
`src/app/lastRead.ts`). Le lexique, la méthode et la page des quiz ne comptent pas. Un second bouton
apparaît quand des rappels de quiz sont à faire aujourd'hui ; il ouvre la page des quiz.

## Écrire une leçon

Onglets : Histoire, Idée, Formule (si utile), Cas pratiques, Python, puis le quiz.

- Histoire : lue en premier, elle se comprend sans l'Idée. Elle donne le problème de départ, les repères (qui, quand, chaque date avec sa source), puis ce qui restait bloqué, que la leçon suivante reprend. Un repère peut porter un dessin (`figure`). L'Idée ne raconte pas de nouveau l'Histoire : elle donne ce qu'il faut retenir aujourd'hui.
- Idée : une ouverture facultative (`ideaIntro`), une conclusion facultative pour la suite du parcours (`ideaOutro`), et entre les deux 2 à 4 puces, une phrase clé en gras puis deux phrases au plus, aucun chiffre, un schéma sous chaque puce.
- Cas pratiques : pas à pas, une ligne nommée par valeur, un dessin par ligne, petites valeurs entières. Le dernier cas est la démo : le lecteur modifie l'exemple librement, sans refaire un cas précédent. Un cas peut aussi être une démo placée plus tôt (`demo` au lieu de `worked`, voir `CASE_DEMOS`).
- Python : absent si la leçon n'a rien à calculer (leçons 0 et 1). Sinon, le code le plus proche du concept, des noms explicites, tout en anglais.
- Une couleur par notion, la même dans les textes et les schémas (`src/app/theme.css`), jamais dans le code. Des poids s'affichent comme une image avec `signed` (bloc `pictures`) : or au-dessus de zéro, gris-bleu en dessous. Une série d'images de même taille se range à quatre par ligne avec `even`.
- Vocabulaire de production, analogies exactes ou rien, une simplification provisoire s'annonce comme telle.

## Le quiz

Chaque leçon a un quiz optionnel, un QCM à répétition espacée : une leçon est une compétence, qui se
gagne (8 questions, 6 bonnes réponses), s'entretient par des rappels à J+1, 3, 7, 14, 30, 90 puis 180
jours (4 questions, 3 bonnes réponses) et se perd sur un rappel raté ou trop en retard. Les questions
ratées vont sur un mur de révision et reviennent dès le lendemain. La progression est gardée dans le
navigateur du lecteur (`localStorage`), sans compte ni serveur. Une fois la compétence détenue, un second
bouton repose le quiz complet (8 questions) : réussi alors qu'un rappel est dû, il vaut ce rappel ; raté, ou
passé avant la date du rappel, il ne change rien.

- **Le moteur** (`src/quiz/`) ne connaît ni Svelte ni le navigateur : le jour courant, le hasard et le
  stockage lui sont passés en argument. `draw.ts` tire un passage (formulation, leurres, ordre, « Aucune
  de ces réponses », « pourquoi ? », réponse au clavier), `schedule.ts` programme les rappels,
  `session.ts` compose une séance et applique ses réponses, `store.ts` lit et écrit la sauvegarde.
- **La sauvegarde** est versionnée. Changer son format, c'est ajouter une migration dans `store.ts` et
  incrémenter `SAVE_VERSION` ; `tests/quiz/sauvegarde-v1.json` est une sauvegarde figée qui doit toujours se relire.
- **Les questions** s'écrivent en Python, dans `python/quiz/lecons/qNN_<id>.py`, avec les fonctions de
  `python/quiz/model.py`. `npm run quiz` en fait `src/quiz/content/<id>.json`. La bonne réponse d'une
  question de code est la sortie du script exécuté, jamais une valeur recopiée.
- **L'audit** (`python/quiz/audit.py`) refuse un QCM qui se devine à sa forme : bonne réponse la plus
  longue, choix de formes différentes, « toutes ces réponses », valeur chiffrée isolée. Il joue aussi des
  stratégies de devinette (« le plus long », « celui qui nuance », « la valeur du milieu »…) sur tous les
  tirages possibles : chacune doit rester près du hasard. `python -m quiz.audit --longueurs` aide à équilibrer.

Écrire une question : un énoncé avec son contexte, au moins deux formulations à l'endroit et une à
l'envers (« laquelle est fausse ? »), au moins six leurres plausibles tirés des erreurs fréquentes, de
même longueur et de même forme que la bonne réponse, une fiche d'une phrase et une explication longue.
De 8 à 20 questions par leçon, sur trois niveaux : reconnaître, prédire, diagnostiquer.

Une question directe (`direct()` dans `model.py`, quiz de la leçon 0) se passe de la forme à l'envers :
l'énoncé pose une vraie question et nomme son sujet (« Pour Aristote, qu'est-ce qui permet d'atteindre le
vrai ? »), la bonne réponse est courte, et les mauvaises réponses, de même forme, viennent des autres
notions de la leçon et n'en diffèrent que sur un point. Ses listes `reverse` sont vides : le moteur ne
la retourne pas.

- **L'interface** (`src/app/quiz/`) : l'onglet Quiz de chaque leçon, la page `/fr/quiz` (séance sur les
  thèmes que le lecteur coche, lus ou non, compétences, mur de révision), la correction après chaque
  réponse et le bilan avec la courbe de l'oubli. Une question à l'envers s'annonce en rouge, et sa
  correction étiquette chaque phrase « vraie » ou « fausse ».
- **Essayer les rappels sans attendre** : `?jour=N` dans l'URL avance la date de N jours (`/fr/quiz?jour=1`
  pour le premier rappel). La sauvegarde n'est pas modifiée par ce réglage, seulement par les réponses.

Une nouvelle leçon arrive avec son quiz : un test échoue si une leçon en ligne n'a pas son fichier de
questions. Pour l'écrire, viser des affirmations vraies et fausses de longueurs entremêlées dans les deux
langues, sans virgule ni mot absolu d'un seul côté ; les mauvaises raisons d'un « pourquoi ? » doivent
être fausses, pas seulement hors sujet. Une affirmation fausse l'est dès son début : pas de fait vrai
suivi d'une raison fausse (« le script affiche 3 car… »), le lecteur y reconnaît le fait et la croit
vraie. Une formulation à l'envers contient le mot « fausse » (« false »), que l'interface souligne.
