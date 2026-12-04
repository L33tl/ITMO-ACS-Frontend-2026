
(function () {
  const App = window.App;
  const CFG = window.APP_CONFIG;

  let restaurant = null;
  let selectedTable = null;
  let selectedRating = 0;

  const demoMenu = () => (restaurant ? CFG.DEMO.menus[restaurant.id] || [] : []);

    async function loadRestaurant(id) {
    const main = document.getElementById("main-content");
    try {
      restaurant = await App.api.get("/catalog/restaurants/" + id);
      document.title = restaurant.name + " — Столик";
      renderHeader();
      renderInfoTiles();
      loadMenu();
      renderPhotos();
      initBookingModal();
      loadReviews();
    } catch (err) {
      App.renderError(main, err.message || "Ресторан не найден");
    }
  }

    function renderHeader() {
    const r = restaurant;
    const statusClass = App.statusBadgeClass(r.status);
    document.getElementById("restoBanner").innerHTML =
      '<img src="' + App.restaurantPhoto(r) + '" alt="' + App.escapeHtml(r.name) + '">' +
      '<div class="banner-overlay">' +
      "<div class=\"w-100\">" +
      '<div class="badge-list mb-2">' +
      '<span class="status-badge ' + statusClass + ' position-static">' + App.statusLabel(r.status) + "</span>" +
      '<span class="cuisine-chip">' + App.cuisineName(r.cuisine_id) + "</span>" +
      "</div>" +
      '<h1 class="mb-1">' + App.escapeHtml(r.name) + "</h1>" +
      '<div class="d-flex flex-wrap align-items-center gap-3">' +
      "<div>" + App.stars(r.avg_rating) +
      ' <span class="text-white-50">' + (Number(r.avg_rating) || 0).toFixed(1) +
      " · " + (r.reviews_count || 0) + " отзывов</span></div>" +
      '<span class="text-white-50"><svg class="icon me-1" aria-hidden="true"><use href="img/sprite.svg#icon-geo-alt"></use></svg>' +
      App.cityLabel(r.city) + ", " + App.escapeHtml(r.address || "") + "</span>" +
      "</div></div></div>";

    const btn = document.getElementById("btnBookTable");
    if (r.status !== "open") {
      btn.disabled = true;
      btn.innerHTML = '<svg class="icon me-2" aria-hidden="true"><use href="img/sprite.svg#icon-x-circle"></use></svg>Бронирование недоступно';
    }
  }

    function renderInfoTiles() {
    const r = restaurant;
    document.getElementById("tileCuisine").textContent = App.cuisineName(r.cuisine_id);
    document.getElementById("tilePrice").textContent = App.formatPrice(r.avg_price_per_person);
    document.getElementById("tileAddress").textContent = r.address || "—";
    document.getElementById("tileRating").innerHTML =
      App.stars(r.avg_rating) + ' <span class="ms-1">' + (Number(r.avg_rating) || 0).toFixed(1) + "</span>";
    document.getElementById("tileDescription").textContent = r.description || "Описание уточняется";
  }

    async function loadMenu() {
    const wrap = document.getElementById("menuList");
    App.renderLoading(wrap, "Загружаем меню…");

    let items = null;
    try {
      items = await App.api.get("/catalog/restaurants/" + restaurant.id + "/menu");
    } catch (err) {
      items = demoMenu();
    }
    if (!Array.isArray(items) || !items.length) items = demoMenu();

    renderMenuItems(items);
  }

    function renderMenuItems(items) {
    const wrap = document.getElementById("menuList");

    if (!items.length) {
      wrap.innerHTML =
        '<div class="empty-state"><p class="mb-0">Меню скоро появится.</p></div>';
      return;
    }

    const groups = {};
    items.forEach((m) => {
      const cat = m.category || "Основное меню";
      (groups[cat] = groups[cat] || []).push(m);
    });

    const cats = Object.keys(groups);
    const mid = Math.ceil(cats.length / 2);

    wrap.innerHTML =
      '<div class="row g-4">' +
      '<div class="col-lg-6">' + renderCategoryCol(groups, cats.slice(0, mid)) + "</div>" +
      '<div class="col-lg-6">' + renderCategoryCol(groups, cats.slice(mid)) + "</div>" +
      "</div>";
  }

  function renderCategoryCol(groups, cats) {
    return cats
      .map((cat) => {
        const rows = groups[cat]
          .map(
            (m) =>
              '<div class="menu-item">' +
              '<div><div class="menu-name">' + App.escapeHtml(m.name) + "</div>" +
              '<div class="menu-category">' + App.escapeHtml(m.category || "") + "</div></div>" +
              '<div class="menu-price">' + App.formatPrice(m.price) + "</div>" +
              "</div>"
          )
          .join("");
        return (
          '<h3 class="font-display fs-5 mb-0 mt-1">' + App.escapeHtml(cat) + "</h3>" +
          "<div>" + rows + "</div>"
        );
      })
      .join("");
  }

    function renderPhotos() {
    const r = restaurant;
    const gallery = document.getElementById("photoGallery");
    const variants = [r, { ...r, id: r.id * 10 + 1 }, { ...r, id: r.id * 10 + 2 }, { ...r, id: r.id * 10 + 3 }];
    gallery.innerHTML = variants
      .map(
        (v, i) =>
          '<div class="col-6 col-md-3">' +
          '<div class="card border-0 overflow-hidden shadow-sm rounded-4 h-100">' +
          '<img src="' + App.restaurantPhoto(v) + '" alt="Фото ресторана ' + App.escapeHtml(r.name) + ' ' + (i + 1) +
          '" class="w-100" style="aspect-ratio:1/1;object-fit:cover;" loading="lazy">' +
          "</div></div>"
      )
      .join("");
  }

    async function loadReviews() {
    const wrap = document.getElementById("reviewsList");
    App.renderLoading(wrap, "Загружаем отзывы…");
    try {
      const reviews = await App.api.get("/restaurants/" + restaurant.id + "/reviews");
      renderReviews(Array.isArray(reviews) ? reviews : []);
    } catch (err) {
      App.renderError(wrap, err.message || "Не удалось загрузить отзывы");
    }
  }

  function reviewAuthor(rev) {
    return rev.user_full_name || (rev.user_id ? "Гость #" + rev.user_id : "Гость");
  }

  function renderReviews(reviews) {
    const wrap = document.getElementById("reviewsList");

    if (!reviews.length) {
      wrap.innerHTML =
        '<div class="empty-state"><div class="empty-icon"><svg class="icon" aria-hidden="true"><use href="img/sprite.svg#icon-chat-square-text"></use></svg></div>' +
        '<h3 class="mt-3 fs-5">Отзывов пока нет</h3><p class="mb-0">Станьте первым гостем, который оставит отзыв!</p></div>';
      return;
    }

    wrap.innerHTML =
      '<div class="row g-3">' +
      reviews
        .map(
          (rev) =>
            '<div class="col-12">' +
            '<div class="review-card d-flex gap-3">' +
            '<div class="review-avatar flex-shrink-0" aria-hidden="true">' +
            App.escapeHtml(App.initials(reviewAuthor(rev))) +
            "</div>" +
            '<div class="min-w-0">' +
            '<div class="d-flex flex-wrap align-items-center gap-2">' +
            '<strong>' + App.escapeHtml(reviewAuthor(rev)) + "</strong>" +
            App.stars(rev.rating) +
            '<span class="meta-text small">' + App.formatDateTime(rev.created_at) + "</span>" +
            "</div>" +
            (rev.comment ? "<p class=\"mb-0 mt-2\">" + App.escapeHtml(rev.comment) + "</p>" : "") +
            "</div></div></div>"
        )
        .join("") +
      "</div>";
  }

  function initReviewForm() {
    const form = document.getElementById("reviewForm");
    const notAuthed = document.getElementById("reviewNotAuthed");
    if (!form || !notAuthed) return;

    if (!App.session.isAuthed()) {
      notAuthed.classList.remove("d-none");
      form.classList.add("d-none");
      const link = notAuthed.querySelector("a");
      if (link) link.href = "login.html?next=" + encodeURIComponent(window.location.pathname + window.location.search);
      return;
    }
    notAuthed.classList.add("d-none");
    form.classList.remove("d-none");

    const stars = form.querySelectorAll("[data-star]");
    stars.forEach((star) => {
      star.addEventListener("mouseenter", () => highlightStars(parseInt(star.dataset.star, 10)));
      star.addEventListener("click", () => {
        selectedRating = parseInt(star.dataset.star, 10);
        highlightStars(selectedRating);
      });
    });
    form.addEventListener("mouseleave", () => highlightStars(selectedRating));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = document.getElementById("reviewSubmit");
      const comment = document.getElementById("reviewComment").value.trim();

      if (!selectedRating) {
        App.showToast("Выберите оценку от 1 до 5 звёзд", "warning");
        return;
      }

      btn.disabled = true;
      const rating = selectedRating;
      try {
        await App.api.post("/reviews", {
          restaurant_id: restaurant.id,
          booking_id: 0,
          rating: rating,
          comment: comment || null,
        });
        selectedRating = 0;
        highlightStars(0);
        document.getElementById("reviewComment").value = "";

        if (restaurant) {
          const prevCount = restaurant.reviews_count || 0;
          const prevAvg = Number(restaurant.avg_rating) || 0;
          restaurant.reviews_count = prevCount + 1;
          restaurant.avg_rating = (prevAvg * prevCount + rating) / (prevCount + 1);
          renderHeader();
          renderInfoTiles();
        }

        App.showToast("Спасибо! Ваш отзыв опубликован", "success");
        loadReviews();
      } catch (err) {
        App.showToast(err.message || "Не удалось отправить отзыв", "danger");
      } finally {
        btn.disabled = false;
      }
    });
  }

  function highlightStars(n) {
    document.querySelectorAll("[data-star]").forEach((star) => {
      const value = parseInt(star.dataset.star, 10);
      star.classList.toggle("text-warning", value <= n);
      star.classList.toggle("text-secondary", value > n);
      star.setAttribute("aria-pressed", value <= n ? "true" : "false");
    });
  }

    let bookingModalInstance = null;

  function initBookingModal() {
    const btn = document.getElementById("btnBookTable");
    const dateInput = document.getElementById("bookDate");
    const guestsInput = document.getElementById("bookGuests");
    const slotInput = document.getElementById("bookSlot");
    const tableList = document.getElementById("tableList");
    const btnShow = document.getElementById("btnShowTables");
    const btnConfirm = document.getElementById("btnConfirmBooking");
    const bookingError = document.getElementById("bookingError");

    if (!btn) return;

    const nameEl = document.getElementById("bookingRestoName");
    if (nameEl) nameEl.textContent = restaurant.name;

    slotInput.innerHTML = CFG.TIME_SLOTS.map(
      (s) =>
        '<option value="' + App.escapeHtml(s.label) + '">' + App.escapeHtml(s.label) + "</option>"
    ).join("");

    if (restaurant.status !== "open") return;

    const modalEl = document.getElementById("bookingModal");
    if (modalEl) bookingModalInstance = new bootstrap.Modal(modalEl);

    btn.addEventListener("click", () => {
      if (!App.session.isAuthed()) {
        window.location.href =
          "login.html?next=" + encodeURIComponent(window.location.pathname + window.location.search);
        return;
      }

      dateInput.value = App.todayISO();
      guestsInput.value = "2";
      slotInput.value = CFG.TIME_SLOTS[2].label;
      tableList.innerHTML =
        '<div class="meta-text">Выберите дату и количество гостей, затем нажмите «Показать столики».</div>';
      selectedTable = null;
      bookingError.classList.add("d-none");
      btnConfirm.disabled = true;
      if (bookingModalInstance) bookingModalInstance.show();
    });

    btnShow.addEventListener("click", loadTables);

    dateInput.addEventListener("change", () => {
      selectedTable = null;
      btnConfirm.disabled = true;
    });
    guestsInput.addEventListener("change", () => {
      selectedTable = null;
      btnConfirm.disabled = true;
    });

    btnConfirm.addEventListener("click", confirmBooking);
  }

  async function loadTables() {
    const dateInput = document.getElementById("bookDate");
    const guestsInput = document.getElementById("bookGuests");
    const tableList = document.getElementById("tableList");
    const bookingError = document.getElementById("bookingError");
    const slot = CFG.TIME_SLOTS.find((s) => s.label === document.getElementById("bookSlot").value);

    const date = dateInput.value;
    const startTime = slot ? slot.start : "06:00"
    const endTime = slot ? slot.end : "23:59"
    const guests = parseInt(guestsInput.value, 10);

    if (!date) {
      App.showToast("Выберите дату бронирования", "warning");
      return;
    }
    if (!guests || guests < 1) {
      App.showToast("Укажите количество гостей", "warning");
      return;
    }

    tableList.innerHTML =
      '<div class="py-3 text-center"><div class="spinner-border spinner-border-sm text-warning" role="status"><span class="visually-hidden">Загрузка…</span></div></div>';
    bookingError.classList.add("d-none");
    selectedTable = null;
    document.getElementById("btnConfirmBooking").disabled = true;

    try {
      const tables = await App.api.get(
        "/catalog/restaurants/" + restaurant.id + "/tables?capacity=" + guests + "&date=" + date + "&startTime=" + startTime + "&endTime=" + endTime
      );

      if (!tables.length) {
        tableList.innerHTML =
          '<div class="alert alert-warning py-2 mb-0 small">' +
          "На выбранную дату свободных столиков на " + guests + " гостей нет.</div>";
        return;
      }

      tableList.innerHTML =
        '<div class="row g-2">' +
        tables
          .map(
            (t) =>
              '<div class="col-6">' +
              '<div class="table-option" role="button" tabindex="0" aria-pressed="false" data-table-id="' + t.id + '" data-capacity="' + t.capacity + '" ' +
              'data-label="' + App.escapeHtml(t.label || "Столик") + '" aria-label="' + App.escapeHtml(t.label || "Столик") + ', мест: ' + t.capacity + '">' +
              '<div class="d-flex align-items-center gap-2">' +
              '<span class="table-capacity"><svg class="icon" aria-hidden="true"><use href="img/sprite.svg#icon-people-fill"></use></svg> ' + t.capacity + "</span>" +
              "</div>" +
              '<div class="small mt-1">' + App.escapeHtml(t.label || "Столик") + "</div>" +
              "</div></div>"
          )
          .join("") +
        "</div>";

      tableList.querySelectorAll(".table-option").forEach((el) => {
        const select = () => {
          tableList.querySelectorAll(".table-option").forEach((x) => {
            x.classList.remove("selected");
            x.setAttribute("aria-pressed", "false");
          });
          el.classList.add("selected");
          el.setAttribute("aria-pressed", "true");
          selectedTable = {
            id: parseInt(el.dataset.tableId, 10),
            capacity: parseInt(el.dataset.capacity, 10),
            label: el.dataset.label,
          };
          document.getElementById("btnConfirmBooking").disabled = false;
        };
        el.addEventListener("click", select);
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            select();
          }
        });
      });
    } catch (err) {
      bookingError.textContent = err.message || "Не удалось получить список столиков";
      bookingError.classList.remove("d-none");
    }
  }

  async function confirmBooking() {
    if (!selectedTable) return;

    const bookingError = document.getElementById("bookingError");
    const btnConfirm = document.getElementById("btnConfirmBooking");
    const slot = CFG.TIME_SLOTS.find((s) => s.label === document.getElementById("bookSlot").value);

    const payload = {
      restaurant_id: restaurant.id,
      table_id: selectedTable.id,
      booking_date: document.getElementById("bookDate").value,
      start_time: slot ? slot.start : "18:00",
      end_time: slot ? slot.end : "20:00",
      guests_count: parseInt(document.getElementById("bookGuests").value, 10),
      status: "confirmed",
    };

    btnConfirm.disabled = true;
    try {
      const booking = await App.api.post("/bookings", payload);
      bookingError.classList.add("d-none");

      if (bookingModalInstance) bookingModalInstance.hide();

      document.getElementById("successResto").textContent = restaurant.name;
      document.getElementById("successDate").textContent = App.formatDate(payload.booking_date);
      document.getElementById("successTime").textContent = payload.start_time + " – " + payload.end_time;
      document.getElementById("successGuests").textContent = payload.guests_count + " гост.";
      document.getElementById("successTable").textContent = selectedTable.label + " (" + selectedTable.capacity + " мест)";
      document.getElementById("successStatus").textContent = booking.status || "confirmed";

      new bootstrap.Modal(document.getElementById("successModal")).show();

      setTimeout(loadTables, 300);
    } catch (err) {
      bookingError.textContent = err.message || "Не удалось забронировать столик";
      bookingError.classList.remove("d-none");
      btnConfirm.disabled = false;
    }
  }

    document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"), 10);

    const main = document.getElementById("main-content");
    if (!id || Number.isNaN(id)) {
      App.renderError(main, "Ресторан не указан. Вернитесь к поиску.");
      return;
    }

    const dateInput = document.getElementById("bookDate");
    if (dateInput) dateInput.min = App.todayISO();

    loadRestaurant(id);
    initReviewForm();
  });
})();