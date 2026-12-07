# AS2-20 · Brief de prototypage « Gestion des commentaires »

Exemple de sortie de l'agent `epic-designer`, mode production, sur l'epic de démonstration de l'animateur. Les stories et leurs critères viennent de Jira (projet AS2) ; les décisions du PO sont citées ; rien n'est inventé sans être marqué HYP et suivi d'une question ouverte.

## 1. Stories lues

Requête : `project = AS2 AND parent = AS2-20 AND reporter = currentUser() AND labels = prete`.

| Story | Titre | Label | Critères | Traitée |
|-------|-------|-------|----------|---------|
| AS2-23 | US-01 · Commenter une page | `prete` | AC-1 à AC-7 | Oui |

- Persona : relecteur d'une page partagée, avec droit d'édition.
- Besoin : laisser un commentaire sur la page sans modifier son contenu, afin de faire son retour sans toucher au texte ni risquer de perdre une version de la page.
- Inclus : commenter une page entière ; afficher les commentaires dans le panneau latéral avec le nom de l'auteur et l'horodatage ; modifier et supprimer son propre commentaire.
- Exclus : commentaire sur un passage précis (US-02), réponses en fil (US-03), centre de notifications (US-04), citation @ (US-05), assignation (US-06), résolution (US-07), lecture seule (US-08).
- Données : texte du commentaire, nom de l'auteur, horodatage, mention « modifié ».
- États demandés : nominal, vide, chargement du panneau, erreur (commentaire vide refusé, publication impossible), droits insuffisants (« Supprimer » absent sur le commentaire d'un autre).
- Personnes et page fictives de la story : Hugo, Léa (auteure de la page), Inès ; page « Plan de lancement ».

## 2. Exigences

Un REQ par critère d'acceptation, repris mot pour mot.

### REQ-001 · Publier un commentaire sans modifier la page

Source : AC-1 (AS2-23)

- Given Hugo a le droit d'édition sur la page « Plan de lancement » de Léa
- When Hugo publie un commentaire sur la page
- Then le commentaire apparaît dans le panneau latéral avec le nom de Hugo et son horodatage, et le contenu de la page est inchangé

### REQ-002 · Refuser un commentaire vide

Source : AC-2 (AS2-23)

- Given Hugo a ouvert le champ de saisie d'un commentaire sur la page « Plan de lancement »
- When Hugo tente de publier un commentaire vide
- Then le commentaire n'est pas publié et un message lui demande de saisir un texte

### REQ-003 · Modifier son commentaire

Source : AC-3 (AS2-23)

- Given Hugo a publié un commentaire sur la page « Plan de lancement »
- When Hugo modifie le texte de son commentaire
- Then le panneau affiche le nouveau texte avec la mention « modifié »

### REQ-004 · Supprimer son commentaire

Source : AC-4 (AS2-23)

- Given Hugo a publié un commentaire sur la page « Plan de lancement »
- When Hugo supprime son commentaire
- Then le commentaire disparaît du panneau

### REQ-005 · Ne pas pouvoir supprimer le commentaire d'un autre

Source : AC-5 (AS2-23)

- Given Léa a le droit d'édition sur la page « Plan de lancement » et Hugo y a publié un commentaire
- When Léa consulte le commentaire de Hugo dans le panneau
- Then l'action « Supprimer » ne lui est pas proposée sur ce commentaire

### REQ-006 · Retirer les commentaires d'un compte supprimé

Source : AC-6 (AS2-23)

- Given Inès a publié un commentaire sur la page « Plan de lancement »
- When le compte d'Inès est supprimé
- Then son commentaire n'apparaît plus dans le panneau

### REQ-007 · Signaler un échec de publication

Source : AC-7 (AS2-23)

- Given Hugo a saisi un commentaire sur la page « Plan de lancement »
- When l'enregistrement du commentaire échoue
- Then un message indique que le commentaire n'a pas été publié et il n'apparaît pas dans le panneau

## 3. Parcours et états

| Parcours | Étapes | Exigences |
|----------|--------|-----------|
| Commenter la page | ouvrir le panneau, rédiger, publier, lire (nom, horodatage), modifier (« modifié »), supprimer | REQ-001, REQ-003, REQ-004 |
| Erreurs de publication | publier un champ vide (refus et message) ; échec d'enregistrement (message, rien d'ajouté) | REQ-002, REQ-007 |
| Commentaire d'un autre | Léa consulte le commentaire de Hugo, sans « Supprimer » | REQ-005 |
| Compte supprimé | après suppression du compte d'Inès, son commentaire n'apparaît plus | REQ-006 |

États du prototype : `page-view·default` ; panneau de commentaires : `loading`, `empty`, `composing`, `error-empty`, `error-publish`, `nominal`, `editing`, `edited`, `deleted`, `no-delete-right`, `account-deleted`. Le détail des transitions est dans `handoff/TRACEABILITY.md`.

## 4. Carte de réutilisation

