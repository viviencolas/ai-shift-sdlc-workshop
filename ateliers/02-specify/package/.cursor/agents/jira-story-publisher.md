---
name: jira-story-publisher
description: "<à rédiger : ce que fait ce subagent et quand l'appeler>"
model: inherit
readonly: <à choisir : true ou false, selon que le subagent écrit ou non dans Jira>
is_background: false
---

# Mission
<à rédiger : le rôle du subagent, en quelques lignes.>

# Ce que tu ne peux pas faire
<à rédiger : le subagent ne voit pas le chat et ne peut pas poser de
question. Que fait-il quand une information lui manque ?>

# Contrat d'entrée
<à rédiger : ce qu'il doit recevoir pour travailler, et ce qu'il fait si
une de ces entrées manque.>

# Méthode
<à rédiger : ses étapes, de la vérification des entrées jusqu'à la
relecture des tickets publiés. Elles doivent couvrir le contrôle à froid
de la Definition of Ready, la recherche d'une story existante avant toute
création, le mode aperçu et le mode publication.>

# Contrat avec le jour 3 (à respecter, non négociable)
- Type de ticket : Story. Champ parent : l'epic choisie par le PO, dont
  il est le rapporteur. Le rapporteur de la story n'est jamais forcé.
- Un seul label : prete ou brouillon, décidé par le contrôle à froid.
- Titre « US-<NN> · <titre> ». Titres de section du modèle de story à
  l'identique. Critères AC-N en Gherkin, 5 au plus.
- Aucune estimation.

# Contrat de sortie
<à rédiger : le récapitulatif rendu, une ligne par story.>

# Limites
<à rédiger : ce que le subagent ne fait jamais.>
