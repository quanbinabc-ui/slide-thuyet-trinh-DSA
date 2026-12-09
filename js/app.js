(function () {
  const slides = SP.SLIDES;
  let currentIdx = 0;
  let activeCleanup = null;

  const stageEl = document.getElementById("slide-stage");
  const progressFill = document.getElementById("progress-fill");
  const idxEl = document.getElementById("slide-index");
  const totalEl = document.getElementById("slide-total");
  const sectionPill = document.getElementById("slide-section-pill");
  const notesDrawer = document.getElementById("notes-drawer");
  const notesContent = document.getElementById("notes-content");
  const menuModal = document.getElementById("menu-modal");
  const menuGrid = document.getElementById("menu-grid");

  totalEl.textContent = slides.length;

  function renderSlide(idx) {
    if (idx < 0) idx = 0;
    if (idx >= slides.length) idx = slides.length - 1;
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }

    currentIdx = idx;
    const s = slides[idx];
    stageEl.innerHTML = s.render();
    idxEl.textContent = idx + 1;
    sectionPill.textContent = s.section;
    progressFill.style.width = `${((idx + 1) / slides.length) * 100}%`;
    notesContent.innerHTML = s.notes || "<p>Không có ghi chú riêng cho slide này.</p>";

    // Update URL hash cleanly for easy refresh / sharing
    if (history.replaceState) {
      history.replaceState(null, "", `#slide-${idx + 1}`);
    }

    // Clickable jump triggers inside slides (e.g., Outline cards)
    stageEl.querySelectorAll("[data-jump]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const target = Number(el.dataset.jump);
        if (!Number.isNaN(target)) renderSlide(target);
      });
    });

    if (typeof s.onMount === "function") {
      const handle = s.onMount(stageEl);
      if (handle && typeof handle.cleanup === "function") {
        activeCleanup = handle.cleanup;
      }
    }
  }

  function buildMenu() {
    menuGrid.innerHTML = slides.map((s, i) => `
      <button class="menu-item ${i === currentIdx ? "current" : ""}" data-idx="${i}">
        <div class="menu-item-num">SLIDE ${i + 1} · ${s.tag}</div>
        <div class="menu-item-title">${s.title}</div>
      </button>
    `).join("");
    menuGrid.querySelectorAll(".menu-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        menuModal.classList.add("hidden");
        renderSlide(Number(btn.dataset.idx));
      });
    });
  }

  function toggleMenu() {
    if (menuModal.classList.contains("hidden")) {
      buildMenu();
      menuModal.classList.remove("hidden");
    } else {
      menuModal.classList.add("hidden");
    }
  }

  function toggleNotes() {
    notesDrawer.classList.toggle("hidden");
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  // Control buttons
  document.getElementById("btn-prev").addEventListener("click", () => renderSlide(currentIdx - 1));
  document.getElementById("btn-next").addEventListener("click", () => renderSlide(currentIdx + 1));
  document.getElementById("btn-menu").addEventListener("click", toggleMenu);
  document.getElementById("btn-counter").addEventListener("click", toggleMenu);
  document.getElementById("btn-close-menu").addEventListener("click", () => menuModal.classList.add("hidden"));
  document.getElementById("btn-notes").addEventListener("click", toggleNotes);
  document.getElementById("btn-close-notes").addEventListener("click", () => notesDrawer.classList.add("hidden"));
  document.getElementById("btn-fullscreen").addEventListener("click", toggleFullscreen);

  menuModal.addEventListener("click", (e) => {
    if (e.target === menuModal) menuModal.classList.add("hidden");
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      renderSlide(currentIdx + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      renderSlide(currentIdx - 1);
    } else if (e.key === "m" || e.key === "M") {
      e.preventDefault();
      toggleMenu();
    } else if (e.key === "s" || e.key === "S") {
      e.preventDefault();
      toggleNotes();
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === "Escape") {
      menuModal.classList.add("hidden");
      notesDrawer.classList.add("hidden");
    }
  });

  // Restore from URL hash if present
  const m = window.location.hash.match(/^#slide-(\d+)$/);
  const startIdx = m ? Math.min(slides.length - 1, Math.max(0, Number(m[1]) - 1)) : 0;
  renderSlide(startIdx);
})();
