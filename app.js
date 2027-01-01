/**
 * NIOS Class 12 Focus Study Hub — Core Application
 * Zero-build vanilla JS · Hash routing · Dynamic chapter loader · localStorage progress
 */

(function () {
  "use strict";

  const STORAGE_KEY = "nios_class12_progress_v1";
  const MODE_STORAGE_KEY = "nios_class12_last_mode";
  const SIDEBAR_STORAGE_KEY = "nios_class12_sidebar_collapsed";

  // Global registry for dynamically loaded chapter data files
  window.CHAPTER_REGISTRY = window.CHAPTER_REGISTRY || {};
  window.registerChapter = function (id, data) {
    window.CHAPTER_REGISTRY[id] = data;
  };

  // Application State
  const state = {
    progress: loadProgress(),
    route: { view: "overview", subjectId: null, lessonId: null },
    searchQuery: "",
    filter: "all", // all | ready | not_started | in_progress | mastered
    chapterMode: localStorage.getItem(MODE_STORAGE_KEY) || "concept", // concept | exam
    formulaSheetCollapsed: false,
    recallTab: "flashcards", // takeaways | flashcards
    flashcardIndex: 0,
    flashcardFlipped: false,
    flashcardOrder: []
  };

  // DOM References
  const dom = {
    appShell: document.querySelector(".app-shell"),
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    collapseSidebarBtn: document.getElementById("collapseSidebarBtn"),
    expandSidebarBtn: document.getElementById("expandSidebarBtn"),
    mobileBrandBtn: document.getElementById("mobileBrandBtn"),
    mobileSearchBtn: document.getElementById("mobileSearchBtn"),
    navOverview: document.getElementById("navOverview"),
    subjectNavList: document.getElementById("subjectNavList"),
    overallPctText: document.getElementById("overallPctText"),
    overallProgressFill: document.getElementById("overallProgressFill"),
    overallProgressMeta: document.getElementById("overallProgressMeta"),
    mainContent: document.getElementById("mainContent"),
    toast: document.getElementById("toast"),
    exportProgressBtn: document.getElementById("exportProgressBtn"),
    importProgressBtn: document.getElementById("importProgressBtn"),
    importFileInput: document.getElementById("importFileInput"),
    resetProgressBtn: document.getElementById("resetProgressBtn")
  };

  // =========================================================================
  // Progress Persistence (localStorage)
  // =========================================================================

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getLessonStatus(lessonId) {
    return state.progress[lessonId] || "not_started";
  }

  function setLessonStatus(lessonId, status) {
    if (status === "not_started") {
      delete state.progress[lessonId];
    } else {
      state.progress[lessonId] = status;
    }
    saveProgress();
    updateSidebarProgress();
    showToast(`Marked as ${formatStatusLabel(status)}`);
  }

  function formatStatusLabel(status) {
    if (status === "mastered") return "Mastered";
    if (status === "in_progress") return "In Progress";
    return "Not Started";
  }

  // =========================================================================
  // Syllabus Helpers
  // =========================================================================

  function getSubjects() {
    return (window.NIOS_SYLLABUS && window.NIOS_SYLLABUS.subjects) || [];
  }

  function getAllLessonsFlat() {
    const list = [];
    for (const subject of getSubjects()) {
      for (const mod of subject.modules) {
        for (const lesson of mod.lessons) {
          list.push({
            ...lesson,
            subjectId: subject.id,
            subjectName: subject.name,
            subjectCode: subject.code,
            subjectAccent: subject.accent,
            moduleName: mod.name
          });
        }
      }
    }
    return list;
  }

  function getSubjectStats(subject) {
    let total = 0;
    let ready = 0;
    let mastered = 0;
    let inProgress = 0;

    for (const mod of subject.modules) {
      for (const lesson of mod.lessons) {
        total++;
        if (lesson.status === "ready") ready++;
        const st = getLessonStatus(lesson.id);
        if (st === "mastered") mastered++;
        else if (st === "in_progress") inProgress++;
      }
    }

    const pct = total ? Math.round((mastered / total) * 100) : 0;
    return { total, ready, mastered, inProgress, pct };
  }

  function getOverallStats() {
    const all = getAllLessonsFlat();
    const total = all.length;
    const ready = all.filter((l) => l.status === "ready").length;
    const mastered = all.filter((l) => getLessonStatus(l.id) === "mastered").length;
    const inProgress = all.filter((l) => getLessonStatus(l.id) === "in_progress").length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    return { total, ready, mastered, inProgress, pct };
  }

  function findLessonById(lessonId) {
    return getAllLessonsFlat().find((l) => l.id === lessonId) || null;
  }

  function getSubjectLessons(subjectId) {
    return getAllLessonsFlat().filter((l) => l.subjectId === subjectId);
  }

  // =========================================================================
  // Dynamic Chapter Script Loader (Works on GitHub Pages & file://)
  // =========================================================================

  const loadedScripts = new Set();

  function loadChapterData(lesson) {
    return new Promise((resolve, reject) => {
      if (window.CHAPTER_REGISTRY[lesson.id]) {
        resolve(window.CHAPTER_REGISTRY[lesson.id]);
        return;
      }

      if (loadedScripts.has(lesson.file)) {
        reject(new Error("Chapter script loaded but did not register ID: " + lesson.id));
        return;
      }

      const script = document.createElement("script");
      script.src = lesson.file;
      script.async = true;
      script.onload = () => {
        loadedScripts.add(lesson.file);
        if (window.CHAPTER_REGISTRY[lesson.id]) {
          resolve(window.CHAPTER_REGISTRY[lesson.id]);
        } else {
          reject(new Error(`File "${lesson.file}" did not call registerChapter("${lesson.id}", ...)`));
        }
      };
      script.onerror = () => {
        reject(new Error(`Could not load "${lesson.file}". Check that the file exists.`));
      };
      document.head.appendChild(script);
    });
  }

  // =========================================================================
  // KaTeX Math Rendering
  // =========================================================================

  function renderMath(targetEl, attempt = 0) {
    if (!targetEl || !targetEl.isConnected) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(targetEl, {
          delimiters: [
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false },
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (err) {
        console.warn("KaTeX render warning:", err);
      }
    } else if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => renderMath(targetEl), { once: true });
    } else if (attempt < 20) {
      // Retry if deferred KaTeX/mhchem scripts are still downloading on a slow connection
      setTimeout(() => renderMath(targetEl, attempt + 1), 250);
    }
  }

  // =========================================================================
  // UI Utilities
  // =========================================================================

  let toastTimer = null;
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove("show");
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function closeMobileSidebar() {
    dom.sidebar.classList.remove("open");
    dom.sidebarBackdrop.classList.remove("open");
  }

  // =========================================================================
  // Sidebar Rendering
  // =========================================================================

  function updateSidebarProgress() {
    const overall = getOverallStats();
    dom.overallPctText.textContent = `${overall.pct}%`;
    dom.overallProgressFill.style.width = `${overall.pct}%`;
    dom.overallProgressMeta.textContent = `${overall.mastered} of ${overall.total} mastered · ${overall.ready} ready`;

    dom.subjectNavList.innerHTML = getSubjects()
      .map((subj) => {
        const stats = getSubjectStats(subj);
        const isActive =
          (state.route.view === "subject" && state.route.subjectId === subj.id) ||
          (state.route.view === "chapter" && state.route.subjectId === subj.id);

        return `
          <button class="subject-nav-item ${isActive ? "active" : ""}" data-subject="${subj.id}">
            <div class="subject-nav-row">
              <div class="subject-nav-left">
                <span class="subject-dot" style="background:${subj.accent}"></span>
                <span class="subject-name">${escapeHtml(subj.name)}</span>
              </div>
              <span class="subject-code">${subj.code}</span>
            </div>
            <div class="mini-progress-track">
              <div class="mini-progress-fill" style="width:${stats.pct}%; background:${subj.accent}"></div>
            </div>
          </button>
        `;
      })
      .join("");

    dom.navOverview.classList.toggle("active", state.route.view === "overview");

    dom.subjectNavList.querySelectorAll(".subject-nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate(`#/subject/${btn.dataset.subject}`);
        closeMobileSidebar();
      });
    });
  }

  // =========================================================================
  // Routing
  // =========================================================================

  function navigate(hash) {
    if (window.location.hash === hash) {
      handleRouteChange();
    } else {
      window.location.hash = hash;
    }
  }

  function parseRoute() {
    const raw = (window.location.hash || "#/overview").replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);

    if (parts[0] === "subject" && parts[1]) {
      return { view: "subject", subjectId: parts[1], lessonId: null };
    }
    if (parts[0] === "chapter" && parts[1] && parts[2]) {
      return { view: "chapter", subjectId: parts[1], lessonId: `${parts[1]}/${parts[2]}` };
    }
    return { view: "overview", subjectId: null, lessonId: null };
  }

  async function handleRouteChange() {
    state.route = parseRoute();
    updateSidebarProgress();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (state.route.view === "overview") {
      renderOverview();
    } else if (state.route.view === "subject") {
      renderSubjectHub(state.route.subjectId);
    } else if (state.route.view === "chapter") {
      await renderChapterView(state.route.lessonId);
    }
  }

  // =========================================================================
  // Filter & Search Logic
  // =========================================================================

  function matchesFilters(lesson) {
    const status = getLessonStatus(lesson.id);

    if (state.filter === "ready" && lesson.status !== "ready") return false;
    if (state.filter === "not_started" && status !== "not_started") return false;
    if (state.filter === "in_progress" && status !== "in_progress") return false;
    if (state.filter === "mastered" && status !== "mastered") return false;

    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;

    const haystack = [
      lesson.lessonNumber,
      lesson.title,
      lesson.moduleName || "",
      lesson.subjectName || "",
      lesson.subjectCode || ""
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  }

  function renderToolbar(placeholderText) {
    const filters = [
      { id: "all", label: "All" },
      { id: "ready", label: "Ready" },
      { id: "in_progress", label: "In Progress" },
      { id: "mastered", label: "Mastered" }
    ];

    return `
      <div class="toolbar">
        <div class="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input
            type="search"
            id="lessonSearchInput"
            class="search-input"
            placeholder="${escapeHtml(placeholderText)}"
            value="${escapeHtml(state.searchQuery)}"
            autocomplete="off"
          />
        </div>
        <div class="filter-pills" role="group" aria-label="Filter lessons">
          ${filters
            .map(
              (f) => `
            <button class="filter-pill ${state.filter === f.id ? "active" : ""}" data-filter="${f.id}">
              ${f.label}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function bindToolbarEvents(rerenderFn) {
    const input = document.getElementById("lessonSearchInput");
    if (input) {
      input.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        rerenderFn();
      });
    }
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        rerenderFn();
      });
    });
  }

  function renderChapterRow(lesson, showSubjectMeta = false) {
    const userStatus = getLessonStatus(lesson.id);
    const isReady = lesson.status === "ready";

    return `
      <div class="chapter-row" data-lesson-id="${lesson.id}">
        <div class="chapter-row-left">
          <span class="lesson-num" style="border-color: ${isReady ? "rgba(52,211,153,0.35)" : "var(--border-subtle)"}">${escapeHtml(lesson.lessonNumber)}</span>
          <div class="chapter-info">
            <div class="chapter-title">${escapeHtml(lesson.title)}</div>
            ${
              showSubjectMeta
                ? `<div class="chapter-sub">${escapeHtml(lesson.subjectName)} (${lesson.subjectCode}) · ${escapeHtml(lesson.moduleName)}</div>`
                : ""
            }
          </div>
        </div>
        <div class="chapter-row-right">
          ${
            isReady
              ? `<span class="badge badge-ready">Ready</span>`
              : `<span class="badge badge-pending">Not Loaded Yet</span>`
          }
          <select class="status-select" data-lesson-id="${lesson.id}" data-status="${userStatus}" aria-label="Study status for ${escapeHtml(lesson.title)}">
            <option value="not_started" ${userStatus === "not_started" ? "selected" : ""}>Not Started</option>
            <option value="in_progress" ${userStatus === "in_progress" ? "selected" : ""}>In Progress</option>
            <option value="mastered" ${userStatus === "mastered" ? "selected" : ""}>Mastered</option>
          </select>
        </div>
      </div>
    `;
  }

  function bindChapterRowEvents(container) {
    container.querySelectorAll(".status-select").forEach((sel) => {
      sel.addEventListener("click", (e) => e.stopPropagation());
      sel.addEventListener("change", (e) => {
        e.stopPropagation();
        const nextStatus = e.target.value;
        e.target.dataset.status = nextStatus;
        setLessonStatus(sel.dataset.lessonId, nextStatus);
        // Update visible stats if on overview/subject view
        if (state.route.view === "overview") updateOverviewStatsOnly();
        if (state.route.view === "subject") updateSubjectHeaderStatsOnly(state.route.subjectId);
      });
    });

    container.querySelectorAll(".chapter-row").forEach((row) => {
      row.addEventListener("click", () => {
        navigate(`#/chapter/${row.dataset.lessonId}`);
      });
    });
  }

  // =========================================================================
  // View 1: All Subjects Overview Hub
  // =========================================================================

  function renderOverview() {
    const overall = getOverallStats();
    const subjects = getSubjects();

    dom.mainContent.innerHTML = `
      <section class="page-header">
        <div class="eyebrow">NIOS Class 12 · Public Examination (60% Syllabus)</div>
        <h1 class="page-title">Focus Study Hub</h1>
        <p class="page-subtitle">
          Active-recall study workspace across Physics, Chemistry, Mathematics, and English. Switch between plain-English intuition and full-mark board notes.
        </p>
      </section>

      <section class="stats-grid" id="overviewStatsGrid">
        <div class="stat-card">
          <div class="stat-value">${overall.total}</div>
          <div class="stat-label">Public Exam Lessons</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:#34d399">${overall.ready}</div>
          <div class="stat-label">Chapters Loaded</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:#fbbf24">${overall.inProgress}</div>
          <div class="stat-label">In Progress</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${overall.mastered} <span style="font-size:0.85rem;color:var(--text-muted)">(${overall.pct}%)</span></div>
          <div class="stat-label">Mastered</div>
        </div>
      </section>

      <section class="subject-cards-grid">
        ${subjects
          .map((subj) => {
            const st = getSubjectStats(subj);
            return `
              <article class="subject-card" data-subject="${subj.id}">
                <div class="subject-card-top">
                  <div>
                    <span class="subject-badge" style="color:${subj.accent}; border-color:${subj.accent}33">Code ${subj.code}</span>
                    <h2 class="subject-card-title">${escapeHtml(subj.name)}</h2>
                  </div>
                  <span style="font-family:var(--font-mono); font-size:0.85rem; color:var(--text-secondary)">${st.pct}%</span>
                </div>
                <p class="subject-card-meta">${escapeHtml(subj.description)}</p>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${st.pct}%; background:${subj.accent}"></div>
                </div>
                <div class="subject-card-footer">
                  <span>${st.total} Lessons · ${subj.modules.length} Modules</span>
                  <span>${st.ready} Ready · ${st.mastered} Mastered</span>
                </div>
              </article>
            `;
          })
          .join("")}
      </section>

      <section>
        <div class="module-header" style="margin-bottom:16px">
          <span class="module-title">Quick Syllabus Search</span>
          <span class="module-count">All 4 Subjects</span>
        </div>
        ${renderToolbar("Search any lesson, number (e.g. L-14), or module...")}
        <div id="overviewLessonResults"></div>
      </section>
    `;

    dom.mainContent.querySelectorAll(".subject-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.searchQuery = "";
        state.filter = "all";
        navigate(`#/subject/${card.dataset.subject}`);
      });
    });

    const renderList = () => {
      const container = document.getElementById("overviewLessonResults");
      if (!container) return;

      // Update active filter pill UI
      document.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === state.filter);
      });

      const matches = getAllLessonsFlat().filter(matchesFilters);
      if (matches.length === 0) {
        container.innerHTML = `<div class="empty-state">No lessons match your current search or filter.</div>`;
        return;
      }

      container.innerHTML = `<div class="chapter-list">${matches
        .map((l) => renderChapterRow(l, true))
        .join("")}</div>`;
      bindChapterRowEvents(container);
    };

    bindToolbarEvents(renderList);
    renderList();
  }

  function updateOverviewStatsOnly() {
    const grid = document.getElementById("overviewStatsGrid");
    if (!grid) return;
    const overall = getOverallStats();
    grid.innerHTML = `
      <div class="stat-card"><div class="stat-value">${overall.total}</div><div class="stat-label">Public Exam Lessons</div></div>
      <div class="stat-card"><div class="stat-value" style="color:#34d399">${overall.ready}</div><div class="stat-label">Chapters Loaded</div></div>
      <div class="stat-card"><div class="stat-value" style="color:#fbbf24">${overall.inProgress}</div><div class="stat-label">In Progress</div></div>
      <div class="stat-card"><div class="stat-value">${overall.mastered} <span style="font-size:0.85rem;color:var(--text-muted)">(${overall.pct}%)</span></div><div class="stat-label">Mastered</div></div>
    `;
  }

  // =========================================================================
  // View 2: Subject Hub
  // =========================================================================

  function renderSubjectHub(subjectId) {
    const subject = getSubjects().find((s) => s.id === subjectId);
    if (!subject) {
      navigate("#/overview");
      return;
    }

    const stats = getSubjectStats(subject);

    dom.mainContent.innerHTML = `
      <section class="page-header">
        <div class="eyebrow">
          <span class="subject-dot" style="background:${subject.accent}"></span>
          NIOS Subject Code ${subject.code} · Public Examination Syllabus
        </div>
        <h1 class="page-title">${escapeHtml(subject.name)}</h1>
        <p class="page-subtitle">${escapeHtml(subject.description)}</p>

        <div class="overall-progress-card" id="subjectProgressBanner" style="margin-top:20px; margin-bottom:0; max-width:520px">
          <div class="progress-card-top">
            <span class="progress-label">${escapeHtml(subject.name)} Progress</span>
            <span class="progress-pct">${stats.pct}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${stats.pct}%; background:${subject.accent}"></div>
          </div>
          <div class="progress-meta">${stats.mastered} mastered · ${stats.inProgress} in progress · ${stats.ready} of ${stats.total} chapters loaded</div>
        </div>
      </section>

      ${renderToolbar(`Filter ${subject.name} lessons by title, number, or module...`)}
      <div id="subjectModulesContainer"></div>
    `;

    const renderModules = () => {
      const container = document.getElementById("subjectModulesContainer");
      if (!container) return;

      document.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === state.filter);
      });

      let html = "";
      let totalShown = 0;

      for (const mod of subject.modules) {
        const filteredLessons = mod.lessons
          .map((l) => ({
            ...l,
            subjectId: subject.id,
            subjectName: subject.name,
            subjectCode: subject.code,
            moduleName: mod.name
          }))
          .filter(matchesFilters);

        if (filteredLessons.length === 0) continue;
        totalShown += filteredLessons.length;

        html += `
          <section class="module-group">
            <div class="module-header">
              <h2 class="module-title">${escapeHtml(mod.name)}</h2>
              <span class="module-count">${filteredLessons.length} ${filteredLessons.length === 1 ? "Lesson" : "Lessons"}</span>
            </div>
            <div class="chapter-list">
              ${filteredLessons.map((l) => renderChapterRow(l, false)).join("")}
            </div>
          </section>
        `;
      }

      if (totalShown === 0) {
        container.innerHTML = `<div class="empty-state">No lessons match your current search or filter in ${escapeHtml(subject.name)}.</div>`;
        return;
      }

      container.innerHTML = html;
      bindChapterRowEvents(container);
    };

    bindToolbarEvents(renderModules);
    renderModules();
  }

  function updateSubjectHeaderStatsOnly(subjectId) {
    const subject = getSubjects().find((s) => s.id === subjectId);
    const banner = document.getElementById("subjectProgressBanner");
    if (!subject || !banner) return;
    const stats = getSubjectStats(subject);
    banner.innerHTML = `
      <div class="progress-card-top">
        <span class="progress-label">${escapeHtml(subject.name)} Progress</span>
        <span class="progress-pct">${stats.pct}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${stats.pct}%; background:${subject.accent}"></div>
      </div>
      <div class="progress-meta">${stats.mastered} mastered · ${stats.inProgress} in progress · ${stats.ready} of ${stats.total} chapters loaded</div>
    `;
  }

  // =========================================================================
  // View 3: Chapter Reader View (Dual-Mode + Active Recall)
  // =========================================================================

  async function renderChapterView(lessonId) {
    const lesson = findLessonById(lessonId);
    if (!lesson) {
      navigate("#/overview");
      return;
    }

    // Sibling prev/next lessons within the same subject
    const subjectLessons = getSubjectLessons(lesson.subjectId);
    const idx = subjectLessons.findIndex((l) => l.id === lesson.id);
    const prevLesson = idx > 0 ? subjectLessons[idx - 1] : null;
    const nextLesson = idx >= 0 && idx < subjectLessons.length - 1 ? subjectLessons[idx + 1] : null;
    const userStatus = getLessonStatus(lesson.id);

    const topbarHtml = `
      <div class="chapter-topbar">
        <button class="back-btn" id="backToSubjectBtn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          ${escapeHtml(lesson.subjectName)} (${lesson.subjectCode})
        </button>

        <div style="display:flex; align-items:center; gap:10px">
          <select class="status-select" id="chapterStatusSelect" data-status="${userStatus}" aria-label="Chapter completion status">
            <option value="not_started" ${userStatus === "not_started" ? "selected" : ""}>Not Started</option>
            <option value="in_progress" ${userStatus === "in_progress" ? "selected" : ""}>In Progress</option>
            <option value="mastered" ${userStatus === "mastered" ? "selected" : ""}>Mastered</option>
          </select>
        </div>
      </div>
    `;

    const footerNavHtml = `
      <div class="chapter-footer-nav">
        ${
          prevLesson
            ? `<button class="nav-chapter-btn prev" data-target="${prevLesson.id}">
                 <div class="nav-chapter-dir">← Previous</div>
                 <div class="nav-chapter-name">${escapeHtml(prevLesson.lessonNumber)}: ${escapeHtml(prevLesson.title)}</div>
               </button>`
            : `<div></div>`
        }
        ${
          nextLesson
            ? `<button class="nav-chapter-btn next" data-target="${nextLesson.id}">
                 <div class="nav-chapter-dir">Next →</div>
                 <div class="nav-chapter-name">${escapeHtml(nextLesson.lessonNumber)}: ${escapeHtml(nextLesson.title)}</div>
               </button>`
            : ""
        }
      </div>
    `;

    // Pending (not loaded yet) chapter placeholder
    if (lesson.status !== "ready") {
      dom.mainContent.innerHTML = `
        ${topbarHtml}
        <div class="placeholder-card">
          <div class="placeholder-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
          </div>
          <div class="eyebrow" style="justify-content:center">${escapeHtml(lesson.moduleName)} · ${escapeHtml(lesson.lessonNumber)}</div>
          <h2>${escapeHtml(lesson.title)}</h2>
          <p>This chapter is mapped in your NIOS Public Exam syllabus, but its Concept Guide &amp; Exam Notes data file hasn't been loaded yet.</p>
          <div class="code-path">${escapeHtml(lesson.file)}</div>
          <div>
            <button class="primary-btn" id="copyAiPromptBtn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              Copy AI Prompt for This Chapter
            </button>
          </div>
        </div>
        ${footerNavHtml}
      `;

      bindChapterChromeEvents(lesson);

      const copyBtn = document.getElementById("copyAiPromptBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          const promptText = `Populate NIOS Class 12 ${lesson.subjectName} (${lesson.subjectCode}) — ${lesson.lessonNumber}: "${lesson.title}" (${lesson.moduleName}) using my attached Concept Guide + Exam Notes PDFs. Follow the exact schema in data/CHAPTER_TEMPLATE.js, call window.registerChapter("${lesson.id}", { ... }), save as ${lesson.file}, and use KaTeX (\\( ... \\), \\[ ... \\], \\ce{...}) plus <mark class="kw"> highlights for board keywords.`;
          navigator.clipboard
            .writeText(promptText)
            .then(() => showToast("AI chapter prompt copied to clipboard"))
            .catch(() => showToast("Copy failed — see README.md for template"));
        });
      }
      return;
    }

    // Loading state for ready chapter
    dom.mainContent.innerHTML = `
      ${topbarHtml}
      <div class="empty-state">Loading ${escapeHtml(lesson.lessonNumber)}: ${escapeHtml(lesson.title)}...</div>
    `;
    bindChapterChromeEvents(lesson);

    let chapterData;
    try {
      chapterData = await loadChapterData(lesson);
    } catch (err) {
      dom.mainContent.innerHTML = `
        ${topbarHtml}
        <div class="placeholder-card">
          <h2>Failed to Load Chapter File</h2>
          <p>${escapeHtml(err.message)}</p>
          <div class="code-path">${escapeHtml(lesson.file)}</div>
        </div>
        ${footerNavHtml}
      `;
      bindChapterChromeEvents(lesson);
      return;
    }

    // Initialize flashcard order for this chapter
    const cards = (chapterData.activeRecall && chapterData.activeRecall.flashcards) || [];
    state.flashcardOrder = cards.map((_, i) => i);
    state.flashcardIndex = 0;
    state.flashcardFlipped = false;

    renderLoadedChapter(lesson, chapterData, topbarHtml, footerNavHtml);
  }

  function renderLoadedChapter(lesson, data, topbarHtml, footerNavHtml) {
    const meta = data.meta || {};
    const isConcept = state.chapterMode === "concept";

    dom.mainContent.innerHTML = `
      ${topbarHtml}

      <section class="chapter-hero">
        <div class="chapter-hero-meta">
          <span class="subject-badge" style="color:${lesson.subjectAccent}; border-color:${lesson.subjectAccent}33">
            ${escapeHtml(lesson.subjectName)} ${lesson.subjectCode}
          </span>
          <span class="marks-pill">${escapeHtml(lesson.lessonNumber)}</span>
          <span class="marks-pill">${escapeHtml(lesson.moduleName)}</span>
          ${meta.readingTime ? `<span class="marks-pill">${escapeHtml(meta.readingTime)}</span>` : ""}
        </div>
        <h1 class="chapter-hero-title">${escapeHtml(meta.title || lesson.title)}</h1>
        ${meta.overview ? `<p class="chapter-hero-overview">${meta.overview}</p>` : ""}
      </section>

      <!-- Dual-Mode Segmented Toggle Bar -->
      <div class="mode-toggle-bar">
        <div class="segmented-control" role="tablist" aria-label="Study mode">
          <button class="segmented-btn ${isConcept ? "active" : ""}" data-mode="concept" role="tab" aria-selected="${isConcept}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            Concept Mode
          </button>
          <button class="segmented-btn ${!isConcept ? "active" : ""}" data-mode="exam" role="tab" aria-selected="${!isConcept}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            Exam Notes Mode
          </button>
        </div>

        <div class="mode-bar-actions">
          ${
            !isConcept && data.examMode && data.examMode.formulaSheet && data.examMode.formulaSheet.length
              ? `<button class="chip-btn" id="jumpFormulaBtn">Formula Sheet</button>`
              : ""
          }
          <button class="chip-btn" id="jumpRecallBtn">Active Recall</button>
        </div>
      </div>

      <div id="chapterModeBody">
        ${isConcept ? renderConceptMode(data.conceptMode) : renderExamMode(data.examMode)}
      </div>

      ${renderActiveRecallSection(data.activeRecall)}
      ${footerNavHtml}
    `;

    bindChapterChromeEvents(lesson);

    // Mode switching
    dom.mainContent.querySelectorAll(".segmented-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.dataset.mode;
        if (nextMode === state.chapterMode) return;
        state.chapterMode = nextMode;
        localStorage.setItem(MODE_STORAGE_KEY, nextMode);
        renderLoadedChapter(lesson, data, topbarHtml, footerNavHtml);
      });
    });

    const jumpFormula = document.getElementById("jumpFormulaBtn");
    if (jumpFormula) {
      jumpFormula.addEventListener("click", () => {
        const el = document.getElementById("formulaSheetBox");
        if (el) {
          el.classList.remove("collapsed");
          state.formulaSheetCollapsed = false;
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    const jumpRecall = document.getElementById("jumpRecallBtn");
    if (jumpRecall) {
      jumpRecall.addEventListener("click", () => {
        const el = document.getElementById("activeRecallBox");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // Exam Mode Interactive Listeners
    bindExamModeEvents();

    // Active Recall Listeners
    bindActiveRecallEvents(data.activeRecall);

    // Render all KaTeX math & mhchem equations
    renderMath(dom.mainContent);
  }

  function bindChapterChromeEvents(lesson) {
    const backBtn = document.getElementById("backToSubjectBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => navigate(`#/subject/${lesson.subjectId}`));
    }

    const statusSel = document.getElementById("chapterStatusSelect");
    if (statusSel) {
      statusSel.addEventListener("change", (e) => {
        const nextStatus = e.target.value;
        e.target.dataset.status = nextStatus;
        setLessonStatus(lesson.id, nextStatus);
      });
    }

    dom.mainContent.querySelectorAll(".nav-chapter-btn").forEach((btn) => {
      btn.addEventListener("click", () => navigate(`#/chapter/${btn.dataset.target}`));
    });
  }

  // =========================================================================
  // Concept Mode Renderer
  // =========================================================================

  function renderConceptMode(concept) {
    if (!concept || !concept.sections || !concept.sections.length) {
      return `<div class="empty-state">No Concept Mode sections added yet.</div>`;
    }

    return concept.sections
      .map((sec, i) => {
        const num = String(i + 1).padStart(2, "0");

        const analogyHtml = sec.analogy
          ? `
            <div class="analogy-card">
              <div class="callout-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                Real-Life Analogy · ${escapeHtml(sec.analogy.title || "")}
              </div>
              <p>${sec.analogy.text}</p>
            </div>
          `
          : "";

        const intuitionHtml = sec.whyItWorks
          ? `
            <details class="intuition-details">
              <summary>
                <span class="summary-left">
                  <span class="intuition-tag">Why It Works</span>
                  <span>${sec.whyItWorks.question}</span>
                </span>
                <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </summary>
              <div class="intuition-body">${sec.whyItWorks.explanation}</div>
            </details>
          `
          : "";

        const trapHtml = sec.examTrap
          ? `
            <div class="trap-card">
              <div class="callout-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                Common Exam Trap · ${escapeHtml(sec.examTrap.title || "")}
              </div>
              <div class="trap-grid">
                <div class="trap-col trap-wrong">
                  <strong>Avoid This</strong>
                  ${sec.examTrap.mistake}
                </div>
                <div class="trap-col trap-right">
                  <strong>Do This Instead</strong>
                  ${sec.examTrap.fix}
                </div>
              </div>
            </div>
          `
          : "";

        const diagramHtml =
          sec.diagram && sec.diagram.svg
            ? `
            <div class="diagram-box">
              ${sec.diagram.title ? `<div class="diagram-title">${escapeHtml(sec.diagram.title)}</div>` : ""}
              <div class="diagram-svg-wrap">${sec.diagram.svg}</div>
              ${sec.diagram.caption ? `<div class="diagram-caption">${escapeHtml(sec.diagram.caption)}</div>` : ""}
            </div>
          `
            : "";

        return `
          <article class="concept-section" id="${escapeHtml(sec.id || `sec-${i}`)}">
            <div class="section-index">Concept ${num}</div>
            <h2 class="section-heading">${escapeHtml(sec.title)}</h2>
            <div class="prose">${sec.content || ""}</div>
            ${diagramHtml}
            ${analogyHtml}
            ${intuitionHtml}
            ${trapHtml}
          </article>
        `;
      })
      .join("");
  }

  // =========================================================================
  // Exam Notes Mode Renderer
  // =========================================================================

  function renderExamMode(exam) {
    if (!exam) {
      return `<div class="empty-state">No Exam Notes added yet.</div>`;
    }

    let html = "";

    // 1. Collapsible Formula Cheat Sheet
    if (exam.formulaSheet && exam.formulaSheet.length) {
      html += `
        <section class="formula-sheet ${state.formulaSheetCollapsed ? "collapsed" : ""}" id="formulaSheetBox">
          <div class="formula-sheet-header" id="formulaSheetToggle">
            <h3>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
              Formula Cheat Sheet (${exam.formulaSheet.length})
            </h3>
            <span class="marks-pill" id="formulaToggleLabel">${state.formulaSheetCollapsed ? "Expand" : "Collapse"}</span>
          </div>
          <div class="formula-grid">
            ${exam.formulaSheet
              .map(
                (f) => `
              <div class="formula-item">
                <div class="formula-name">${escapeHtml(f.name)} ${f.unit ? `<span style="color:var(--text-muted);font-weight:400">· ${escapeHtml(f.unit)}</span>` : ""}</div>
                <div class="formula-math">${f.formula}</div>
                ${f.variables ? `<div class="formula-vars">${escapeHtml(f.variables)}</div>` : ""}
              </div>
            `
              )
              .join("")}
          </div>
        </section>
      `;
    }

    // 2. Board Definitions with Highlighted Keywords
    if (exam.definitions && exam.definitions.length) {
      html += `
        <div class="exam-block-title">
          <h2>Board Definitions &amp; Marking Keywords</h2>
          <span class="marks-pill">${exam.definitions.length} Key Terms</span>
        </div>
        <div class="definitions-list">
          ${exam.definitions
            .map(
              (d) => `
            <div class="definition-card">
              <div class="definition-top">
                <span class="definition-term">${escapeHtml(d.term)}</span>
                ${d.marks ? `<span class="marks-pill">${escapeHtml(d.marks)}</span>` : ""}
              </div>
              <div class="definition-body">${d.definition}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    // 3. Step-by-Step Derivations / Standard Methods
    if (exam.derivations && exam.derivations.length) {
      html += `
        <div class="exam-block-title">
          <h2>Step-by-Step Derivations &amp; Methods</h2>
          <span class="marks-pill">${exam.derivations.length}</span>
        </div>
        ${exam.derivations
          .map(
            (der) => `
          <div class="derivation-card">
            <div class="derivation-title">${escapeHtml(der.title)}</div>
            ${der.goal ? `<div class="derivation-goal">${escapeHtml(der.goal)}</div>` : ""}
            <div class="derivation-steps">
              ${(der.steps || [])
                .map(
                  (s, idx) => `
                <div class="deriv-step">
                  <div class="step-num">${idx + 1}</div>
                  <div>
                    <div class="step-content-label">${s.label}</div>
                    ${s.math ? `<div class="step-content-math">${s.math}</div>` : ""}
                    ${s.note ? `<div class="step-content-note">${s.note}</div>` : ""}
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
            ${der.result ? `<div class="deriv-result"><strong>Exam Check:</strong> ${der.result}</div>` : ""}
          </div>
        `
          )
          .join("")}
      `;
    }

    // 4. Formatted Numericals (Given -> Formula -> Steps -> Answer)
    if (exam.numericals && exam.numericals.length) {
      html += `
        <div class="exam-block-title">
          <h2>Solved Board Numericals</h2>
          <span class="marks-pill">${exam.numericals.length} Problems</span>
        </div>
        ${exam.numericals
          .map(
            (n, i) => `
          <div class="numerical-card">
            <div class="numerical-header">
              <div class="numerical-title">Problem ${i + 1}: ${escapeHtml(n.title)}</div>
              <div style="display:flex; gap:6px; flex-shrink:0">
                ${n.difficulty ? `<span class="marks-pill">${escapeHtml(n.difficulty)}</span>` : ""}
                ${n.marks ? `<span class="marks-pill">${escapeHtml(n.marks)}</span>` : ""}
              </div>
            </div>
            <div class="numerical-problem">${n.problem}</div>

            <div class="num-band">
              <div class="num-band-label">1 · Given</div>
              <div class="num-given-list">
                ${(n.given || []).map((g) => `<span class="given-chip">${g}</span>`).join("")}
              </div>
            </div>

            <div class="num-band">
              <div class="num-band-label">2 · Formula</div>
              <div>${n.formula}</div>
            </div>

            <div class="num-band">
              <div class="num-band-label">3 · Step-by-Step Solution</div>
              <ul class="num-steps-list">
                ${(n.steps || []).map((st, idx) => `<li><strong>Step ${idx + 1}:</strong> ${st}</li>`).join("")}
              </ul>
            </div>

            <div class="num-answer-band">
              <span class="num-answer-label">Final Answer</span>
              <span class="num-answer-val">${n.answer}</span>
            </div>
          </div>
        `
          )
          .join("")}
      `;
    }

    // 5. Interactive Reveal-on-Click Model Q&As
    if (exam.modelQAs && exam.modelQAs.length) {
      html += `
        <div class="exam-block-title">
          <h2>Model Q&amp;As (Active Self-Test)</h2>
          <button class="chip-btn" id="toggleAllQAsBtn" data-expanded="false">Reveal All Answers</button>
        </div>
        <div class="qa-list">
          ${exam.modelQAs
            .map(
              (qa, i) => `
            <div class="qa-card" data-qa-index="${i}">
              <div class="qa-top">
                <div class="qa-question"><strong>Q${i + 1}.</strong> ${qa.question}</div>
                <span class="marks-pill">${escapeHtml(qa.marks || "Board Q")}</span>
              </div>
              <button class="qa-reveal-btn" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                <span>Reveal Answer</span>
              </button>
              <div class="qa-answer">
                ${
                  qa.keyPoints && qa.keyPoints.length
                    ? `<div class="qa-keypoints">${qa.keyPoints
                        .map((k) => `<span class="qa-keypoint-chip">${escapeHtml(k)}</span>`)
                        .join("")}</div>`
                    : ""
                }
                <div class="prose">${qa.answer}</div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    return html;
  }

  function bindExamModeEvents() {
    const formulaToggle = document.getElementById("formulaSheetToggle");
    const formulaBox = document.getElementById("formulaSheetBox");
    const formulaLabel = document.getElementById("formulaToggleLabel");
    if (formulaToggle && formulaBox) {
      formulaToggle.addEventListener("click", () => {
        state.formulaSheetCollapsed = !state.formulaSheetCollapsed;
        formulaBox.classList.toggle("collapsed", state.formulaSheetCollapsed);
        if (formulaLabel) {
          formulaLabel.textContent = state.formulaSheetCollapsed ? "Expand" : "Collapse";
        }
      });
    }

    document.querySelectorAll(".qa-card").forEach((card) => {
      const btn = card.querySelector(".qa-reveal-btn");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const revealed = card.classList.toggle("revealed");
        btn.querySelector("span").textContent = revealed ? "Hide Answer" : "Reveal Answer";
        if (revealed) renderMath(card);
      });
    });

    const toggleAllBtn = document.getElementById("toggleAllQAsBtn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const expand = toggleAllBtn.dataset.expanded !== "true";
        toggleAllBtn.dataset.expanded = String(expand);
        toggleAllBtn.textContent = expand ? "Hide All Answers" : "Reveal All Answers";
        document.querySelectorAll(".qa-card").forEach((card) => {
          card.classList.toggle("revealed", expand);
          const span = card.querySelector(".qa-reveal-btn span");
          if (span) span.textContent = expand ? "Hide Answer" : "Reveal Answer";
          if (expand) renderMath(card);
        });
      });
    }
  }

  // =========================================================================
  // Active Recall Mini-Bar (Key Takeaways + Interactive Flashcards)
  // =========================================================================

  function renderActiveRecallSection(recall) {
    if (!recall) return "";
    const takeaways = recall.takeaways || [];
    const flashcards = recall.flashcards || [];
    if (!takeaways.length && !flashcards.length) return "";

    return `
      <section class="recall-section" id="activeRecallBox">
        <div class="recall-header">
          <div class="recall-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            Active Recall Mini-Bar
          </div>
          <div class="recall-tabs">
            ${
              flashcards.length
                ? `<button class="recall-tab ${state.recallTab === "flashcards" ? "active" : ""}" data-recall-tab="flashcards">Flashcards (${flashcards.length})</button>`
                : ""
            }
            ${
              takeaways.length
                ? `<button class="recall-tab ${state.recallTab === "takeaways" ? "active" : ""}" data-recall-tab="takeaways">Key Takeaways (${takeaways.length})</button>`
                : ""
            }
          </div>
        </div>
        <div class="recall-body" id="recallBody"></div>
      </section>
    `;
  }

  function bindActiveRecallEvents(recall) {
    if (!recall) return;
    const bodyEl = document.getElementById("recallBody");
    if (!bodyEl) return;

    const flashcards = recall.flashcards || [];
    const takeaways = recall.takeaways || [];

    const drawRecallBody = () => {
      document.querySelectorAll(".recall-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.recallTab === state.recallTab);
      });

      if (state.recallTab === "takeaways" || !flashcards.length) {
        bodyEl.innerHTML = `
          <ul class="takeaways-list">
            ${takeaways
              .map((item) => `<li><span class="takeaway-bullet">→</span><span>${item}</span></li>`)
              .join("")}
          </ul>
        `;
        renderMath(bodyEl);
        return;
      }

      const cardIdx = state.flashcardOrder[state.flashcardIndex] ?? 0;
      const card = flashcards[cardIdx];

      bodyEl.innerHTML = `
        <div class="flashcard-stage">
          <div class="flashcard-scene ${state.flashcardFlipped ? "flipped" : ""}" id="flashcardScene" tabindex="0" role="button" aria-label="Flip flashcard">
            <div class="flashcard-inner">
              <div class="flashcard-face flashcard-front">
                <div class="flashcard-meta">
                  <span>Question</span>
                  <span>${escapeHtml(card.tag || "Recall")}</span>
                </div>
                <div class="flashcard-text">${card.front}</div>
                <div class="flashcard-hint">Click card to flip</div>
              </div>
              <div class="flashcard-face flashcard-back">
                <div class="flashcard-meta">
                  <span style="color:#34d399">Answer</span>
                  <span>${escapeHtml(card.tag || "Recall")}</span>
                </div>
                <div class="flashcard-text">${card.back}</div>
                <div class="flashcard-hint">Click card to flip back</div>
              </div>
            </div>
          </div>

          <div class="flashcard-controls">
            <button class="chip-btn" id="prevCardBtn">← Prev</button>
            <div style="display:flex; align-items:center; gap:10px">
              <span class="flashcard-counter">${state.flashcardIndex + 1} / ${flashcards.length}</span>
              <button class="chip-btn" id="shuffleCardBtn">Shuffle</button>
            </div>
            <button class="chip-btn" id="nextCardBtn">Next →</button>
          </div>
        </div>
      `;

      renderMath(bodyEl);

      const scene = document.getElementById("flashcardScene");
      if (scene) {
        scene.addEventListener("click", () => {
          state.flashcardFlipped = !state.flashcardFlipped;
          scene.classList.toggle("flipped", state.flashcardFlipped);
        });
      }

      document.getElementById("prevCardBtn")?.addEventListener("click", () => {
        state.flashcardIndex = (state.flashcardIndex - 1 + flashcards.length) % flashcards.length;
        state.flashcardFlipped = false;
        drawRecallBody();
      });

      document.getElementById("nextCardBtn")?.addEventListener("click", () => {
        state.flashcardIndex = (state.flashcardIndex + 1) % flashcards.length;
        state.flashcardFlipped = false;
        drawRecallBody();
      });

      document.getElementById("shuffleCardBtn")?.addEventListener("click", () => {
        for (let i = state.flashcardOrder.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [state.flashcardOrder[i], state.flashcardOrder[j]] = [
            state.flashcardOrder[j],
            state.flashcardOrder[i]
          ];
        }
        state.flashcardIndex = 0;
        state.flashcardFlipped = false;
        drawRecallBody();
        showToast("Flashcards shuffled");
      });
    };

    document.querySelectorAll(".recall-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.recallTab = tab.dataset.recallTab;
        drawRecallBody();
      });
    });

    drawRecallBody();
  }

  // =========================================================================
  // Export / Import / Reset Progress + Global Events
  // =========================================================================

  function initGlobalEvents() {
    window.addEventListener("hashchange", handleRouteChange);

    dom.navOverview.addEventListener("click", () => {
      navigate("#/overview");
      closeMobileSidebar();
    });

    dom.mobileMenuBtn.addEventListener("click", () => {
      dom.sidebar.classList.add("open");
      dom.sidebarBackdrop.classList.add("open");
    });

    dom.closeSidebarBtn.addEventListener("click", closeMobileSidebar);
    dom.sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    // Desktop collapsible sidebar (persisted in localStorage)
    const setSidebarCollapsed = (collapsed) => {
      if (!dom.appShell) return;
      dom.appShell.classList.toggle("sidebar-collapsed", collapsed);
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, collapsed ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
    };

    try {
      if (localStorage.getItem(SIDEBAR_STORAGE_KEY) === "1") {
        setSidebarCollapsed(true);
      }
    } catch {
      // Ignore storage errors
    }

    dom.collapseSidebarBtn?.addEventListener("click", () => setSidebarCollapsed(true));
    dom.expandSidebarBtn?.addEventListener("click", () => setSidebarCollapsed(false));

    dom.mobileBrandBtn.addEventListener("click", () => navigate("#/overview"));

    dom.mobileSearchBtn.addEventListener("click", () => {
      const input = document.getElementById("lessonSearchInput");
      if (input) {
        input.focus();
        input.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        navigate("#/overview");
        setTimeout(() => document.getElementById("lessonSearchInput")?.focus(), 80);
      }
    });

    // Keyboard shortcuts: '/' for search, 'm' for mode toggle inside chapter
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "/") {
        const input = document.getElementById("lessonSearchInput");
        if (input) {
          e.preventDefault();
          input.focus();
        }
      } else if ((e.key === "m" || e.key === "M") && state.route.view === "chapter") {
        const targetMode = state.chapterMode === "concept" ? "exam" : "concept";
        const btn = document.querySelector(`.segmented-btn[data-mode="${targetMode}"]`);
        if (btn) btn.click();
      } else if (e.key === "[" && window.innerWidth > 960 && dom.appShell) {
        const isCollapsed = dom.appShell.classList.contains("sidebar-collapsed");
        dom.appShell.classList.toggle("sidebar-collapsed", !isCollapsed);
        try {
          localStorage.setItem(SIDEBAR_STORAGE_KEY, !isCollapsed ? "1" : "0");
        } catch {
          // Ignore storage errors
        }
      }
    });

    // Export Progress
    dom.exportProgressBtn.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state.progress, null, 2)], {
        type: "application/json"
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "nios-class12-progress.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Progress exported");
    });

    // Import Progress
    dom.importProgressBtn.addEventListener("click", () => {
      dom.importFileInput.click();
    });

    dom.importFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            state.progress = parsed;
            saveProgress();
            handleRouteChange();
            showToast("Progress imported successfully");
          } else {
            showToast("Invalid progress JSON file");
          }
        } catch {
          showToast("Could not read JSON file");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Reset Progress
    dom.resetProgressBtn.addEventListener("click", () => {
      if (!confirm("Reset all chapter progress across all 4 subjects?")) return;
      state.progress = {};
      saveProgress();
      handleRouteChange();
      showToast("All progress reset");
    });
  }

  // Boot Application
  initGlobalEvents();
  handleRouteChange();
})();
