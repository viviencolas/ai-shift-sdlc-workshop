# Guide animateur · Atelier 2 · Specify

Mardi 8 décembre 2026, 2 h 15 à distance · animateur : Vivien COLAS ·
une vingtaine de participants, en individuel.

Le guide formateur détaillé (échelle d'aide, réponses attendues,
diagnostics, texte exact de l'epic de démonstration, briques de
référence en annexe) est privé : il n'est pas dans ce dépôt public.
Demandez-le à l'animateur.

## Objectif

Chaque participant découpe une de ses epics du jour 1 en user stories
exploitables par un agent, avec trois briques qu'il crée avec les prompts du guide : la
rule `us-redaction`, la skill `refinement-us` et le subagent
`jira-story-publisher`, qui contrôle à froid chaque story, décide de
son label (`prete` ou `brouillon`) et la publie dans Jira. Aucune
estimation n'est produite.

## Déroulé

| Repère | Durée | Activité | Support |
|---|---|---|---|
| 00:00 | 20 min | Exposé : de l'epic aux user stories, affiner et rendre nos US Ready (contrôles C1 à C10) | [Première partie](supports/support-premiere-partie.html) |
| 00:20 | 10 min | Démonstration de la chaîne sur l'epic de démonstration | Première partie |
| 00:30 | 5 min | Repères (ouvrir son espace), puis exercice 0 : lire son epic | Première partie |
| 00:35 | 10 min | Exercice 1 : la rule | [Deuxième partie](supports/support-deuxieme-partie.html) |
| 00:45 | 25 min | Exercice 2 : la skill | Deuxième partie |
| 01:10 | 25 min | Exercice 3 : affiner son epic en jouant le PO | Deuxième partie |
| 01:35 | 25 min | Exercice 4 : le contrôleur-publieur | Deuxième partie |
| 02:00 | 15 min | Bilan : requête du jour 3, tour de table, partage | Deuxième partie |

## Liste de contrôle de la veille

- [ ] Chaque participant a au moins une epic [AS2](https://one-atlas-jghm.atlassian.net/jira/software/projects/AS2/list?jql=project%20%3D%20AS2%20ORDER%20BY%20cf%5B10019%5D%20ASC) qui lui est assignée ou dont il est le rapporteur : sa copie de l'epic AS2-3 (label `copie-AS2-3`) ou une epic créée au jour 1.
- [ ] L'epic de démonstration est la copie d'AS2-3 « Gestion des commentaires » décrite dans le guide formateur : elle existe dans [AS2](https://one-atlas-jghm.atlassian.net/jira/software/projects/AS2/list?jql=project%20%3D%20AS2%20ORDER%20BY%20cf%5B10019%5D%20ASC), l'animateur en est le rapporteur, et elle ne porte ni l'étiquette `prete` ni l'étiquette `brouillon`.
- [ ] Un chat de démonstration est prêt, avec US-02 déjà affinée.
- [ ] Aucune story en double sous l'epic de démonstration ; les données de test `prete` et `brouillon` sont nettoyées.
- [ ] La démo et la chaîne de référence ont été répétées sur une epic de test.
- [ ] Le logigramme de Humanizing Work s'affiche dans le support de la première partie (il est chargé depuis le site de l'auteur).
- [ ] Le canal de partage des briques est créé.
- [ ] Chaque participant se connecte à [cursor.com/agents](https://cursor.com/agents) avec son adresse @devoteam.com, dans l'équipe Devoteam, avec une offre qui inclut les agents cloud et Origin (pas Free ni Plus). Le mode de confidentialité de l'équipe n'est pas l'ancien mode (legacy), qui bloque Origin.
- [ ] Les membres ont le droit de créer un dépôt dans l'espace Origin `devoteam-ai-sdlc` ; sinon, l'animateur crée un dépôt privé `ai-shift-prénom` par participant et l'y invite.
- [ ] Chaque participant a connecté le plugin Atlassian pour le cloud (connexion distincte de celle de l'app, site one-atlas-jghm) ; le prévoir dans le message de la veille, avec l'étape 1.2 du guide.
- [ ] Une limite de dépense est posée pour les agents cloud de l'équipe, et le coût d'une journée a été estimé lors de la répétition.
- [ ] Le rappel est prêt : chaque participant choisit son setup en haut du guide (« Mon setup ») et garde le même espace toute la journée. Cloud web : son dépôt et la branche `main` (celui du jour 1 s'il l'a fait sur le web), en gardant la ligne « Enregistre-le ensuite sur la branche main » des prompts. Projet local + GitHub : le chat de son Projet Grok Build du jour 1 (rubrique Projects de la barre latérale, jamais « New Chat »). Le dire à l'ouverture et à la slide des repères (00:30).
- [ ] Pour le setup Cloud web, l'animateur connaît l'enchaînement réel de l'étape 1.2 : « Start from scratch », « Create Repo » sous la conversation, « Other » puis `ai-shift-prénom`, « Next », « Private », « Create repository ».
- [ ] Le lien du projet Jira [AS2](https://one-atlas-jghm.atlassian.net/jira/software/projects/AS2/list?jql=project%20%3D%20AS2%20ORDER%20BY%20cf%5B10019%5D%20ASC) est prêt à coller dans le chat de la visioconférence, avec celui du guide participant.
- [ ] Le mode présentateur (touche P ou S) est testé sur les deux écrans, avec les deux supports : [`supports/README.md`](supports/README.md).
- [ ] Le guide participant publié est la version à jour : [`../../guide-participant/jour-2-specify.html`](../../guide-participant/jour-2-specify.html).

## Test de sortie

Au bilan, chaque participant lance la requête du jour 3, dans la recherche
avancée de [Jira AS2](https://one-atlas-jghm.atlassian.net/jira/software/projects/AS2/list?jql=project%20%3D%20AS2%20ORDER%20BY%20cf%5B10019%5D%20ASC) ou par le MCP, et obtient au moins une story :

```text
project = AS2 AND reporter = currentUser() AND labels = prete
```
