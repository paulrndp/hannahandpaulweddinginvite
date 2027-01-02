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
    btn.classList.toggle("active", btn.dataset.themeChoice === (themeName || "midnight"));
  });
};

const savedTheme = localStorage.getItem("wedding-theme") || "midnight";
applyTheme(savedTheme);

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const choice = btn.dataset.themeChoice;
    applyTheme(choice);
    localStorage.setItem("wedding-theme", choice);
  });
});

// Collapsible Floating Theme Switcher
const floatingThemeWrap = document.getElementById("floatingThemeWrap");
const floatingThemePanel = document.getElementById("floatingThemePanel");
const themeToggleBtn = document.getElementById("themeToggleBtn");

const setThemePanelOpen = (isOpen) => {
  if (!floatingThemePanel || !themeToggleBtn) return;
  floatingThemePanel.classList.toggle("is-open", isOpen);
  floatingThemePanel.setAttribute("aria-hidden", String(!isOpen));
  themeToggleBtn.setAttribute("aria-expanded", String(isOpen));
};

themeToggleBtn?.addEventListener("click", () => {
  const isOpen = floatingThemePanel?.classList.contains("is-open");
  setThemePanelOpen(!isOpen);
});

document.addEventListener("click", (event) => {
  if (
    floatingThemePanel?.classList.contains("is-open") &&
    floatingThemeWrap &&
    !floatingThemeWrap.contains(event.target)
  ) {
    setThemePanelOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && floatingThemePanel?.classList.contains("is-open")) {
    setThemePanelOpen(false);
  }
});

// Floating Navbar Scroll State & Mobile Collapse
const siteNav = document.getElementById("siteNav");
const navMenu = document.getElementById("navMenu");

const handleNavScroll = () => {
  if (siteNav) {
    siteNav.classList.toggle("scrolled", window.scrollY > 40);
  }
  if (backToTopBtn) {
    backToTopBtn.classList.toggle("is-visible", window.scrollY > 320);
  }
};

// Floating Bottom-Right Dock & Navbar RSVP CTA
const backToTopBtn = document.getElementById("backToTopBtn");
const floatingRsvpBtn = document.getElementById("floatingRsvpBtn");
const navRsvpBtn = document.getElementById("navRsvpBtn");
const rsvpSection = document.getElementById("rsvp");

backToTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

if ((floatingRsvpBtn || navRsvpBtn) && rsvpSection && "IntersectionObserver" in window) {
  const rsvpVisibilityObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        floatingRsvpBtn?.classList.toggle("is-hidden", entry.isIntersecting);
        navRsvpBtn?.classList.toggle("is-hidden", entry.isIntersecting);
      });
    },
    { threshold: 0.18 }
  );
  rsvpVisibilityObserver.observe(rsvpSection);
}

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

// Auto-play videos when scrolled into focus, pause when out of view
const focusVideos = document.querySelectorAll(".venue-video-wrap video");
if (focusVideos.length && "IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      });
    },
    { threshold: 0.45 }
  );
  focusVideos.forEach((video) => videoObserver.observe(video));
}

// Couple Gallery Sliders & Lightbox Preview
const galleryGroups = Array.from(document.querySelectorAll("#coupleGallery .gallery-group"));
const galleryTiles = Array.from(document.querySelectorAll("#coupleGallery .gallery-tile"));
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentIndex = 0;
let suppressTileClick = false;

