# Briques de référence · Atelier 3 « Prototype » (9 décembre 2026)

Une version possible des trois briques de l'atelier. Pendant la pratique, les
participants écrivent leurs propres briques à partir des fiches anatomie du
guide ; l'animateur peut donner un extrait à un participant bloqué, et l'agent
complet à 01:25 à celui qui n'a pas fini l'exercice 3. Le jeu complet est
partagé à tous au bilan, pour comparer.

Il n'y a **qu'un seul agent** pour tout le travail de design : de l'epic jusqu'au
dossier de transmission pour le QA et le Dev. La rule et la skill l'encadrent,
sans le remplacer.

## Contenu

```
solutions/.cursor/
├── rules/proto-conventions.mdc          rule, toujours appliquée
├── skills/prototyper-epic/
│   ├── SKILL.md                         skill de dialogue avec le PO (/prototyper-epic)
│   └── references/                      DoD P1 à P8, contrat de transmission, schéma, repères produit, exemples
└── agents/
    └── epic-designer.md                 l'agent unique : aperçu, production, trace (bonus)
```

| Brique | Rôle | Ce qu'elle enseigne |
|--------|------|---------------------|
| Rule `proto-conventions` | Français, produit existant réutilisé, rien d'inventé, prototype qui s'ouvre par double-clic, données fictives, `produit/` intact | Une consigne toujours présente, sans qu'on l'appelle |
| Skill `prototyper-epic` | Retrouve les epics et stories prêtes, fait choisir, demande l'aperçu, obtient le GO, relit le résultat avec le PO | Une méthode en étapes, avec points d'arrêt et humain dans la boucle |
| Subagent `epic-designer` | Lit l'epic et ses stories dans Jira, puis livre seul exigences, parcours, prototype et dossier de transmission, avec un contrôle à froid | L'isolement du contexte, un contrat d'entrée et de sortie, le contrat de transmission aux jours 4 et 5 |

Le même agent travaille de bout en bout : il remplace l'ancienne chaîne de trois
agents (parcours, maquettes, prototype). Les points d'arrêt humains restent :
le choix de l'epic et des stories, l'aperçu, le GO, la relecture du prototype.

## Copier dans votre projet

À la racine du dossier de travail ouvert dans Cursor :

```bash
mkdir -p .cursor
cp -R chemin/vers/ateliers/03-prototype/solutions/.cursor/. .cursor/
```

La copie écrase vos fichiers de même nom. Pour ne remplacer qu'une brique,
copiez seulement son fichier (par exemple `.cursor/agents/epic-designer.md`).

Le produit doit aussi être cloné en lecture seule dans `produit/` :

```bash
git clone https://github.com/viviencolas/AI-SDLC-Application-Notion-Like produit
```

## Vérifier

1. Ouvrez un nouveau chat Agent (ou rechargez Cursor).
2. Tapez `/` : `prototyper-epic` apparaît.
3. `/prototyper-epic` puis « Bonjour, je suis prêt. » : la skill liste les epics
   AS2 dont vous êtes le rapporteur et qui ont des stories `prete`, et vous
   demande laquelle prototyper. Aucune clé à saisir.

## État des essais

**Essai du 7 décembre 2026** (animateur, MCP Atlassian en lecture, epic AS2-20) :
l'agent `epic-designer` a été lancé en aperçu puis en production, et la skill a
été suivie étape par étape par l'assistant de Cursor. La skill n'a pas été
déclenchée par la commande `/prototyper-epic` dans un chat. Constats :

- L'arrêt à l'étape 1 et le refus d'une epic dont le compte n'est pas le
  rapporteur ont bien eu lieu ; la dérogation du PO, citée mot pour mot, a permis
  de continuer. Ce point est maintenant prévu par la skill et l'agent.
- Une demande de six stories a été signalée trop tardivement : la skill et
  l'agent refusent désormais plus de deux stories et proposent des lots.
- La production a livré brief, prototype et `handoff/` ; le manifeste est valide
  contre le schéma, `produit/` est inchangé, aucune écriture dans Jira.
- L'ouverture automatique du prototype dans le navigateur a été ajoutée après
  cet essai et n'a pas été rejouée dans Cursor.

À répéter en J-1 avec le compte qui servira à la démonstration (voir la
checklist du [guide animateur](../guide-animateur.md)). Le dossier
[`../exemple/`](../exemple/README.md) montre le résultat attendu.

Aucun secret dans ces fichiers. Rien n'est écrit dans Jira sans GO explicite, et
les modes aperçu et production n'y écrivent jamais.
