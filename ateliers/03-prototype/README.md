# Atelier 3 · Prototype

Mercredi 9 décembre 2026 · animateur : Yassine AQEJJAJ.

À partir des stories `ready_for_proto_and_qa` (label `prete` dans Jira), trois agents produisent les parcours, les maquettes HTML puis un prototype interactif HTML/JS avec son dossier de handoff (`handoff-manifest.json`).

| Contenu | Rôle |
|---------|------|
| [`guide-animateur.md`](guide-animateur.md) | Déroulé animateur |
| [`pack-prototype/`](pack-prototype/README.md) | Pack installable : rules, modes, skills, sous-agents, schémas, exemples, design system |
| [`pack-prototype.zip`](pack-prototype.zip) | Le même pack, en archive à distribuer |
| Page participant | [`../../guide-participant/jour-3-prototype.html`](../../guide-participant/jour-3-prototype.html) |

## Chaîne d'agents

| # | Agent | Rôle | Mode Cursor |
|---|---|---|---|
| 1 | Flow Mapper | Story Jira → flows et `requirements.md` | `aisdlc.prototype.flow-mapper` |
| 2 | Design Generator | Requirements + design system → maquettes HTML statiques | `aisdlc.prototype.design-generator` |
| 3 | Proto Builder | Maquettes → prototype interactif HTML/JS + handoff | `aisdlc.prototype.proto-builder` |

Enchaînement : Flow Mapper → revue humaine → Design Generator → revue humaine des maquettes → Proto Builder.
