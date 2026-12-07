/* AS2-23 — données fictives du prototype « Commenter une page ».
   Prototype de démonstration - données fictives : aucun compte réel, aucune API, aucun backend.
   Personnes et page : celles de la story Jira AS2-23 « US-01 · Commenter une page » (epic AS2-20).
   Textes et horodatages : hypothèses du prototype, non validées par le PO (OQ-02, OQ-06). */
window.AS2_23_MOCK = {
  featureId: "AS2-23",

  users: {
    hugo: { id: "hugo", name: "Hugo", initials: "HU", role: "droit d'édition" },
    lea: { id: "lea", name: "Léa", initials: "LE", role: "droit d'édition, auteure de la page" },
    ines: { id: "ines", name: "Inès", initials: "IN", role: "droit d'édition" }
  },

  /* Utilisateurs que l'animateur peut incarner (ACT-012). Inès n'est qu'autrice de données. */
  switchableUserIds: ["hugo", "lea"],

  page: { id: "plan-de-lancement", title: "Plan de lancement", ownerId: "lea" },

  datasets: {
    empty: [],
    "with-comments": [
      {
        id: "c-ines-1",
        authorId: "ines",
        text: "Le calendrier me semble réaliste, je valide la section Budget.",
        createdAt: "2026-12-03T11:05",
        edited: false
      },
      {
        id: "c-hugo-1",
        authorId: "hugo",
        text: "Peut-on ajouter une étape de relecture avant la date de lancement ?",
        createdAt: "2026-12-03T14:32",
        edited: false
      }
    ]
  },

  scenarios: {
    initial: {
      label: "Initial — page sans commentaire",
      dataset: "empty",
      failNextSave: false,
      description: "Hugo consulte la page « Plan de lancement » ; aucun commentaire (entrée de flow-commenter-page)."
    },
    "with-comments": {
      label: "Commentaires existants — Inès et Hugo",
      dataset: "with-comments",
      failNextSave: false,
      description: "Un commentaire d'Inès et un de Hugo sont déjà publiés (états nominal, no-delete-right, account-deleted)."
    },
    error: {
      label: "Erreur — le prochain enregistrement échoue",
      dataset: "empty",
      failNextSave: true,
      description: "Comme le scénario initial, mais la prochaine publication échoue (REQ-007)."
    }
  },

  /* Horloge simulée : la première publication reçoit 14:32 comme dans les maquettes, puis +1 min. */
  clockStart: "2026-12-03T14:32",

  /* Fin du chargement automatique (désactivable dans le panneau Scénario). */
  loadingDelayMs: 1200,

  sampleText: "Peut-on ajouter une étape de relecture avant la date de lancement ?",

  messages: {
    emptyComment: "Saisissez un texte pour publier votre commentaire.",
    publishFailed: "Votre commentaire n'a pas été publié.",
    emptyEdit: "Saisissez un texte pour enregistrer votre commentaire.",
    loading: "Chargement des commentaires…",
    emptyTitle: "Aucun commentaire",
    emptyBody: "Cette page n'a pas encore de commentaire."
  }
};
