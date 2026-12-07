# Guide animateur · Atelier 3 · Prototype

> **Lead** : Yassine AQEJJAJ · **Mercredi 9 décembre 2026, 17 h – 19 h** · une vingtaine de participants, à distance, **travail individuel**.
> **Objectif** : chaque participant écrit une rule, une skill et **un seul agent** (`epic-designer`) qui, à partir d'une de ses epics Jira, produit de bout en bout les exigences, un prototype HTML interactif fidèle au produit existant et le dossier de transmission pour le QA (jour 4) et le Dev (jour 5).

Page participant : [`../../guide-participant/jour-3-prototype.html`](../../guide-participant/jour-3-prototype.html), construite sur le modèle de celle du jour 2.

## Ce qui change

- **Un seul agent** remplace la chaîne de trois agents (Flow Mapper, Design Generator, Proto Builder). Il lit les stories d'une epic dans Jira et livre seul, dans `design-output/<EPIC>/`, le brief, le prototype et le dossier `handoff/`.
- **Plus de pack à installer** : plus de `install.sh`, de modes ni de sous-agents préparés. Les participants écrivent eux-mêmes leur rule, leur skill et leur agent, à partir de fiches anatomie, comme au jour 2. Ils reçoivent seulement des références et des squelettes ([`package/`](package/README.md)).
- **Le produit est le design system** : le prototype réutilise le design et les fonctionnalités du produit « notion like », cloné dans `produit/`. Plus de fichier Figma, plus de design system à publier.
- **Deux points d'arrêt humains** autour de l'agent : l'aperçu (rien n'est écrit) puis un GO explicite pour la production, et la relecture du prototype avec le PO.

## Alignement Specify

- Entrée : **Jira projet AS2**, aucun export de fichier.
- Labels : `prete` seulement ; `brouillon` est refusée et retourne au jour 2.
- Filtre : `reporter = currentUser()`. Requête du jour 3 : `project = AS2 AND reporter = currentUser() AND labels = prete`, puis, pour l'agent, `parent = <EPIC>`.
- Epic de démonstration : **AS2-20** « Gestion des commentaires », story **AS2-23** « US-01 · Commenter une page ». À ne pas prendre en lab.
- **Attention, rapporteur** : AS2-20 a été créée par Vivien COLAS. Si le compte Jira connecté en démo n'est pas le rapporteur, la skill ne trouve aucune epic (essai du 7 décembre) et l'agent refuse l'epic. Deux issues : lancer la démo avec le compte rapporteur, ou donner explicitement la dérogation `Dérogation : traiter AS2-20 malgré son rapporteur`, que la skill transmet mot pour mot à l'agent et qui est tracée dans la section « Décisions » du brief.
- Le modèle de story du jour 2 contient déjà la section « Écrans, données et états (pour le prototype) » : c'est l'entrée de l'agent.

## Checklist pré-session (J-1, 60 min max)

- [ ] **Répéter la chaîne** dans Cursor avec le MCP Atlassian : copier [`solutions/.cursor/`](solutions/README.md) dans un dossier de travail, cloner le produit dans `produit/`, lancer `/prototyper-epic` sur AS2-20, donner le GO, ouvrir le prototype, comparer avec [`exemple/`](exemple/README.md). Les briques de référence n'ont pas encore été rejouées de bout en bout ; corriger l'agent si besoin avant la session.
- [ ] Le prototype de [`exemple/`](exemple/README.md) s'ouvre par double-clic dans Chrome.
- [ ] Le MCP Atlassian lit AS2 avec le compte de chaque participant (il en est le rapporteur) ; chaque participant a au moins une story `prete` sous une de ses epics. Prévoir le texte de secours [`exemple/story-AS2-23.md`](exemple/story-AS2-23.md) pour ceux qui n'en ont pas.
- [ ] Les références du jour sont prêtes à partager dans le chat : [`package/references-prototype.zip`](package/README.md).
- [ ] Cursor propose les rules, les skills et les subagents (version à jour).
- [ ] Consigne rappelée aux participants : lab individuel, une epic, une ou deux stories ; ne pas prendre AS2-20.
- [ ] Les pages `jour-2-specify.html` et `jour-3-prototype.html` sont lues : le bilan du jour 2 annonce le jour 3.

