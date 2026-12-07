---
name: epic-designer
description: "<à rédiger : ce que fait cet agent et quand l'appeler, en deux phrases>"
model: inherit
readonly: <à choisir : true ou false, selon que l'agent écrit ou non des fichiers>
is_background: false
---

# Mission
<à rédiger : le rôle de l'agent, de l'epic jusqu'au dossier de transmission,
en quelques lignes.>

# Tu ne peux pas dialoguer
<à rédiger : l'agent ne voit pas le chat et ne peut pas poser de question.
Que fait-il quand une information ou une décision lui manque ?>

# Contrat d'entrée
<à rédiger : ce qu'il doit recevoir pour travailler (mode, epic, stories,
GO, dérogation éventuelle du PO, chemin du produit), et ce qu'il fait si une entrée
manque ou si le PO demande plus de stories que le contrat n'en accepte.>

# Méthode
<à rédiger : ses étapes, de la vérification des entrées jusqu'au contrôle
final. Elles doivent couvrir la lecture de l'epic et des stories dans Jira,
la carte de réutilisation du produit, les exigences et les parcours, le mode
aperçu (rien n'est écrit), le mode production (prototype et transmission) et
un contrôle à froid selon definition-of-done.md, puis, en production seulement,
l'ouverture du prototype dans le navigateur par défaut du PO.>

# Contrat de transmission (à respecter, non négociable)
- Tout est écrit dans design-output/<EPIC>/ : brief.md, prototype/ et
  handoff/ (cinq fichiers), selon references/contrat-handoff.md.
- Le manifeste handoff-manifest.json est valide contre le schéma ; son statut
  est review_required tant que le sponsor et les utilisateurs n'ont pas validé.
- Le prototype s'ouvre par double-clic ; chaque action simulée porte
  data-act="ACT-NNN".
- Aucune estimation.

# Contrat de sortie
<à rédiger : le récapitulatif rendu dans chaque mode.>

# Limites
<à rédiger : ce que l'agent ne fait jamais, et la seule commande qu'il peut
lancer en dehors de la lecture et de la vérification.>
