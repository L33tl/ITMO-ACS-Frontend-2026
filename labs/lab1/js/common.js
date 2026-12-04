(function () {
  const App = (window.App = window.App || {});
  const CFG = window.APP_CONFIG;

  const THEME_KEY = "stolik_theme";

  function storedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }

  applyTheme(storedTheme() || systemTheme());

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
      if (!storedTheme()) applyTheme(e.matches ? "dark" : "light");
    });
  }

    App.initNavbar = function () {
    const user = App.session.user();
    const authed = App.session.isAuthed();

    document.querySelectorAll("[data-nav-auth]").forEach((el) => {
      el.classList.toggle("d-none", !authed);
    });
    document.querySelectorAll("[data-nav-guest]").forEach((el) => {
      el.classList.toggle("d-none", authed);
    });

    const nameEl = document.getElementById("navUserName");
    const avatarEl = document.getElementById("navUserAvatar");
    if (authed && user) {
      if (nameEl) nameEl.textContent = user.full_name;
      if (avatarEl) avatarEl.textContent = App.initials(user.full_name);
    }

    document.querySelectorAll("[data-action=logout]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        App.session.clear();
        window.location.href = btn.dataset.redirect || "index.html";
      });
    });
  };

  App.initThemeToggle = function () {
    const nav = document.querySelector(".navbar-tb .navbar-collapse");
    if (!nav || nav.querySelector("[data-theme-toggle]")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle ms-2";
    btn.setAttribute("data-theme-toggle", "");
    btn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="img/sprite.svg#icon-moon-stars"></use></svg>';

    function render() {
      const dark = document.documentElement.getAttribute("data-bs-theme") === "dark";
      const icon = btn.querySelector("use");
      if (icon) icon.setAttribute("href", "img/sprite.svg#" + (dark ? "icon-sun" : "icon-moon-stars"));
      const label = dark ? "Включить светлую тему" : "Включить тёмную тему";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
    }

    btn.addEventListener("click", function () {
      const next =
        document.documentElement.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        /* localStorage может быть недоступен */
      }
      render();
    });

    nav.appendChild(btn);
    render();
  };

    App.escapeHtml = function (str) {
    if (str === null || str === undefined) return "";
    const c = String.fromCharCode;
    return String(str)
      .replace(/&/g, c(38) + "amp;")
      .replace(/</g, c(60) + "lt;")
      .replace(/>/g, c(62) + "gt;")
      .replace(/"/g, c(34) + "quot;")
      .replace(/'/g, c(39) + "#0" + "39;");
  };

  App.formatPrice = function (value) {
    const n = Number(value);
    if (Number.isNaN(n) || n <= 0) return "—";
    return n.toLocaleString("ru-RU") + " ₽";
  };

  App.formatDate = function (isoDate) {
    if (!isoDate) return "—";
    const [y, m, d] = String(isoDate).slice(0, 10).split("-");
    if (!y || !m || !d) return isoDate;
    return d + "." + m + "." + y;
  };

  App.formatTime = function (value) {
    if (!value) return "—";
    const s = String(value);
    if (s.indexOf("T") !== -1) {
      const t = s.slice(11, 16);
      return /^\d{2}:\d{2}$/.test(t) ? t : s;
    }
    if (/^\d{2}:\d{2}/.test(s)) return s.slice(0, 5);
    return s;
  };

  App.formatDateTime = function (value) {
    if (!value) return "—";
    const dt = new Date(value);
    if (Number.isNaN(dt.getTime())) return String(value);
    return (
      dt.toLocaleDateString("ru-RU") +
      " " +
      dt.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })
    );
  };

  App.initials = function (fullName) {
    const parts = String(fullName || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return "?";
    return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
  };

    App.cuisineName = function (id) {
    const c = CFG.CUISINES.find((x) => x.id === Number(id));
    return c ? c.name : "—";
  };

  App.cityLabel = function (city) {
    const c = CFG.CITIES.find((x) => x.value === city);
    return c ? c.label : city;
  };

  App.statusLabel = function (status) {
    return CFG.STATUS_LABELS[status] || status || "—";
  };

    App.stars = function (rating) {
    const r = Math.max(0, Math.min(5, Number(rating) || 0));
    const percent = (r / 5) * 100;
    return (
      '<span class="stars" role="img" aria-label="Рейтинг ' + r.toFixed(1) + ' из 5">' +
      '<span>★★★★★</span>' +
      '<span class="stars-fill" style="width:' + percent + '%">★★★★★</span>' +
      "</span>"
    );
  };

    const PHOTO_PALETTES = [
    ["#3a4356", "#1f2633", "#e8c268"],
    ["#4a3f35", "#241f19", "#d9b37c"],
    ["#35464a", "#182426", "#8fc3b4"],
    ["#4a3550", "#221426", "#d8a7e0"],
    ["#46543a", "#202b16", "#c3d8a7"],
    ["#544037", "#291c16", "#e0b3a0"],
    ["#3f4460", "#1b1e30", "#a8b8ff"],
    ["#4d3d28", "#241a0e", "#e8c268"],
  ];

  App.restaurantPhoto = function (r) {
    const palette = PHOTO_PALETTES[(Number(r.id) || 0) % PHOTO_PALETTES.length];
    const letter = App.escapeHtml(String(r.name || "?").charAt(0).toUpperCase());
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">' +
      "<defs>" +
      '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + palette[0] + '"/>' +
      '<stop offset="100%" stop-color="' + palette[1] + '"/>' +
      "</linearGradient>" +
      "</defs>" +
      '<rect width="800" height="500" fill="url(#g)"/>' +
      '<circle cx="660" cy="90" r="160" fill="' + palette[2] + '" opacity="0.14"/>' +
      '<circle cx="120" cy="430" r="200" fill="' + palette[2] + '" opacity="0.10"/>' +
      '<text x="400" y="285" font-family="Georgia, serif" font-size="190" font-weight="bold" text-anchor="middle" fill="' + palette[2] + '" opacity="0.85">' +
      letter +
      "</text>" +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };

  App.photoStyle = function (r) {
    return 'background-image:url("' + App.restaurantPhoto(r) + '");background-size:cover;background-position:center;';
  };

    App.statusBadgeClass = function (status) {
    return {
      open: "open",
      closed: "closed",
      maintenance: "maintenance",
    }[status] || "";
  };

    App.renderLoading = function (container, message) {
    container.innerHTML =
      '<div class="spinner-wrap"><div class="text-center">' +
      '<div class="spinner-border text-warning" role="status"><span class="visually-hidden">Загрузка…</span></div>' +
      '<div class="mt-3 meta-text">' + App.escapeHtml(message || "Загрузка…") + "</div>" +
      "</div></div>";
  };

  App.renderError = function (container, message) {
    container.innerHTML =
      '<div class="empty-state" role="alert">' +
      '<div class="empty-icon"><svg class="icon" aria-hidden="true"><use href="img/sprite.svg#icon-cloud-slash"></use></svg></div>' +
      '<h3 class="mt-3 fs-5">Что-то пошло не так</h3>' +
      '<p class="mb-0">' + App.escapeHtml(message || "Не удалось загрузить данные") + "</p>" +
      "</div>";
  };

  App.showToast = function (message, type) {
    const kinds = {
      success: "bg-success",
      danger: "bg-danger",
      warning: "bg-warning text-dark",
      info: "bg-info text-dark",
    };
    const toast = document.createElement("div");
    toast.className = "toast align-items-center text-white border-0 " + (kinds[type] || "bg-dark");
    toast.setAttribute("role", "alert");
    toast.innerHTML =
      '<div class="d-flex">' +
      '<div class="toast-body">' + App.escapeHtml(message) + "</div>" +
      '<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Закрыть"></button>' +
      "</div>";
    const wrap = document.getElementById("toastWrap");
    if (!wrap) return;
    wrap.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast, { delay: 3500 });
    bsToast.show();
    toast.addEventListener("hidden.bs.toast", () => toast.remove());
  };

  App.todayISO = function () {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  };

    document.addEventListener("DOMContentLoaded", () => {
    App.initNavbar();
    App.initThemeToggle();

    if (!document.getElementById("toastWrap")) {
      const wrap = document.createElement("div");
      wrap.id = "toastWrap";
      wrap.className = "toast-container position-fixed bottom-0 end-0 p-3";
      wrap.style.zIndex = "1090";
      wrap.setAttribute("aria-live", "polite");
      wrap.setAttribute("aria-atomic", "true");
      document.body.appendChild(wrap);
    }
  });
})();