# Références du jour 3 · de l'epic au prototype

Ce dossier accompagne l'atelier 3 (Prototype). Il ne contient **aucun agent,
aucune rule et aucune skill prêts à l'emploi** : vous les écrivez vous-même
pendant l'atelier, à partir des fiches anatomie du guide participant. Il
fournit seulement :

- les cinq références, à copier telles quelles : c'est le standard commun du
  jour 3 ;
- les squelettes de la rule, de la skill et de l'agent, avec des lignes
  `<à rédiger : …>` qui disent ce que chaque section doit couvrir, pas ce
  qu'il faut y écrire.

Il n'y a rien à installer : pas de script, pas de configuration. Les versions
de référence des trois briques sont dans [`../solutions/`](../solutions/README.md).

```
.cursor/
├── rules/proto-conventions.mdc            squelette de la rule (exercice 1)
├── skills/prototyper-epic/
│   ├── SKILL.md                           squelette de la skill (exercice 2)
│   └── references/                        références, à ne pas modifier
│       ├── definition-of-done.md          points P1 à P8 du prototype
│       ├── contrat-handoff.md             ce que le jour 3 livre aux jours 4 et 5
│       ├── handoff-manifest.schema.json   schéma du manifeste
│       ├── reperes-produit.md             où lire dans le produit pour le réutiliser
│       └── exemples.md                    un bon dossier et un mauvais
└── agents/epic-designer.md                squelette de l'agent (exercice 3)
```

## Prérequis

- Cursor, avec le mode Agent, les rules, les skills et les subagents.
- Le MCP Atlassian connecté avec votre propre compte (jour 1). Ne partagez
  aucun compte et ne collez aucun jeton dans un fichier ou dans le chat.
- Au moins une story `prete` sous une de vos epics du projet AS2 (jour 2).
  Vous n'avez jamais à saisir de clé.
- Le produit cloné en lecture seule dans `produit/` :

  ```bash
  git clone https://github.com/viviencolas/AI-SDLC-Application-Notion-Like produit
  ```

## Mise en place

Copiez le dossier `.cursor/` à la racine du dossier de travail ouvert dans
Cursor (ou décompressez l'archive au même endroit). Si le projet a déjà un
dossier `.cursor/`, les dossiers fusionnent. Le dossier commence par un point :
il peut être masqué dans votre explorateur de fichiers. Ouvrez ensuite un
nouveau chat Agent et suivez les exercices du guide.

## Le contrat avec les jours 4 et 5

Le jour 3 livre dans `design-output/<EPIC>/` : `brief.md`, `prototype/` et
`handoff/` (manifeste, critères d'acceptation, traçabilité, brief
d'implémentation, prompt pour l'agent de développement). Les agents des jours 4
et 5 ne lisent que ce dossier. Détail : `references/contrat-handoff.md`.

## Sécurité

- L'agent n'écrit que dans `design-output/`, jamais dans `produit/`.
- Il n'écrit dans Jira qu'en mode trace (bonus), après un GO explicite.
- Aucun secret dans ces fichiers.
