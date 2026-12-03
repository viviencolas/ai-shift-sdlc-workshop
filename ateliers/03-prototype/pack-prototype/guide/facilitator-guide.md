# Guide facilitateur — Atelier 3 · Prototype

> **Lead** : Yassine AQEJJAJ · **Mercredi 17 h – 19 h** · 20 participants, travail individuel.
> **Objectif** : chaque participant fait passer 1 à 2 US dont il est le rapporteur sur le board AS2 (VOTRE-SITE.atlassian.net) dans la chaîne Flow Mapper → Design Generator → Proto Builder, et obtient un prototype HTML/JS cliquable avec son `handoff-manifest.json`.

## Checklist pré-session (J-1, 45 min max)

- [ ] Les tickets du board AS2 à traiter sont en statut `ready_for_proto_and_qa`, et leur `user-story.yaml` est dans `docs/specify/<story-key>/`.
- [ ] `design-system/ai-sdlc-ds.md` est relu et validé (version 0.1 ou plus récente).
- [ ] Les 3 modes sont activés : `aisdlc.prototype.flow-mapper`, `aisdlc.prototype.design-generator`, `aisdlc.prototype.proto-builder`.
- [ ] Les sous-agents `design-generator` et `proto-builder` sont présents dans `.cursor/agents/` (copiés par `install.sh`).
- [ ] Les variables `ATLASSIAN_SITE_URL`, `ATLASSIAN_EMAIL` et `ATLASSIAN_API_TOKEN` sont exportées. Aucun token Figma n'est nécessaire.
- [ ] Chaque participant sait quelles US il traite (2 maximum pour tenir 65 minutes). Le lab est individuel.

## Timing détaillé (17 h – 19 h)

| Heure | Durée | Phase | Détail |
|---|---|---|---|
| 17 h 00 | 10 min | Accueil | Rappel : Prototype et Quality consomment la **même** entrée. Pas de dépendance entre eux. |
| 17 h 10 | 25 min | Démo | Yassine joue la chaîne complète sur 1 US. Montrer : flow → maquettes → prototype HTML → `handoff-manifest.json`. |
| 17 h 35 | 65 min | Lab | Chaque participant traite 1 à 2 de ses US. Visé : 1 prototype interactif et 1 handoff par participant. |
| 18 h 40 | 20 min | Restitution | Démo croisée : chaque participant ouvre le `interactive/index.html` d'un autre et relève 1 point UX. |

## Prompts de lancement

**Flow Mapper**
```
Mode: aisdlc.prototype.flow-mapper
Entrée : docs/specify/<story-key>/user-story.yaml.
Sorties : docs/prototype/<story-key>/flow.yaml, flow.md, requirements.md.
Couvrir happy path + edge/erreur. Pas de termes UI.
```

**Design Generator**
```
Mode: aisdlc.prototype.design-generator
featureId : <story-key>
Entrées : docs/prototype/<story-key>/requirements.md, design-system/ai-sdlc-ds.md.
Sortie : design-output/<story-key>/ (screens/, screens-manifest.json, requirements-mapping.md, ux-decisions.md, design-review.md).
Pas de JavaScript d'interaction. Revue humaine avant l'étape suivante.
```

**Proto Builder** (après validation humaine des maquettes)
```
Mode: aisdlc.prototype.proto-builder
featureId : <story-key>
Entrées : design-output/<story-key>/screens-manifest.json, screens/, requirements-mapping.md, ux-decisions.md.
Sorties : design-output/<story-key>/interactive/, prototype-flows.md, sponsor-demo.md, user-session-guide.md, ux-changes.md, handoff/.
Données fictives, bouton de réinitialisation, statut handoff review_required.
```

## Moments-clés

- **17 h 20** : Flow Mapper a produit `requirements.md`. Vérifier qu'il y a un REQ par AC.
- **17 h 45** : Design Generator a produit `screens-manifest.json`. Vérifier qu'il est valide contre `pivots/screens-manifest.schema.json`.
- **18 h 15** : Proto Builder a produit `interactive/index.html`. Vérifier qu'il s'ouvre localement et que la réinitialisation fonctionne.
- **18 h 35** : vérifier que `covers` (flow) et `requirements` (manifeste) couvrent tous les AC de la US.

## Critères de clôture (go/no-go pour Quality et Code)

- [ ] 1 prototype interactif par participant (au moins une US), qui s'ouvre sans serveur.
- [ ] Chaque `handoff/handoff-manifest.json` valide `pivots/handoff-manifest.schema.json`, avec statut `review_required` tant que les validations ne sont pas faites.
- [ ] Chaque `screens-manifest.json` valide `pivots/screens-manifest.schema.json`.
- [ ] Tous les AC de la US sont couverts par un REQ, un écran et une action.
- [ ] Aucun fichier de production modifié (contrôle `git status`).

## Pièges fréquents

- **Dérive vers Figma** : les agents ne produisent plus de fichier Figma. Si un participant ouvre Figma, revenir à `design-output/`.
- **Action non simulée** : un bouton affiché sans comportement dans `interactive/`. Le corriger ou le marquer comme non simulé dans `prototype-flows.md`.
- **Maquette sans REQ** : Design Generator doit rattacher chaque écran à un REQ. Sinon, revenir à Flow Mapper.
- **Handoff prématurément prêt** : le statut `ready_for_implementation` exige `sponsor` et `users` validés. Sans cela, rester sur `review_required`.
