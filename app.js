(function () {
  const data = window.PROFILE_DATA;
  if (!data) return;

  // Populate static sections
  document.getElementById("bioText").textContent = data.profile.biography;
  document.getElementById("interestText").textContent = data.profile.academicInterest;
  document.getElementById("phdThesisText").textContent = data.profile.phdThesis;

  // Hero Stats
  const stats = [
    { number: data.books.length, label: "Books Published" },
    { number: data.journalPublications.length, label: "Journal Articles" },
    { number: data.thesisGuidance.length, label: "Ph.D. & M.Phil. Scholars" },
    { number: data.researchProjects.length, label: "Research Projects" },
    { number: data.invitedLectures.length + "+", label: "Invited Lectures" },
    { number: data.awards.length, label: "Awards & Fellowships" }
  ];

  const statsGrid = document.getElementById("statsGrid");
  statsGrid.innerHTML = stats
    .map(
      (s) => `
      <div class="stat-box">
        <div class="stat-number">${s.number}</div>
        <div class="stat-label">${s.label}</div>
      </div>`
    )
    .join("");

  // Specializations
  const specList = document.getElementById("specializationsList");
  specList.innerHTML = data.specializations
    .map(
      (sp) => `
      <div class="timeline-item">
        <span class="timeline-period">${escapeHtml(sp.type)}</span>
        <div class="timeline-title">${escapeHtml(sp.description)}</div>
      </div>`
    )
    .join("");

  // Courses
  const coursesList = document.getElementById("coursesList");
  coursesList.innerHTML = data.courses
    .map((c, idx) => `<span class="tag ${idx < 3 ? "tag-highlight" : ""}">${escapeHtml(c)}</span>`)
    .join("");

  // Education
  const eduEl = document.getElementById("educationTimeline");
  eduEl.innerHTML = data.education
    .map(
      (ed) => `
      <div class="timeline-item">
        <span class="timeline-period">${escapeHtml(ed.year)}</span>
        <div class="timeline-title">${escapeHtml(ed.degree)} — ${escapeHtml(ed.institute)}</div>
        <div class="timeline-sub">${escapeHtml(ed.note)}</div>
      </div>`
    )
    .join("");

  // Career
  const careerEl = document.getElementById("careerTimeline");
  careerEl.innerHTML = data.career
    .map(
      (job) => `
      <div class="timeline-item">
        <span class="timeline-period">${escapeHtml(job.period)}</span>
        <div class="timeline-title">${escapeHtml(job.role)}</div>
        <div class="timeline-sub"><strong>${escapeHtml(job.institution)}</strong><br/>${escapeHtml(job.detail)}</div>
      </div>`
    )
    .join("");

  // Awards
  const awardsGrid = document.getElementById("awardsGrid");
  awardsGrid.innerHTML = data.awards
    .map(
      (aw) => `
      <article class="award-card">
        <div class="item-top">
          <span class="item-badge">${escapeHtml(aw.level)}</span>
          <span class="item-date">${escapeHtml(aw.date)}</span>
        </div>
        <h3 class="item-title" style="margin-top: 0.5rem;">${escapeHtml(aw.name)}</h3>
        <p class="item-meta" style="margin: 0;">Awarded by: <strong>${escapeHtml(aw.by)}</strong></p>
      </article>`
    )
    .join("");

  // Learned Societies
  const societyList = document.getElementById("societyList");
  societyList.innerHTML = data.learnedSocieties
    .map(
      (soc) => `
      <li>
        <span class="society-dot" aria-hidden="true"></span>
        <span>${escapeHtml(soc)}</span>
      </li>`
    )
    .join("");

  // Archive Tabs Config
  const tabs = [
    {
      id: "books",
      label: "Books",
      items: data.books,
      filters: ["All", "Editor", "Co-editor", "Author", "Translator"],
      getBadge: (item) => item.role || "Book",
      getDate: (item) => item.date || "",
      getTitle: (item) => item.title,
      getSummary: (item) =>
        `<p><strong>Publisher:</strong> ${escapeHtml(item.publisher || "—")}</p>` +
        (item.authors ? `<p><strong>Authors:</strong> ${escapeHtml(item.authors)}</p>` : "") +
        (item.isbn ? `<p><strong>ISBN:</strong> ${escapeHtml(item.isbn)}</p>` : ""),
      matchesFilter: (item, f) => {
        if (f === "ALL") return true;
        const r = (item.role || "").toLowerCase();
        if (f === "Editor") return r.includes("editor") && !r.includes("co-editor");
        if (f === "Co-editor") return r.includes("co-editor");
        if (f === "Author") return r.includes("author");
        if (f === "Translator") return r.includes("translator");
        return true;
      },
      getDetails: (item) => [
        { label: "Title", value: item.title },
        { label: "Role", value: item.role },
        { label: "Authors / Contributors", value: item.authors || "Prof. Indranil Acharya" },
        { label: "Publisher", value: item.publisher },
        { label: "Published On", value: item.date },
        { label: "ISBN", value: item.isbn },
        { label: "Publication Link", value: item.link, isLink: true }
      ]
    },
    {
      id: "articles",
      label: "Journal Articles",
      items: data.journalPublications,
      filters: ["All", "International", "National", "Other"],
      getBadge: (item) => item.level || "Article",
      getDate: (item) => item.date || "",
      getTitle: (item) => item.title,
      getSummary: (item) =>
        `<p><strong>Journal / Book:</strong> ${escapeHtml(item.journal || "—")}</p>` +
        `<p><strong>Publisher:</strong> ${escapeHtml(item.publisher || "—")}</p>` +
        (item.indexing ? `<p><strong>Indexing:</strong> ${escapeHtml(item.indexing)}</p>` : ""),
      matchesFilter: (item, f) => f === "ALL" || (item.level || "").toLowerCase() === f.toLowerCase(),
      getDetails: (item) => [
        { label: "Title", value: item.title },
        { label: "Authors", value: item.authors },
        { label: "Level", value: item.level },
        { label: "Published In", value: item.journal },
        { label: "Publisher", value: item.publisher },
        { label: "Published On", value: item.date },
        { label: "Role", value: item.role },
        { label: "Indexing", value: item.indexing },
        { label: "Impact Factor", value: item.impactFactor },
        { label: "Link", value: item.link, isLink: true }
      ]
    },
    {
      id: "chapters",
      label: "Book Chapters",
      items: data.bookChapters,
      filters: ["All", "Sole Author", "First Author", "Translator"],
      getBadge: (item) => item.role || "Chapter",
      getDate: (item) => item.date || "",
      getTitle: (item) => item.chapter,
      getSummary: (item) =>
        `<p><strong>Book:</strong> ${escapeHtml(item.book)}</p>` +
        `<p><strong>Publisher:</strong> ${escapeHtml(item.publisher)}</p>`,
      matchesFilter: (item, f) => f === "ALL" || (item.role || "").toLowerCase() === f.toLowerCase(),
      getDetails: (item) => [
        { label: "Chapter Title", value: item.chapter },
        { label: "Book Title", value: item.book },
        { label: "Publisher", value: item.publisher },
        { label: "Published On", value: item.date },
        { label: "Role", value: item.role }
      ]
    },
    {
      id: "projects",
      label: "Research Projects",
      items: data.researchProjects,
      filters: ["All", "Ongoing", "Complete"],
      getBadge: (item) => item.status || "Project",
      getDate: (item) => item.period || "",
      getTitle: (item) => item.title,
      getSummary: (item) =>
        `<p><strong>Agency:</strong> ${escapeHtml(item.agency)} &bull; <strong>Grant:</strong> ${escapeHtml(item.amount)}</p>` +
        `<p><strong>Role:</strong> ${escapeHtml(item.role)}</p>`,
      matchesFilter: (item, f) => f === "ALL" || (item.status || "").toLowerCase() === f.toLowerCase(),
      getDetails: (item) => [
        { label: "Project Title", value: item.title },
        { label: "Investigators", value: item.investigators },
        { label: "Worked As", value: item.role },
        { label: "Funding Agency", value: item.agency },
        { label: "Grant Amount", value: item.amount },
        { label: "Duration", value: item.duration },
        { label: "Period", value: item.period },
        { label: "Status", value: item.status }
      ]
    },
    {
      id: "theses",
      label: "Thesis Guidance",
      items: data.thesisGuidance,
      filters: ["All", "Awarded", "Ongoing"],
      getBadge: (item) => item.status || "Thesis",
      getDate: (item) => item.date || "",
      getTitle: (item) => item.scholar,
      getSummary: (item) =>
        `<p><strong>Thesis:</strong> ${escapeHtml(item.title)}</p>` +
        (item.coSupervisor && item.coSupervisor !== "None"
          ? `<p><strong>Co-Supervisor:</strong> ${escapeHtml(item.coSupervisor)}</p>`
          : ""),
      matchesFilter: (item, f) => f === "ALL" || (item.status || "").toLowerCase() === f.toLowerCase(),
      getDetails: (item) => [
        { label: "Scholar Name", value: item.scholar },
        { label: "Thesis Title", value: item.title },
        { label: "Status", value: item.status },
        { label: "Date", value: item.date },
        { label: "Co-Supervisor", value: item.coSupervisor || "None" }
      ]
    },
    {
      id: "lectures",
      label: "Invited Lectures",
      items: data.invitedLectures,
      filters: ["All", "INTERNATIONAL", "NATIONAL", "STATE", "REGIONAL"],
      getBadge: (item) => item.level || "Lecture",
      getDate: (item) => item.date || "",
      getTitle: (item) => item.title,
      getSummary: (item) =>
        `<p><strong>Organized By:</strong> ${escapeHtml(item.organizer)}</p>` +
        `<p><strong>Venue:</strong> ${escapeHtml(item.venue)}</p>`,
      matchesFilter: (item, f) => f === "ALL" || (item.level || "").toUpperCase() === f.toUpperCase(),
      getDetails: (item) => [
        { label: "Lecture Title", value: item.title },
        { label: "Organized By", value: item.organizer },
        { label: "Venue", value: item.venue },
        { label: "Date", value: item.date },
        { label: "Level", value: item.level }
      ]
    },
    {
      id: "conferences",
      label: "Conferences",
      items: [
        ...data.conferencesOrganised.map((c) => ({ ...c, kind: "Organised" })),
        ...data.conferencesAttended.map((c) => ({ ...c, kind: "Attended" }))
      ],
      filters: ["All", "Organised", "Attended"],
      getBadge: (item) => item.kind,
      getDate: (item) => item.date || "",
      getTitle: (item) => item.title,
      getSummary: (item) =>
        `<p><strong>Role:</strong> ${escapeHtml(item.role)}</p>` +
        (item.agency ? `<p><strong>Funding / Partner:</strong> ${escapeHtml(item.agency)}</p>` : "") +
        (item.organizer ? `<p><strong>Organizer / Venue:</strong> ${escapeHtml(item.organizer)}</p>` : ""),
      matchesFilter: (item, f) => f === "ALL" || item.kind === f,
      getDetails: (item) => [
        { label: "Type", value: item.kind },
        { label: "Event Title", value: item.title },
        { label: "Role", value: item.role },
        { label: "Date", value: item.date },
        { label: "Funding / Partner", value: item.agency },
        { label: "Organizer / Venue", value: item.organizer }
      ]
    },
    {
      id: "bodies",
      label: "Professional Bodies",
      items: data.professionalBodies,
      filters: ["All"],
      getBadge: (item) => item.period || "Role",
      getDate: () => "",
      getTitle: (item) => item.role,
      getSummary: (item) => `<p><strong>Period:</strong> ${escapeHtml(item.period)}</p>`,
      matchesFilter: () => true,
      getDetails: (item) => [
        { label: "Professional Activity / Role", value: item.role },
        { label: "Period", value: item.period }
      ]
    }
  ];

  let activeTabId = "books";
  let searchQuery = "";
  let activeFilter = "ALL";
  let visibleCount = 12;

  const tabsEl = document.getElementById("archiveTabs");
  const searchEl = document.getElementById("archiveSearch");
  const filterEl = document.getElementById("archiveFilter");
  const resultsInfoEl = document.getElementById("resultsInfo");
  const gridEl = document.getElementById("archiveGrid");
  const loadMoreWrap = document.getElementById("loadMoreWrap");
  const loadMoreBtn = document.getElementById("loadMoreBtn");

  function getActiveTab() {
    return tabs.find((t) => t.id === activeTabId) || tabs[0];
  }

  function renderTabs() {
    tabsEl.innerHTML = tabs
      .map(
        (t) => `
        <button
          type="button"
          class="tab-btn ${t.id === activeTabId ? "active" : ""}"
          role="tab"
          aria-selected="${t.id === activeTabId}"
          data-tab="${t.id}"
        >
          <span>${escapeHtml(t.label)}</span>
          <span class="tab-count">${t.items.length}</span>
        </button>`
      )
      .join("");
  }

  function renderFilterOptions() {
    const tab = getActiveTab();
    filterEl.innerHTML = tab.filters
      .map((f) => `<option value="${f === "All" ? "ALL" : escapeHtml(f)}">${escapeHtml(f)}</option>`)
      .join("");
    filterEl.value = activeFilter;
  }

  function renderArchive() {
    const tab = getActiveTab();
    const q = searchQuery.trim().toLowerCase();

    const filtered = tab.items.filter((item) => {
      if (!tab.matchesFilter(item, activeFilter)) return false;
      if (!q) return true;
      return JSON.stringify(item).toLowerCase().includes(q);
    });

    const shown = filtered.slice(0, visibleCount);
    resultsInfoEl.textContent = `Showing ${shown.length} of ${filtered.length} entries`;

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="card" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
          <p style="margin: 0; font-weight: 600; color: var(--bottle-green);">No matching entries found.</p>
        </div>`;
      loadMoreWrap.style.display = "none";
      return;
    }

    gridEl.innerHTML = shown
      .map((item, index) => {
        const originalIdx = tab.items.indexOf(item);
        return `
          <article class="item-card">
            <div>
              <div class="item-top">
                <span class="item-badge">${escapeHtml(tab.getBadge(item))}</span>
                <span class="item-date">${escapeHtml(tab.getDate(item))}</span>
              </div>
              <h3 class="item-title">${escapeHtml(tab.getTitle(item))}</h3>
              <div class="item-meta">${tab.getSummary(item)}</div>
            </div>
            <div class="item-actions">
              <button type="button" class="btn btn-sm btn-primary" data-detail-index="${originalIdx}">
                View Details
              </button>
              ${
                item.link
                  ? `<a class="btn btn-sm btn-secondary" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">Open Link</a>`
                  : ""
              }
            </div>
          </article>`;
      })
      .join("");

    loadMoreWrap.style.display = filtered.length > visibleCount ? "flex" : "none";
  }

  // Event listeners
  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    activeTabId = btn.dataset.tab;
    activeFilter = "ALL";
    visibleCount = 12;
    renderTabs();
    renderFilterOptions();
    renderArchive();
  });

  searchEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    visibleCount = 12;
    renderArchive();
  });

  filterEl.addEventListener("change", (e) => {
    activeFilter = e.target.value;
    visibleCount = 12;
    renderArchive();
  });

  loadMoreBtn.addEventListener("click", () => {
    visibleCount += 12;
    renderArchive();
  });

  // Hero jump buttons
  document.querySelectorAll("[data-jump-tab]").forEach((el) => {
    el.addEventListener("click", () => {
      activeTabId = el.dataset.jumpTab;
      activeFilter = "ALL";
      visibleCount = 12;
      renderTabs();
      renderFilterOptions();
      renderArchive();
    });
  });

  // Modal
  const modal = document.getElementById("detailModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  gridEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-detail-index]");
    if (!btn) return;
    const tab = getActiveTab();
    const item = tab.items[Number(btn.dataset.detailIndex)];
    if (!item) return;

    modalBadge.textContent = tab.getBadge(item);
    modalTitle.textContent = tab.getTitle(item);
    modalBody.innerHTML = tab
      .getDetails(item)
      .filter((row) => row.value)
      .map((row) => {
        const val = row.isLink
          ? `<a href="${escapeHtml(row.value)}" target="_blank" rel="noopener noreferrer" style="color: var(--bottle-green); text-decoration: underline;">${escapeHtml(row.value)}</a>`
          : escapeHtml(row.value);
        return `<div class="modal-row"><strong>${escapeHtml(row.label)}</strong><div>${val}</div></div>`;
      })
      .join("");

    modal.classList.add("open");
  });

  function closeModal() {
    modal.classList.remove("open");
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Profile photo handling (loads assets/profile.jpg if present, or allows live preview upload)
  const heroProfileImg = document.getElementById("heroProfileImg");
  const heroPhotoFallback = document.getElementById("heroPhotoFallback");
  const profilePhotoInput = document.getElementById("profilePhotoInput");

  if (heroProfileImg && heroPhotoFallback) {
    heroProfileImg.addEventListener("load", () => {
      heroProfileImg.style.display = "block";
      heroPhotoFallback.style.display = "none";
    });
    heroProfileImg.addEventListener("error", () => {
      heroProfileImg.style.display = "none";
      heroPhotoFallback.style.display = "flex";
    });
    // Trigger check if cached
    if (heroProfileImg.complete && heroProfileImg.naturalWidth > 0) {
      heroProfileImg.style.display = "block";
      heroPhotoFallback.style.display = "none";
    }
  }

  if (profilePhotoInput && heroProfileImg) {
    profilePhotoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        heroProfileImg.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Initial Render
  renderTabs();
  renderFilterOptions();
  renderArchive();
})();
