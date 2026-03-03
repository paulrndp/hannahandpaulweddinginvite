const countdownDays = document.getElementById("countdownDays");
const countdownHours = document.getElementById("countdownHours");
const countdownMinutes = document.getElementById("countdownMinutes");
const countdownSeconds = document.getElementById("countdownSeconds");
const weddingDate = new Date(2026, 5, 7, 16, 0, 0);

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

tsParticles.load("tsparticles", {
  background: {
    color: {
      value: "transparent",
    },
  },
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "repulse",
      },
      resize: true,
    },
    modes: {
      repulse: {
        distance: 90,
      },
    },
  },
  particles: {
    color: {
      value: ["#FDF5E6", "#EADDCA", "#AAB7A0", "#FFFFFF"],
    },
    links: {
      color: "#EADDCA",
      distance: 150,
      enable: true,
      opacity: 0.15,
      width: 1,
    },
    move: {
      direction: "none",
      enable: true,
      outModes: "out",
      speed: 0.6,
    },
    number: {
      density: {
        enable: true,
        area: 900,
      },
      value: 60,
    },
    opacity: {
      value: { min: 0.3, max: 0.8 },
      animation: {
        enable: true,
        speed: 1,
        sync: false
      }
    },
    shape: {
      type: "circle",
    },
    size: {
      value: { min: 1, max: 4 },
      animation: {
        enable: true,
        speed: 2,
        sync: false
      }
    },
  },
  detectRetina: true,
});
