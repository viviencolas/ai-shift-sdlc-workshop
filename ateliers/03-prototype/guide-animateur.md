# Guide facilitateur — Atelier 3 · Prototype

> **Lead** : Yassine AQEJJAJ · **Mercredi 17 h – 19 h** · 20 participants, travail individuel.
> **Objectif** : chaque participant fait passer 1 à 2 stories `prete` dont il est le rapporteur dans la chaîne Flow Mapper → Design Generator → Proto Builder, et obtient un prototype HTML/JS interactif avec son `handoff-manifest.json`.

## Alignement Specify (nov 2026)

- **Pas d'export YAML** en sortie du jour 2. Entrée = **Jira projet AS2**.
- Labels : `prete` = `ready_for_proto_and_qa` (seules celles-ci) ; `brouillon` = refusées.
- Filtre participant : **`reporter = currentUser()`**.
- JQL type : `project = AS2 AND reporter = currentUser() AND labels = prete`.
- **AS2-3** = démo uniquement, à ne pas prendre en lab.
- Le flow de la story est normalisé en `docs/specify/<story-key>/user-story.yaml` avant la chaîne.

## Ce qui change par rapport à la version Figma

- Plus de fichier Figma, plus de bibliothèque à publier : le prototype est un dossier HTML/CSS/JS qui s'ouvre sans serveur.
- Trois agents, dont deux sous-agents (`design-generator`, `proto-builder`) installés dans `.cursor/agents/`.
- Sorties dans `design-output/<story-key>/` et `docs/prototype/<story-key>/`.
- Le statut du handoff reste `review_required` tant que le sponsor et les utilisateurs n'ont pas validé.

## Checklist pré-session (J-1, 45 min max)

- [ ] Les stories AS2 du lab sont en `prete` (`ready_for_proto_and_qa`), et leur `user-story.yaml` est prêt pour Flow Mapper.
- [ ] `design-system/ai-sdlc-ds.md` est relu (version 0.1 ou plus récente).
- [ ] Les 3 modes sont activés : `aisdlc.prototype.flow-mapper`, `aisdlc.prototype.design-generator`, `aisdlc.prototype.proto-builder`.
- [ ] Les sous-agents `design-generator` et `proto-builder` sont présents dans `.cursor/agents/` (copiés par `install.sh`).
- [ ] Les variables `ATLASSIAN_SITE_URL`, `ATLASSIAN_EMAIL` et `ATLASSIAN_API_TOKEN` sont exportées sur chaque poste. Aucun autre jeton n'est nécessaire.
- [ ] Lecture AS2 OK avec le compte de chaque participant (il en est le rapporteur).
- [ ] Consigne lab : le lab est individuel. Ne pas prendre AS2-3 (démo) ; viser 1 à 2 stories `prete` par participant.

## Timing détaillé (17 h – 19 h)

| Heure | Durée | Phase | Détail |
|---|---|---|---|
| 17 h 00 | 10 min | Accueil | Rappel : Prototype et Quality consomment la **même** entrée Jira. Pas de dépendance entre eux. |
| 17 h 10 | 25 min | Démo | Yassine joue la chaîne complète sur 1 story. Montrer : Jira → flow → maquettes → prototype HTML → `handoff-manifest.json`. |
| 17 h 35 | 65 min | Lab | Chaque participant traite 1 à 2 de ses stories `prete`. Visé : 1 prototype interactif et 1 handoff par participant. |
| 18 h 40 | 20 min | Restitution | Démo croisée : chaque participant ouvre le `interactive/index.html` d'un autre et relève 1 point UX. |

## Prompts de lancement (Composer)

**Flow Mapper**
```
Mode: aisdlc.prototype.flow-mapper
Entrée : story Jira AS2 en statut prete (project = AS2 AND reporter = currentUser() AND labels = prete).
Étape 0 : normaliser → docs/specify/<story-key>/user-story.yaml
Sorties : docs/prototype/<story-key>/flow.yaml, flow.md, requirements.md.
Couvrir happy path + edge/erreur. Pas de termes UI. Refuser brouillon.
```

**Design Generator** (après que Flow Mapper a produit `requirements.md`)
```
Mode: aisdlc.prototype.design-generator
featureId : <story-key>
Entrées : docs/prototype/<story-key>/requirements.md, design-system/ai-sdlc-ds.md.
Sortie : design-output/<story-key>/ (screens/, screens-manifest.json, requirements-mapping.md, ux-decisions.md, design-review.md).
Liens HTML statiques uniquement. Revue humaine avant l'étape suivante.
```

**Proto Builder** (après validation humaine des maquettes)
```
Mode: aisdlc.prototype.proto-builder
featureId : <story-key>
Entrées : design-output/<story-key>/screens-manifest.json, screens/, requirements-mapping.md, ux-decisions.md.
Sorties : design-output/<story-key>/interactive/, prototype-flows.md, sponsor-demo.md, user-session-guide.md, ux-changes.md, handoff/.
Données fictives, bouton de réinitialisation, statut handoff review_required.
Pas de commentaire Jira sans invitation explicite de l'animateur.
```

## Moments-clés

- **17 h 20** : Flow Mapper a produit `requirements.md`. Vérifier qu'il y a un REQ par critère d'acceptation.
- **17 h 45** : Design Generator a produit `screens-manifest.json`. Vérifier qu'il est valide contre `pivots/screens-manifest.schema.json`.
- **18 h 15** : Proto Builder a produit `interactive/index.html`. Vérifier qu'il s'ouvre localement (double-clic) et que la réinitialisation fonctionne.
- **18 h 35** : vérifier que les actions du prototype et le manifeste couvrent tous les AC de la story.

## Critères de clôture (go/no-go pour Quality et Code)

- [ ] 1 prototype interactif par participant (au moins une story `prete`), qui s'ouvre sans serveur.
- [ ] Chaque `handoff/handoff-manifest.json` valide `pivots/handoff-manifest.schema.json`, avec statut `review_required` tant que les validations ne sont pas faites.
- [ ] Chaque `screens-manifest.json` valide `pivots/screens-manifest.schema.json`.
- [ ] Tous les AC de chaque story sont couverts par un REQ, un écran et une action.
- [ ] Aucun fichier de production modifié (contrôle `git status`).

## Pièges fréquents

- **Dérive vers Figma** : les agents ne produisent plus de fichier Figma. Si un participant ouvre Figma, revenir à `design-output/`.
- **Action non simulée** : un bouton affiché sans comportement dans `interactive/`. Le corriger, ou le marquer comme non simulé dans `prototype-flows.md`.
- **Maquette sans REQ** : Design Generator doit rattacher chaque écran à un REQ. Sinon, revenir à Flow Mapper.
- **Handoff prématurément prêt** : le statut `ready_for_implementation` exige `sponsor` et `users` validés. Sans cela, rester sur `review_required`.
- **Story `brouillon`** : ne pas prototyper ; remonter à Specify.
