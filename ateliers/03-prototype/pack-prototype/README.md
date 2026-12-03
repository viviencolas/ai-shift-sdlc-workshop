# Pack Atelier 3 — Prototype

> Chaîne de **3 agents Cursor** pour l'atelier Prototype : Flow Mapper, Design Generator et Proto Builder.
> Projet Jira : **Ai Shift 2026 (AS2)**, board AS2 (VOTRE-SITE.atlassian.net).
> Livrable : un prototype **HTML + CSS + JavaScript local**, sans Figma.

## Les agents

| # | Agent | Rôle | Mode Cursor | Contrat / skill |
|---|---|---|---|---|
| 1 | **Flow Mapper** | US → flows, `requirements.md` | `aisdlc.prototype.flow-mapper` | `skills/aisdlc-prototype-flow-mapper` |
| 2 | **Design Generator** | Requirements + design system → maquettes HTML statiques | `aisdlc.prototype.design-generator` | `agents/designgenerator.md` · `skills/aisdlc-prototype-design-generator` |
| 3 | **Proto Builder** | Maquettes → prototype interactif + dossier de handoff | `aisdlc.prototype.proto-builder` | `agents/proto-builder.md` · `skills/aisdlc-prototype-proto-builder` |

Enchaînement : Flow Mapper → (revue humaine) → Design Generator → (revue humaine des maquettes) → Proto Builder → handoff vers Quality et Code.

## Arborescence produite

```
docs/specify/<story-key>/user-story.yaml          entrée (Specify)
docs/prototype/<story-key>/
  flow.yaml, flow.md, requirements.md             sortie Flow Mapper
design-output/<story-key>/
  screens/                                        maquettes HTML (Design Generator)
  screens-manifest.json, requirements-mapping.md, ux-decisions.md, design-review.md
  interactive/                                    prototype HTML/JS (Proto Builder)
  prototype-flows.md, sponsor-demo.md, user-session-guide.md, ux-changes.md
  handoff/                                        IMPLEMENTATION_BRIEF, ACCEPTANCE_CRITERIA, TRACEABILITY,
                                                  handoff-manifest.json, PROMPT_FOR_DEV_AGENT.md
```

## Schémas

| Fichier | Produit par | Valide |
|---|---|---|
| `pivots/user-story.schema.yaml` | Specify (entrée) | `user-story.yaml` |
| `pivots/screens-manifest.schema.json` | Design Generator | `screens-manifest.json` |
| `pivots/handoff-manifest.schema.json` | Proto Builder | `handoff/handoff-manifest.json` |

## Design system

`design-system/ai-sdlc-ds.md` est le `designSystemPath` de Design Generator. C'est un brouillon v0.1 extrait du mini DS construit pour AS2-3. La bibliothèque publiée n'est pas encore disponible.

## Exemple

`examples/user-story.yaml` : story d'exemple AS2-3 « Gestion des commentaires » (epic de démonstration, pas une story live).
Le prototype HTML de référence de cette story n'est pas livré dans ce pack : il a été écrit à la main, et Proto Builder doit produire le sien.

## Installation

```bash
cd ~/AI\ SDLC   # le projet cible
# depuis un clone du dépôt ai-shift-sdlc-workshop
bash <chemin/vers/ai-shift-sdlc-workshop>/ateliers/03-prototype/pack-prototype/install.sh .
```

L'installateur copie :
1. `.cursor/rules/`, `.cursor/modes/`, `.cursor/skills/`, `.cursor/mcp.json` ;
2. `.cursor/agents/` : `designgenerator.md` et `proto-builder.md` ;
3. `aisdlc/prototype/` : pivots, exemples, guide et design system.

Si un `.cursor/mcp.json` existe déjà, l'installateur le remplace. Sauvegardez-le avant.

## Variables d'environnement

```bash
export ATLASSIAN_SITE_URL="https://VOTRE-SITE.atlassian.net"
export ATLASSIAN_EMAIL="<votre@email>"
export ATLASSIAN_API_TOKEN="<token>"
```

Aucune variable Figma n'est nécessaire.

## Utilisation dans Cursor

1. `cursor .` sur le projet installé.
2. Composer → mode `aisdlc.prototype.flow-mapper`, puis `aisdlc.prototype.design-generator`, puis `aisdlc.prototype.proto-builder`.
3. Suivre le guide : `aisdlc/prototype/guide/facilitator-guide.md`.

## Pré-requis atelier

- Cursor récent, avec support des sous-agents et des modes personnalisés.
- Jira projet `AS2` : lecture des Stories, commentaire `[Prototype]` sur invitation.
- US d'entrée en statut `ready_for_proto_and_qa`.
- Design system `design-system/ai-sdlc-ds.md` relu.
