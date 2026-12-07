# AS2-20 · Traçabilité

Chaîne : story → AC Jira → REQ (`brief.md`) → état du prototype → action (ACT) → critère (`ACCEPTANCE_CRITERIA.md`).

## REQ → états → actions → critères

| Story | AC | REQ | États du prototype | Actions | Critères associés |
|-------|----|-----|--------------------|---------|-------------------|
| AS2-23 | AC-1 | REQ-001 | `page-view·default`, `loading`, `empty`, `composing`, `nominal` | ACT-001, ACT-002, ACT-003, ACT-005, ACT-014 | AC-1, D-01, D-02, D-03, HYP-06 |
| AS2-23 | AC-2 | REQ-002 | `empty`, `error-empty`, `composing` | ACT-003, ACT-004 | AC-2, D-05, D-06, HYP-09 |
| AS2-23 | AC-3 | REQ-003 | `nominal`, `editing`, `edited` | ACT-008, ACT-009, ACT-010 | AC-3, HYP-02, HYP-03, HYP-07, HYP-08 |
| AS2-23 | AC-4 | REQ-004 | `nominal`, `edited`, `deleted` | ACT-011 | AC-4, HYP-05 |
| AS2-23 | AC-5 | REQ-005 | `no-delete-right` | ACT-012 | AC-5, D-04, HYP-04 |
| AS2-23 | AC-6 | REQ-006 | `nominal`, `account-deleted` | ACT-013 | AC-6 |
| AS2-23 | AC-7 | REQ-007 | `composing`, `error-publish`, `nominal` | ACT-006, ACT-007 | AC-7, D-06, HYP-01 |

## Actions du prototype

Chaque action porte `data-act="ACT-NNN"` dans `prototype/` (dans le HTML ou dans le HTML généré par `app.js`).

| ACT | Libellé | Transition simulée | Type |
|-----|---------|--------------------|------|
| ACT-001 | Commentaires (ouvrir le panneau) | `page-view·default` → `loading` | Produit |
| ACT-002 | [Simulation] Fin du chargement | `loading` → `empty` ou `nominal` | Scénario (automatique après 1,2 s, ou bouton) |
| ACT-003 | [Simulation] Hugo saisit un texte | `empty` ou `error-empty` → `composing` | Produit (clavier) et Scénario (texte d'exemple) |
| ACT-004 | Publier (champ vide) | → `error-empty` | Produit |
| ACT-005 | Publier (champ rempli) | `composing` → `nominal` | Produit |
| ACT-006 | [Simulation] L'enregistrement échoue | `composing` → `error-publish` | Scénario (arme l'échec de la prochaine publication) |
| ACT-007 | Publier (nouvelle tentative) | `error-publish` → `nominal` | Produit (hypothèse HYP-01) |
| ACT-008 | Modifier | `nominal` ou `edited` → `editing` | Produit |
| ACT-009 | Enregistrer | `editing` → `edited` | Produit |
| ACT-010 | Annuler | `editing` → `nominal` | Produit (hypothèse HYP-02) |
| ACT-011 | Supprimer | `nominal` ou `edited` → `deleted` | Produit (hypothèse HYP-05 : sans confirmation) |
| ACT-012 | [Simulation] Consulter en tant que Léa | `nominal` → `no-delete-right` | Scénario |
| ACT-013 | [Simulation] Le compte d'Inès est supprimé | `nominal` → `account-deleted` | Scénario |
| ACT-014 | Fermer le panneau | `comments-panel` (tout état) → `page-view·default` | Produit |

Aucune action n'est affichée sans comportement.

## Non couvert

- Toutes les REQ (REQ-001 à REQ-007) ont au moins un état, une action et un critère.
- Exigence non fonctionnelle « affichage sans rechargement » (epic AS2-20) : sans REQ, sans état, sans critère (OQ-11).
- Commentaires d'une page supprimée (OQ-09), lecture seule (OQ-15), échec de modification ou de suppression (OQ-20) : non couverts.
- AC-1 (nom de l'auteur), AC-5 et AC-6 sont couverts dans le prototype mais sans support dans le produit existant, qui n'a ni compte ni droit (OQ-19, bloquante).

## Vérifications

Exécutées le 7 décembre 2026 sur le prototype (aucune implémentation n'est testée) :
- Contrôles statiques de `prototype/` : aucun `@import`, aucun `type="module"`, aucun `fetch`, aucune adresse `http` ; chaque ACT-001 à ACT-014 est présent dans les fichiers.
- Manifeste : valide contre `handoff-manifest.schema.json`.
- Parcours automatique dans Chrome headless depuis `file://`, 21 contrôles sans échec : pages du produit, CSS du produit, ouverture du panneau, chargement, commentaire vide, publication, modification, suppression, navigation, recherche, modèles, corbeille, réinitialisation.

Non vérifié : Firefox et Safari, lecteur d'écran, navigation complète au clavier, audit de contraste outillé, sessions avec de vrais utilisateurs.
