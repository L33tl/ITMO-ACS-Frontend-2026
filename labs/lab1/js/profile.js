(function () {
  const App = window.App;
  const CFG = window.APP_CONFIG;

  let restaurantMap = {}; // id -> restaurant

  async function loadRestaurantMap() {
    try {
      const data = await App.api.get("/catalog/restaurants?limit=100&offset=0");
      (data.items || []).forEach((r) => {
        restaurantMap[r.id] = r;
      });
    } catch (err) {
      console.warn("Не удалось загрузить справочник ресторанов", err);
    }
  }

  function renderUserInfo() {
    const user = App.session.user();
    if (!user) return;

    document.getElementById("profileAvatar").textContent = App.initials(user.full_name);
    document.getElementById("profileName").textContent = user.full_name;
    document.getElementById("profileEmail").textContent = user.email;
    document.getElementById("profilePhone").textContent = user.phone || "—";
    const roleText = user.role === "admin" ? "Администратор" : "Гость";
    document.getElementById("profileRole").textContent = roleText;

    const regDate = document.getElementById("profileRegDate");
    if (regDate) regDate.textContent = App.formatDateTime(user.created_at);

    ["accName", "accEmail", "accPhone", "accRole"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (id === "accName") el.value = user.full_name || "";
      if (id === "accEmail") el.value = user.email || "";
      if (id === "accPhone") el.value = user.phone || "";
      if (id === "accRole") el.value = roleText;
    });

    document.title = user.full_name + " — Личный кабинет";
  }

  async function loadBookings() {
    const wrap = document.getElementById("bookingsList");
    const summary = document.getElementById("bookingsSummary");

    wrap.setAttribute("aria-busy", "true");
    App.renderLoading(wrap, "Загружаем историю бронирований…");
    if (summary) summary.textContent = "";

    try {
      const bookings = await App.api.get("/bookings");
      await loadRestaurantMap();
      renderBookings(bookings);
      wrap.setAttribute("aria-busy", "false");
      if (summary) {
        summary.textContent = "Всего бронирований: " + bookings.length;
      }
    } catch (err) {
      if (err.status === 401) {
        App.session.clear();
        window.location.href = "login.html?next=profile.html";
        return;
      }
      wrap.setAttribute("aria-busy", "false");
      App.renderError(wrap, err.message || "Не удалось загрузить бронирования");
    }
  }

  function renderBookings(bookings) {
    const wrap = document.getElementById("bookingsList");

    if (!bookings.length) {
      wrap.innerHTML =
        '<div class="empty-state">' +
        '<div class="empty-icon"><svg class="icon" aria-hidden="true"><use href="img/sprite.svg#icon-calendar-x"></use></svg></div>' +
        '<h3 class="mt-3 fs-5">Бронирований пока нет</h3>' +
        '<p class="mb-0">Найдите ресторан по вкусу и забронируйте столик.</p>' +
        '<a href="restaurants.html" class="btn btn-gold mt-3">Найти ресторан</a>' +
        "</div>";
      return;
    }

    wrap.innerHTML =
      '<div class="row g-3">' +
      bookings
        .map((b) => {
          const r = restaurantMap[b.restaurant_id];
          const photo = r ? App.restaurantPhoto(r) : "";
          const name = r ? r.name : "Ресторан #" + b.restaurant_id;
          const link = r ? "restaurant.html?id=" + r.id : "restaurants.html";
          const status = (b.status || "pending").toLowerCase();

          return (
            '<div class="col-12">' +
            '<div class="booking-row p-3 d-flex flex-wrap align-items-center gap-3">' +
            '<a href="' + link + '" class="rounded-4 overflow-hidden flex-shrink-0" aria-label="' + App.escapeHtml(name) + '" ' +
            (photo ? 'style="width:96px;height:72px;"' : 'style="width:96px;height:72px;background:linear-gradient(135deg,#3a4356,#242c3b);"') + ">" +
            (photo ? '<img src="' + photo + '" alt="" style="width:100%;height:100%;object-fit:cover;">' : "") +
            "</a>" +
            '<div class="flex-grow-1 min-w-0">' +
            '<div class="d-flex flex-wrap align-items-center gap-2">' +
            '<strong><a href="' + link + '" class="text-decoration-none">' + App.escapeHtml(name) + "</a></strong>" +
            '<span class="badge-status ' + status + '">' + App.statusLabel(status) + "</span>" +
            "</div>" +
            '<div class="meta-text small mt-1">' +
            '<svg class="icon me-1" aria-hidden="true"><use href="img/sprite.svg#icon-calendar-event"></use></svg>' + App.formatDate(b.booking_date) +
            ' <svg class="icon ms-2 me-1" aria-hidden="true"><use href="img/sprite.svg#icon-clock"></use></svg>' + App.formatTime(b.start_time) + " – " + App.formatTime(b.end_time) +
            ' <svg class="icon ms-2 me-1" aria-hidden="true"><use href="img/sprite.svg#icon-people"></use></svg>' + (b.guests_count || "—") + " гост." +
            "</div></div>" +
            '<div class="text-end">' +
            '<div class="meta-text small">№ ' + b.id + "</div>" +
            '<div class="meta-text small">' + App.formatDateTime(b.created_at) + "</div>" +
            "</div>" +
            "</div></div>"
          );
        })
        .join("") +
      "</div>";
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!App.session.isAuthed()) {
      window.location.href = "login.html?next=profile.html";
      return;
    }
    renderUserInfo();
    loadBookings();
  });
})();