galleryGroups.forEach((group) => {
  const track = group.querySelector(".gallery-slider-track");
  const prevBtn = group.querySelector('[data-dir="prev"]');
  const nextBtn = group.querySelector('[data-dir="next"]');
  const thumbsWrap = group.querySelector(".gallery-slider-thumbs");
  const tiles = Array.from(group.querySelectorAll(".gallery-tile"));
  if (!track || !tiles.length) return;

  const getStepWidth = () => {
    const firstTile = tiles[0];
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 18;
    return firstTile.offsetWidth + gap;
  };

  if (thumbsWrap) {
    tiles.forEach((tile, idx) => {
      const sourceImg = tile.querySelector("img");
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = "gallery-slider-thumb";
      thumbBtn.setAttribute("aria-label", `Go to photo ${idx + 1}`);

      const thumbImg = document.createElement("img");
      thumbImg.src = tile.dataset.src || sourceImg?.src || "";
      thumbImg.alt = sourceImg?.alt || `Preview ${idx + 1}`;
      thumbImg.loading = "lazy";
      thumbImg.decoding = "async";
      thumbBtn.appendChild(thumbImg);

      thumbBtn.addEventListener("click", () => {
        track.scrollTo({ left: idx * getStepWidth(), behavior: "smooth" });
      });
      thumbsWrap.appendChild(thumbBtn);
    });
  }

  const thumbBtns = thumbsWrap ? Array.from(thumbsWrap.querySelectorAll(".gallery-slider-thumb")) : [];

  const syncSliderUI = () => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (prevBtn) prevBtn.disabled = track.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = track.scrollLeft >= maxScroll - 4;

    if (thumbBtns.length) {
      const step = Math.max(1, getStepWidth());
      const activeIdx = Math.min(tiles.length - 1, Math.round(track.scrollLeft / step));
      thumbBtns.forEach((btn, i) => btn.classList.toggle("active", i === activeIdx));

      const activeBtn = thumbBtns[activeIdx];
      if (activeBtn && thumbsWrap) {
        const targetLeft =
          activeBtn.offsetLeft - thumbsWrap.clientWidth / 2 + activeBtn.offsetWidth / 2;
        thumbsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      }
    }
  };

  prevBtn?.addEventListener("click", () => {
    track.scrollBy({ left: -getStepWidth(), behavior: "smooth" });
  });
  nextBtn?.addEventListener("click", () => {
    track.scrollBy({ left: getStepWidth(), behavior: "smooth" });
  });

  track.addEventListener("scroll", syncSliderUI, { passive: true });
  window.addEventListener("resize", syncSliderUI);
  syncSliderUI();

  // Mouse drag-to-scroll on desktop
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let moved = false;

  track.addEventListener("mousedown", (e) => {
    isDown = true;
    moved = false;
    startX = e.pageX - track.offsetLeft;
    startScrollLeft = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("is-dragging");
    if (moved) {
      suppressTileClick = true;
      setTimeout(() => {
        suppressTileClick = false;
      }, 60);
    }
  });

  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const x = e.pageX - track.offsetLeft;
    const delta = x - startX;
    if (Math.abs(delta) > 5) moved = true;
    track.scrollLeft = startScrollLeft - delta;
  });
});

const showLightboxItem = (index) => {
  if (!galleryTiles.length || !lightboxImg || !lightboxCaption) return;
  currentIndex = (index + galleryTiles.length) % galleryTiles.length;
  const tile = galleryTiles[currentIndex];
  lightboxImg.src = tile.dataset.src;
  lightboxImg.alt = tile.querySelector("img")?.alt || "Hannah and Paul photo";
  lightboxCaption.textContent = tile.dataset.caption || "";
};

const openLightbox = (index) => {
  if (!lightbox || !galleryTiles.length) return;
  showLightboxItem(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

galleryTiles.forEach((tile, idx) => {
  tile.addEventListener("click", () => {
    if (suppressTileClick) return;
    openLightbox(idx);
  });
  tile.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(idx);
    }
  });
});

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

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

const getVisitorIpAddress = async () => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch("https://api.ipify.org?format=json", {
      signal: controller.signal,
    });
    if (!res.ok) return "Unavailable";
    const data = await res.json();
    return String(data?.ip || "").trim() || "Unavailable";
  } catch {
    return "Unavailable";
  } finally {
    clearTimeout(timeoutId);
  }
};

if (rsvpForm) {
  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    rsvpError?.classList.add("d-none");

    const formData = new FormData(rsvpForm);
    const fullName = String(formData.get("fullName") || "").trim();
    const contact = String(formData.get("contact") || "").trim();
    const attendance = String(formData.get("attendance") || "Joyfully Accepts").trim();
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
      const ipAddress = await getVisitorIpAddress();
      const response = await fetch(RSVP_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          fullName,
          contact,
          attendance,
          message,
          ipAddress,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Unable to record your RSVP.");
      }

      if (rsvpSuccessText) {
        rsvpSuccessText.textContent =
          attendance === "Joyfully Accepts"
            ? `Thank you, ${fullName}! Your RSVP has been recorded. We can't wait to celebrate with you on February 7, 2027!`
            : `Thank you for letting us know, ${fullName}. We will miss you on our special day!`;
      }

      rsvpForm.classList.add("d-none");
      rsvpSuccess?.classList.remove("d-none");
      rsvpForm.reset();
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
