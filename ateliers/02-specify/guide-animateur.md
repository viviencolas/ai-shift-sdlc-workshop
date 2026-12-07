# Guide animateur · Atelier 2 · Specify

Mardi 8 décembre 2026, 2 h 15 à distance · animateur : Vivien COLAS ·
une vingtaine de participants, en individuel.

Le guide formateur détaillé (échelle d'aide, réponses attendues,
diagnostics, texte exact de l'epic de démonstration, briques de
référence en annexe) est privé : il n'est pas dans ce dépôt public.
Demandez-le à l'animateur.

## Objectif

Chaque participant découpe une de ses epics du jour 1 en user stories
exploitables par un agent, avec trois briques qu'il écrit lui-même : la
rule `us-redaction`, la skill `refinement-us` et le subagent
`jira-story-publisher`, qui contrôle à froid chaque story, décide de
son label (`prete` ou `brouillon`) et la publie dans Jira. Aucune
estimation n'est produite. La commande `/publier` est le seul bonus.

## Déroulé

| Repère | Durée | Activité | Support |
|---|---|---|---|
| 00:00 | 20 min | Exposé : de l'epic aux user stories, affiner et rendre nos US Ready (contrôles C1 à C10) | [Première partie](supports/support-premiere-partie.html) |
| 00:20 | 10 min | Démonstration de la chaîne sur l'epic de démonstration | Première partie |
| 00:30 | 5 min | Pause, puis exercice 0 : lire son epic | Première partie |
| 00:35 | 10 min | Exercice 1 : la rule | [Deuxième partie](supports/support-deuxieme-partie.html) |
| 00:45 | 25 min | Exercice 2 : la skill | Deuxième partie |
| 01:10 | 25 min | Exercice 3 : affiner son epic en jouant le PO | Deuxième partie |
| 01:35 | 25 min | Exercice 4 : le contrôleur-publieur | Deuxième partie |
| 02:00 | 15 min | Bilan : requête du jour 3, tour de table, partage | Deuxième partie |

Seuil de secours : un participant dont la skill ne passe pas encore le
premier test à 01:10 reçoit la skill de référence
([`solutions/`](solutions/README.md)), pour ne pas perdre l'affinage.

## Liste de contrôle de la veille

- [ ] Chaque participant est le rapporteur d'au moins une epic [AS2](https://one-atlas-jghm.atlassian.net/jira/software/projects/AS2/list?jql=project%20%3D%20AS2%20ORDER%20BY%20cf%5B10019%5D%20ASC) créée au jour 1.
- [ ] L'epic de démonstration est la copie d'AS2-3 « Gestion des commentaires » décrite dans le guide formateur : elle existe dans [AS2](https://one-atlas-jghm.atlassian.net/jira/software/projects/AS2/list?jql=project%20%3D%20AS2%20ORDER%20BY%20cf%5B10019%5D%20ASC), l'animateur en est le rapporteur, et elle ne porte ni l'étiquette `prete` ni l'étiquette `brouillon`.
- [ ] Un chat de démonstration est prêt, avec US-02 déjà affinée.
- [ ] Aucune story en double sous l'epic de démonstration ; les données de test `prete` et `brouillon` sont nettoyées.
- [ ] La démo et la chaîne de référence ont été répétées sur une epic de test.
- [ ] Le logigramme de Humanizing Work s'affiche dans le support de la première partie (il est chargé depuis le site de l'auteur).
- [ ] Le canal de partage des briques est créé.
- [ ] Le rappel est prêt : chaque participant travaille dans le projet Cursor créé au jour 1 (le même dossier de travail toute la semaine), jamais dans un nouveau dossier ni dans le dépôt de l'atelier. Le dire à l'ouverture et à la pause.
- [ ] Le lien du projet Jira [AS2](https://one-atlas-jghm.atlassian.net/jira/software/projects/AS2/list?jql=project%20%3D%20AS2%20ORDER%20BY%20cf%5B10019%5D%20ASC) est prêt à coller dans le chat de la visioconférence, avec celui du guide participant.
- [ ] Le mode présentateur (touche P ou S) est testé sur les deux écrans, avec les deux supports : [`supports/README.md`](supports/README.md).
- [ ] Le guide participant publié est la version à jour : [`../../guide-participant/jour-2-specify.html`](../../guide-participant/jour-2-specify.html).

## Test de sortie

Au bilan, chaque participant lance la requête du jour 3, dans la recherche
avancée de [Jira AS2](https://one-atlas-jghm.atlassian.net/jira/software/projects/AS2/list?jql=project%20%3D%20AS2%20ORDER%20BY%20cf%5B10019%5D%20ASC) ou par le MCP, et obtient au moins une story :

```text
project = AS2 AND reporter = currentUser() AND labels = prete
```
