// 高砂マリーンズ公式サイト - Interactive behaviors

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Drawer
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("global-nav");

  if (hamburger && nav) {
    const closeNav = () => {
      nav.classList.remove("is-open");
      hamburger.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "メニューを開く");
    };

    hamburger.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      hamburger.classList.toggle("is-open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
      hamburger.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
  }

  // 2. Back-to-top button visibility
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    const toggleBackToTop = () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 360);
    };
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. Copy email address button
  const copyBtn = document.getElementById("copy-email");
  const copyFeedback = document.getElementById("copy-feedback");

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = "メールアドレスをコピーしました！";
      } catch {
        // Fallback for older browsers or file:// restrictions
        const input = document.createElement("input");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        copyFeedback.textContent = "メールアドレスをコピーしました！";
      }
      setTimeout(() => {
        copyFeedback.textContent = "";
      }, 3000);
    });
  }

  // 4. Poster Lightbox Modal
  const openPosterBtn = document.getElementById("open-poster");
  const modal = document.getElementById("poster-modal");
  const closePosterBtn = document.getElementById("close-poster");
  const modalBackdrop = document.getElementById("modal-backdrop");

  if (openPosterBtn && modal) {
    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
    };

    openPosterBtn.addEventListener("click", () => {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });

    if (closePosterBtn) closePosterBtn.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }
});
