/* Coquille du produit « notion like » (dépôt AI-SDLC-Application-Notion-Like, dossier
   produit/) : pages, blocs, recherche, modèles, corbeille.
   Les commentaires restent dans app.js. Aucun appel réseau. */
(function () {
  "use strict";

  var STORY_ID = "plan-lancement";
  var COVERS = ["sunset", "ocean", "forest", "dusk", "sand", "slate"];
  var ICONS = {
    search: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.34-4.34"/></svg>',
    plus: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    chevron: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    template: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/></svg>',
    trash: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    check: '<svg class="icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    file: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>',
    menu: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/></svg>'
  };

  var seq = 1;
  var pages = [
    page("bienvenue", "Bienvenue", "👋", null, [
      block("w1", "paragraph", "Cet espace reprend les usages d'un éditeur de type Notion : des pages imbriquées faites de blocs."),
      block("w2", "heading_2", "Pour commencer"),
      block("w3", "todo", "Taper « / » dans un bloc vide pour choisir un type de bloc", { checked: false }),
      block("w4", "todo", "Écrire « # » puis espace pour un titre, « - » pour une liste, « [] » pour une case", { checked: false }),
      block("w5", "todo", "Survoler un bloc : « + » ajoute un bloc, ⋮⋮ le déplace ou ouvre son menu", { checked: false }),
      block("w6", "callout", "Survolez une page dans la barre latérale pour lui ajouter une sous-page.", { icon: "💡" }),
      block("w7", "toggle", "Où sont enregistrées les pages ?", { body: "Dans Postgres : Neon en ligne, PGlite en local." }),
      block("w8", "divider", ""),
      block("w9", "quote", "Les pages supprimées vont dans la corbeille, d'où on peut les restaurer.")
    ]),
    page("raccourcis-clavier", "Raccourcis clavier", "⌨️", "bienvenue", [
      block("k1", "bulleted_list", "Ctrl/⌘ + K : recherche rapide"),
      block("k2", "bulleted_list", "Ctrl/⌘ + Maj + ↑ / ↓ : déplacer le bloc"),
      block("k3", "bulleted_list", "Entrée : nouveau bloc ; Maj + Entrée : retour à la ligne"),
      block("k4", "code", "# Titre 1\n## Titre 2\n- liste\n1. liste numérotée\n[] case à cocher\n> citation")
    ]),
    page(STORY_ID, "Plan de lancement", "🚀", null, [
      block("p1", "heading_2", "Objectif"),
      block("p2", "paragraph", "Lancer la première version auprès des équipes pilotes avant la fin de l'année."),
      block("p3", "heading_2", "Jalons"),
      block("p4", "bulleted_list", "Préparation du contenu de communication"),
      block("p5", "bulleted_list", "Validation du budget"),
      block("p6", "bulleted_list", "Date de lancement"),
      block("p7", "heading_2", "Budget"),
      block("p8", "paragraph", "Enveloppe validée en début de mois, hors coûts d'accompagnement.")
    ])
  ];

  var TEMPLATES = [
    { name: "Notes de réunion", icon: "📝", description: "Ordre du jour, notes et actions à suivre.", blocks: [
      block("t", "callout", "Date, participants et objectif de la réunion.", { icon: "📌" }),
      block("t", "heading_2", "Ordre du jour"), block("t", "numbered_list", ""),
      block("t", "heading_2", "Notes"), block("t", "bulleted_list", ""),
      block("t", "heading_2", "Actions"), block("t", "todo", "", { checked: false })
    ]},
    { name: "Liste de tâches", icon: "✅", description: "Tâches à faire, en cours et terminées.", blocks: [
      block("t", "heading_2", "À faire"), block("t", "todo", "Première tâche", { checked: false }),
      block("t", "todo", "Deuxième tâche", { checked: false }),
      block("t", "heading_2", "Terminé"), block("t", "todo", "Tâche terminée", { checked: true })
    ]},
    { name: "Document de projet", icon: "📐", description: "Contexte, objectifs, périmètre et questions ouvertes.", blocks: [
      block("t", "heading_1", "Contexte"), block("t", "paragraph", ""),
      block("t", "heading_1", "Objectifs"), block("t", "bulleted_list", ""),
      block("t", "heading_1", "Périmètre"), block("t", "toggle", "Hors périmètre", { body: "" }),
      block("t", "divider", ""), block("t", "quote", "Questions ouvertes")
    ]},
    { name: "Journal", icon: "📔", description: "Une entrée par jour, avec ce qui a été appris.", blocks: [
      block("t", "heading_2", "Aujourd'hui"), block("t", "paragraph", ""),
      block("t", "heading_2", "Ce que j'ai appris"), block("t", "bulleted_list", "")
    ]}
  ];

  var storySnapshot = JSON.stringify(find(STORY_ID).blocks);
  var initialPages = JSON.parse(JSON.stringify(pages));
  var currentId = STORY_ID;
  var expanded = { bienvenue: true };
  var openToggles = {};

  function block(id, type, text, extra) {
    var node = { id: id + "-" + (seq++), type: type, text: text };
    if (extra) Object.keys(extra).forEach(function (key) { node[key] = extra[key]; });
    return node;
  }

  function page(id, title, icon, parentId, blocks) {
    return { id: id, title: title, icon: icon, parentId: parentId, cover: null, trashed: false, blocks: blocks };
  }

  function find(id) {
    for (var i = 0; i < pages.length; i++) if (pages[i].id === id) return pages[i];
    return null;
  }

  function label(item) { return item.title.trim() || "Sans titre"; }

  function activePages() { return pages.filter(function (item) { return !item.trashed; }); }

  function ancestors(id) {
    var chain = [];
    var current = find(id);
    while (current && chain.length < 20) {
      chain.unshift(current);
      current = current.parentId ? find(current.parentId) : null;
    }
    return chain;
  }

  function toast(message) {
    var node = document.getElementById("toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("show");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(function () { node.classList.remove("show"); }, 2200);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function iconEl(name) {
    var holder = document.createElement("span");
    holder.innerHTML = ICONS[name];
    return holder.firstChild;
  }

  function openPage(id) {
    var item = find(id);
    if (!item || item.trashed) return;
    ancestors(id).forEach(function (ancestor) { if (ancestor.id !== id) expanded[ancestor.id] = true; });
    currentId = id;
    document.body.classList.remove("sidebar-open");
    render();
    document.dispatchEvent(new CustomEvent("as2-page-change", { detail: { id: id } }));
  }

  function createPage(parentId, source) {
    var id = "page-" + (seq++);
    var blocks = source ? source.blocks.map(function (item) {
      return block(item.type, item.type, item.text, { checked: item.checked, body: item.body, icon: item.icon });
    }) : [block("n", "paragraph", "")];
    pages.push(page(id, source ? source.name : "", source ? source.icon : null, parentId, blocks));
    if (parentId) expanded[parentId] = true;
    openPage(id);
    toast(source ? "Page créée à partir du modèle." : "Nouvelle page.");
  }

  function trashPage(id) {
    var item = find(id);
    if (!item) return;
    item.trashed = true;
    pages.forEach(function (child) {
      if (ancestors(child.id).some(function (ancestor) { return ancestor.id === id; })) child.trashed = true;
    });
    if (!activePages().length) {
      item.trashed = false;
      pages.forEach(function (child) {
        if (child.parentId === id) child.trashed = false;
      });
      toast("Gardez au moins une page.");
      return;
    }
    if (!find(currentId) || find(currentId).trashed) currentId = activePages()[0].id;
    render();
    document.dispatchEvent(new CustomEvent("as2-page-change", { detail: { id: currentId } }));
    toast("Page placée dans la corbeille.");
  }

  function restorePage(id) {
    var item = find(id);
    if (!item) return;
    ancestors(id).forEach(function (ancestor) { ancestor.trashed = false; });
    pages.forEach(function (child) {
      if (child.parentId === id) child.trashed = false;
    });
    closeModal();
    openPage(id);
    toast("Page restaurée.");
  }

  function destroyPage(id) {
    if (id === STORY_ID) {
      toast("« Plan de lancement » reste disponible pour la démonstration.");
      return;
    }
    pages = pages.filter(function (item) { return item.id !== id && item.parentId !== id; });
    closeModal();
    render();
    toast("Page supprimée définitivement.");
  }

  function closeModal() {
    var backdrop = document.querySelector(".modal-backdrop");
    if (backdrop) backdrop.remove();
  }

  function openModal(label, body, className) {
    closeModal();
    var modal = el("div", "modal" + (className ? " " + className : ""));
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", label);
    modal.appendChild(body);
    var backdrop = el("div", "modal-backdrop");
    backdrop.appendChild(modal);
    backdrop.addEventListener("mousedown", function (event) { if (event.target === backdrop) closeModal(); });
    document.body.appendChild(backdrop);
    return backdrop;
  }

  function openSearch() {
    var input = el("input", "search-input");
    input.type = "search";
    input.placeholder = "Rechercher une page…";
    input.setAttribute("aria-label", "Rechercher une page");
    var results = el("div", "search-results");
    results.setAttribute("role", "listbox");
    var bar = el("div", "search-bar");
    bar.appendChild(iconEl("search"));
    bar.appendChild(input);
    var body = el("div", "search");
    body.appendChild(bar);
    body.appendChild(results);
    openModal("Recherche", body, "modal-search");

    function draw() {
      var q = input.value.trim().toLowerCase();
      var matches = activePages().filter(function (item) { return !q || label(item).toLowerCase().indexOf(q) !== -1; });
      results.innerHTML = "";
      results.appendChild(el("div", "search-label", q ? "Pages" : "Pages de l'espace"));
      if (!matches.length) results.appendChild(el("div", "search-empty", "Aucun résultat"));
      matches.forEach(function (item) {
        var row = el("div", "search-item");
        row.setAttribute("role", "option");
        var mark = el("span", "page-icon", item.icon || "📄");
        mark.setAttribute("aria-hidden", "true");
        row.appendChild(mark);
        row.appendChild(el("span", "search-title", label(item)));
        var path = ancestors(item.parentId).map(label).join(" / ");
        if (path) row.appendChild(el("span", "search-path", path));
        row.addEventListener("click", function () { closeModal(); openPage(item.id); });
        results.appendChild(row);
      });
    }
    input.addEventListener("input", draw);
    draw();
    input.focus();
  }

  function openTemplates() {
    var list = el("div", "template-list");
    var body = el("div", "templates");
    body.appendChild(el("h2", "", "Modèles"));
    body.appendChild(el("p", "muted", "Créez une page à partir d'un modèle."));
    body.appendChild(list);
    TEMPLATES.forEach(function (template) {
      var card = el("button", "template-card");
      card.type = "button";
      card.appendChild(el("span", "template-icon", template.icon));
      var text = el("span", "template-text");
      text.appendChild(el("span", "template-name", template.name));
      text.appendChild(el("span", "template-desc", template.description));
      card.appendChild(text);
      card.addEventListener("click", function () { closeModal(); createPage(null, template); });
      list.appendChild(card);
    });
    openModal("Modèles", body);
  }

  function openTrash() {
    var list = el("div", "trash-list");
    var trashed = pages.filter(function (item) { return item.trashed; });
    var body = el("div", "trash");
    var head = el("div", "modal-head");
    head.appendChild(el("span", "", "Corbeille"));
    body.appendChild(head);
    body.appendChild(list);
    if (!trashed.length) list.appendChild(el("div", "search-empty", "La corbeille est vide."));
    trashed.forEach(function (item) {
      var row = el("div", "trash-item");
      row.appendChild(el("span", "page-icon", item.icon || "📄"));
      var text = el("span", "trash-text");
      text.appendChild(el("span", "search-title", label(item)));
      row.appendChild(text);
      var actions = el("span", "trash-actions");
      var restore = el("button", "ghost-btn", "Restaurer");
      restore.type = "button";
      restore.addEventListener("click", function () { restorePage(item.id); });
      var destroy = el("button", "ghost-btn", "Supprimer");
      destroy.type = "button";
      destroy.addEventListener("click", function () { destroyPage(item.id); });
      actions.appendChild(restore);
      actions.appendChild(destroy);
      row.appendChild(actions);
      list.appendChild(row);
    });
    openModal("Corbeille", body);
  }

  function navButton(name, text, hint, run) {
    var button = el("button", "nav-item");
    button.type = "button";
    button.appendChild(iconEl(name));
    button.appendChild(el("span", "nav-label", text));
    if (hint) button.appendChild(el("span", "nav-hint", hint));
    button.addEventListener("click", run);
    return button;
  }

  function renderSidebar() {
    var root = document.getElementById("sidebar");
    if (!root) return;
    root.innerHTML = "";
    var workspace = el("div", "workspace");
    workspace.appendChild(el("span", "workspace-avatar", "A"));
    workspace.appendChild(el("span", "workspace-name", "Atelier AI SDLC"));
    var actions = el("nav", "nav-group");
    actions.setAttribute("aria-label", "Actions");
    actions.appendChild(navButton("search", "Recherche", "Ctrl K", openSearch));
    actions.appendChild(navButton("plus", "Nouvelle page", null, function () { createPage(null); }));
    var title = el("div", "section-title");
    title.appendChild(el("span", "", "Espace de travail"));
    var addRoot = el("button", "section-action");
    addRoot.type = "button";
    addRoot.setAttribute("aria-label", "Ajouter une page");
    addRoot.appendChild(iconEl("plus"));
    addRoot.addEventListener("click", function () { createPage(null); });
    title.appendChild(addRoot);

    var tree = el("div", "tree");
    tree.setAttribute("role", "tree");
    tree.setAttribute("aria-label", "Pages de l'espace de travail");

    function rows(parentId, depth) {
      activePages().filter(function (item) { return item.parentId === parentId; }).forEach(function (item) {
        var open = !!expanded[item.id];
        var row = el("div", "tree-row" + (item.id === currentId ? " active" : ""));
        row.setAttribute("role", "treeitem");
        row.setAttribute("aria-expanded", String(open));
        row.style.paddingLeft = (8 + depth * 14) + "px";
        var toggle = el("button", "tree-toggle" + (open ? " open" : ""));
        toggle.type = "button";
        toggle.setAttribute("aria-label", open ? "Replier" : "Déplier");
        toggle.appendChild(iconEl("chevron"));
        toggle.addEventListener("click", function (event) {
          event.stopPropagation();
          expanded[item.id] = !open;
          renderSidebar();
        });
        var mark = el("span", "page-icon", item.icon || "");
        mark.setAttribute("aria-hidden", "true");
        if (!item.icon) mark.appendChild(iconEl("file"));
        var name = el("span", "tree-title", label(item));
        if (item.id === currentId) name.setAttribute("aria-current", "page");
        var tools = el("span", "tree-actions");
        var add = el("button", "tree-action");
        add.type = "button";
        add.setAttribute("aria-label", "Ajouter une sous-page");
        add.appendChild(iconEl("plus"));
        add.addEventListener("click", function (event) { event.stopPropagation(); createPage(item.id); });
        var bin = el("button", "tree-action");
        bin.type = "button";
        bin.setAttribute("aria-label", "Placer dans la corbeille");
        bin.appendChild(iconEl("trash"));
        bin.addEventListener("click", function (event) { event.stopPropagation(); trashPage(item.id); });
        tools.appendChild(bin);
        tools.appendChild(add);
        row.appendChild(toggle);
        row.appendChild(mark);
        row.appendChild(name);
        row.appendChild(tools);
        row.addEventListener("click", function () { openPage(item.id); });
        tree.appendChild(row);
        if (open) rows(item.id, depth + 1);
      });
    }
    rows(null, 0);

    var tools = el("nav", "nav-group nav-bottom");
    tools.setAttribute("aria-label", "Outils");
    tools.appendChild(navButton("template", "Modèles", null, openTemplates));
    tools.appendChild(navButton("trash", "Corbeille", null, openTrash));
    root.appendChild(workspace);
    root.appendChild(actions);
    root.appendChild(title);
    root.appendChild(tree);
    root.appendChild(tools);
  }

  function numberedIndex(blocks, index) {
    var count = 1;
    for (var i = index - 1; i >= 0 && blocks[i].type === "numbered_list"; i--) count += 1;
    return count;
  }

  function renderBlock(item, index, blocks) {
    var row = el("div", "block block-" + item.type);
    var content = el("div", "block-content");
    if (item.type === "divider") {
      var wrap = el("div", "divider-wrap");
      wrap.appendChild(document.createElement("hr"));
      content.appendChild(wrap);
      row.appendChild(content);
      return row;
    }
    if (item.type === "bulleted_list") content.appendChild(el("span", "block-marker", "•"));
    if (item.type === "numbered_list") content.appendChild(el("span", "block-marker", numberedIndex(blocks, index) + "."));
    if (item.type === "todo") {
      var box = el("button", "todo-box" + (item.checked ? " checked" : ""));
      box.type = "button";
      box.setAttribute("role", "checkbox");
      box.setAttribute("aria-checked", item.checked ? "true" : "false");
      box.setAttribute("aria-label", "Fait");
      if (item.checked) box.appendChild(iconEl("check"));
      box.addEventListener("click", function () {
        item.checked = !item.checked;
        renderPage();
      });
      content.appendChild(box);
      if (item.checked) row.classList.add("checked");
    }
    if (item.type === "toggle") {
      var isOpen = !!openToggles[item.id];
      var arrow = el("button", "toggle-arrow" + (isOpen ? " open" : ""));
      arrow.type = "button";
      arrow.setAttribute("aria-expanded", String(isOpen));
      arrow.setAttribute("aria-label", isOpen ? "Replier" : "Déplier");
      arrow.appendChild(iconEl("chevron"));
      arrow.addEventListener("click", function () {
        openToggles[item.id] = !isOpen;
        renderPage();
      });
      content.appendChild(arrow);
    }
    if (item.type === "callout") content.appendChild(el("span", "callout-icon", item.icon || "💡"));
    var main = el("div", "block-main");
    main.appendChild(el("div", "editable", item.text));
    if (item.type === "toggle" && openToggles[item.id] && item.body) main.appendChild(el("div", "editable", item.body));
    content.appendChild(main);
    row.appendChild(content);
    return row;
  }

  function renderPage() {
    var item = find(currentId) || activePages()[0];
    if (!item) return;
    currentId = item.id;
    var scroller = document.getElementById("scroller");
    var article = document.getElementById("page-content");
    if (!scroller || !article) return;
    Array.prototype.slice.call(scroller.children).forEach(function (child) {
      if (child !== article) child.remove();
    });
    if (item.trashed) {
      var banner = el("div", "trash-banner");
      banner.setAttribute("role", "alert");
      banner.appendChild(el("span", "", "Cette page est dans la corbeille."));
      var restore = el("button", "banner-btn", "Restaurer la page");
      restore.type = "button";
      restore.addEventListener("click", function () { restorePage(item.id); });
      banner.appendChild(restore);
      scroller.insertBefore(banner, article);
    }
    if (item.cover && !item.trashed) {
      var cover = el("div", "cover cover-" + item.cover);
      var coverActions = el("div", "cover-actions");
      var change = el("button", "cover-btn", "Changer la couverture");
      change.type = "button";
      change.addEventListener("click", function () {
        item.cover = COVERS[(COVERS.indexOf(item.cover) + 1) % COVERS.length];
        renderPage();
      });
      var remove = el("button", "cover-btn", "Retirer");
      remove.type = "button";
      remove.addEventListener("click", function () { item.cover = null; renderPage(); });
      coverActions.appendChild(change);
      coverActions.appendChild(remove);
      cover.appendChild(coverActions);
      scroller.insertBefore(cover, article);
    }
    article.innerHTML = "";
    var header = el("header", "page-header" + (item.cover ? " has-cover" : "") + (item.icon ? " has-icon" : ""));
    if (item.icon) header.appendChild(el("div", "page-emoji", item.icon));
    var controls = el("div", "page-controls");
    if (!item.cover) {
      var addCover = el("button", "ghost-btn", "Ajouter une couverture");
      addCover.type = "button";
      addCover.addEventListener("click", function () { item.cover = "sunset"; renderPage(); });
      controls.appendChild(addCover);
    }
    header.appendChild(controls);
    header.appendChild(el("h1", "page-title", label(item)));
    article.appendChild(header);
    item.blocks.forEach(function (entry, index) { article.appendChild(renderBlock(entry, index, item.blocks)); });

    var crumb = document.getElementById("breadcrumb");
    if (crumb) {
      crumb.innerHTML = "";
      ancestors(item.id).forEach(function (ancestor, index) {
        if (index) crumb.appendChild(el("span", "crumb-sep", "/"));
        var link = el("button", "crumb");
        link.type = "button";
        var mark = el("span", "page-icon", ancestor.icon || "📄");
        link.appendChild(mark);
        link.appendChild(el("span", "", label(ancestor)));
        link.addEventListener("click", function () { openPage(ancestor.id); });
        crumb.appendChild(link);
      });
    }
    document.title = (item.icon ? item.icon + " " : "") + label(item) + " — Prototype AS2-23";
  }

  function render() {
    renderSidebar();
    renderPage();
  }

  document.addEventListener("keydown", function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }
    if (event.key === "Escape") closeModal();
  });

  var menu = document.getElementById("sidebar-toggle");
  if (menu) {
    menu.innerHTML = "";
    menu.appendChild(iconEl("menu"));
    menu.addEventListener("click", function () { document.body.classList.toggle("sidebar-open"); });
  }
  var scrim = document.getElementById("sidebar-scrim");
  if (scrim) scrim.addEventListener("click", function () { document.body.classList.remove("sidebar-open"); });

  render();

  function resetShell() {
    pages = JSON.parse(JSON.stringify(initialPages));
    currentId = STORY_ID;
    expanded = { bienvenue: true };
    openToggles = {};
    closeModal();
    document.body.classList.remove("sidebar-open");
    render();
  }

  window.AS2_23_SHELL = {
    storyPageIntact: function () {
      var item = find(STORY_ID);
      return !!item && JSON.stringify(item.blocks) === storySnapshot;
    },
    currentPageId: function () { return currentId; },
    openPage: openPage,
    reset: resetShell
  };
})();
