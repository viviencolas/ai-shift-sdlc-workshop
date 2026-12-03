# AI SDLC DS — design system Markdown (v0.1, non publié)

> Source : mini design system local extrait de la page `AI SDLC DS (local)`, construit pour l'epic AS2-3.
> Statut : brouillon à valider. La bibliothèque publiée `AI SDLC DS` (version ≥ 1.3.0) n'est pas accessible.
> Utilisé comme `designSystemPath` par Design Generator.

## Tokens

### Couleurs

| Token | Valeur | Usage |
|---|---|---|
| `color/primary` | `#2952CC` | Action principale, lien, élément actif |
| `color/on-primary` | `#FFFFFF` | Texte sur fond primary |
| `color/text/primary` | `#111827` | Texte courant, titres |
| `color/text/secondary` | `#4B5563` | Texte secondaire, légendes |
| `color/border` | `#9CA3AF` | Bordures, contours de cartes |
| `color/danger` | `#C81E1E` | Erreur, message de validation |
| `color/surface` | `#FFFFFF` | Cartes, panneaux, champs |
| `color/background` | `#F5F6F8` | Fond d'écran |
| `color/highlight` | `#FEF3C7` | Passage commenté, chip d'assignation |
| `color/selection` | `#DBE4FF` | Passage sélectionné |

### Espacements (`space/`)

`4`, `8`, `12`, `16`, `24` px.

### Rayons (`radius/`)

`8` px (contrôles, chips), `12` px (cartes, panneaux).

### Typographie

Police : Inter, avec repli sur `system-ui`, `-apple-system`, `Segoe UI`, `Roboto`, `sans-serif`.

| Rôle | Taille | Graisse |
|---|---|---|
| Titre d'écran | 20–22 px | 600 |
| Titre de panneau | 16 px | 600 |
| Texte courant | 15 px | 400 |
| Texte de contrôle | 14 px | 500–600 |
| Légende, horodatage | 12–13 px | 400–500 |

### Contours et focus

Focus visible : contour 2 px `color/primary`, décalage 2 px. Ne jamais supprimer le focus.

## Composants

| Composant | Variantes / états | Slots et propriétés |
|---|---|---|
| `AppBar` | Pas d'état | Retour (icône chevron), titre, étape (`Étape 2/3`) |
| `TextField` | `Default`, `Focused`, `Filled`, `Error` | Label, valeur, message d'erreur (affiché si `Error`) |
| `Button` | `Primary`, `Secondary` | Label, pleine largeur |
| `Link` | Pas d'état | Label souligné, couleur primary |
| `SuggestionItem` | Pas d'état | Adresse, ville, icône pin |
| `AddressSummaryCard` | Pas d'état | Titre, adresse, icône de validation |
| `Avatar` | Pas d'état | Initiales (2 lettres), fond primary |
| `CommentCard` | Assignation visible, mention « Passage supprimé », actions visibles | Auteur, horodatage, texte, assignation, mention, actions |
| `NotifItem` | Non lu (point bleu) | Titre, détail |

## Icônes

| Icône | Taille | Couleur par défaut |
|---|---|---|
| `chevron-left` | 24 px | `color/text/primary` |
| `map-pin` | 20 px | `color/text/secondary` |
| `alert-circle` | 16 px | `color/danger` |
| `check-circle` | 20 px | vert `#15803D` |

## Règles d'usage

- Un seul bouton `Primary` par écran.
- Le message d'erreur d'un champ se place sous le champ, en `color/danger`.
- Un passage commenté se surligne en `color/highlight` ; il n'est jamais modifié dans le texte de la page.
- Les textes d'interface sont en français.
