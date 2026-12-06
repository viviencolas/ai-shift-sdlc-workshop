# /publier

Publie en parallèle les stories du dernier GO de ce chat.

1. Retrouve dans ce chat le dernier message de GO du PO
   (« GO publication US-… ») et l'epic qu'il a choisie avec la skill
   refinement-us parmi ses epics (reporter = currentUser()).
   S'il manque l'un ou l'autre, arrête-toi : demande le GO ou propose
   /refinement-us. Ne demande jamais de clé d'epic.
2. Vérifie qu'un aperçu de jira-story-publisher a été rendu pour ces
   stories et accepté par le PO. Sinon, lance d'abord le mode aperçu
   et attends son accord.
3. Lance en parallèle un subagent jira-story-publisher par story du GO,
   en mode publication. Transmets à chacun : le mode, la clé de l'epic,
   le GO mot pour mot et le texte complet de SA story uniquement.
   Jamais deux subagents sur la même story.
4. Attends tous les résultats, puis fusionne leurs tableaux en un seul :
   | US | Clé Jira | Lien | Action | Label | Points DoR à clarifier | Signalements C9 / C10 | Contrôles | À valider |
5. Signale toute story en échec. Une nouvelle exécution de /publier
   reprend sans créer de doublon.
