// Countdown to Sunday, February 7, 2027 at 4:00 PM
const countdownDays = document.getElementById("countdownDays");
const countdownHours = document.getElementById("countdownHours");
const countdownMinutes = document.getElementById("countdownMinutes");
const countdownSeconds = document.getElementById("countdownSeconds");
const weddingDate = new Date(2027, 1, 7, 16, 0, 0);

const updateCountdown = () => {
  if (!countdownDays || !countdownHours || !countdownMinutes || !countdownSeconds) {
    return;
  }

  const now = new Date();
  let diff = weddingDate - now;
  if (diff < 0) {
    diff = 0;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  countdownDays.textContent = days.toString();
  countdownHours.textContent = hours.toString().padStart(2, "0");
  countdownMinutes.textContent = minutes.toString().padStart(2, "0");
  countdownSeconds.textContent = seconds.toString().padStart(2, "0");
};

updateCountdown();
setInterval(updateCountdown, 1000);

// Theme Switcher (Champagne / Slate / Midnight)
const themeButtons = document.querySelectorAll("[data-theme-choice]");
const applyTheme = (themeName) => {
  if (!themeName || themeName === "champagne") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", themeName);
  }
  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeChoice === (themeName || "champagne"));
  });
};

const savedTheme = localStorage.getItem("wedding-theme") || "champagne";
applyTheme(savedTheme);

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const choice = btn.dataset.themeChoice;
    applyTheme(choice);
    localStorage.setItem("wedding-theme", choice);
  });
});

// Floating Navbar Scroll State & Mobile Collapse
const siteNav = document.getElementById("siteNav");
const navMenu = document.getElementById("navMenu");

const handleNavScroll = () => {
  if (!siteNav) return;
  siteNav.classList.toggle("scrolled", window.scrollY > 40);
};

window.addEventListener("scroll", handleNavScroll, { passive: true });
handleNavScroll();

if (navMenu) {
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("show") && window.bootstrap) {
        const collapse = window.bootstrap.Collapse.getOrCreateInstance(navMenu);
        collapse.hide();
      }
    });
  });
}

// Scroll Reveal Animations
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Couple Gallery Filter (All / Modern / Classic)
const filterButtons = document.querySelectorAll(".filter-pill");
const galleryCards = Array.from(document.querySelectorAll("#coupleGallery .gallery-card"));

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

    galleryCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

// Lightbox Preview
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let visibleCards = [];
let currentIndex = 0;

const showLightboxItem = (index) => {
  if (!visibleCards.length || !lightboxImg || !lightboxCaption) return;
  currentIndex = (index + visibleCards.length) % visibleCards.length;
  const card = visibleCards[currentIndex];
  lightboxImg.src = card.dataset.src;
  lightboxImg.alt = card.querySelector("img")?.alt || "Hannah and Paul photo";
  lightboxCaption.textContent = card.dataset.caption || "";
};

const openLightbox = (card) => {
  if (!lightbox) return;
  visibleCards = galleryCards.filter((c) => !c.classList.contains("is-hidden"));
  const idx = visibleCards.indexOf(card);
  showLightboxItem(idx >= 0 ? idx : 0);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

galleryCards.forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(card);
    }
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightboxPrev?.addEventListener("click", () => showLightboxItem(currentIndex - 1));
lightboxNext?.addEventListener("click", () => showLightboxItem(currentIndex + 1));

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (e) => {
  if (!lightbox?.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showLightboxItem(currentIndex - 1);
  if (e.key === "ArrowRight") showLightboxItem(currentIndex + 1);
});

// Deployed Google Apps Script Web App URL
const RSVP_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzbEX485MpnJ5u3p_XCpLXpqAHjKjZ0VlghQfk_8ysps-NoUG20sG04I303FFHNr_Gv/exec";

// Custom RSVP Form Submission -> Google Apps Script
const rsvpForm = document.getElementById("rsvpForm");
const rsvpSuccess = document.getElementById("rsvpSuccess");
const rsvpSuccessText = document.getElementById("rsvpSuccessText");
const rsvpError = document.getElementById("rsvpError");
const rsvpSubmitBtn = document.getElementById("rsvpSubmitBtn");
const rsvpResetBtn = document.getElementById("rsvpResetBtn");
const guestsCountWrap = document.getElementById("guestsCountWrap");
const attendanceRadios = document.querySelectorAll('input[name="attendance"]');

