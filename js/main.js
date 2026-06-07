// ───────────────────────────────
// Mobile Drawer Menu
// ───────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const closeBtn = document.getElementById("drawerClose");

  if (!btn || !drawer) return;

  let _drawerY = 0;
  function openDrawer() {
    _drawerY = window.scrollY;
    drawer.classList.add("is-open");
    btn.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.top = `-${_drawerY}px`;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    btn.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, _drawerY);
  }

  btn.addEventListener("click", () => {
    drawer.classList.contains("is-open") ? closeDrawer() : openDrawer();
  });

  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

  // Close when a drawer link is clicked
  drawer.querySelectorAll(".drawer-link").forEach(link => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
  });
});

// ─── Navbar scroll shadow ───────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;
  const update = () => navbar.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", update, { passive: true });
  update();
});

// ─── Scroll reveal ──────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const TARGETS = [
    ".car-card", ".model-card", ".spotlight-card", ".story-card",
    ".breaking-item", ".top-card", ".news-card", ".gallery-tile",
    ".gallery-box", ".timeline-content", ".faq-item", ".stat-card",
    ".section-header", ".compare-column", ".rank-grid > article",
    ".rank-grid > div", ".news-item", ".model-feature-card"
  ].join(",");

  const items = document.querySelectorAll(TARGETS);
  if (!items.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -36px 0px" });

  const parentCount = new Map();
  items.forEach(el => {
    const p = el.parentElement;
    const idx = parentCount.get(p) ?? 0;
    parentCount.set(p, idx + 1);
    el.style.setProperty("--reveal-delay", `${(idx * 0.08).toFixed(2)}s`);

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      // Already visible on load — skip reveal to avoid flash
    } else {
      el.classList.add("reveal");
      io.observe(el);
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for nav links and hero buttons
    const scrollLinks = document.querySelectorAll('a[data-scroll], button[data-scroll]');
    const headerOffset = 72; // space for sticky navbar
  
    function smoothScrollTo(targetSelector) {
      const section =
        typeof targetSelector === "string"
          ? document.querySelector(targetSelector)
          : null;
  
      if (!section) return;
  
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = sectionTop - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  
    scrollLinks.forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
  
        const btnTarget = el.getAttribute("data-scroll");
        const hrefTarget = el.getAttribute("href");
  
        const target = btnTarget || hrefTarget;
  
        if (target && target.startsWith("#")) {
          smoothScrollTo(target);
        }
      });
    });
  
    // Active nav state on scroll
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a[data-scroll]");
  
    function setActiveNav() {
      const scrollPos = window.scrollY + headerOffset + 1;
  
      let currentId = "top";
  
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentId = sec.id;
        }
      });
  
      navLinks.forEach((link) => {
        link.classList.remove("active");
        const href = link.getAttribute("href");
        if (href === `#${currentId}`) {
          link.classList.add("active");
        }
      });
    }
  
    window.addEventListener("scroll", setActiveNav);
    setActiveNav();
  
    // FAQ toggle (accordion style)
    const faqItems = document.querySelectorAll(".faq-item");
  
    faqItems.forEach((item) => {
      const header = item.querySelector("h3");
      const body = item.querySelector("p");
  
      if (!header || !body) return;
  
      header.addEventListener("click", () => {
        item.classList.toggle("open");
      });
    });
  });

// News page filter (frontend-only)
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-chips .chip[data-filter]");
  const cards = document.querySelectorAll(".news-card[data-tags]");

  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const f = btn.getAttribute("data-filter");
      cards.forEach(card => {
        const tags = (card.getAttribute("data-tags") || "").toLowerCase();
        const show = f === "all" || tags.includes(f);
        card.style.display = show ? "" : "none";
      });
    });
  });
});

