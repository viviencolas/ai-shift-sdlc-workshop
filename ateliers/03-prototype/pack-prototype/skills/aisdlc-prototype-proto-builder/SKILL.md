---
name: aisdlc-prototype-proto-builder
description: >
  Atelier 3 Prototype · Proto Builder. Transforme les maquettes validées en
  prototype HTML/JS interactif autonome (données fictives), puis prépare le
  dossier de handoff pour les agents Qualité et Développement. À utiliser après
  Design Generator, une fois les maquettes revues.
---

# Skill — Proto Builder (Prototype)

Ce skill applique le contrat du sous-agent `proto-builder` défini dans `agents/proto-builder.md`.

## Quand activer

- Entrées : `design-output/<story-key>/screens-manifest.json`, `screens/`, `requirements-mapping.md`, `ux-decisions.md`.
- Sorties : `design-output/<story-key>/interactive/`, les documents de test et de démonstration, `handoff/`.

## Workflow

1. Lire le manifeste et examiner les écrans, états et actions.
2. Construire le prototype HTML + CSS + JavaScript local, avec des données fictives.
3. Vérifier le parcours principal, les scénarios succès et erreur, et la réinitialisation.
4. Écrire `prototype-flows.md`, `sponsor-demo.md`, `user-session-guide.md`, `ux-changes.md`.
5. Écrire `handoff/` et `handoff-manifest.json` (statut `review_required`), valider contre `pivots/handoff-manifest.schema.json`.

## Garde-fous

- Aucun backend ni API de production n'est appelé.
- Ne jamais modifier le code de production.
- Ne pas présenter un test utilisateur comme réalisé s'il ne l'a pas été.
- Commentaire Jira uniquement sur invitation humaine explicite.

## Mode Cursor associé

`aisdlc.prototype.proto-builder`.
