# Kit participant Specify pour Cursor · de l'epic Jira aux user stories

Ce kit accompagne l'atelier 2 (Specify) de l'Agentic SDLC. Il contient
ce qui est fourni aux participants : les fichiers de référence, à
copier tels quels, et les squelettes des briques que chacun écrit
pendant l'atelier. Il ne contient pas les briques terminées : les
versions de référence sont dans [`../solutions/`](../solutions/README.md).

```
.cursor/
├── rules/us-redaction.mdc            squelette de la rule (exercice 1)
├── skills/refinement-us/
│   ├── SKILL.md                      squelette de la skill (exercice 2)
│   └── references/                   fichiers de référence, à ne pas modifier
│       ├── definition-of-ready.md    Definition of Ready en 8 points
│       ├── template-user-story.md    modèle de story lu par le jour 3
│       ├── grille-challenge.md       contrôles C1 à C10 et leurs questions
│       ├── exemple-bonne-us.md       bonne story annotée
│       └── exemple-mauvaise-us.md    mauvaise story annotée
├── agents/jira-story-publisher.md    squelette du contrôleur-publieur (exercice 4)
└── commands/publier.md               squelette de la commande bonus /publier
```

| Brique | Rôle | Ce que le kit fournit |
|--------|------|-----------------------|
| Rule `us-redaction` | Consigne permanente : français, mots-clés Gherkin en anglais, rien d'inventé, aucune estimation. | L'en-tête et ce que la rule doit garantir. |
| Skill `refinement-us` | Découper l'epic avec le product owner (PO), affiner story par story, attendre son GO. | L'en-tête, les sections attendues et les fichiers de référence. |
| Subagent `jira-story-publisher` | Contrôler à froid chaque story, décider du label `prete` ou `brouillon`, montrer un aperçu, publier sans doublon. | L'en-tête, les sections attendues et le contrat avec le jour 3. |
| Commande `/publier` (bonus) | Lancer un publieur par story, en parallèle. | Ce que la commande doit couvrir. |

Chaque squelette contient des lignes `<à rédiger : …>` qui disent ce
que la section doit couvrir, pas ce qu'il faut y écrire. Le guide
participant du jour 2 donne pour chaque brique sa fiche anatomie, ses
jalons, ses tests et deux indices par étape.

## 1. Prérequis

- Cursor, avec le mode Agent, les rules, les skills et les subagents.
- Le MCP Atlassian connecté avec votre propre compte (paramètres de
  Cursor, section MCP, authentification OAuth). Ce compte sera le
  rapporteur de vos stories : c'est grâce à lui que vous et le jour 3
  les retrouvez. Ne partagez pas de compte et ne collez aucun jeton
  dans un fichier ou dans le chat.
- Au moins une epic que vous avez créée vous-même dans le projet AS2,
  avec un périmètre et des critères de réussite. Vous n'avez jamais à
  saisir sa clé.

## 2. Installation

1. Décompressez `specify-cursor-kit.zip` à la racine du dossier de
   travail ouvert dans Cursor :

   ```bash
   cd chemin/vers/mon-projet
   unzip chemin/vers/specify-cursor-kit.zip
   ```

   Vous obtenez `.cursor/` et ce `README.md`. Si le projet a déjà un
   dossier `.cursor/`, les dossiers fusionnent et un fichier de même
   nom est remplacé (`unzip` demande confirmation). Le dossier commence
   par un point : il peut être masqué dans votre explorateur de fichiers.
2. Ouvrez un nouveau chat Agent.
3. Écrivez les briques dans l'ordre des exercices du guide : la rule,
   la skill, puis le contrôleur-publieur. La commande `/publier` est
   un bonus.

## 3. Le contrat avec le jour 3

Le jour 3 lit vos stories directement dans Jira. Pour qu'il les trouve
et les comprenne :

- chaque story est de type Story, avec votre epic en champ parent, et
  son rapporteur n'est jamais forcé ;
- elle porte un seul label, `prete` ou `brouillon`, décidé par le
  contrôle à froid du publieur ;
- son titre suit la forme « US-NN · … » et sa description garde les
  titres de section du modèle de story à l'identique ;
- ses critères AC-N sont en Gherkin, 5 au plus ;
- aucune estimation n'y figure.

Le jour 3 les retrouve avec la requête :

```text
project = AS2 AND reporter = currentUser() AND labels = prete
```

## 4. Sécurité

- Le publieur n'écrit dans Jira qu'après un GO explicite du PO, et
  son mode aperçu n'écrit rien.
- Il ne supprime jamais de ticket et ne modifie jamais l'epic.
- En cas de doublon, ne supprimez rien : relevez les clés et
  signalez-les à l'animateur.
