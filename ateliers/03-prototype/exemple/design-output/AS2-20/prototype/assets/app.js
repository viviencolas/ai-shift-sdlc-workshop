/* AS2-23 — prototype interactif « Commenter une page ».
   Prototype de démonstration - données fictives. État en mémoire uniquement : aucun appel réseau,
   aucune API, aucun stockage persistant. Ce code n'est pas destiné à être copié en production.
   Identifiants : états et ACT-nnn de design-output/AS2-20/handoff/TRACEABILITY.md. */
(function () {
  "use strict";

  var M = window.AS2_23_MOCK;
  if (!M) {
    document.body.insertAdjacentHTML("afterbegin", "<p class=\"noscript\">assets/data.js est introuvable : prototype inutilisable.</p>");
    return;
  }

  var ACT_LABELS = {
    "ACT-001": "Commentaires (ouvrir le panneau)",
    "ACT-002": "[Simulation] Fin du chargement",
    "ACT-003": "[Simulation] Hugo saisit un texte",
    "ACT-004": "Publier (champ vide)",
    "ACT-005": "Publier (champ rempli)",
    "ACT-006": "[Simulation] L'enregistrement échoue",
    "ACT-007": "Publier (nouvelle tentative)",
    "ACT-008": "Modifier",
    "ACT-009": "Enregistrer",
    "ACT-010": "Annuler",
    "ACT-011": "Supprimer",
    "ACT-012": "[Simulation] Consulter en tant que Léa",
    "ACT-013": "[Simulation] Le compte d'Inès est supprimé",
    "ACT-014": "Fermer le panneau"
  };

  var STATE_REQS = {
    "default": ["REQ-001"],
    "loading": ["REQ-001"],
    "empty": ["REQ-001", "REQ-002"],
    "composing": ["REQ-001"],
    "error-empty": ["REQ-002"],
    "error-publish": ["REQ-007"],
    "nominal": ["REQ-001", "REQ-003", "REQ-004"],
    "editing": ["REQ-003"],
    "edited": ["REQ-003", "REQ-004"],
    "deleted": ["REQ-004"],
    "no-delete-right": ["REQ-005"],
    "account-deleted": ["REQ-006"]
  };

  var MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  var ICON_X = '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  var ICON_ALERT = '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>';

  var el = {
    body: document.body,
    panel: document.getElementById("comments-panel"),
    toggle: document.getElementById("comments-toggle"),
    avatar: document.getElementById("current-user-avatar"),
    page: document.getElementById("page-content"),
    protoState: document.getElementById("proto-state"),
    protoUser: document.getElementById("proto-user"),
    scenarioToggle: document.getElementById("scenario-toggle"),
    scenarioPanel: document.getElementById("scenario-panel"),
    scenarioClose: document.getElementById("scenario-close"),
    reset: document.getElementById("proto-reset"),
    scScenario: document.getElementById("sc-scenario"),
    scAutoload: document.getElementById("sc-autoload"),
    scEndLoading: document.getElementById("sc-end-loading"),
    scType: document.getElementById("sc-type"),
    scFail: document.getElementById("sc-fail"),
    scDeleteInes: document.getElementById("sc-delete-ines"),
    scPageCheck: document.getElementById("sc-page-check"),
    scCount: document.getElementById("sc-count"),
    scLog: document.getElementById("sc-log")
  };

  var pageFingerprint = el.page ? el.page.innerHTML : null;
  function pageIntact() {
    if (window.AS2_23_SHELL) return window.AS2_23_SHELL.storyPageIntact();
    var page = document.getElementById("page-content");
    return !!page && page.innerHTML === pageFingerprint;
  }
  var loadTimer = null;
  var autoLoad = true;
  var state;

  /* ---------- Utilitaires ---------- */

  function clone(value) { return JSON.parse(JSON.stringify(value)); }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function toMinutes(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(iso);
    return Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) / 60000;
  }

  function fromMinutes(minutes) {
    var d = new Date(minutes * 60000);
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()) + "T" + pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes());
  }

  /* Format absolu provisoire (OQ-02). */
  function formatTimestamp(iso) {
    var d = new Date(toMinutes(iso) * 60000);
    var mm = d.getUTCMinutes();
    return d.getUTCDate() + " " + MONTHS[d.getUTCMonth()] + " " + d.getUTCFullYear() + ", " + d.getUTCHours() + ":" + (mm < 10 ? "0" : "") + mm;
  }

  function nextTimestamp() {
    var latest = state.lastTimestamp;
    state.comments.forEach(function (c) {
      var t = toMinutes(c.createdAt);
      if (latest === null || t > latest) latest = t;
    });
    var start = toMinutes(M.clockStart);
    var next = latest !== null && latest >= start ? latest + 1 : start;
    state.lastTimestamp = next;
    return fromMinutes(next);
  }

  function user(id) { return M.users[id]; }

  function findComment(id) {
    for (var i = 0; i < state.comments.length; i++) if (state.comments[i].id === id) return state.comments[i];
    return null;
  }

  /* ---------- État ---------- */

  function initialState(scenarioId) {
    var scenario = M.scenarios[scenarioId];
    return {
      scenarioId: scenarioId,
      currentUserId: "hugo",
      comments: clone(M.datasets[scenario.dataset]),
      deletedAccounts: [],
      panelOpen: false,
      loading: false,
      draft: "",
      emptyError: false,
      publishError: false,
      failNextSave: !!scenario.failNextSave,
      editingId: null,
      editDraft: "",
      editError: false,
      lastTimestamp: null,
      nextId: 1,
      view: "default",
      log: [],
      focus: null
    };
  }

  /* État de liste après chargement, au sens de TRACEABILITY.md. */
  function listView() {
    if (state.comments.length === 0) return "empty";
    var others = state.comments.some(function (c) { return c.authorId !== state.currentUserId; });
    if (state.currentUserId !== "hugo" && others) return "no-delete-right";
    return "nominal";
  }

  function log(act, detail) {
    state.log.push({ act: act, label: act ? ACT_LABELS[act] : "", detail: detail || "", to: state.view });
    if (state.log.length > 40) state.log.shift();
  }

  /* ---------- Transitions ---------- */

  function clearLoadTimer() {
    if (loadTimer !== null) { window.clearTimeout(loadTimer); loadTimer = null; }
  }

  function onStoryPage() {
    return !window.AS2_23_SHELL || window.AS2_23_SHELL.currentPageId() === "plan-lancement";
  }

  function openPanel() {
    if (!onStoryPage() && window.AS2_23_SHELL) window.AS2_23_SHELL.openPage("plan-lancement");
    state.panelOpen = true;
    state.loading = true;
    state.view = "loading";
    log("ACT-001");
    clearLoadTimer();
    if (autoLoad) loadTimer = window.setTimeout(function () { loadTimer = null; endLoading("automatique"); }, M.loadingDelayMs);
    render();
  }

  function closePanel(silent) {
    clearLoadTimer();
    state.panelOpen = false;
    state.loading = false;
    state.draft = "";
    state.emptyError = false;
    state.publishError = false;
    state.editingId = null;
    state.editError = false;
    state.view = "default";
    state.focus = "comments-toggle";
    if (!silent) log("ACT-014");
    render();
  }

  document.addEventListener("as2-page-change", function (event) {
    if (!state || !event.detail) return;
    if (event.detail.id !== "plan-lancement" && state.panelOpen) closePanel(true);
  });

  function endLoading(how) {
    if (!state.panelOpen || !state.loading) return;
    clearLoadTimer();
    state.loading = false;
    state.view = listView();
    log("ACT-002", how);
    render();
  }

  function onDraftInput(value) {
    var before = state.view + "|" + state.emptyError;
    state.draft = value;
    var filled = value.trim() !== "";
    if (state.emptyError && filled) state.emptyError = false;
    if (!state.editingId && !state.publishError) {
      if (filled) state.view = "composing";
      else if (!state.emptyError) state.view = listView();
    }
    if (before !== state.view + "|" + state.emptyError) {
      if (state.view === "composing") log("ACT-003", "saisie au clavier");
      render();
    } else {
      updatePublishButton();
    }
  }

  function typeSample() {
    if (!state.panelOpen || state.loading) return;
    state.draft = M.sampleText;
    state.emptyError = false;
    if (!state.editingId && !state.publishError) state.view = "composing";
    state.focus = "new-comment";
    log("ACT-003", "texte d'exemple");
    render();
  }

  function publishAct() {
    if (state.draft.trim() === "") return "ACT-004";
    return state.publishError ? "ACT-007" : "ACT-005";
  }

  function publish() {
    if (!state.panelOpen || state.loading) return;
    var act = publishAct();
    var text = state.draft.trim();

    if (text === "") {
      /* REQ-002 : commentaire vide refusé, rien n'est publié. */
      state.emptyError = true;
      state.publishError = false;
      state.view = "error-empty";
      state.focus = "new-comment";
      log(act, "refusé : champ vide");
      render();
      return;
    }

    if (state.failNextSave) {
      /* REQ-007 : échec simulé, aucun commentaire ajouté, texte conservé (hypothèse OQ-07). */
      state.failNextSave = false;
      state.publishError = true;
      state.emptyError = false;
      state.view = "error-publish";
      log(act, "clic sur Publier");
      log("ACT-006", "échec simulé : commentaire non ajouté");
      render();
      return;
    }

    /* REQ-001 : publication avec nom et horodatage ; le contenu de la page n'est jamais touché. */
    state.comments.push({
      id: "c-proto-" + state.nextId++,
      authorId: state.currentUserId,
      text: text,
      createdAt: nextTimestamp(),
      edited: false
    });
    state.draft = "";
    state.publishError = false;
    state.emptyError = false;
    state.view = "nominal";
    log(act, "publié par " + user(state.currentUserId).name);
    render();
  }

  function startEdit(id) {
    var c = findComment(id);
    if (!c || c.authorId !== state.currentUserId) return;
    state.editingId = id;
    state.editDraft = c.text;
    state.editError = false;
    state.view = "editing";
    state.focus = "edit-comment";
    log("ACT-008");
    render();
  }

  function onEditInput(value) {
    state.editDraft = value;
    if (state.editError && value.trim() !== "") {
      state.editError = false;
      render();
    }
  }

  function saveEdit() {
    var c = findComment(state.editingId);
    if (!c || c.authorId !== state.currentUserId) return;
    var text = state.editDraft.trim();
    if (text === "") {
      /* Hypothèse proto (OQ-16) : texte vide refusé à l'enregistrement. */
      state.editError = true;
      state.focus = "edit-comment";
      log("ACT-009", "refusé : texte vide (hypothèse OQ-16)");
      render();
      return;
    }
    state.editingId = null;
    state.editError = false;
    if (text === c.text) {
      /* Hypothèse proto (OQ-17) : texte inchangé, pas de mention « modifié ». */
      state.view = listView();
      log("ACT-009", "texte inchangé : pas de mention « modifié » (hypothèse OQ-17)");
    } else {
      c.text = text;
      c.edited = true;
      state.view = "edited";
      log("ACT-009", "mention « modifié » ajoutée");
    }
    state.focus = "edit-link-" + c.id;
    render();
  }

  function cancelEdit() {
    var id = state.editingId;
    state.editingId = null;
    state.editError = false;
    state.view = listView();
    state.focus = "edit-link-" + id;
    log("ACT-010", "hypothèse OQ-08");
    render();
  }

  function deleteComment(id) {
    var c = findComment(id);
    /* REQ-005 : seul l'auteur peut supprimer ; garde-fou même si le bouton n'est pas affiché. */
    if (!c || c.authorId !== state.currentUserId) return;
    state.comments = state.comments.filter(function (x) { return x.id !== id; });
    if (state.editingId === id) state.editingId = null;
    state.view = "deleted";
    state.focus = "panel-title";
    log("ACT-011", "sans confirmation (hypothèse OQ-04)");
    render();
  }

  function switchUser(id) {
    if (id === state.currentUserId || !M.users[id]) return;
    state.currentUserId = id;
    state.editingId = null;
    state.editError = false;
    state.draft = "";
    state.emptyError = false;
    state.publishError = false;
    state.view = state.panelOpen ? (state.loading ? "loading" : listView()) : "default";
    if (id === "lea") log("ACT-012");
    else log(null, "retour à l'utilisateur simulé " + user(id).name + " (hors parcours)");
    render();
  }

  function deleteInesAccount() {
    if (state.deletedAccounts.indexOf("ines") !== -1) return;
    state.deletedAccounts.push("ines");
    /* REQ-006 : les commentaires du compte supprimé disparaissent du panneau. */
    state.comments = state.comments.filter(function (c) { return c.authorId !== "ines"; });
    if (state.panelOpen && !state.loading) state.view = "account-deleted";
    log("ACT-013");
    render();
  }

  function setFailNextSave(armed) {
    state.failNextSave = armed;
    log(armed ? "ACT-006" : null, armed ? "armé : la prochaine publication échouera" : "échec désarmé");
    render();
  }

  function applyScenario(id) {
    clearLoadTimer();
    state = initialState(id);
    log(null, "jeu de départ : " + M.scenarios[id].label);
    render();
  }

  function reset() {
    if (window.AS2_23_SHELL) window.AS2_23_SHELL.reset();
    applyScenario("initial");
    el.reset.focus();
  }

  /* ---------- Rendu ---------- */

  function renderCard(c) {
    var author = user(c.authorId);
    var mine = c.authorId === state.currentUserId;
    var editing = state.editingId === c.id;
    var edited = c.edited ? ' <span class="comment-edited" data-req="REQ-003">· modifié</span>' : "";
    var html = '<article class="comment-card" data-comment-id="' + escapeHtml(c.id) + '" data-author="' + escapeHtml(c.authorId) + '" aria-label="' +
      (editing ? "Modification du commentaire de " : "Commentaire de ") + escapeHtml(author.name) + '">' +
      '<div class="comment-head"><span class="avatar" aria-hidden="true">' + escapeHtml(author.initials) + '</span>' +
      '<div class="comment-meta"><span class="comment-author">' + escapeHtml(author.name) + '</span>' +
      '<time class="comment-time" datetime="' + escapeHtml(c.createdAt) + '">' + formatTimestamp(c.createdAt) + '</time>' + edited + '</div></div>';

    if (editing) {
      html += '<div class="comment-edit"><div class="textfield' + (state.editError ? " is-error" : "") + '">' +
        '<label for="edit-comment">Modifier mon commentaire</label>' +
        '<textarea id="edit-comment" name="edit-comment" rows="3"' +
        (state.editError ? ' aria-invalid="true" aria-describedby="edit-error"' : "") + '></textarea>' +
        (state.editError ? '<p class="field-error" id="edit-error" role="alert">' + ICON_ALERT + '<span>' + escapeHtml(M.messages.emptyEdit) + '</span></p>' : "") +
        '</div><div class="actions">' +
        '<button type="button" class="btn btn-secondary" data-action="cancel-edit" data-act="ACT-010" data-req="REQ-003">Annuler</button>' +
        '<button type="button" class="btn btn-primary" data-action="save-edit" data-act="ACT-009" data-req="REQ-003">Enregistrer</button>' +
        '</div></div>';
    } else {
      html += '<p class="comment-text">' + escapeHtml(c.text) + '</p>';
      if (mine) {
        html += '<div class="comment-actions">' +
          '<button type="button" class="link" id="edit-link-' + escapeHtml(c.id) + '" data-action="edit" data-id="' + escapeHtml(c.id) + '" data-act="ACT-008" data-req="REQ-003" aria-label="Modifier mon commentaire">Modifier</button>' +
          '<button type="button" class="link" data-action="delete" data-id="' + escapeHtml(c.id) + '" data-act="ACT-011" data-req="REQ-004" aria-label="Supprimer mon commentaire">Supprimer</button>' +
          '</div>';
      }
    }
    return html + "</article>";
  }

  function renderPanel() {
    var head = '<div class="panel-head"><div><h2 id="panel-title" tabindex="-1">Commentaires</h2><p class="sub">Page « ' + escapeHtml(M.page.title) + ' »</p></div>' +
      '<button type="button" class="icon-link" data-action="close" aria-label="Fermer le panneau des commentaires" data-act="ACT-014" data-req="REQ-001">' + ICON_X + '</button></div>';

    var body;
    if (state.loading) {
      var sk = '<div class="skeleton-card" aria-hidden="true"><div class="sk-row"><span class="sk-circle"></span><div class="sk-lines"><span class="sk-line" style="width:40%"></span><span class="sk-line" style="width:25%"></span></div></div><span class="sk-line" style="width:90%"></span><span class="sk-line" style="width:70%"></span></div>';
      body = '<div class="skeleton" role="status" aria-busy="true" data-req="REQ-001"><p class="loading-text">' + escapeHtml(M.messages.loading) + '</p>' + sk + sk + '</div>';
    } else if (state.comments.length === 0) {
      body = '<div class="empty-state" data-req="REQ-001"><strong>' + escapeHtml(M.messages.emptyTitle) + '</strong>' + escapeHtml(M.messages.emptyBody) + '</div>';
    } else {
      body = state.comments.map(renderCard).join("");
    }

    var foot = "";
    if (!state.loading) {
      foot = '<div class="panel-foot">' +
        (state.publishError ? '<p class="alert" id="publish-error" role="alert" data-req="REQ-007">' + ICON_ALERT + '<span>' + escapeHtml(M.messages.publishFailed) + '</span></p>' : "") +
        '<div class="textfield' + (state.emptyError ? " is-error" : "") + '"><label for="new-comment">Ajouter un commentaire à la page</label>' +
        '<textarea id="new-comment" name="new-comment" rows="3" placeholder="Écrire un commentaire…"' +
        (state.emptyError ? ' aria-invalid="true" aria-describedby="field-error"' : "") + '></textarea>' +
        (state.emptyError ? '<p class="field-error" id="field-error" role="alert" data-req="REQ-002">' + ICON_ALERT + '<span>' + escapeHtml(M.messages.emptyComment) + '</span></p>' : "") +
        '</div><div class="actions"><button type="button" class="' + (state.editingId ? "btn btn-secondary" : "btn btn-primary") + '" id="publish-btn" data-action="publish" data-act="' + publishAct() + '" data-req="REQ-001 REQ-002 REQ-007">Publier</button></div></div>';
    }

    el.panel.innerHTML = head + '<div class="panel-body" aria-live="polite">' + body + '</div>' + foot;

    var draft = document.getElementById("new-comment");
    if (draft) draft.value = state.draft;
    var edit = document.getElementById("edit-comment");
    if (edit) edit.value = state.editDraft;
  }

  function updatePublishButton() {
    var btn = document.getElementById("publish-btn");
    if (btn) btn.setAttribute("data-act", publishAct());
  }

  function renderScenarioPanel() {
    var me = user(state.currentUserId);
    el.scScenario.textContent = M.scenarios[state.scenarioId].label;
    el.scAutoload.checked = autoLoad;
    el.scEndLoading.disabled = !(state.panelOpen && state.loading);
    el.scType.disabled = !state.panelOpen || state.loading;
    el.scFail.checked = state.failNextSave;
    var inesGone = state.deletedAccounts.indexOf("ines") !== -1;
    el.scDeleteInes.disabled = inesGone;
    el.scDeleteInes.firstChild.nodeValue = inesGone ? "Compte d'Inès supprimé " : "Supprimer le compte d'Inès ";
    var radios = document.querySelectorAll('input[name="sc-user"]');
    for (var i = 0; i < radios.length; i++) radios[i].checked = radios[i].value === me.id;

    var unchanged = pageIntact();
    el.scPageCheck.textContent = unchanged ? "inchangé" : "MODIFIÉ";
    el.scPageCheck.className = unchanged ? "ok" : "ko";
    el.body.setAttribute("data-page-unchanged", unchanged ? "true" : "false");
    el.scCount.textContent = String(state.comments.length);

    el.scLog.innerHTML = state.log.slice(-12).map(function (entry) {
      return "<li>" + (entry.act ? "<code>" + entry.act + "</code> " + escapeHtml(entry.label) : "<em>Scénario</em>") +
        (entry.detail ? " — " + escapeHtml(entry.detail) : "") + " → <code>" + escapeHtml(entry.to) + "</code></li>";
    }).join("");
  }

  function render() {
    var active = document.activeElement;
    var activeId = active && active.id ? active.id : null;
    var selStart = null, selEnd = null;
    if (active && active.tagName === "TEXTAREA") { selStart = active.selectionStart; selEnd = active.selectionEnd; }

    var me = user(state.currentUserId);
    var screen = state.panelOpen ? "comments-panel" : "page-view";
    el.body.setAttribute("data-screen", screen);
    el.body.setAttribute("data-state", state.view);
    el.body.setAttribute("data-user", me.id);
    el.protoState.textContent = screen + " · " + state.view + " (" + (STATE_REQS[state.view] || []).join(", ") + ")";
    el.protoUser.textContent = me.name;
    if (el.avatar) {
      el.avatar.textContent = me.initials;
      el.avatar.setAttribute("aria-label", "Utilisateur connecté : " + me.name);
    }

    el.toggle.setAttribute("aria-expanded", state.panelOpen ? "true" : "false");
    el.toggle.setAttribute("data-act", state.panelOpen ? "ACT-014" : "ACT-001");

    el.panel.hidden = !state.panelOpen;
    if (state.panelOpen) renderPanel(); else el.panel.innerHTML = "";

    renderScenarioPanel();

    var target = state.focus || activeId;
    state.focus = null;
    var node = target ? document.getElementById(target) : null;
    if (node && node !== document.activeElement) node.focus();
    if (node && node.tagName === "TEXTAREA") {
      if (target === activeId && selStart !== null) node.setSelectionRange(selStart, selEnd);
      else node.setSelectionRange(node.value.length, node.value.length);
    }
  }

  /* ---------- Événements ---------- */

  el.toggle.addEventListener("click", function () {
    if (state.panelOpen) closePanel(); else openPanel();
  });

  el.panel.addEventListener("click", function (event) {
    var target = event.target.closest("[data-action]");
    if (!target) return;
    var action = target.getAttribute("data-action");
    if (action === "close") closePanel();
    else if (action === "publish") publish();
    else if (action === "edit") startEdit(target.getAttribute("data-id"));
    else if (action === "delete") deleteComment(target.getAttribute("data-id"));
    else if (action === "save-edit") saveEdit();
    else if (action === "cancel-edit") cancelEdit();
  });

  el.panel.addEventListener("input", function (event) {
    if (event.target.id === "new-comment") onDraftInput(event.target.value);
    else if (event.target.id === "edit-comment") onEditInput(event.target.value);
  });

  el.scenarioToggle.addEventListener("click", function () {
    var open = el.scenarioPanel.hidden;
    el.scenarioPanel.hidden = !open;
    el.scenarioToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  el.scenarioClose.addEventListener("click", function () {
    el.scenarioPanel.hidden = true;
    el.scenarioToggle.setAttribute("aria-expanded", "false");
    el.scenarioToggle.focus();
  });

  el.reset.addEventListener("click", reset);

  el.scenarioPanel.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-scenario]");
    if (btn) applyScenario(btn.getAttribute("data-scenario"));
  });
  el.scAutoload.addEventListener("change", function () {
    autoLoad = el.scAutoload.checked;
    if (!autoLoad) clearLoadTimer();
    else if (state.panelOpen && state.loading) endLoading("automatique");
  });
  el.scEndLoading.addEventListener("click", function () { endLoading("manuelle"); });
  el.scType.addEventListener("click", typeSample);
  el.scFail.addEventListener("change", function () { setFailNextSave(el.scFail.checked); });
  el.scDeleteInes.addEventListener("click", deleteInesAccount);
  el.scenarioPanel.addEventListener("change", function (event) {
    if (event.target.name === "sc-user") switchUser(event.target.value);
  });

  /* Accès en lecture pour les scripts de vérification (hors produit). */
  window.AS2_23_PROTO = {
    getState: function () { return clone(state); },
    reset: reset,
    applyScenario: applyScenario,
    pageUnchanged: pageIntact
  };

  state = initialState("initial");
  render();
})();
