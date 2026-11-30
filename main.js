document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  navToggle?.addEventListener("click", () => {
    navMenu?.classList.toggle("open");
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });

  // Project Filter Tabs
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        card.style.display =
          filter === "all" || category === filter ? "block" : "none";
      });
    });
  });

  // Resume Print / Save PDF
  const downloadResumeBtn = document.getElementById("downloadResumeBtn");
  downloadResumeBtn?.addEventListener("click", () => {
    window.print();
  });

  // Automatic Fallback Graphic if an image in assets/ isn't found or fails to load
  const fallbackThemes = {
    workspace: { bg1: "#1e3a8a", bg2: "#4f46e5", title: "RR PORTFOLIO", sub: "Python · FastAPI · React · Cloud" },
    analytics: { bg1: "#1d4ed8", bg2: "#0ea5e9", title: "PRANIX AI", sub: "Autonomous Data Intelligence & PDF Reports" },
    webapp: { bg1: "#6d28d9", bg2: "#a855f7", title: "CAMPUS CONNECT", sub: "Events, Workshops & Student Hub" },
    productivity: { bg1: "#0f766e", bg2: "#14b8a6", title: "FOCUS FLOW", sub: "Task Planning & Deep Focus Timer" },
    cert1: { bg1: "#5b21b6", bg2: "#7c3aed", title: "WEB CERT", sub: "Full-Stack & Backend" },
    cert2: { bg1: "#0d9488", bg2: "#0284c7", title: "AI & CLOUD", sub: "Verified Credential" }
  };

  function makeFallbackSvg(key) {
    const t = fallbackThemes[key] || fallbackThemes.workspace;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="450" viewBox="0 0 900 450">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${t.bg1}"/>
          <stop offset="100%" stop-color="${t.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="900" height="450" fill="url(#g)"/>
      <circle cx="760" cy="90" r="140" fill="rgba(255,255,255,0.08)"/>
      <circle cx="150" cy="390" r="180" fill="rgba(255,255,255,0.06)"/>
      <text x="56" y="195" fill="#ffffff" font-family="Inter, Arial, sans-serif" font-size="44" font-weight="800">${t.title}</text>
      <text x="56" y="248" fill="rgba(255,255,255,0.88)" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="500">${t.sub}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    const key = img.getAttribute("data-fallback");
    img.addEventListener("error", () => {
      if (!img.dataset.appliedFallback) {
        img.dataset.appliedFallback = "1";
        img.src = makeFallbackSvg(key);
      }
    });
  });

  // Contact Form Fallback
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", function (e) {
    if (this.action.includes("YOUR_FORM_ID")) {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const subject = document.getElementById("subject").value;
      const message = document.getElementById("message").value;
      window.location.href = `mailto:rrportfolio@example.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`From: ${name}\n\n${message}`)}`;
    }
  });
});