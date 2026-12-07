# AS2-20 · Brief d'implémentation « Commenter une page »

Statut : **review_required**. Le prototype n'a été validé ni par le sponsor ni par des utilisateurs. Ce brief décrit le besoin et ce que le prototype simule ; il ne fixe aucune décision technique.

## 1. Contexte et objectifs

Source : Jira AS2-23 « US-01 · Commenter une page », epic AS2-20 « Gestion des commentaires ».
- En tant que relecteur d'une page partagée, avec droit d'édition, je veux laisser un commentaire sur la page sans modifier son contenu, afin de faire mon retour sans toucher au texte ni risquer de perdre une version de la page.
- Inclus : commenter une page entière ; afficher les commentaires dans un panneau latéral avec le nom de l'auteur et l'horodatage ; modifier et supprimer son propre commentaire.
- Exclus : commentaire sur un passage (US-02), réponses (US-03), notifications (US-04), citation @ (US-05), assignation (US-06), résolution (US-07), lecture seule (US-08).
- Exigence non fonctionnelle (epic) : nouveaux commentaires affichés sans recharger la page (OQ-11).

## 2. Exigences

Détail mot pour mot dans `brief.md` ; critères dans `ACCEPTANCE_CRITERIA.md`.

| REQ | AC | Résumé |
|-----|----|--------|
| REQ-001 | AC-1 | Le commentaire publié apparaît dans le panneau latéral avec nom et horodatage ; le contenu de la page est inchangé |
| REQ-002 | AC-2 | Un commentaire vide n'est pas publié ; un message demande de saisir un texte |
| REQ-003 | AC-3 | Après modification, le panneau affiche le nouveau texte avec la mention « modifié » |
| REQ-004 | AC-4 | Le commentaire supprimé par son auteur disparaît du panneau |
| REQ-005 | AC-5 | « Supprimer » n'est pas proposé sur le commentaire d'un autre |
| REQ-006 | AC-6 | Les commentaires d'un compte supprimé n'apparaissent plus |
| REQ-007 | AC-7 | Si l'enregistrement échoue, un message l'indique et le commentaire n'apparaît pas |

## 3. Parcours et états

- Commenter : ouvrir le panneau, rédiger, publier, lire, modifier, supprimer.
- Erreurs de publication : champ vide (refus et message) ; échec d'enregistrement (message, rien d'ajouté).
- Commentaire d'un autre : Léa consulte le commentaire de Hugo, sans « Supprimer ».
- Compte supprimé : le commentaire d'Inès n'apparaît plus.

États : `page-view·default` ; panneau : `loading`, `empty`, `composing`, `error-empty`, `error-publish`, `nominal`, `editing`, `edited`, `deleted`, `no-delete-right`, `account-deleted`. Transitions : `TRACEABILITY.md`.

## 4. Réutilisation du produit