// ───────────────────────────────
// Universal Lightbox — works on every page
// Mark any image div with data-lightbox (+ data-title for caption).
// For CSS-defined background images, also add data-src with the file path.
// ───────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const imgEl   = document.getElementById("lightboxImage");
  const titleEl = document.getElementById("lightboxTitle");
  const indexEl = document.getElementById("lightboxIndex");
  if (!imgEl) return;

  const items = Array.from(document.querySelectorAll("[data-lightbox]"));
  if (!items.length) return;

  let cur = 0;

  function extractSrc(el) {
    if (el.dataset.src) return el.dataset.src;
    const sources = [el.style.backgroundImage, getComputedStyle(el).backgroundImage];
    for (const bg of sources) {
      if (!bg || bg === "none") continue;
      const m = bg.match(/url\(["']?([^"')]+)["']?\)/i);
      if (m && m[1]) return m[1];
    }
    return "";
  }

  let _savedY = 0;
  function lockScroll() {
    _savedY = window.scrollY;
    const bar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = bar + "px";
    document.body.style.top = `-${_savedY}px`;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
  }
  function unlockScroll() {
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    document.body.style.paddingRight = "";
    window.scrollTo(0, _savedY);
  }

  function open(idx) {
    cur = ((idx % items.length) + items.length) % items.length;
    const el  = items[cur];
    const src = extractSrc(el);
    if (!src) return;

    imgEl.src = src;
    if (titleEl) titleEl.textContent = el.dataset.title || "";
    if (indexEl) indexEl.textContent = `${cur + 1} / ${items.length}`;

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    lockScroll();
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    imgEl.removeAttribute("src");
    unlockScroll();
  }

  // Attach click + keyboard — stopPropagation so parent card handlers don't also fire
  items.forEach((el, i) => {
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      open(i);
    });
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.stopPropagation();
        e.preventDefault();
        open(i);
      }
    });
  });

  // Close on backdrop / close button
  lightbox.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) close();
  });

  // Prev / Next buttons
  const btnPrev = lightbox.querySelector(".lightbox-prev");
  const btnNext = lightbox.querySelector(".lightbox-next");
  if (btnPrev) btnPrev.addEventListener("click", e => { e.stopPropagation(); open(cur - 1); });
  if (btnNext) btnNext.addEventListener("click", e => { e.stopPropagation(); open(cur + 1); });

  // Keyboard nav
  document.addEventListener("keydown", e => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape")     close();
    if (e.key === "ArrowRight") open(cur + 1);
    if (e.key === "ArrowLeft")  open(cur - 1);
  });
});

// ───────────────────────────────
// Models page filter + search
// ───────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("modelsGrid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".model-card"));
  const chips = Array.from(document.querySelectorAll(".chip-row .chip[data-filter]"));
  const search = document.getElementById("modelSearch");

  let activeFilter = "all";
  let query = "";

  function apply() {
    const q = query.trim().toLowerCase();

    cards.forEach(card => {
      const tags = (card.getAttribute("data-tags") || "").toLowerCase();
      const name = (card.getAttribute("data-name") || card.innerText || "").toLowerCase();

      const matchFilter = activeFilter === "all" || tags.includes(activeFilter);
      const matchSearch = !q || name.includes(q);

      card.style.display = (matchFilter && matchSearch) ? "" : "none";
    });
  }

  chips.forEach(btn => {
    btn.addEventListener("click", () => {
      chips.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter") || "all";
      apply();
    });
  });

  if (search) {
    search.addEventListener("input", (e) => {
      query = e.target.value || "";
      apply();
    });
  }

  apply();
});

