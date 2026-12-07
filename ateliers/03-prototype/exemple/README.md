# Exemple de sortie · epic AS2-20 « Gestion des commentaires »

Ce dossier montre ce que l'agent `epic-designer` livre dans `design-output/`
pour l'epic de démonstration de l'animateur, avec une story prête :
AS2-23 « US-01 · Commenter une page ». Il sert à la démonstration de 00:10, de
secours quand la production d'un participant échoue, et de point de comparaison
au bilan.

```
exemple/
├── story-AS2-23.md                texte de secours de la story, au format du jour 2
└── design-output/AS2-20/
    ├── brief.md                   stories lues, REQ, parcours, réutilisation, questions ouvertes
    ├── prototype/
    │   ├── index.html             à ouvrir par double-clic
    │   └── assets/                styles.css, data.js, shell.js, app.js
    └── handoff/
        ├── handoff-manifest.json  valide contre le schéma, statut review_required
        ├── ACCEPTANCE_CRITERIA.md pour le QA (jour 4)
        ├── TRACEABILITY.md        pour le QA et le Dev
        ├── IMPLEMENTATION_BRIEF.md pour le Dev (jour 5)
        └── PROMPT_FOR_DEV_AGENT.md prompt de départ du jour 5
```

## Ouvrir le prototype

Double-cliquez sur `design-output/AS2-20/prototype/index.html`. Aucun serveur,
aucun réseau. La barre « Prototype » en haut et le panneau Scénario ne font
pas partie du produit : ils simulent le chargement, un échec d'enregistrement,
un autre utilisateur et la suppression d'un compte. Le bouton « Réinitialiser »
remet les données fictives à zéro.

Le prototype reprend le design du produit : sa feuille de style est la copie de
`public/style.css` du dépôt
[AI-SDLC-Application-Notion-Like](https://github.com/viviencolas/AI-SDLC-Application-Notion-Like),
suivie des ajouts du prototype. Il réutilise sa barre latérale, ses pages
d'exemple, la recherche, les modèles et la corbeille.

## Origine et vérifications

- Ce dossier a été constitué à partir d'une exécution de la version à trois
  agents de l'atelier (parcours, maquettes, prototype) sur la story AS2-23, puis
  réorganisé au format du contrat de transmission de l'agent unique. L'agent
  `epic-designer` doit être rejoué à J-1 pour produire sa propre version.
- Le manifeste valide le schéma
  `solutions/.cursor/skills/prototyper-epic/references/handoff-manifest.schema.json`.
- Le prototype ne contient aucun `@import`, aucun module ES, aucun `fetch` ni
  adresse `http`.
- Un parcours automatique dans Chrome headless (21 contrôles : pages du
  produit, CSS du produit, ouverture du panneau, chargement, commentaire vide,
  publication, modification, suppression, navigation, recherche, modèles,
  corbeille, réinitialisation) passe sans échec, exécuté le 7 décembre 2026.
- Non vérifié : Firefox et Safari, lecteur d'écran, navigation complète au clavier,
  audit de contraste outillé, sessions avec de vrais utilisateurs.

Le statut du handoff est `review_required` : ni le sponsor ni des utilisateurs
n'ont relu ce prototype. Les questions ouvertes bloquantes sont listées dans
`handoff/IMPLEMENTATION_BRIEF.md`.