const syncGuestsVisibility = () => {
  if (!guestsCountWrap) return;
  const selected = document.querySelector('input[name="attendance"]:checked')?.value;
  guestsCountWrap.classList.toggle("d-none", selected !== "Joyfully Accepts");
};

attendanceRadios.forEach((radio) => radio.addEventListener("change", syncGuestsVisibility));
syncGuestsVisibility();

if (rsvpForm) {
  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    rsvpError?.classList.add("d-none");

    const formData = new FormData(rsvpForm);
    const fullName = String(formData.get("fullName") || "").trim();
    const contact = String(formData.get("contact") || "").trim();
    const attendance = String(formData.get("attendance") || "Joyfully Accepts").trim();
    const guestsCount = attendance === "Joyfully Accepts" ? String(formData.get("guestsCount") || "1") : "0";
    const message = String(formData.get("message") || "").trim();

    if (!fullName || !contact) {
      if (rsvpError) {
        rsvpError.textContent = "Please enter your full name and email or mobile number.";
        rsvpError.classList.remove("d-none");
      }
      return;
    }

    if (!RSVP_SCRIPT_URL) {
      if (rsvpError) {
        rsvpError.textContent =
          "RSVP endpoint is not configured yet. Deploy scripts/rsvp-apps-script.gs as a Web App and paste its URL into RSVP_SCRIPT_URL in app.js.";
        rsvpError.classList.remove("d-none");
      }
      return;
    }

    const originalLabel = rsvpSubmitBtn?.innerHTML;
    if (rsvpSubmitBtn) {
      rsvpSubmitBtn.disabled = true;
      rsvpSubmitBtn.innerHTML =
        '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
    }

    try {
      const response = await fetch(RSVP_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          fullName,
          contact,
          attendance,
          guestsCount,
          message,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Unable to record your RSVP.");
      }

      if (rsvpSuccessText) {
        rsvpSuccessText.textContent =
          attendance === "Joyfully Accepts"
            ? `Thank you, ${fullName}! Your RSVP for ${guestsCount} guest(s) has been recorded. We can't wait to celebrate with you on February 7, 2027!`
            : `Thank you for letting us know, ${fullName}. We will miss you on our special day!`;
      }

      rsvpForm.classList.add("d-none");
      rsvpSuccess?.classList.remove("d-none");
      rsvpForm.reset();
      syncGuestsVisibility();
    } catch (err) {
      if (rsvpError) {
        rsvpError.textContent = err.message || "Something went wrong. Please try again.";
        rsvpError.classList.remove("d-none");
      }
    } finally {
      if (rsvpSubmitBtn && originalLabel) {
        rsvpSubmitBtn.disabled = false;
        rsvpSubmitBtn.innerHTML = originalLabel;
      }
    }
  });
}

rsvpResetBtn?.addEventListener("click", () => {
  rsvpSuccess?.classList.add("d-none");
  rsvpForm?.classList.remove("d-none");
});

// Subtle Modern Wedding Bokeh & Drifting Sparkles
if (window.tsParticles) {
  window.tsParticles.load("tsparticles", {
    background: {
      color: { value: "transparent" },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "bubble" },
        resize: true,
      },
      modes: {
        bubble: {
          distance: 140,
          duration: 2,
          opacity: 0.85,
          size: 7,
        },
      },
    },
    particles: {
      color: {
        value: ["#FFFFFF", "#FAF7F2", "#F3DFC1", "#E9C8BF", "#D4AF7A"],
      },
      links: {
        enable: false,
      },
      move: {
        direction: "top",
        enable: true,
        outModes: {
          default: "out",
        },
        random: true,
        speed: 0.55,
        straight: false,
      },
      number: {
        density: { enable: true, area: 900 },
        value: 52,
      },
      opacity: {
        value: { min: 0.15, max: 0.7 },
        animation: {
          enable: true,
          speed: 0.9,
          minimumValue: 0.1,
          sync: false,
        },
      },
      shape: { type: "circle" },
      size: {
        value: { min: 1.5, max: 5.5 },
        animation: {
          enable: true,
          speed: 1.4,
          minimumValue: 1,
          sync: false,
        },
      },
    },
    detectRetina: true,
  });
}