// ───────────────────────────────
// Models: Modal + Favorites + Compare + Toast
// ───────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("modelsGrid");
  if (!grid) return;

  // Toast
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
  }

  // Modal elements
  const modal = document.getElementById("modelModal");
  const media = document.getElementById("modelModalMedia");
  const titleEl = document.getElementById("modelModalTitle");
  const descEl = document.getElementById("modelModalDesc");
  const eraEl = document.getElementById("modelModalEra");
  const tagsEl = document.getElementById("modelModalTags");
  const specsEl = document.getElementById("modelModalSpecs");
  const favBtn = document.getElementById("modalFavorite");
  const cmpBtn = document.getElementById("modalCompare");
  const linkEl = document.getElementById("modalLink");

  // Compare tray + modal
  const tray = document.getElementById("compareTray");
  const chipsBox = document.getElementById("compareChips");
  const compareCount = document.getElementById("compareCount");
  const compareOpen = document.getElementById("compareOpen");
  const compareClear = document.getElementById("compareClear");
  const compareModal = document.getElementById("compareModal");
  const compareTable = document.getElementById("compareTable");

  // Helpers
  const cards = Array.from(grid.querySelectorAll(".model-card"));

  function getBgUrl(el) {
    const thumb = el.querySelector(".model-thumb");
    if (!thumb) return "";
    const bg = window.getComputedStyle(thumb).backgroundImage;
    if (!bg || bg === "none") return "";
    return bg.slice(5, -2);
  }

  function lockScroll(lock) {
    document.documentElement.style.overflow = lock ? "hidden" : "";
    document.body.style.overflow = lock ? "hidden" : "";
  }

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    lockScroll(true);
  }
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    lockScroll(false);
  }

  function openCompareModal() {
    compareModal.classList.add("is-open");
    compareModal.setAttribute("aria-hidden", "false");
    lockScroll(true);
  }
  function closeCompareModal() {
    compareModal.classList.remove("is-open");
    compareModal.setAttribute("aria-hidden", "true");
    lockScroll(false);
  }

  // Favorites
  const FAV_KEY = "jb_favorites";
  function loadFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); }
    catch { return []; }
  }
  function saveFavs(ids) {
    localStorage.setItem(FAV_KEY, JSON.stringify(ids));
  }
  function isFav(id) {
    return loadFavs().includes(id);
  }
  function toggleFav(id) {
    const favs = loadFavs();
    const i = favs.indexOf(id);
    if (i >= 0) favs.splice(i, 1);
    else favs.push(id);
    saveFavs(favs);
    return favs.includes(id);
  }

  function updateCardSaveButtons() {
    const favs = loadFavs();
    cards.forEach(card => {
      const id = card.dataset.id || card.dataset.name || "";
      const btn = card.querySelector(".save-btn");
      if (!btn) return;
      const on = favs.includes(id);
      btn.textContent = on ? "Saved" : "Save";
      btn.style.borderColor = on ? "rgba(0,153,255,0.55)" : "";
    });
  }

  // Compare (max 3)
  const CMP_KEY = "jb_compare";
  function loadCompare() {
    try { return JSON.parse(localStorage.getItem(CMP_KEY) || "[]"); }
    catch { return []; }
  }
  function saveCompare(ids) {
    localStorage.setItem(CMP_KEY, JSON.stringify(ids));
  }

  function setTrayOpen(open) {
    if (!tray) return;
    tray.classList.toggle("is-open", open);
    tray.setAttribute("aria-hidden", open ? "false" : "true");
  }

  function renderCompareTray() {
    const ids = loadCompare();
    if (!chipsBox || !compareCount) return;

    chipsBox.innerHTML = "";
    compareCount.textContent = `${ids.length} selected`;

    ids.forEach(id => {
      const c = document.createElement("div");
      c.className = "compare-chip";
      c.innerHTML = `<span>${id}</span><button type="button" aria-label="Remove">✕</button>`;
      c.querySelector("button").addEventListener("click", () => {
        const next = loadCompare().filter(x => x !== id);
        saveCompare(next);
        renderCompareTray();
        showToast("Removed from compare");
      });
      chipsBox.appendChild(c);
    });

    setTrayOpen(ids.length > 0);
  }

  function addToCompare(id) {
    const ids = loadCompare();
    if (ids.includes(id)) return { ok: false, msg: "Already in compare" };
    if (ids.length >= 3) return { ok: false, msg: "Max 3 in compare" };
    ids.push(id);
    saveCompare(ids);
    return { ok: true, msg: "Added to compare" };
  }

  // Build model data from card dataset
  function getModelData(card) {
    const id = card.dataset.id || card.dataset.name || "model";
    return {
      id,
      name: card.dataset.name || card.getAttribute("data-name") || "Model",
      era: card.dataset.era || "Era: TBD",
      tags: (card.dataset.tags || "").split(" ").filter(Boolean),
      power: card.dataset.power || "TBD",
      engine: card.dataset.engine || "TBD",
      drive: card.dataset.drive || "TBD",
      vibe: card.dataset.vibe || "TBD",
      desc: card.dataset.desc || card.querySelector(".model-body p")?.textContent?.trim() || "Description TBD",
      link: card.dataset.link || card.querySelector(".news-link")?.getAttribute("href") || "gallery.html",
      image: getBgUrl(card),
    };
  }

  let activeCard = null;
  function renderModal(card) {
    const m = getModelData(card);
    activeCard = m;

    if (media) media.style.backgroundImage = `url('${m.image}')`;
    if (titleEl) titleEl.textContent = m.name;
    if (descEl) descEl.textContent = m.desc;
    if (eraEl) eraEl.textContent = m.era;
    if (linkEl) linkEl.href = m.link;

    // tags
    if (tagsEl) {
      tagsEl.innerHTML = "";
      m.tags.slice(0, 6).forEach(t => {
        const pill = document.createElement("span");
        pill.className = "tag-pill";
        pill.textContent = t.toUpperCase();
        tagsEl.appendChild(pill);
      });
    }

    // specs grid
    if (specsEl) {
      specsEl.innerHTML = `
        <div class="spec-box"><span class="k">Power</span><span class="v">${m.power}</span></div>
        <div class="spec-box"><span class="k">Engine</span><span class="v">${m.engine}</span></div>
        <div class="spec-box"><span class="k">Drivetrain</span><span class="v">${m.drive}</span></div>
        <div class="spec-box"><span class="k">Vibe</span><span class="v">${m.vibe}</span></div>
      `;
    }

    // modal buttons state
    const favOn = isFav(m.id);
    if (favBtn) favBtn.textContent = favOn ? "Saved" : "Save";

    openModal();
  }

  // Modal actions
  if (favBtn) {
    favBtn.addEventListener("click", () => {
      if (!activeCard) return;
      const now = toggleFav(activeCard.id);
      favBtn.textContent = now ? "Saved" : "Save";
      updateCardSaveButtons();
      showToast(now ? "Saved to favorites" : "Removed from favorites");
    });
  }

  if (cmpBtn) {
    cmpBtn.addEventListener("click", () => {
      if (!activeCard) return;
      const res = addToCompare(activeCard.id);
      renderCompareTray();
      showToast(res.ok ? res.msg : res.msg);
    });
  }

  // Open modal by clicking card (but not when clicking inner buttons/links)
  cards.forEach(card => {
    card.addEventListener("click", (e) => {
      const clickedButton = e.target.closest("button, a, input");
      if (clickedButton) return;
      renderModal(card);
    });

    // Make Save button on card actually work + stop card modal opening
    const save = card.querySelector(".save-btn");
    if (save) {
      save.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = card.dataset.id || card.dataset.name || "";
        const now = toggleFav(id);
        updateCardSaveButtons();
        showToast(now ? "Saved to favorites" : "Removed from favorites");
      });
    }
  });

  // Close handlers
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) closeModal();
    });
  }
  if (compareModal) {
    compareModal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) closeCompareModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (modal?.classList.contains("is-open") && e.key === "Escape") closeModal();
    if (compareModal?.classList.contains("is-open") && e.key === "Escape") closeCompareModal();
  });

  // Compare open/clear
  function findCardById(id) {
    return cards.find(c => (c.dataset.id || c.dataset.name) === id);
  }

  function renderCompareModal() {
    const ids = loadCompare();
    if (!compareTable) return;

    const models = ids.map(id => {
      const card = findCardById(id);
      return card ? getModelData(card) : { id, name: id, image: "", power: "TBD", engine: "TBD", drive: "TBD", era: "TBD", vibe: "TBD" };
    });

    // header row with thumbs
    const headerCells = models.map(m => `
      <div class="compare-cell">
        <div class="compare-cardhead">
          <div class="compare-thumb" style="background-image:url('${m.image}')"></div>
          <strong>${m.name}</strong>
          <span class="muted small">${m.era}</span>
        </div>
      </div>
    `).join("");

    const rows = [
      { label: "Power", key: "power" },
      { label: "Engine", key: "engine" },
      { label: "Drivetrain", key: "drive" },
      { label: "Vibe", key: "vibe" }
    ].map(r => {
      const cells = models.map(m => `<div class="compare-cell">${m[r.key] || "TBD"}</div>`).join("");
      return `<div class="compare-row"><div class="compare-label">${r.label}</div>${cells}</div>`;
    }).join("");

    // If less than 3, fill empty columns for layout consistency
    const missing = 3 - models.length;
    const empty = `<div class="compare-cell"><span class="muted">Add more models (max 3)</span></div>`;
    const headerPad = missing > 0 ? empty.repeat(missing) : "";
    const paddedHeader = `<div class="compare-row"><div class="compare-label">Models</div>${headerCells}${headerPad}</div>`;

    const paddedRows = rows.replaceAll("</div></div>", "</div></div>"); // noop to keep stable

    compareTable.innerHTML = paddedHeader + rows;
  }

  if (compareOpen) {
    compareOpen.addEventListener("click", () => {
      const ids = loadCompare();
      if (ids.length < 2) {
        showToast("Pick at least 2 to compare");
        return;
      }
      renderCompareModal();
      openCompareModal();
    });
  }

  if (compareClear) {
    compareClear.addEventListener("click", () => {
      saveCompare([]);
      renderCompareTray();
      showToast("Compare cleared");
    });
  }

  // Initial
  updateCardSaveButtons();
  renderCompareTray();
});

