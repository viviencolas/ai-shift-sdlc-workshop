---
name: aisdlc-prototype-design-generator
description: >
  Atelier 3 Prototype · Design Generator. Produit des maquettes HTML statiques
  à partir de requirements.md, du design system Markdown et du code existant.
  À utiliser après Flow Mapper, avant Proto Builder. Ne modifie ni le design
  system ni le code de production.
---

# Skill — Design Generator (Prototype)

Ce skill applique le contrat du sous-agent `design-generator` défini dans `agents/designgenerator.md`.

## Quand activer

- Entrées : `docs/prototype/<story-key>/requirements.md`, `design-system/ai-sdlc-ds.md`, `codebaseRoot` (optionnel), `featureId = <story-key>`.
- Sortie : `design-output/<story-key>/` (écrans HTML statiques, `screens-manifest.json`, `requirements-mapping.md`, `ux-decisions.md`, `design-review.md`).

## Workflow

1. Lire les requirements et le design system.
2. Identifier les écrans, leurs états (initial, vide, erreur, succès) et les actions.
3. Produire les HTML statiques dans `screens/`, avec les composants du design system.
4. Écrire `screens-manifest.json`, valider contre `pivots/screens-manifest.schema.json`.
5. Renseigner `requirements-mapping.md`, `ux-decisions.md` et `design-review.md`.
6. Demander une revue humaine avant Proto Builder.

## Garde-fous

- Écriture uniquement dans `design-output/<story-key>/`.
- Pas de JavaScript d'interaction : les liens entre écrans restent statiques.
- Ne pas présenter une hypothèse comme une décision validée.

## Mode Cursor associé

`aisdlc.prototype.design-generator`.
