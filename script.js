(() => {
  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Feature category filter tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const featCards = document.querySelectorAll("#features-grid .feat-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      featCards.forEach((card) => {
        const show = cat === "all" || card.dataset.cat === cat;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-status");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "gsrinya@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (copyStatus) copyStatus.textContent = `Copied ${email} to clipboard.`;
      } catch {
        if (copyStatus) copyStatus.textContent = `Email: ${email}`;
      }
    });
  }

  // Accessible screenshot lightbox
  const shots = Array.from(document.querySelectorAll("#gallery-grid .shot-card"));
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  let currentIdx = 0;

  function showShot(idx) {
    if (!lb || !shots.length) return;
    currentIdx = (idx + shots.length) % shots.length;
    const card = shots[currentIdx];
    const img = card.querySelector("img");
    if (lbImg && img) {
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
    }
    if (lbCap) {
      lbCap.textContent = card.dataset.caption || (img ? img.alt : "");
    }
    lb.classList.remove("is-hidden");
  }

  function closeLightbox() {
    if (lb) lb.classList.add("is-hidden");
  }

  shots.forEach((card, i) => {
    const btn = card.querySelector(".shot-btn");
    if (btn) btn.addEventListener("click", () => showShot(i));
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => showShot(currentIdx - 1));
  if (lbNext) lbNext.addEventListener("click", () => showShot(currentIdx + 1));
  if (lb) {
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!lb || lb.classList.contains("is-hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showShot(currentIdx - 1);
    if (e.key === "ArrowRight") showShot(currentIdx + 1);
  });
})();
