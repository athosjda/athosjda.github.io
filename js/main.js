(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const state = {
    lang: loadSavedLang(),
    pubFilter: "all",
    projFilter: "all",
    activeBibtex: ""
  };

  function loadSavedLang() {
    try {
      const saved = localStorage.getItem("athos_lang");
      if (saved === "pt" || saved === "en") return saved;
    } catch (e) {}
    return "pt";
  }

  function t(val) {
    if (val && typeof val === "object" && ("pt" in val || "en" in val)) {
      return val[state.lang] || val.pt || val.en || "";
    }
    return val || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const ICONS = {
    cap: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    graph: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="18" r="2.5"/><circle cx="9" cy="6" r="2.5"/><circle cx="15" cy="17" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M6.2 15.8 8 8.3M10.4 8l3.5 6.8M16.1 14.8 18 8.3"/></svg>`,
    optimization: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/></svg>`,
    data: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    external: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    quote: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>`,
    code: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
  };

  function renderUI() {
    const ui = data.ui[state.lang];
    document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
    document.title = ui.pageTitle;

    // Header & Nav
    setText("skip-link", ui.actions.skipToContent);
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const key = link.getAttribute("data-nav");
      if (ui.nav[key]) link.textContent = ui.nav[key];
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", ui.actions.toggleTheme);
      themeBtn.setAttribute("title", ui.actions.toggleTheme);
    }

    const menuBtn = document.getElementById("mobile-menu-toggle");
    if (menuBtn) menuBtn.setAttribute("aria-label", ui.actions.toggleMenu);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    // Sidebar Profile
    setText("profile-name", data.profile.name);
    setText("profile-role", t(data.profile.role));
    setText("profile-affiliation", t(data.profile.affiliation));
    setText("profile-badge", t(data.profile.scholarshipBadge));
    setText("profile-tagline", t(data.profile.tagline));
    setText("profile-location", t(data.profile.location));
    setText("citation-label", ui.actions.citationLabel);
    setText("lattes-link-label", ui.actions.viewLattes);
    setText("print-cv-label", ui.actions.printCv);

    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
      copyEmailBtn.setAttribute("title", ui.actions.copyEmail);
      copyEmailBtn.setAttribute("aria-label", ui.actions.copyEmail);
    }

    const sidebarEl = document.querySelector(".profile-sidebar");
    if (sidebarEl) sidebarEl.setAttribute("aria-label", ui.actions.sidebarLabel);
    const avatarEl = document.querySelector(".avatar-img");
    if (avatarEl) avatarEl.setAttribute("alt", ui.actions.avatarAlt);
    const pubFiltersEl = document.getElementById("pub-filters");
    if (pubFiltersEl) pubFiltersEl.setAttribute("aria-label", ui.actions.pubFiltersLabel);
    const projFiltersEl = document.getElementById("proj-filters");
    if (projFiltersEl) projFiltersEl.setAttribute("aria-label", ui.actions.projFiltersLabel);

    // Section Headings & Subtitles
    setText("heading-about", ui.sections.aboutTitle);
    setText("heading-interests", ui.sections.interestsTitle);
    setText("heading-education", ui.sections.educationTitle);
    setText("heading-research", ui.sections.researchTitle);
    setText("subtitle-research", ui.sections.researchSubtitle);
    setText("heading-publications", ui.sections.publicationsTitle);
    setText("subtitle-publications", ui.sections.publicationsSubtitle);
    setText("heading-projects", ui.sections.projectsTitle);
    setText("subtitle-projects", ui.sections.projectsSubtitle);
    setText("heading-teaching", ui.sections.teachingTitle);
    setText("subtitle-teaching", ui.sections.teachingSubtitle);
    setText("heading-cv", ui.sections.cvTitle);
    setText("subtitle-cv", ui.sections.cvSubtitle);
    setText("footer-note", ui.labels.footerNote);

    // Modal labels
    setText("bibtex-copy", ui.actions.copyBibtex);
    setText("bibtex-dismiss", ui.actions.close);
    const closeBtn = document.getElementById("bibtex-close");
    if (closeBtn) closeBtn.setAttribute("aria-label", ui.actions.close);

    renderAbout();
    renderResearch();
    renderPublicationFilters();
    renderPublications();
    renderProjectFilters();
    renderProjects();
    renderTeaching();
    renderCV();
    renderMath();
  }

  function renderMath(container) {
    if (typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(container || document.getElementById("main-content") || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
        throwOnError: false
      });
    } catch (e) {}
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function renderAbout() {
    const ui = data.ui[state.lang];

    const bioEl = document.getElementById("about-bio");
    if (bioEl) {
      bioEl.innerHTML = data.about.paragraphs[state.lang]
        .map((p) => `<p>${p}</p>`)
        .join("");
    }

    const interestsEl = document.getElementById("interests-list");
    if (interestsEl) {
      interestsEl.innerHTML = data.about.interests[state.lang]
        .map((item) => `<li>${item}</li>`)
        .join("");
    }

    const eduEl = document.getElementById("education-list");
    if (eduEl) {
      eduEl.innerHTML = data.about.education
        .map((edu) => {
          const areaStr = edu.area ? ` · ${t(edu.area)}` : "";
          const statusHtml = edu.status
            ? `<span class="edu-status-pill">${escapeHtml(t(edu.status))}</span>`
            : "";
          const thesisHtml = edu.thesis
            ? `<div class="edu-thesis">“${t(edu.thesis)}”</div>`
            : "";
          const advisorsParts = [];
          if (edu.advisor) advisorsParts.push(`${ui.labels.advisor}: ${escapeHtml(edu.advisor)}`);
          if (edu.coadvisor) advisorsParts.push(`${ui.labels.coadvisor}: ${escapeHtml(edu.coadvisor)}`);
          const advisorsHtml = advisorsParts.length
            ? `<div class="edu-advisors">${advisorsParts.join(" · ")}</div>`
            : "";

          return `
            <li class="edu-item">
              <span class="edu-icon">${ICONS.cap}</span>
              <div class="edu-body">
                <div class="edu-degree">${escapeHtml(t(edu.degree))}${escapeHtml(areaStr)}</div>
                <div class="edu-meta"><span>${escapeHtml(t(edu.institution))} · ${escapeHtml(edu.period)}</span>${statusHtml}</div>
                ${thesisHtml}
                ${advisorsHtml}
              </div>
            </li>
          `;
        })
        .join("");
    }
  }

  function renderResearch() {
    const ui = data.ui[state.lang];
    const fp = data.research.featuredProject;

    const featuredEl = document.getElementById("featured-research");
    if (featuredEl) {
      featuredEl.innerHTML = `
        <div class="featured-eyebrow">${escapeHtml(t(fp.period))}</div>
        <h3 class="featured-title">${escapeHtml(t(fp.title))}</h3>
        <p class="featured-desc">${t(fp.description)}</p>
        <div class="featured-meta">
          <div><strong>${escapeHtml(ui.labels.coordinator)}:</strong> ${escapeHtml(fp.coordinator)}</div>
          <div><strong>${escapeHtml(ui.labels.team)}:</strong> ${escapeHtml(fp.members)}</div>
        </div>
      `;
    }

    const pillarsEl = document.getElementById("research-pillars");
    if (pillarsEl) {
      pillarsEl.innerHTML = data.research.pillars
        .map(
          (pillar) => `
          <article class="pillar-card">
            <div class="pillar-icon">${ICONS[pillar.icon] || ICONS.graph}</div>
            <h3 class="pillar-title">${escapeHtml(t(pillar.title))}</h3>
            <p class="pillar-desc">${t(pillar.description)}</p>
          </article>
        `
        )
        .join("");
    }
  }

  function renderPublicationFilters() {
    const ui = data.ui[state.lang];
    const bar = document.getElementById("pub-filters");
    if (!bar) return;

    const categories = ["all", "full", "extended", "abstract", "talk"];
    bar.innerHTML = categories
      .map((cat) => {
        const count =
          cat === "all"
            ? data.publications.length
            : data.publications.filter((p) => p.category === cat).length;
        const active = state.pubFilter === cat;
        return `
          <button type="button" class="filter-pill ${active ? "active" : ""}" role="tab" aria-selected="${active}" data-pub-filter="${cat}">
            <span>${escapeHtml(ui.pubFilters[cat])}</span>
            <span class="pill-count">${count}</span>
          </button>
        `;
      })
      .join("");

    bar.querySelectorAll("[data-pub-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pubFilter = btn.getAttribute("data-pub-filter");
        renderPublicationFilters();
        renderPublications();
      });
    });
  }

  function renderPublications() {
    const ui = data.ui[state.lang];
    const listEl = document.getElementById("publications-list");
    if (!listEl) return;

    const items =
      state.pubFilter === "all"
        ? data.publications
        : data.publications.filter((p) => p.category === state.pubFilter);

    listEl.innerHTML = items
      .map((pub) => {
        const authorsHtml = pub.authors
          .map((a) =>
            a.me
              ? `<span class="author-me">${escapeHtml(a.name)}</span>`
              : escapeHtml(a.name)
          )
          .join(", ");

        const tagsHtml = (pub.keywords || [])
          .map((k) => `<span class="tag-chip">${escapeHtml(k)}</span>`)
          .join("");

        const actions = [];
        if (pub.url) {
          actions.push(
            `<a href="${escapeHtml(pub.url)}" target="_blank" rel="noopener noreferrer" class="pub-action-btn">${ICONS.external}<span>${escapeHtml(ui.actions.viewPaper)}</span></a>`
          );
        }
        if (pub.codeUrl) {
          actions.push(
            `<a href="${escapeHtml(pub.codeUrl)}" target="_blank" rel="noopener noreferrer" class="pub-action-btn">${ICONS.code}<span>${escapeHtml(ui.actions.viewCode)}</span></a>`
          );
        }
        if (pub.bibtex) {
          actions.push(
            `<button type="button" class="pub-action-btn" data-bibtex-id="${escapeHtml(pub.id)}">${ICONS.quote}<span>${escapeHtml(ui.actions.bibtex)}</span></button>`
          );
        }

        const badgeClass =
          pub.statusAccent === "highlight" ? "pub-badge is-highlight" : "pub-badge";

        return `
          <article class="pub-card">
            <div class="pub-top">
              <span class="pub-year">${escapeHtml(pub.year)}</span>
              <span class="${badgeClass}">${escapeHtml(t(pub.badge))}</span>
            </div>
            <h3 class="pub-title">${pub.title}</h3>
            <p class="pub-authors">${authorsHtml}</p>
            <p class="pub-venue">${escapeHtml(t(pub.venue))}</p>
            <div class="pub-footer">
              <div class="tag-row">${tagsHtml}</div>
              <div class="pub-actions">${actions.join("")}</div>
            </div>
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-bibtex-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-bibtex-id");
        const pub = data.publications.find((p) => p.id === id);
        if (pub) openBibtexModal(pub);
      });
    });

    renderMath(listEl);
  }

  function renderProjectFilters() {
    const ui = data.ui[state.lang];
    const bar = document.getElementById("proj-filters");
    if (!bar) return;

    const categories = ["all", "software", "outreach"];
    bar.innerHTML = categories
      .map((cat) => {
        const count =
          cat === "all"
            ? data.projects.length
            : data.projects.filter((p) => p.category === cat).length;
        const active = state.projFilter === cat;
        return `
          <button type="button" class="filter-pill ${active ? "active" : ""}" role="tab" aria-selected="${active}" data-proj-filter="${cat}">
            <span>${escapeHtml(ui.projFilters[cat])}</span>
            <span class="pill-count">${count}</span>
          </button>
        `;
      })
      .join("");

    bar.querySelectorAll("[data-proj-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projFilter = btn.getAttribute("data-proj-filter");
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const ui = data.ui[state.lang];
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const items =
      state.projFilter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === state.projFilter);

    grid.innerHTML = items
      .map((proj) => {
        const titleText = escapeHtml(t(proj.title));
        const titleHtml = proj.url
          ? `<a href="${escapeHtml(proj.url)}" target="_blank" rel="noopener noreferrer">${titleText} ↗</a>`
          : titleText;
        const tagsHtml = (proj.tags || [])
          .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
          .join("");
        const linkBtn = proj.url
          ? `<a href="${escapeHtml(proj.url)}" target="_blank" rel="noopener noreferrer" class="pub-action-btn">${ICONS.code}<span>${escapeHtml(ui.actions.viewCode)}</span></a>`
          : "";

        return `
          <article class="project-card">
            <div class="project-top">
              <span class="project-badge">${escapeHtml(t(proj.badge))}</span>
              <span class="project-period">${escapeHtml(proj.period)}</span>
            </div>
            <h3 class="project-title">${titleHtml}</h3>
            <p class="project-desc">${escapeHtml(t(proj.description))}</p>
            <div class="project-bottom">
              <div class="tag-row">${tagsHtml}</div>
              ${linkBtn}
            </div>
          </article>
        `;
      })
      .join("");

    renderMath(grid);
  }

  function renderTeaching() {
    const ui = data.ui[state.lang];
    const timeline = document.getElementById("teaching-timeline");
    if (timeline) {
      timeline.innerHTML = data.teaching
        .map(
          (item) => `
          <li class="timeline-item">
            <div class="timeline-head">
              <h3 class="timeline-role">${escapeHtml(t(item.role))}</h3>
              <span class="timeline-period">${escapeHtml(t(item.period))}</span>
            </div>
            <p class="timeline-inst">${escapeHtml(t(item.institution))}</p>
            <ul class="timeline-bullets">
              ${item.highlights[state.lang].map((h) => `<li>${h}</li>`).join("")}
            </ul>
          </li>
        `
        )
        .join("");
    }

    const callout = document.getElementById("competitive-callout");
    if (callout) {
      const entries = data.competitiveAndService[state.lang];
      callout.innerHTML = `
        <h3 class="callout-title">${ICONS.trophy}<span>${escapeHtml(ui.labels.competitiveTitle)}</span></h3>
        <div class="callout-grid">
          ${entries
            .map(
              (entry) => `
            <div class="callout-item">
              <div class="callout-item-title">${escapeHtml(entry.title)}</div>
              <div class="callout-item-desc">${escapeHtml(entry.detail)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  function renderCV() {
    const ui = data.ui[state.lang];
    const grid = document.getElementById("cv-grid");
    if (!grid) return;

    const researchSkills = data.cv.skillsResearch[state.lang]
      .map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`)
      .join("");

    const techSkills = data.cv.skillsTech
      .map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`)
      .join("");

    const certs = data.cv.certifications
      .map((c) => `<li>${escapeHtml(c)}</li>`)
      .join("");

    const langs = data.cv.languages[state.lang]
      .map(
        (l) => `
        <li class="lang-item">
          <span class="lang-name">${escapeHtml(l.name)}</span>
          <span class="lang-level">${escapeHtml(l.level)}</span>
        </li>
      `
      )
      .join("");

    grid.innerHTML = `
      <div class="cv-card">
        <h3 class="cv-card-title">${escapeHtml(ui.labels.skillsResearch)}</h3>
        <div class="skill-tags">${researchSkills}</div>
      </div>
      <div class="cv-card">
        <h3 class="cv-card-title">${escapeHtml(ui.labels.skillsTech)}</h3>
        <div class="skill-tags">${techSkills}</div>
      </div>
      <div class="cv-card">
        <h3 class="cv-card-title">${escapeHtml(ui.labels.certifications)}</h3>
        <ul class="cert-list">${certs}</ul>
      </div>
      <div class="cv-card">
        <h3 class="cv-card-title">${escapeHtml(ui.labels.languages)}</h3>
        <ul class="lang-list">${langs}</ul>
      </div>
    `;
  }

  /* ========================================================================
     BibTeX Modal & Clipboard Helpers
     ======================================================================== */
  function openBibtexModal(pub) {
    const modal = document.getElementById("bibtex-modal");
    const titleEl = document.getElementById("bibtex-modal-title");
    const codeEl = document.getElementById("bibtex-content");
    if (!modal || !codeEl) return;

    state.activeBibtex = pub.bibtex;
    if (titleEl) titleEl.textContent = `BibTeX · ${pub.id}`;
    codeEl.textContent = pub.bibtex;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const copyBtn = document.getElementById("bibtex-copy");
    if (copyBtn) copyBtn.focus();
  }

  function closeBibtexModal() {
    const modal = document.getElementById("bibtex-modal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  /* ========================================================================
     Event Bindings & Scrollspy
     ======================================================================== */
  function bindEvents() {
    // Language Switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang !== state.lang) {
          state.lang = nextLang;
          try {
            localStorage.setItem("athos_lang", nextLang);
          } catch (e) {}
          renderUI();
        }
      });
    });

    // Theme Toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("athos_theme", next);
        } catch (e) {}
      });
    }

    // Mobile Nav Drawer
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const nav = document.getElementById("main-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Copy Email
    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", () => {
        copyText(data.profile.email, data.ui[state.lang].actions.emailCopied);
      });
    }

    // Print CV
    const printBtn = document.getElementById("print-cv-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    // BibTeX Modal Controls
    const modal = document.getElementById("bibtex-modal");
    const closeBtn = document.getElementById("bibtex-close");
    const dismissBtn = document.getElementById("bibtex-dismiss");
    const copyBibBtn = document.getElementById("bibtex-copy");

    if (closeBtn) closeBtn.addEventListener("click", closeBibtexModal);
    if (dismissBtn) dismissBtn.addEventListener("click", closeBibtexModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeBibtexModal();
      });
    }
    if (copyBibBtn) {
      copyBibBtn.addEventListener("click", () => {
        if (state.activeBibtex) {
          copyText(state.activeBibtex, data.ui[state.lang].actions.bibtexCopied);
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) {
        closeBibtexModal();
      }
    });

    // Dynamic Year
    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      const y = new Date().getFullYear();
      yearEl.textContent = String(Math.max(2026, y));
    }
  }

  function initScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".main-nav .nav-link");
    if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderUI();
    initScrollSpy();
  });
})();