| Élément | Statut | Source dans `produit/` |
|---------|--------|------------------------|
| Mise en page : barre latérale + page | Réutilisé | `public/index.html`, classes `.layout`, `.sidebar`, `.main` |
| Barre latérale (arborescence, recherche, modèles, corbeille), pages « Bienvenue » et « Raccourcis clavier » | Réutilisé | `src/client/sidebar.ts`, `src/client/templates.ts` |
| Page « Plan de lancement » et ses blocs | Réutilisé | `migrations/002_seed_example_page.sql`, `src/client/editor.ts` |
| Barre du haut de la page : fil d'Ariane, statut d'enregistrement | Réutilisé (le bouton « Commentaires » s'y ajoute) | `src/client/app.ts`, fonction `renderPage()` |
| Boutons `.ghost-btn`, `.text-btn.primary`, notification `#toast` | Réutilisé | `public/style.css`, `public/index.html` |
| Icône de fermeture `x` | Réutilisé | `src/client/icons.ts` |
| Panneau latéral de commentaires, cartes de commentaire, champ de saisie | Nouveau | AC-1 à AC-7 |
| Zone d'alerte d'échec, squelettes de chargement | Nouveau (aucun équivalent dans le produit) | OQ-13, OQ-14 |
| Notion d'auteur, de droit et de compte | Impossible dans le produit actuel | OQ-19, bloquante |

## 5. Décisions du PO

Aucune décision n'a été tranchée pour cet exemple : toutes les questions ci-dessous restent ouvertes.

## 6. Questions ouvertes

Les questions bloquantes pour l'implémentation sont marquées **(bloquante)**.

- **OQ-01** · Ordre d'affichage des commentaires dans le panneau (le plus ancien d'abord, comme dans le prototype, ou le plus récent) : non précisé par AC-1.
- **OQ-02** · Format de l'horodatage (absolu « 3 déc. 2026, 14:32 » ou relatif « il y a 2 h ») : non précisé par AC-1.
- **OQ-03** · L'horodatage affiché change-t-il après modification, ou reste-t-il celui de la publication (le prototype conserve celui de la publication) ? Source : AC-3.
- **OQ-04** (bloquante) · Une confirmation est-elle demandée avant la suppression, ou une annulation est-elle possible ? Rien dans AC-4 ; le prototype supprime sans confirmation.
- **OQ-05** (bloquante) · L'action « Modifier » est-elle aussi masquée sur le commentaire d'un autre ? AC-5 ne cite que « Supprimer » ; le périmètre de la story limite la modification à « son propre commentaire » (le prototype masque les deux).
- **OQ-06** (bloquante) · Texte exact des messages (commentaire vide, échec de publication) et traitement des espaces seuls : AC-2 et AC-7 ne donnent que l'intention ; les libellés du prototype sont à valider.
- **OQ-07** (bloquante) · Après un échec de publication, le texte saisi est-il conservé dans le champ et peut-on republier ? (le prototype conserve le texte et laisse « Publier » actif ; AC-7 ne le dit pas).
- **OQ-08** · Un bouton « Annuler » existe-t-il en mode édition, et que fait-il ? Non couvert par AC-3 (prototypé comme hypothèse).
- **OQ-09** · Que deviennent les commentaires d'une page supprimée ? Question ouverte de l'epic AS2-20 ; sans écran dans ce lot.
- **OQ-10** · Cible de l'indicateur de succès « à préciser » dans la story (non bloquant pour le prototype).
- **OQ-11** (bloquante) · Exigence non fonctionnelle « nouveaux commentaires affichés sans recharger la page » (epic AS2-20) : non représentable dans un prototype sans serveur ; sans REQ associé.
- **OQ-12** · Aucune règle de longueur maximale, de mise en forme ni de limite de commentaires n'est donnée : aucun compteur ni validation autre que « vide » n'est prototypé.
- **OQ-13** · Le produit n'a pas de visuel de chargement : les squelettes et le message « Chargement des commentaires… » du prototype sont des propositions à valider.
- **OQ-14** · La zone d'alerte d'échec de publication et le lien d'action « Supprimer » n'ont pas d'équivalent dans le produit : leurs styles sont ajoutés dans « Ajouts du prototype » de styles.css.
- **OQ-15** · Ce que voit le relecteur sans droit d'édition (lecture seule) est exclu de la story (US-08) : aucun écran.
- **OQ-16** · « Enregistrer » une modification avec un texte vide : le prototype la refuse avec « Saisissez un texte pour enregistrer votre commentaire. » ; AC-2 ne couvre que la publication.
- **OQ-17** · « Enregistrer » sans changement de texte : le prototype ferme l'édition sans mention « modifié » ; AC-3 ne définit pas ce qu'est une modification.
- **OQ-18** · Fermer le panneau avec un brouillon ou une modification en cours : le prototype les abandonne sans avertissement ; aucune règle dans la story.
- **OQ-19** (bloquante) · Le produit n'a ni comptes, ni authentification, ni droits (README : « Elle ne gère ni commentaires ni comptes utilisateurs. ») : le nom de l'auteur (AC-1), l'absence de « Supprimer » sur le commentaire d'un autre (AC-5) et la suppression de compte (AC-6) n'ont pas de support ; le prototype simule Hugo, Léa et Inès.
- **OQ-20** · Échec de la modification ou de la suppression d'un commentaire : non spécifié (AC-7 ne couvre que la publication) ; le prototype ne le simule pas.
