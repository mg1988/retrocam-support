/* ==========================================================================
   Retro Cam H5 — Interactive 7-Camera Fan Carousel, Polaroid Developing,
   Scroll Reveal, Language Switcher, FAQ Accordion & Toast
   ========================================================================== */

(function () {
  const CAMERAS = [
    { id: "polaroid", img: "assets/images/camera_polaroid_body.webp", pro: false },
    { id: "canon", img: "assets/images/camera_ixus_body.webp", pro: false },
    { id: "fuji", img: "assets/images/camera_fuji_body.webp", pro: true },
    { id: "leica", img: "assets/images/camera_leica_body.webp", pro: true },
    { id: "olympus", img: "assets/images/camera_olympus_body.webp", pro: true },
    { id: "ricoh", img: "assets/images/camera_ricoh_body.webp", pro: true },
    { id: "hasselblad", img: "assets/images/camera_hasselblad_body.webp", pro: true }
  ];

  // Header scroll state & mobile nav
  function initHeader() {
    const header = document.querySelector(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 18);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Language switcher dropdown
    const switcher = document.getElementById("langSwitcher");
    const langBtn = document.getElementById("langBtn");
    if (switcher && langBtn) {
      langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = switcher.classList.toggle("open");
        langBtn.setAttribute("aria-expanded", String(isOpen));
      });

      switcher.querySelectorAll(".lang-option").forEach((opt) => {
        opt.addEventListener("click", () => {
          window.RetroCamI18n?.setLang(opt.dataset.lang);
          switcher.classList.remove("open");
          langBtn.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("click", () => {
        switcher.classList.remove("open");
        langBtn.setAttribute("aria-expanded", "false");
      });
    }
  }

  // Interactive 3-Camera Fan Carousel (replicating the iOS app's fan picker)
  function initFanCarousel() {
    const stage = document.getElementById("fanStage");
    if (!stage) return;

    const nameEl = document.getElementById("fanCameraName");
    const specEl = document.getElementById("fanCameraSpec");
    const badgeEl = document.getElementById("fanCameraBadge");
    const dotsEl = document.getElementById("fanDots");
    const lockRing = document.getElementById("fanLockRing");
    const prevBtn = document.getElementById("fanPrev");
    const nextBtn = document.getElementById("fanNext");

    let activeIndex = 0;
    let dragOffset = 0;
    let isDragging = false;
    let startX = 0;

    // Create 5 visible slot elements (-2, -1, 0, 1, 2)
    const slots = [-2, -1, 0, 1, 2].map((rel) => {
      const el = document.createElement("div");
      el.className = "fan-camera";
      el.dataset.rel = String(rel);
      const img = document.createElement("img");
      img.alt = "";
      img.decoding = "async";
      el.appendChild(img);
      el.addEventListener("click", () => {
        if (Math.abs(dragOffset) > 0.06) return;
        const currentRel = Number(el.dataset.rel);
        if (currentRel === -1) step(-1);
        else if (currentRel === 1) step(1);
        else triggerLockPulse();
      });
      stage.appendChild(el);
      return el;
    });

    // Build indicator dots
    if (dotsEl) {
      dotsEl.innerHTML = "";
      CAMERAS.forEach((cam, idx) => {
        const dot = document.createElement("button");
        dot.className = "fan-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", cam.id);
        dot.addEventListener("click", () => {
          activeIndex = idx;
          dragOffset = 0;
          render(true);
        });
        dotsEl.appendChild(dot);
      });
    }

    function triggerLockPulse() {
      if (!lockRing) return;
      lockRing.classList.remove("pulse");
      void lockRing.offsetWidth;
      lockRing.classList.add("pulse");
    }

    function mod(n, m) {
      return ((n % m) + m) % m;
    }

    function updateText() {
      const cam = CAMERAS[activeIndex];
      const t = window.RetroCamI18n?.t || ((k) => k);
      if (nameEl) nameEl.textContent = t(`cam.${cam.id}.name`);
      if (specEl) specEl.textContent = t(`cam.${cam.id}.spec`);
      if (badgeEl) {
        badgeEl.textContent = cam.pro ? t("badge.pro") : t("badge.free");
        badgeEl.className = `fan-badge ${cam.pro ? "pro" : "free"}`;
      }
    }

    function render(withPulse) {
      const stageWidth = stage.clientWidth || 720;
      const spacing = Math.min(stageWidth * 0.44, 340);
      const arcDrop = stageWidth < 640 ? 28 : 42;

      slots.forEach((el, i) => {
        const rel = i - 2;
        const camIdx = mod(activeIndex + rel, CAMERAS.length);
        const cam = CAMERAS[camIdx];
        const img = el.querySelector("img");
        if (img.getAttribute("src") !== cam.img) {
          img.setAttribute("src", cam.img);
          img.alt = cam.id;
        }

        const p = rel + dragOffset;
        const absP = Math.abs(p);
        const x = p * spacing;
        const y = p * p * arcDrop - 6;
        const scale = Math.max(0.56, 1.0 - absP * 0.26);
        const rot = p * 15;
        const opacity = Math.max(0, Math.min(1, 1.38 - absP * 0.56));

        el.classList.toggle("dragging", isDragging);
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(30 - absP * 10));
        el.style.pointerEvents = absP <= 1.2 ? "auto" : "none";
      });

      if (dotsEl) {
        dotsEl.querySelectorAll(".fan-dot").forEach((dot, idx) => {
          dot.classList.toggle("active", idx === activeIndex);
        });
      }

      updateText();
      if (withPulse) triggerLockPulse();
    }

    function step(delta) {
      activeIndex = mod(activeIndex + delta, CAMERAS.length);
      dragOffset = 0;
      render(true);
    }

    prevBtn?.addEventListener("click", () => step(-1));
    nextBtn?.addEventListener("click", () => step(1));

    // Pointer drag / swipe support
    stage.addEventListener("pointerdown", (e) => {
      isDragging = true;
      startX = e.clientX;
      dragOffset = 0;
      stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const spacing = Math.min((stage.clientWidth || 720) * 0.44, 340);
      dragOffset = Math.max(-1.1, Math.min(1.1, dx / spacing));
      render(false);
    });

    function finishDrag() {
      if (!isDragging) return;
      isDragging = false;
      if (dragOffset <= -0.22) {
        step(1);
      } else if (dragOffset >= 0.22) {
        step(-1);
      } else {
        dragOffset = 0;
        render(false);
      }
    }

    stage.addEventListener("pointerup", finishDrag);
    stage.addEventListener("pointercancel", finishDrag);

    window.addEventListener("resize", () => render(false));
    window.addEventListener("retrocam:langchange", updateText);
    render(false);
  }

  // Interactive Polaroid chemical developing gallery
  function initPolaroidGallery() {
    const cards = Array.from(document.querySelectorAll(".polaroid-card"));
    const toggleBtn = document.getElementById("developAllBtn");
    if (!cards.length) return;

    function syncButtonLabel() {
      if (!toggleBtn) return;
      const hasUndeveloped = cards.some((c) => c.classList.contains("undeveloped"));
      const key = hasUndeveloped ? "gallery.developAll" : "gallery.resetMist";
      toggleBtn.setAttribute("data-i18n", key);
      if (window.RetroCamI18n) {
        toggleBtn.textContent = window.RetroCamI18n.t(key);
      }
    }

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        card.classList.toggle("undeveloped");
        syncButtonLabel();
      });
    });

    toggleBtn?.addEventListener("click", () => {
      const hasUndeveloped = cards.some((c) => c.classList.contains("undeveloped"));
      cards.forEach((card, idx) => {
        setTimeout(() => {
          card.classList.toggle("undeveloped", !hasUndeveloped);
          if (idx === cards.length - 1) syncButtonLabel();
        }, idx * 90);
      });
    });

    window.addEventListener("retrocam:langchange", syncButtonLabel);
    syncButtonLabel();
  }

  // Scroll Reveal Observer
  function initScrollReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach((el) => observer.observe(el));
  }

  // FAQ Accordion
  function initFaq() {
    const items = document.querySelectorAll(".faq-item");
    items.forEach((item) => {
      const btn = item.querySelector(".faq-q");
      const panel = item.querySelector(".faq-a");
      if (!btn || !panel) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : "0px";
      });
    });
  }

  // Copy email button + toast
  function initCopyEmail() {
    const copyBtn = document.getElementById("copyEmailBtn");
    const toast = document.getElementById("siteToast");
    if (!copyBtn) return;

    let toastTimer;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "genweimi@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const input = document.createElement("input");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      if (toast) {
        toast.textContent = window.RetroCamI18n?.t("toast.copied") || email;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initFanCarousel();
    initPolaroidGallery();
    initScrollReveal();
    initFaq();
    initCopyEmail();
  });
})();
