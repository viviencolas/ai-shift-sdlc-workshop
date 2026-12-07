# AS2-20 · Critères d'acceptation pour le QA

Statut : **review_required**. Aucune implémentation n'existe : ces critères décrivent ce que le prototype montre, pas un produit testé.

Origine de chaque critère :
- **Source** : repris mot pour mot de la story Jira (AC-N).
- **Dérivé** (D-NN) : déduit de la section « Écrans, données et états » de la story ou d'une bonne pratique, sans contradiction avec les sources.
- **Hypothèse** (HYP-NN) : comportement prototypé sans source dans la story. Il renvoie à une question ouverte. Ne pas le tester comme exigence avant décision du PO.

Chaque critère donne l'état et l'action du prototype (`prototype/index.html`) qui permettent de l'observer : ouvrir le panneau Scénario pour les événements simulés.

## Story AS2-23 · US-01 · Commenter une page

### Critères issus de Jira

#### AC-1 · Publier un commentaire sans modifier la page · Source · REQ-001

```gherkin
Given Hugo a le droit d'édition sur la page « Plan de lancement » de Léa
When Hugo publie un commentaire sur la page
Then le commentaire apparaît dans le panneau latéral avec le nom de Hugo et son horodatage, et le contenu de la page est inchangé
```

Observer : états `page-view·default`, `loading`, `empty`, `composing`, `nominal` ; actions ACT-001, ACT-002, ACT-003, ACT-005, ACT-014.

#### AC-2 · Refuser un commentaire vide · Source · REQ-002

```gherkin
Given Hugo a ouvert le champ de saisie d'un commentaire sur la page « Plan de lancement »
When Hugo tente de publier un commentaire vide
Then le commentaire n'est pas publié et un message lui demande de saisir un texte
```

Observer : états `empty`, `error-empty`, `composing` ; actions ACT-003, ACT-004.

#### AC-3 · Modifier son commentaire · Source · REQ-003

```gherkin
Given Hugo a publié un commentaire sur la page « Plan de lancement »
When Hugo modifie le texte de son commentaire
Then le panneau affiche le nouveau texte avec la mention « modifié »
```

Observer : états `nominal`, `editing`, `edited` ; actions ACT-008, ACT-009, ACT-010.

#### AC-4 · Supprimer son commentaire · Source · REQ-004

```gherkin
Given Hugo a publié un commentaire sur la page « Plan de lancement »
When Hugo supprime son commentaire
Then le commentaire disparaît du panneau
```

Observer : états `nominal`, `edited`, `deleted` ; actions ACT-011.

#### AC-5 · Ne pas pouvoir supprimer le commentaire d'un autre · Source · REQ-005

```gherkin
Given Léa a le droit d'édition sur la page « Plan de lancement » et Hugo y a publié un commentaire
When Léa consulte le commentaire de Hugo dans le panneau
Then l'action « Supprimer » ne lui est pas proposée sur ce commentaire
```

Observer : états `no-delete-right` ; actions ACT-012.

#### AC-6 · Retirer les commentaires d'un compte supprimé · Source · REQ-006

```gherkin
Given Inès a publié un commentaire sur la page « Plan de lancement »
When le compte d'Inès est supprimé
Then son commentaire n'apparaît plus dans le panneau
```

Observer : états `nominal`, `account-deleted` ; actions ACT-013.

#### AC-7 · Signaler un échec de publication · Source · REQ-007

```gherkin
Given Hugo a saisi un commentaire sur la page « Plan de lancement »
When l'enregistrement du commentaire échoue
Then un message indique que le commentaire n'a pas été publié et il n'apparaît pas dans le panneau
```

Observer : états `composing`, `error-publish`, `nominal` ; actions ACT-006, ACT-007.

### Critères dérivés

#### D-01 · Ouvrir et fermer le panneau · Dérivé · REQ-001

Origine : emplacement du bouton dans la barre du haut du produit.

```gherkin
Given Hugo consulte la page « Plan de lancement », panneau fermé
When il clique sur « Commentaires », puis sur la croix du panneau (ou à nouveau sur « Commentaires »)
Then le panneau s'ouvre à côté de la page, puis se ferme, et la page reste affichée et identique
```

Observer : actions ACT-001, ACT-014.

#### D-02 · État de chargement · Dérivé · REQ-001

Origine : état « chargement » demandé par la section « Écrans, données et états » de la story.

```gherkin
Given Hugo ouvre le panneau
When les commentaires ne sont pas encore chargés
Then le panneau signale le chargement de façon accessible (statut annoncé), puis affiche la liste
```

Observer : actions ACT-001, ACT-002.

#### D-03 · État vide · Dérivé · REQ-001

Origine : état « vide » demandé par la story.

```gherkin
Given la page « Plan de lancement » n'a aucun commentaire
When Hugo ouvre le panneau et le chargement se termine
Then le panneau indique qu'il n'y a aucun commentaire et propose le champ de saisie
```

Observer : actions ACT-002.

