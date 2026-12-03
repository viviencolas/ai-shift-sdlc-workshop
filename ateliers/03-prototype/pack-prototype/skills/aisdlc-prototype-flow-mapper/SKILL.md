---
name: aisdlc-prototype-flow-mapper
description: >
  Atelier 3 Prototype · Flow Mapper. Déduit les user flows (étapes, branches,
  états d'erreur) et un requirements.md à partir d'une user story agent-ready.
  À utiliser dès qu'on reçoit un user-story.yaml (statut ready_for_proto_and_qa),
  avant Design Generator. Ne crée jamais de maquette.
---

# Skill — Flow Mapper (Prototype)

## Quand activer

- Entrée : `docs/specify/<story-key>/user-story.yaml` (statut `ready_for_proto_and_qa`).
- Sorties : `docs/prototype/<story-key>/flow.yaml`, `flow.md` (mermaid), `requirements.md`.

## Workflow

1. Lire la US et ses `acceptance_criteria[]` (schéma `pivots/user-story.schema.yaml`).
2. Écrire `requirements.md` : un `REQ-00n` par AC, avec la phrase Given/When/Then source.
3. Identifier 1 happy path + les AC edge / negative.
4. Écrire les steps en verbes d'action utilisateur, sans termes UI.
5. Pour chaque step, renseigner `covers: [AC-n]`. Lister les `error_states[]`.
6. Écrire `flow.yaml`, puis `flow.md`.
7. Alerter si un AC n'est pas couvert par un step.
8. Transmettre `requirements.md` et `flow.yaml` à **Design Generator**.

## Garde-fous

- Lecture seule sur Jira.
- Pas de frame, de composant, de maquette ni de copy UI.
- Règles : `aisdlc.prototype.flow-mapper` + `aisdlc.team.base`.

## Mode Cursor associé

`aisdlc.prototype.flow-mapper`.
