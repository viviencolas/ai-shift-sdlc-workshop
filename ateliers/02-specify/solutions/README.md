# Briques de référence · Atelier 2 « Specify » (8 décembre 2026)

Une version possible des trois briques de l'atelier et du bonus
`/publier`. Pendant la pratique, les participants écrivent leurs
propres briques à partir des fiches anatomie du guide ; le formateur
peut donner un extrait à un participant bloqué, et la skill complète
à 01:10 à celui qui n'a pas fini l'exercice 2. Le jeu complet est
partagé à tous au bilan, pour comparer.

La logique de découpage de cette skill suit le logigramme « How to
Split a User Story » de Humanizing Work. Ce n'est qu'une logique
parmi d'autres : chaque participant choisit la sienne.

## Contenu

```
solutions/.cursor/
├── rules/us-redaction.mdc              rule, toujours appliquée
├── skills/refinement-us/
│   ├── SKILL.md                        skill de découpage et d'affinage (/refinement-us)
│   └── references/                     DoR v2, modèle de story, grille C1 à C10, deux exemples
├── agents/
│   └── jira-story-publisher.md         contrôleur-publieur : contrôle à froid, aperçu, publication
└── commands/publier.md                 bonus : publication en parallèle (/publier)
```

| Brique | Rôle | Ce qu'elle enseigne |
|--------|------|---------------------|
| Rule `us-redaction` | Français, Gherkin en anglais, rien d'inventé, aucune estimation, 5 AC au plus | Une consigne toujours présente, sans qu'on ait à l'appeler |
| Skill `refinement-us` | Lit l'epic, propose et justifie un découpage, affine story par story, obtient le GO | Une méthode en étapes, avec points d'arrêt et humain dans la boucle |
| Subagent `jira-story-publisher` | Ne reçoit que le texte des stories ; contrôle à froid la DoR v2, décide du label, cherche l'existant, aperçu puis publication | L'isolement du contexte, un contrat d'entrée et de sortie, l'idempotence |
| Commande `/publier` (bonus) | Un publieur par story du GO, en parallèle | Le parallélisme sans doublon |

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
2. Tapez `/` : `refinement-us` et `publier` apparaissent.
3. `/refinement-us` puis « Bonjour, je suis prêt. » : la skill liste les
   epics AS2 dont vous êtes le rapporteur et vous demande laquelle
   affiner. Aucune clé à saisir.

Aucun secret dans ces fichiers. Rien n'écrit dans Jira sans votre GO
explicite, et le mode aperçu du publieur n'écrit jamais.
