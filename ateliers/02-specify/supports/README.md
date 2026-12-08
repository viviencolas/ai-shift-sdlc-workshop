# Supports de présentation · Specify

Deux présentations HTML à ouvrir dans un navigateur, en plein écran (touche F). La touche N affiche les notes de l'animateur, la touche T lance le minuteur de la slide.

| Fichier | Contenu |
|---------|---------|
| [`support-premiere-partie.html`](support-premiere-partie.html) | Première partie (00:00 à 00:35) : exposé sur le découpage d'une epic en user stories, l'affinage (Definition of Ready) et les contrôles C1 à C10, démonstration de la chaîne, pause et exercice 0 |
| [`support-deuxieme-partie.html`](support-deuxieme-partie.html) | Deuxième partie (00:35 à 02:15) : les quatre exercices (rule, skill, affinage, contrôle et publication), puis le bilan avec la requête du jour 3 |

Le logigramme « How to Split a User Story » de Humanizing Work s'affiche depuis le site de son auteur ; aucune copie n'est enregistrée dans ce dépôt. Sans connexion, la slide affiche à la place le lien vers l'article.

## Mode présentateur (deux écrans)

La touche **P** (ou **S**) ouvre, dans une fenêtre séparée, la vue présentateur : la slide affichée, la slide suivante, le texte de téléprompteur de la slide, les repères de l'animateur, le minutage (`data-time`, arrondi à 5 ou 10 minutes), un chronomètre et l'horloge. Les participants ne voient rien de tout cela : le texte du téléprompteur est dans un élément `<aside class="teleprompter" hidden>` de chaque slide, jamais affiché ni imprimé dans la fenêtre projetée.

Deux écrans :

1. Ouvrez le support dans le navigateur, partagez ou projetez cette fenêtre (plein écran, touche F) : c'est la **fenêtre projetée**, celle que voient les participants.
2. Appuyez sur P ou S, de préférence avant de passer en plein écran : la fenêtre présentateur s'ouvre. Déplacez-la sur votre **écran d'animateur** (le portable, pas l'écran partagé), puis agrandissez-la.
3. Naviguez dans l'une ou l'autre des deux fenêtres (flèches) : elles restent synchronisées. Sur une slide à étapes, comme les slides 3 et 8 de la première partie, la flèche droite révèle d'abord l'étape suivante, puis passe à la slide suivante. La touche T de la vue présentateur lance ou met en pause le minuteur de l'exercice affiché.

Dans la vue présentateur : C met le chronomètre en pause, R le remet à zéro (à faire au démarrage du support), + et - changent la taille du texte. Le mode fonctionne sans serveur ni dépendance, depuis un fichier local ou publié ; si le navigateur bloque la fenêtre, autorisez les pop-up pour le site.
