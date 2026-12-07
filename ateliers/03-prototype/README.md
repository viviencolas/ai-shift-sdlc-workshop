# Atelier 3 · Prototype

Mercredi 9 décembre 2026 · animateur : Yassine AQEJJAJ.

Un seul agent, `epic-designer`, prend une epic et ses stories prêtes (label `prete` dans Jira, projet AS2), lit le produit existant, puis livre de bout en bout un prototype interactif et un dossier de transmission pour les agents du QA (jour 4) et du Dev (jour 5).

Les participants **n'installent rien** : ils écrivent eux-mêmes leur rule, leur skill et leur agent, à partir de fiches anatomie et de cinq fichiers de référence.

| Contenu | Rôle |
|---------|------|
| [`guide-animateur.md`](guide-animateur.md) | Déroulé, démonstration, seuils de repli, répétition J-1 |
| Page participant | [`../../guide-participant/jour-3-prototype.html`](../../guide-participant/jour-3-prototype.html) |
| [`package/`](package/README.md) | Ce que reçoivent les participants : cinq références à copier et trois squelettes à compléter ([`references-prototype.zip`](package/references-prototype.zip)) |
| [`solutions/`](solutions/README.md) | Corrigé de l'animateur : rule `proto-conventions`, skill `prototyper-epic`, agent `epic-designer` |
| [`exemple/`](exemple/README.md) | Exemple de sortie (`design-output/AS2-20/`) pour la démonstration et le repli |

## Les trois briques

| Brique | Fichier | Rôle |
|---|---|---|
| Rule | `.cursor/rules/proto-conventions.mdc` | Consignes permanentes de prototypage |
| Skill | `.cursor/skills/prototyper-epic/SKILL.md` | La conduite du product owner : aperçu, GO, production, relecture |
| Agent | `.cursor/agents/epic-designer.md` | Lit l'epic, construit le prototype et le dossier de transmission, se relit à froid |

Deux garde-fous humains : l'**aperçu** (l'agent n'écrit rien) et le **GO** exact `GO prototype <EPIC> <STORIES>` avant toute production. Aucune écriture dans Jira sans GO, aucune écriture dans `produit/`.

## Contrat de sortie

`design-output/<EPIC>/` contient `brief.md`, `prototype/` (ouvrable par double-clic) et `handoff/` (manifeste v2.0, critères d'acceptation, traçabilité, brief d'implémentation, prompt pour l'agent Dev). Statut `review_required` tant que le sponsor et les utilisateurs n'ont pas validé. Détails : [`package/.cursor/skills/prototyper-epic/references/contrat-handoff.md`](package/.cursor/skills/prototyper-epic/references/contrat-handoff.md).

## À savoir

- L'agent a été essayé le 7 décembre avec le MCP Atlassian (aperçu et production sur AS2-20) ; la skill a été suivie pas à pas, sans commande `/prototyper-epic`. L'ouverture automatique du navigateur n'a pas été rejouée. Voir « État des essais » dans [`solutions/README.md`](solutions/README.md) et répéter en J-1.
- L'exemple de sortie provient d'un ancien essai en trois agents, réorganisé selon le contrat actuel.
- La lecture du dossier par les jours 4 et 5 est à confirmer avec leurs animateurs.
