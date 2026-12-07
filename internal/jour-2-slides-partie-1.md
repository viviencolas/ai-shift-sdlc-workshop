---
cursor:
  subagentId: "bc-361ff524-83eb-5cc3-9676-d62e8ed66b8f"
---

# Jour 2 · refonte des slides de la première partie

Branche : `cursor/jour-2-slides-partie-1-6b8f`, partie de `main`.

## Correspondance des numéros

Vivien cite l'ancien deck de 17 slides. La slide « Comment affiner et rendre nos US Ready » a été ajoutée en 9, et la nouvelle slide d'arborescence en 16.

| Numéro cité par Vivien | Contenu | Numéro dans le nouveau deck (19 slides) |
|---|---|---|
| 7 | Trouver la complexité, réduire les variations à une | 7 |
| 8 | Deux découpages de la même epic | 8 |
| 9 | Tranche verticale | 10 |
| 10 | Critères d'acceptation et Gherkin | 11 |
| 11 et 12 | Definition of Ready, puis les dix contrôles | 12 et 13 (ordre inversé : la DoR d'abord) |
| 13 | Trois briques | 14 |
| 14 | Trois façons d'entrer dans le contexte | 15 |
| nouvelle | Arborescence cible dans le projet Cursor du jour 1 | 16 |
| 15, 16, 17 | Démo, pause, exercice 0 | 17, 18, 19 |

## Ce qui change

- Les téléprompteurs des deux supports sont rédigés en messages clés à puces.
- Les deux supports peuvent révéler une slide étape par étape (`data-step`). La flèche droite affiche l'étape suivante, puis passe à la slide suivante. La vue présentateur suit l'étape et l'affiche. Seule la slide 7 de la première partie s'en sert.
- La slide 7 présente la logique en trois temps, puis trois patterns appliqués à l'epic, puis la liste des neuf patterns.
- Sur la slide 8, « Et les estimations ? » devient un petit encart séparé, en bas.
- La slide 10 oppose un découpage horizontal (par couches) et un découpage vertical (par tranches).
- La slide 11 explique ce qu'est Gherkin et pourquoi on l'utilise.
- Les slides 12 et 13 présentent la notion de DoR, puis les dix contrôles, une question chacun.
- La slide 14 reçoit des icônes en SVG inline.
- La nouvelle slide 16 a des notes et un téléprompteur.
- Les minutages ne changent pas : l'exposé dure toujours 20 minutes. Les slides 14 à 16 tiennent en 2 minutes, et la démo en 8.
- Les renvois sont mis à jour dans `setup-demo-cursor.md` et dans le guide formateur du store, ainsi que dans `supports/README.md`. Le guide animateur ne cite aucun numéro de slide.

## Choix de terme

« Grok Build » n'apparaît nulle part dans le support. La nouvelle slide parle donc du « projet Cursor du jour 1 », comme le reste du jour 2.
