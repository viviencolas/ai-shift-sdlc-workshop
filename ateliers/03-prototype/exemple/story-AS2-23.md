# US-01 · Commenter une page

> Texte de secours, à donner à un participant qui n'a aucune story `prete` dans
> Jira. Il reprend la story AS2-23 (epic AS2-20) du projet AS2, dans la forme du
> modèle de story du jour 2. Les sections absentes de la copie sont marquées
> « non reprise » : l'agent ne doit rien y inventer. Le participant le colle dans
> le chat ; la skill le transmet à l'agent comme « texte fourni ».

## Récit
En tant que relecteur d'une page partagée, avec droit d'édition
Je veux laisser un commentaire sur la page sans modifier son contenu
Afin de faire mon retour sans toucher au texte ni risquer de perdre une version de la page

## Persona et besoin
- Persona : relecteur d'une page partagée, avec droit d'édition
- Besoin : laisser un commentaire sur la page sans modifier son contenu
- Source du besoin : non reprise

## Valeur et mesure
- Critère de réussite de l'epic visé : non repris
- Indicateur de succès de la story : non repris
- Cible : à préciser

## Périmètre
- Inclus : commenter une page entière ; afficher les commentaires de la page dans le panneau latéral avec le nom de l'auteur et l'horodatage ; modifier et supprimer son propre commentaire.
- Exclus : commentaire sur un passage précis (US-02), réponses en fil (US-03), centre de notifications (US-04), citation @ (US-05), assignation (US-06), résolution (US-07), lecture seule (US-08).

## Écrans, données et états (pour le prototype)
- Écrans ou zones : la page « Plan de lancement » et un panneau latéral de commentaires.
- Données affichées ou saisies : texte du commentaire, nom de l'auteur, horodatage, mention « modifié ».
- États : nominal · vide (aucun commentaire sur la page) · chargement du panneau · erreur (commentaire vide refusé, publication impossible) · droits insuffisants (action « Supprimer » absente sur le commentaire d'un autre).
- Personnes et page : Hugo, Léa (auteure de la page), Inès ; page « Plan de lancement ».

## Critères d'acceptation
```gherkin
Feature: Commenter une page

  Scenario: AC-1 · Publier un commentaire sans modifier la page
    Given Hugo a le droit d'édition sur la page "Plan de lancement" de Léa
    When Hugo publie un commentaire sur la page
    Then le commentaire apparaît dans le panneau latéral avec le nom de Hugo et son horodatage, et le contenu de la page est inchangé

  Scenario: AC-2 · Refuser un commentaire vide
    Given Hugo a ouvert le champ de saisie d'un commentaire sur la page "Plan de lancement"
    When Hugo tente de publier un commentaire vide
    Then le commentaire n'est pas publié et un message lui demande de saisir un texte

  Scenario: AC-3 · Modifier son commentaire
    Given Hugo a publié un commentaire sur la page "Plan de lancement"
    When Hugo modifie le texte de son commentaire
    Then le panneau affiche le nouveau texte avec la mention "modifié"

  Scenario: AC-4 · Supprimer son commentaire
    Given Hugo a publié un commentaire sur la page "Plan de lancement"
    When Hugo supprime son commentaire
    Then le commentaire disparaît du panneau

  Scenario: AC-5 · Ne pas pouvoir supprimer le commentaire d'un autre
    Given Léa a le droit d'édition sur la page "Plan de lancement" et Hugo y a publié un commentaire
    When Léa consulte le commentaire de Hugo dans le panneau
    Then l'action "Supprimer" ne lui est pas proposée sur ce commentaire

  Scenario: AC-6 · Retirer les commentaires d'un compte supprimé
    Given Inès a publié un commentaire sur la page "Plan de lancement"
    When le compte d'Inès est supprimé
    Then son commentaire n'apparaît plus dans le panneau

  Scenario: AC-7 · Signaler un échec de publication
    Given Hugo a saisi un commentaire sur la page "Plan de lancement"
    When l'enregistrement du commentaire échoue
    Then un message indique que le commentaire n'a pas été publié et il n'apparaît pas dans le panneau
```

## Non fonctionnel (si pertinent)
- Les nouveaux commentaires s'affichent sans recharger la page (source : epic AS2-20, « Nouveaux commentaires affichés en temps réel »).

## Dépendances et hypothèses
- non repris

## Questions ouvertes (non bloquantes)
- Que deviennent les commentaires d'une page supprimée ? (question ouverte de l'epic AS2-20)