| Constat | Fichier du produit | Conséquence |
|---------|--------------------|-------------|
| « Elle ne gère ni commentaires ni comptes utilisateurs. » | `README.md` | Aucune notion d'utilisateur, d'auteur, de droit ni de suppression de compte : AC-1 (nom de l'auteur), AC-5 et AC-6 n'ont pas de support (OQ-19, bloquante) |
| Procédure « Où ajouter une fonctionnalité » : migration additive, types partagés, module serveur à côté de `pages.ts`, routes dans `handler.ts`, écran dans `src/client/`, tests | `README.md` | Conventions à suivre |
| Requêtes via `sql(texte, paramètres)` uniquement | `src/server/db.ts` | Valeurs toujours paramétrées |
| Les routes existantes ne concernent que les pages ; les erreurs `HttpError` sont déjà en français | `src/server/handler.ts`, `src/server/errors.ts` | Aucune route de commentaires n'existe ; ce brief n'en propose pas |
| Barre du haut construite dans `renderPage()` : bouton menu mobile, fil d'Ariane, statut d'enregistrement | `src/client/app.ts` | Emplacement du bouton « Commentaires » |
| Mise en page `.layout` = `#sidebar` + `#main` ; zone `#toast` (`role="status"`) | `public/index.html` | Le panneau latéral s'insère dans `.layout` |
| `formatDate()` : `toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })` | `src/client/dom.ts` | Format proche de celui du prototype (OQ-02) |
| Icône `x` disponible, pas d'icône de commentaire | `src/client/icons.ts` | Une icône est à ajouter |
| Page d'exemple `plan-de-lancement`, sans propriétaire | `migrations/002_seed_example_page.sql` | « Page de Léa » n'a pas de support dans les données |
| Mode lecture seule pour une page à la corbeille (`readOnly = page.trashedAt !== null`) | `src/client/app.ts` | Comportement des commentaires sur une page à la corbeille ou supprimée : OQ-09 |

## 5. Règles métier

- R1 (REQ-001) : un commentaire porte le texte, l'auteur (nom affiché) et l'horodatage de publication. Publier ne modifie jamais le contenu (`blocks`) de la page.
- R2 (REQ-002) : un texte vide n'est pas publié. Le prototype traite aussi les espaces seuls comme vides (HYP-09, OQ-06).
- R3 (REQ-003) : seul son auteur modifie un commentaire (périmètre de la story) ; un commentaire modifié affiche « modifié ».
- R4 (REQ-004) : l'auteur supprime son commentaire ; il disparaît du panneau.
- R5 (REQ-005) : « Supprimer » n'est pas proposé sur le commentaire d'un autre, y compris pour l'auteure de la page. Une vérification côté serveur est à décider par le Dev.
- R6 (REQ-006) : les commentaires d'un compte supprimé n'apparaissent plus.
- R7 (REQ-007) : en cas d'échec d'enregistrement, message et aucun commentaire ajouté.

## 6. Simulations du prototype et fonctions réelles

| Prototype | Réalité à construire |
|-----------|----------------------|
| Données en mémoire (`prototype/assets/data.js`), perdues au rechargement | Persistance (à concevoir) |
| Utilisateurs Hugo, Léa et Inès commutés par le panneau Scénario (ACT-012) | Identité et droits réels (inexistants, OQ-19) |
| Fin du chargement par minuterie (ACT-002) | Chargement réel des commentaires |
| Échec armé manuellement (ACT-006) | Échec réel d'enregistrement (réseau, serveur) |
| Suppression du compte d'Inès par bouton (ACT-013) | Événement de suppression de compte (inexistant) |
| Horloge fictive | Horodatage réel |
| Aucun temps réel | Exigence « sans rechargement » (OQ-11) |

Le code du prototype est une référence de comportement : il n'est pas destiné à être copié en production.

## 7. Questions ouvertes bloquantes

- **OQ-04** · Une confirmation est-elle demandée avant la suppression, ou une annulation est-elle possible ? Rien dans AC-4 ; le prototype supprime sans confirmation.
- **OQ-05** · L'action « Modifier » est-elle aussi masquée sur le commentaire d'un autre ? AC-5 ne cite que « Supprimer » ; le périmètre de la story limite la modification à « son propre commentaire » (le prototype masque les deux).
- **OQ-06** · Texte exact des messages (commentaire vide, échec de publication) et traitement des espaces seuls : AC-2 et AC-7 ne donnent que l'intention ; les libellés du prototype sont à valider.
- **OQ-07** · Après un échec de publication, le texte saisi est-il conservé dans le champ et peut-on republier ? (le prototype conserve le texte et laisse « Publier » actif ; AC-7 ne le dit pas).
- **OQ-11** · Exigence non fonctionnelle « nouveaux commentaires affichés sans recharger la page » (epic AS2-20) : non représentable dans un prototype sans serveur ; sans REQ associé.
- **OQ-19** · Le produit n'a ni comptes, ni authentification, ni droits (README : « Elle ne gère ni commentaires ni comptes utilisateurs. ») : le nom de l'auteur (AC-1), l'absence de « Supprimer » sur le commentaire d'un autre (AC-5) et la suppression de compte (AC-6) n'ont pas de support ; le prototype simule Hugo, Léa et Inès.

Liste complète : `handoff/handoff-manifest.json`, champ `openQuestions`.
