# Briques de référence · Atelier 2 « Specify » (8 décembre 2026)

Les trois briques de l'atelier, dans leur version de référence. Pendant
la pratique, les participants les créent avec les prompts du guide
(exercices 1, 2 et 4) : chaque prompt dicte le texte exact de ces
fichiers, si bien que le résultat est identique. Les cinq fichiers de
`references/` sont ceux que le prompt de l'exercice 2 télécharge.

La logique de découpage de cette skill suit le logigramme « How to
Split a User Story » de Humanizing Work. Ce n'est qu'une logique
parmi d'autres : chacun pourra en changer après l'atelier.

## Contenu

```
solutions/.cursor/
├── rules/us-redaction.mdc              rule, toujours appliquée
├── skills/refinement-us/
│   ├── SKILL.md                        skill de découpage et d'affinage (/refinement-us)
│   └── references/                     DoR v2, modèle de story, grille C1 à C10, deux exemples
└── agents/
    └── jira-story-publisher.md         contrôleur-publieur : contrôle à froid, aperçu, publication
```

| Brique | Rôle | Ce qu'elle enseigne |
|--------|------|---------------------|
| Rule `us-redaction` | Rien d'inventé, aucune estimation, français et mots-clés Gherkin en anglais, récit en trois lignes, 1 à 5 AC, tranche verticale, renvoi à la DoR et à C1–C10 | Une consigne toujours présente, sans qu'on ait à l'appeler |
| Skill `refinement-us` | Lit l'epic, propose et justifie un découpage, affine story par story, obtient le GO | Une méthode en étapes, avec points d'arrêt et humain dans la boucle |
| Subagent `jira-story-publisher` | Ne reçoit que le texte des stories ; contrôle à froid la DoR v2, décide du label, cherche l'existant, aperçu puis publication | L'isolement du contexte, un contrat d'entrée et de sortie, l'idempotence |

## Copier dans votre projet

À la racine du dossier de travail ouvert dans Cursor :

```bash
mkdir -p .cursor
cp -R chemin/vers/ateliers/02-specify/solutions/.cursor/. .cursor/
```

La copie écrase vos fichiers de même nom. Pour ne remplacer qu'une
brique, copiez seulement son fichier (par exemple
`.cursor/agents/jira-story-publisher.md`).

## Vérifier

1. Ouvrez un nouveau chat Agent (ou rechargez Cursor).
2. Tapez `/` : `refinement-us` apparaît.
3. `/refinement-us` puis « Bonjour, je suis prêt. » : la skill liste les
   epics AS2 qui vous sont assignées ou dont vous êtes le rapporteur, et
   vous demande laquelle
   affiner. Aucune clé à saisir.

Aucun secret dans ces fichiers. Rien n'écrit dans Jira sans votre GO
explicite, et le mode aperçu du publieur n'écrit jamais.
