# Contrat de transmission · ce que le jour 3 livre aux jours 4 et 5

Non négociable : les agents du QA (jour 4) et du Dev (jour 5) lisent ce dossier
tel quel. Ils ne voient ni votre chat, ni le product owner : ce qui n'est pas
écrit ici n'existe pas pour eux.

## Arborescence

```
design-output/<EPIC>/
├── brief.md                        stories lues, REQ, parcours, carte de réutilisation, décisions du PO, questions ouvertes
├── prototype/
│   ├── index.html                  s'ouvre par double-clic
│   └── assets/
│       ├── styles.css              copie de produit/public/style.css + « Ajouts du prototype »
│       ├── data.js                 données fictives
│       └── app.js                  comportement simulé, attributs data-act
│                                   (autres scripts classiques possibles, par exemple shell.js)
└── handoff/
    ├── handoff-manifest.json       l'index lisible par une machine
    ├── ACCEPTANCE_CRITERIA.md      pour le QA
    ├── TRACEABILITY.md             pour le QA et le Dev
    ├── IMPLEMENTATION_BRIEF.md     pour le Dev
    └── PROMPT_FOR_DEV_AGENT.md     le prompt de départ du jour 5
```

`<EPIC>` est la clé Jira de l'epic, par exemple `AS2-20`. Tous les chemins sont
relatifs à la racine du dossier de travail.

## Vocabulaire des identifiants

| Identifiant | Sens |
|-------------|------|
| `REQ-NNN` | Une exigence, déduite d'un critère d'acceptation d'une story. Numérotation continue sur l'epic. |
| `AC-N` | Un critère d'acceptation de la story, repris mot pour mot. |
| `ACT-NNN` | Une action simulée du prototype, repérée par `data-act="ACT-NNN"`. |
| `OQ-NN` | Une question ouverte, avec sa source. Elle est bloquante ou non pour l'implémentation. |
| `D-NN` | Un critère dérivé : déduit de la section « Écrans, données et états » de la story ou d'une bonne pratique, sans contradiction avec les sources. |
| `HYP-NN` | Une hypothèse : comportement ou texte du prototype sans source dans la story. Elle renvoie à une OQ et ne se teste pas comme une exigence avant décision du PO. |

## Contenu des fichiers de `handoff/`

| Fichier | Lecteur | Contenu attendu |
|---------|---------|-----------------|
| `ACCEPTANCE_CRITERIA.md` | QA | Par story : chaque AC en Gherkin, mot pour mot, avec son origine (**Source**, **Dérivé** ou **Hypothèse**), son REQ, l'état et l'action du prototype qui permettent de l'observer, et des données de test fictives. |
| `TRACEABILITY.md` | QA, Dev | Tableau story, AC, REQ, état, action ; actions du prototype et leur transition ; ce qui n'est pas couvert ; ce qui a été vérifié et ce qui ne l'a pas été. |
| `IMPLEMENTATION_BRIEF.md` | Dev | Contexte et objectifs ; REQ ; parcours et états ; carte de réutilisation (réutilisé, nouveau, écarts du produit) ; règles métier ; questions ouvertes bloquantes. Aucune décision technique n'y est imposée. |
| `PROMPT_FOR_DEV_AGENT.md` | Dev | Un prompt prêt à coller : d'abord vérifier le statut, puis lire les sources dans l'ordre, les garde-fous, les livrables attendus. |
| `handoff-manifest.json` | tous | Voir ci-dessous. |

## Le manifeste

Schéma : [`handoff-manifest.schema.json`](handoff-manifest.schema.json).

| Champ | Contenu |
|-------|---------|
| `schemaVersion` | `"2.0"` |
| `epic` | La clé de l'epic. |
| `stories` | Pour chaque story prototypée : `key`, `title`, `acs` (liste des AC). |
| `status` | `review_required` ou `ready_for_implementation`. |
| `sources` | `jiraQuery`, `productPath`, `briefPath`, `prototypePath`. |
| `artifacts` | Chemins des quatre fichiers Markdown de `handoff/`. |
| `requirements` | Liste d'objets `id`, `story`, `ac`. |
| `coverage` | Pour chaque REQ : `states` et `actions` du prototype. |
| `openQuestions` | Liste d'objets `id`, `text`, `blocking`. |
| `validation` | `sponsor` et `users`, chacun `not_yet_validated` ou `validated`. |

Exemple minimal, fictif :

```json
{
  "schemaVersion": "2.0",
  "epic": "AS2-00",
  "stories": [{ "key": "AS2-01", "title": "US-01 · Exemple", "acs": ["AC-1", "AC-2"] }],
  "status": "review_required",
  "sources": {
    "jiraQuery": "project = AS2 AND parent = AS2-00 AND reporter = currentUser() AND labels = prete",
    "productPath": "produit/",
    "briefPath": "design-output/AS2-00/brief.md",
    "prototypePath": "design-output/AS2-00/prototype/index.html"
  },
  "artifacts": {
    "implementationBrief": "design-output/AS2-00/handoff/IMPLEMENTATION_BRIEF.md",
    "acceptanceCriteria": "design-output/AS2-00/handoff/ACCEPTANCE_CRITERIA.md",
    "traceability": "design-output/AS2-00/handoff/TRACEABILITY.md",
    "promptForDevAgent": "design-output/AS2-00/handoff/PROMPT_FOR_DEV_AGENT.md"
  },
  "requirements": [
    { "id": "REQ-001", "story": "AS2-01", "ac": "AC-1" },
    { "id": "REQ-002", "story": "AS2-01", "ac": "AC-2" }
  ],
  "coverage": [
    { "req": "REQ-001", "states": ["nominal"], "actions": ["ACT-001"] },
    { "req": "REQ-002", "states": ["error"], "actions": ["ACT-002"] }
  ],
  "openQuestions": [
    { "id": "OQ-01", "text": "Texte exact du message d'erreur : non précisé par AC-2.", "blocking": false }
  ],
  "validation": { "sponsor": "not_yet_validated", "users": "not_yet_validated" }
}
```

## Règles

- Le statut reste `review_required` tant que `validation.sponsor` et
  `validation.users` ne valent pas tous deux `validated`.
- Aucun chemin absolu, aucun secret, aucune donnée réelle.
- Aucune estimation : ni points, ni jours, ni taille.
- Une question ouverte qui empêche d'implémenter (par exemple une fonction que le
  produit actuel ne permet pas) a `blocking: true`.
- Le prototype est une référence de comportement : le Dev ne copie pas son code.