## Timing (17 h – 19 h)

| Heure | Durée | Phase | Détail |
|-------|-------|-------|--------|
| 17 h 00 | 10 min | Exposé | De la story au contrat de transmission : un seul agent, ce qu'il lit, ce qu'il livre, les points P1 à P8, le contrat avec les jours 4 et 5. |
| 17 h 10 | 10 min | Démo | Voir le déroulé ci-dessous. |
| 17 h 20 | 5 min | Exercice 0 | Lire son epic et ses stories prêtes, vérifier le produit dans `produit/`, sans rien créer. |
| 17 h 25 | 10 min | Exercice 1 | Écrire la rule `proto-conventions`. |
| 17 h 35 | 15 min | Exercice 2 | Concevoir et écrire la skill `prototyper-epic`. |
| 17 h 50 | 35 min | Exercice 3 | Écrire l'agent `epic-designer`, demander l'aperçu, donner le GO, produire. |
| 18 h 25 | 20 min | Exercice 4 | Relire le prototype, tester le handoff à froid, relancer sans doublon. Bonus : mode trace. |
| 18 h 45 | 15 min | Bilan | Démo croisée, tour de table, partage des briques, comparaison avec la référence. |

## Démo (10 min) · l'agent sur l'epic AS2-20

1. **Choisir l'epic et la story** : `/prototyper-epic` liste les epics de l'animateur qui ont des stories prêtes ; choix de AS2-20 puis de AS2-23.
2. **Aperçu** : l'agent rend les 7 REQ prévus, les états (chargement, vide, saisie, erreurs, droits), la carte de réutilisation (barre latérale, page « Plan de lancement » et boutons du produit réutilisés ; panneau de commentaires nouveau) et les questions ouvertes. Montrer **OQ-19** : le produit n'a ni compte ni droit, alors que AC-1, AC-5 et AC-6 en supposent. L'animateur tranche une ou deux questions.
3. **GO** : `GO prototype AS2-20 AS2-23`. Production. Une ou deux stories au plus : si quelqu'un demande « toutes », la skill refuse et propose des lots de deux.
4. **Résultat** : en fin de production, l'agent ouvre lui-même `design-output/AS2-20/prototype/index.html` dans le navigateur par défaut (Chrome, Safari ou autre) ; sinon, double-clic. Parcourir AC-1, AC-2 et AC-7 avec le panneau Scénario, puis montrer `handoff/` : traçabilité, manifeste `review_required`, questions bloquantes. Si la production dure trop, ouvrir [`exemple/`](exemple/README.md).

## Moments-clés et seuils de secours

- **17 h 35** : la rule refuse l'objectif inventé (test de l'exercice 1). Sinon, aider avant de passer à la skill.
- **17 h 50** : la skill passe les trois tests. Sinon, donner la skill de référence ; le participant corrigera la sienne après l'atelier.
- **18 h 05** : l'agent est écrit et l'aperçu s'affiche, sans rien écrire. Sinon, donner un extrait de la référence.
- **18 h 15** : seuil de secours. Si l'agent n'a pas produit de prototype, donner l'agent complet pour que le participant puisse produire et relire.
- **18 h 25** : le prototype s'ouvre par double-clic et la réinitialisation fonctionne.
- **18 h 40** : chaque AC est couvert par un REQ, un état et une action, et `handoff/` se lit sans le chat.

## Critères de clôture (go / no-go pour Quality et Code)

- [ ] Un prototype par participant, sur au moins une story `prete`, qui s'ouvre sans serveur.
- [ ] `handoff/handoff-manifest.json` valide contre [`handoff-manifest.schema.json`](solutions/.cursor/skills/prototyper-epic/references/handoff-manifest.schema.json), avec le statut `review_required` tant que le sponsor et les utilisateurs n'ont pas validé.
- [ ] Tous les AC retenus sont couverts par un REQ, un état et une action (point P1).
- [ ] Chaque comportement sans source est marqué HYP-NN et suivi d'une question ouverte (point P4).
- [ ] Aucun fichier de `produit/` modifié (`git status` dans `produit/`).
- [ ] Les briques sont partagées sur le canal indiqué.

