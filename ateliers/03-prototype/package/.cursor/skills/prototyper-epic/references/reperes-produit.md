# Repères sur le produit existant · où lire pour réutiliser

Le produit « notion like » est le point de départ du prototype : un prototype
fidèle reprend ce qui existe et dit clairement ce qui est nouveau. Ce fichier
dit **où lire**, pas quoi décider. Le code fait foi : lisez-le plutôt que de
vous fier à une description.

Le produit est cloné dans `produit/`, en lecture seule. Dépôt :
<https://github.com/viviencolas/AI-SDLC-Application-Notion-Like>.

## Où lire

| Besoin | Fichier de `produit/` |
|--------|-----------------------|
| Vue d'ensemble, architecture, « où ajouter une fonctionnalité » | `README.md` |
| Structure de la page, feuille de style chargée | `public/index.html` |
| Design : couleurs, typographie, boutons, blocs, fenêtres modales, barre latérale | `public/style.css` (variables en tête de fichier : `--accent`, `--danger`, `--sidebar`, `--text`, `--border`, `--page-width`) |
| Écran de page : fil d'Ariane, icône, couverture, titre | `src/client/app.ts` |
| Barre latérale : arborescence, recherche, modèles, corbeille | `src/client/sidebar.ts` |
| Éditeur de blocs : menu « / », poignée, déplacement | `src/client/editor.ts` |
| Fenêtres modales : recherche, modèles, corbeille, icône, couverture | `src/client/modals.ts` |
| Utilitaires d'interface : fabrique d'éléments, icônes, notification, menus contextuels | `src/client/dom.ts`, `src/client/icons.ts` |
| Modèle de données : page, bloc, types de blocs | `src/shared/types.d.ts` |

## Ce que le produit sait faire aujourd'hui

- Des pages imbriquées, faites de blocs : texte, titres 1 à 3, listes à puces et
  numérotées, cases à cocher, bascules, citations, encadrés, séparateurs, code.
- Une barre latérale : arborescence, recherche rapide, modèles, corbeille.
- Une icône et une couverture par page, des notifications brèves en bas d'écran.
- Une corbeille : restauration et suppression définitive.

## Ce que le produit ne sait pas faire

Aucun compte, aucun rôle, aucun droit d'accès : toute personne qui a l'adresse
voit et modifie les mêmes pages. Pas de commentaires. Toute story qui suppose
un utilisateur identifié, un droit ou un commentaire dépasse donc le produit
actuel : notez-le dans la carte de réutilisation, comme question ouverte
**bloquante pour l'implémentation**, et simulez-le dans le prototype avec des
personnes fictives.

## Comment réutiliser

1. Partez de la feuille de style du produit : copiez `public/style.css` en tête de
   `prototype/assets/styles.css`, puis ajoutez en fin de fichier une section
   « Ajouts du prototype ». N'utilisez pas `@import` : il ne fonctionne pas de
   façon fiable quand la page est ouverte par double-clic.
2. Reprenez les classes existantes (par exemple `.text-btn.primary`, `.ghost-btn`,
   `.modal`) plutôt que d'en créer.
3. Reprenez la structure de la page : barre latérale à gauche, page à droite.
4. N'écrivez jamais dans `produit/`.