#### D-04 · Pas de « Supprimer » sur le commentaire d'un autre, quel que soit l'utilisateur · Dérivé · REQ-005

Origine : généralisation d'AC-5.

```gherkin
Given Inès a publié un commentaire et Hugo consulte le panneau
When Hugo regarde le commentaire d'Inès
Then aucune action « Supprimer » ne lui est proposée sur ce commentaire
```

Observer : actions —.

#### D-05 · Le message d'erreur disparaît quand un texte est saisi · Dérivé · REQ-002

Origine : transition `error-empty` → `composing`.

```gherkin
Given le message « commentaire vide » est affiché
When Hugo saisit un texte
Then le message n'est plus affiché et le champ n'est plus en erreur
```

Observer : actions ACT-003.

#### D-06 · Erreurs accessibles · Dérivé · REQ-002, REQ-007

Origine : bonne pratique d'accessibilité, sans contradiction avec la story.

```gherkin
Given un message d'erreur (champ vide ou échec de publication) est affiché
When un lecteur d'écran est utilisé
Then le message est annoncé (`role="alert"`) et, pour le champ vide, le champ est marqué invalide et relié au message
```

Observer : actions ACT-004, ACT-006.

### Hypothèses à valider (ne pas implémenter sans décision)

#### HYP-01 · Texte conservé et nouvelle tentative après échec · Hypothèse · REQ-007 · OQ-07

```gherkin
Given la publication du commentaire de Hugo a échoué
When Hugo clique à nouveau sur « Publier » et l'enregistrement réussit
Then le texte saisi était toujours dans le champ et le commentaire apparaît
```

Observer : action ACT-007.

#### HYP-02 · Annuler une modification · Hypothèse · REQ-003 · OQ-08

```gherkin
Given Hugo est en train de modifier son commentaire
When il clique sur « Annuler »
Then le commentaire reste inchangé, sans mention « modifié »
```

Observer : action ACT-010.

#### HYP-03 · Horodatage conservé après modification · Hypothèse · REQ-003 · OQ-03

```gherkin
Given Hugo a publié un commentaire à 14:32
When il le modifie plus tard
Then l'horodatage affiché reste 14:32, suivi de « modifié »
```

Observer : action ACT-009.

#### HYP-04 · Pas de « Modifier » sur le commentaire d'un autre · Hypothèse · REQ-005 · OQ-05

```gherkin
Given Hugo a publié un commentaire
When Léa le consulte
Then l'action « Modifier » ne lui est pas proposée
```

Observer : action ACT-012.

#### HYP-05 · Suppression sans confirmation · Hypothèse · REQ-004 · OQ-04

```gherkin
Given Hugo a publié un commentaire
When il clique sur « Supprimer »
Then le commentaire disparaît immédiatement, sans demande de confirmation
```

Observer : action ACT-011.

#### HYP-06 · Ordre et format d'affichage · Hypothèse · REQ-001 · OQ-01, OQ-02

```gherkin
Given plusieurs commentaires existent
When Hugo ouvre le panneau
Then ils sont listés du plus ancien au plus récent, avec un horodatage absolu (« 3 déc. 2026, 14:32 »)
```

Observer : action ACT-001.

#### HYP-07 · Modification vide refusée · Hypothèse · REQ-003 · OQ-16

```gherkin
Given Hugo modifie son commentaire
When il efface tout le texte et clique sur « Enregistrer »
Then la modification n'est pas enregistrée et un message lui demande de saisir un texte
```

Observer : action ACT-009.

#### HYP-08 · Enregistrer sans changement · Hypothèse · REQ-003 · OQ-17

```gherkin
Given Hugo est en mode modification
When il clique sur « Enregistrer » sans avoir changé le texte
Then le commentaire n'affiche pas la mention « modifié »
```

Observer : action ACT-009.

#### HYP-09 · Espaces seuls = commentaire vide · Hypothèse · REQ-002 · OQ-06

```gherkin
Given Hugo a saisi uniquement des espaces
When il clique sur « Publier »
Then le commentaire n'est pas publié et le message « commentaire vide » s'affiche
```

Observer : action ACT-004.

### Sans critère, en attente de décision

- Affichage sans rechargement chez les autres utilisateurs (OQ-11) : critère à écrire quand la cible sera fixée.
- Commentaires d'une page supprimée (OQ-09), lecture seule (OQ-15, US-08), échec de modification ou de suppression (OQ-20).

## Données de test fictives

| Personne | Rôle dans le prototype |
|----------|------------------------|
| Hugo | Utilisateur simulé par défaut ; peut éditer la page « Plan de lancement » |
| Léa | Auteure de la page ; sélectionnable dans le panneau Scénario (ACT-012) |
| Inès | Auteure d'un commentaire existant ; son compte peut être supprimé (ACT-013) |

Jeux de départ du panneau Scénario : « Initial » (page sans commentaire), « Commentaires existants » (Inès et Hugo), « Erreur » (le prochain enregistrement échoue).