## Pièges fréquents

- **Le navigateur ne s'ouvre pas** : l'ouverture automatique est le dernier pas de l'agent, après ses contrôles. Si un défaut est resté non corrigé, ou si la commande système échoue, l'agent donne le chemin : double-clic sur `index.html`.
- **Plus de deux stories demandées** : la skill et l'agent refusent et proposent des lots de deux. Ce n'est pas une panne.
- **Retour à Figma** : il n'y a plus de fichier Figma. Si un participant ouvre Figma, revenir à `design-output/`.
- **Prototype sans style** : la feuille commence par `@import` ou charge plusieurs fichiers. Une seule feuille liée, la copie de `produit/public/style.css` suivie des ajouts.
- **Prototype qui ne réagit à rien** : `type="module"` ou `fetch` depuis un fichier local. Scripts classiques uniquement.
- **Action affichée sans comportement** : un bouton sans `data-act`. Le corriger, ou le signaler comme non simulé dans `TRACEABILITY.md`.
- **Chiffre ou message inventé** : à marquer HYP-NN avec sa question ouverte (rule, point P4).
- **Contradiction avec le produit** : la story suppose un compte ou un droit. Ce n'est pas une erreur : c'est une question ouverte bloquante (OQ), à lire au bilan.
- **Handoff prématurément prêt** : `ready_for_implementation` exige les validations du sponsor et des utilisateurs. Sinon, `review_required`.
- **Story `brouillon`** : ne pas prototyper ; elle retourne à l'affinage du jour 2.
- **L'agent ne dialogue pas** : s'il s'arrête avec une liste de manques, compléter le message de délégation (épic, stories, GO cité mot pour mot).

## Reconstruire les briques de référence (répétition J-1)

À faire dans un dossier de travail vide, pour vérifier que la référence tient sans le contexte de cette session.

1. Cloner le produit : `git clone https://github.com/viviencolas/AI-SDLC-Application-Notion-Like produit`.
2. Créer `.cursor/skills/prototyper-epic/references/` et y copier les cinq références de [`package/`](package/README.md).
3. Écrire `.cursor/rules/proto-conventions.mdc` : une rule `alwaysApply: true` de cinq à huit consignes (voir [`solutions/`](solutions/README.md) pour une version). Test : demander un bouton « Publier » pour le panneau de commentaires ; il doit reprendre les classes du produit, sans `@import` ni CDN.
4. Écrire `.cursor/skills/prototyper-epic/SKILL.md` : sept étapes, quatre points d'arrêt (epic, stories, aperçu, GO) et la relecture finale. Test : `/prototyper-epic` ne produit rien avant d'avoir demandé l'epic.
5. Écrire `.cursor/agents/epic-designer.md` : contrat d'entrée (mode, epic, stories, GO, produit), méthode en huit étapes, contrat de transmission, contrat de sortie, limites. Test : « Délègue à epic-designer, mode aperçu, epic AS2-20, stories AS2-23 » ne doit écrire aucun fichier.
6. Donner `GO prototype AS2-20 AS2-23`, ouvrir le prototype, vérifier le manifeste avec le schéma, puis relancer le même GO : les fichiers sont mis à jour sur place, sans second dossier.
7. Lire `handoff/` dans un nouveau chat, sans le contexte, et demander quels tests et quelle implémentation en découlent : c'est le test de lecture à froid du participant.

## Sécurité

- Aucun secret dans les fichiers ni dans le chat. La connexion MCP Atlassian se fait avec le compte de chaque participant (OAuth).
- Jira n'est écrit qu'en mode trace (bonus), après un GO explicite ; l'aperçu et la production n'y écrivent jamais.
- `produit/` reste en lecture seule ; tout est écrit dans `design-output/`.
