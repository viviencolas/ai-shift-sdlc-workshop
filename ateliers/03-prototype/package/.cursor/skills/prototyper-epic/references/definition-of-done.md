# Definition of Done du prototype · points P1 à P8

Un prototype et son dossier de transmission sont « complets » quand les huit
points ci-dessous sont satisfaits ou non applicables. Chaque point reçoit un
statut : **satisfait**, **à compléter** ou **non applicable**, toujours justifié
par une phrase ou par le résultat d'une vérification. Ce sont des lignes
directrices pour le contrôle à froid, pas une barrière : un dossier qui en rate
un est livré quand même, avec la liste de ses points à compléter.

| # | Point | Ce qu'on vérifie | Comment le vérifier |
|---|-------|------------------|---------------------|
| P1 | Traçabilité | Chaque AC retenu a un REQ, au moins un état et au moins une action du prototype. Aucun REQ n'est orphelin. | Le tableau de `TRACEABILITY.md` n'a aucune case vide ; chaque `ACT-NNN` existe dans `prototype/` sous la forme `data-act="ACT-NNN"`. |
| P2 | États | Nominal, vide, erreur, droits insuffisants, et chargement quand la story les cite ou les implique. | Chaque état de la section « Écrans, données et états » de la story est atteignable dans le prototype. |
| P3 | Fidélité au produit | Le prototype reprend la feuille de style, les classes et les écrans du produit ; la carte de réutilisation dit ce qui est réutilisé, nouveau, impossible dans le produit actuel. | `styles.css` commence par la copie de `produit/public/style.css` ; la carte cite des fichiers de `produit/`. |
| P4 | Rien d'inventé | Tout comportement, texte, droit ou chiffre sans source dans la story est marqué « hypothèse » (HYP-NN) et suivi d'une question ouverte (OQ-NN). | Chaque HYP-NN de `ACCEPTANCE_CRITERIA.md` renvoie à une OQ ; aucun chiffre sans source. |
| P5 | Données fictives et reprise à zéro | Aucune donnée réelle ; un bouton « Réinitialiser » remet le prototype dans son état initial. | Lancer un parcours, cliquer sur « Réinitialiser », retrouver l'état de départ. |
| P6 | Autonomie | Le prototype s'ouvre par double-clic, sans serveur et sans réseau. | Dans `prototype/` : une seule feuille de style liée, aucun `@import`, aucun `type="module"`, aucun `fetch`, aucune adresse `http`. |
| P7 | Transmission complète et honnête | Les cinq fichiers de `handoff/` existent, le manifeste est valide, le statut est `review_required` tant que le sponsor et les utilisateurs n'ont pas validé, les questions bloquantes sont listées. | Valider le JSON ; lire `handoff/` sans le chat, comme un agent. |
| P8 | Produit intact | Aucun fichier du produit n'a été modifié ; tout est écrit dans `design-output/<EPIC>/`. | `git status` dans `produit/` ne montre aucun changement. |

## Questions de contrôle

- P1 : si je supprime un écran, quel AC perd son seul état ?
- P2 : la story parle-t-elle d'un état vide ou d'une erreur que le prototype ne montre pas ?
- P3 : ce bouton existe-t-il déjà dans le produit, avec quelle classe ?
- P4 : cette phrase d'erreur vient-elle de la story ou de moi ?
- P6 : le prototype fonctionne-t-il si je coupe le Wi-Fi et que j'ouvre le fichier directement ?
- P7 : un agent qui lit seulement `handoff/` sait-il ce qu'il peut commencer, et ce qui le bloque ?

## Statut du handoff

| Statut | Condition |
|--------|-----------|
| `review_required` | Par défaut. Le sponsor et les utilisateurs n'ont pas encore relu le prototype. |
| `ready_for_implementation` | Seulement si `validation.sponsor` et `validation.users` valent `validated`. Un agent ne passe jamais ce statut seul. |
