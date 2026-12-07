# Exemples annotés · un bon dossier, un mauvais

Les exemples sont fictifs. Ils servent à comparer votre résultat, pas à le
recopier.

## Un bon dossier (extraits)

Story fictive : AS2-01, « US-01 · Épingler une page ».

**`brief.md`, carte de réutilisation**

| Élément | Statut | Source |
|---------|--------|--------|
| Barre latérale et arborescence | Réutilisé | `produit/src/client/sidebar.ts`, classe `.sidebar` |
| Bouton principal « Épingler » | Réutilisé | classe `.text-btn.primary` de `produit/public/style.css` |
| Section « Épinglées » en haut de la barre latérale | Nouveau | AC-1 |
| Notion de « propriétaire » d'une page | Impossible aujourd'hui | le produit n'a ni compte, ni droit → OQ-02, bloquante |

**`TRACEABILITY.md`, une ligne**

| Story | AC | REQ | État | Action |
|-------|----|-----|------|--------|
| AS2-01 | AC-1 | REQ-001 | `nominal` | ACT-001 (`data-act="ACT-001"`) |

Pourquoi c'est bon : le critère est repris mot pour mot, il a un REQ, un état
et une action repérable dans le prototype (P1) ; la limite du produit est
nommée et devient une question bloquante (P3, P4).

**`ACCEPTANCE_CRITERIA.md`, un critère**

```text
HYP-01 · Un lecteur seul ne peut pas épingler · Origine : Hypothèse · REQ-002 · OQ-03
```

Pourquoi c'est bon : un comportement qui n'est pas dans la story est marqué
hypothèse et renvoie à une question (P4).

**`handoff-manifest.json`** : valide, `status` à `review_required`, `validation` à
`not_yet_validated`, `openQuestions` avec `blocking: true` pour OQ-02 (P7).

## Un mauvais dossier

| Défaut | Point DoD | Pourquoi c'est un problème |
|--------|-----------|----------------------------|
| Le prototype charge une police ou une icône depuis un CDN. | P6 | Il ne s'ouvre pas hors ligne. |
| `styles.css` commence par `@import "../../produit/public/style.css"`. | P6 | Le chemin casse à l'ouverture par double-clic : la page s'affiche sans style. |
| Le script est chargé avec `type="module"`. | P6 | Un module ne se charge pas depuis un fichier local : le prototype ne réagit à aucun clic. |
| Un bouton « Supprimer » est affiché mais ne fait rien. | P1 | Une action sans `data-act` ni transition n'est pas traçable. |
| Un message d'erreur « Quota dépassé (limite : 50) » apparaît alors que la story ne parle d'aucune limite. | P4 | Le chiffre est inventé : il aurait dû être une hypothèse avec une question. |
| Aucun état vide, alors que la story décrit « aucune page épinglée ». | P2 | Le critère n'a pas d'état à montrer. |
| Les couleurs sont inventées (`#ff6600`). | P3 | Le prototype ne ressemble plus au produit. |
| Le manifeste dit `ready_for_implementation` sans validation. | P7 | Le Dev croit pouvoir commencer sur une base non relue. |
| Un fichier de `produit/` a été modifié. | P8 | Le produit existant doit rester intact. |
