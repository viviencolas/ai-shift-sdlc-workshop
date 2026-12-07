# Prompt pour l'agent de développement · AS2-20

À coller dans un nouveau chat Cursor ouvert sur le dépôt du produit. Les chemins sont relatifs au dossier de travail de l'atelier ; adaptez-les si le dépôt est cloné ailleurs.

---

Tu implémentes la story Jira **AS2-23 « US-01 · Commenter une page »** (epic AS2-20) dans le produit « notion like ». Langue des livrables : français ; code et identifiants en anglais.

## 0. Vérifie d'abord si tu peux commencer

Lis `design-output/AS2-20/handoff/handoff-manifest.json`.
- Si `status` vaut `review_required`, le dossier est **bloqué** : lis `openQuestions`, puis arrête-toi et demande une décision humaine sur les questions marquées `blocking: true` (OQ-04, OQ-05, OQ-06, OQ-07, OQ-11, OQ-19) avant d'écrire du code. Ne tranche pas toi-même.
- Ne commence que si `status` vaut `ready_for_implementation` (`validation.sponsor` et `validation.users` valent `validated`), ou sur instruction humaine explicite qui accepte les questions restantes ; trace alors chaque décision reçue (section « Décisions » de la PR ou commentaire Jira).

## 1. Lis les sources, dans cet ordre

1. `design-output/AS2-20/brief.md` : exigences REQ-001 à REQ-007 (un par AC Jira), carte de réutilisation, questions ouvertes.
2. `design-output/AS2-20/handoff/ACCEPTANCE_CRITERIA.md` : critères Source, Dérivés (D-NN) et Hypothèses (HYP-NN).
3. `design-output/AS2-20/handoff/TRACEABILITY.md` : AC, REQ, états, actions.
4. `design-output/AS2-20/handoff/IMPLEMENTATION_BRIEF.md` : contexte, points d'intégration, simulations.
5. Le prototype `design-output/AS2-20/prototype/index.html`, comme référence de comportement uniquement.
6. Le code du produit et son `README.md` (section « Où ajouter une fonctionnalité »).

## 2. Implémente avec les conventions du produit

- Suis l'architecture décrite dans le `README.md` du produit.
- Réutilise les utilitaires existants plutôt que d'en créer.
- **Ne copie pas le code du prototype** : il simule utilisateurs, chargement, échecs et suppression de compte en mémoire.
- Aucune route ni API n'est spécifiée par le dossier : conçois-les et documente-les dans la PR.
- N'implémente les critères HYP-NN qu'après décision ; sinon, signale-les comme non traités.
- Le contenu de la page (`blocks`) ne doit jamais être modifié par une opération sur les commentaires (AC-1) : couvre-le par un test.

## 3. Garde-fous

- Jamais de push sur `main`, jamais de merge automatique, aucun secret dans le dépôt.
- Hors projet Jira AS2 : refuse et arrête-toi.
- Si tu es incertain à plus de 30 %, demande une validation humaine avant d'écrire dans Jira ou GitHub.

## 4. Livrables attendus

- Une PR référençant AS2-23, avec résumé, décisions reçues et questions restées ouvertes.
- Un tableau de traçabilité **REQ, code, tests** : pour chaque REQ, les fichiers et fonctions modifiés, les tests qui le couvrent et le résultat d'exécution réel (`npm test`, `npm run typecheck`).
- La liste explicite de ce qui n'a pas été vérifié.
