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

## Copier dans votre dépôt

Dans un nouveau chat cloud, sur votre dépôt et la branche `main` :

```text
Dans ce dépôt, récupère sans les modifier les fichiers de la solution
du jour 2, publiés à l'adresse de base
https://viviencolas.github.io/ai-shift-sdlc-workshop/ateliers/02-specify/solutions/.cursor/
et enregistre-les sous .cursor/ en gardant leurs chemins :
rules/us-redaction.mdc, skills/refinement-us/SKILL.md,
skills/refinement-us/references/ (definition-of-ready.md,
template-user-story.md, grille-challenge.md, exemple-bonne-us.md,
exemple-mauvaise-us.md) et agents/jira-story-publisher.md.
Enregistre-les ensuite sur la branche main (commit et push), sans créer
d'autre branche, puis liste le contenu de .cursor/.
```

En local, collez le même prompt dans un chat Agent de votre projet du jour 1,
sans la phrase « Enregistre-les ensuite sur la branche main… ».

La copie écrase vos fichiers de même nom. Pour ne remplacer qu'une
brique, ne citez que son fichier (par exemple
`agents/jira-story-publisher.md`).

## Vérifier

1. Démarrez un nouveau chat cloud sur votre dépôt et la branche `main`.
2. Tapez `/` : `refinement-us` apparaît. Sinon, écrivez « Utilise la skill
   définie dans .cursor/skills/refinement-us/SKILL.md ».
3. `/refinement-us` puis « Bonjour, je suis prêt. » : la skill liste les
   epics AS2 qui vous sont assignées ou dont vous êtes le rapporteur, et
   vous demande laquelle
   affiner. Aucune clé à saisir.

Aucun secret dans ces fichiers. Rien n'écrit dans Jira sans votre GO
explicite, et le mode aperçu du publieur n'écrit jamais.
