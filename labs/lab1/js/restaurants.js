(function () {
  const App = window.App;
  const CFG = window.APP_CONFIG;

  const DEFAULT_STATE = {
    name: "",
    city: "",
    cuisine_id: "",
    min_price: "",
    max_price: "",
    sort_by: "",
    page: 1,
  };

  let state = { ...DEFAULT_STATE };
  let isFetching = false;

    function readFromURL() {
    const q = new URLSearchParams(window.location.search);
    state = {
      name: q.get("name") || "",
      city: q.get("city") || "",
      cuisine_id: q.get("cuisine_id") || "",
      min_price: q.get("min_price") || "",
      max_price: q.get("max_price") || "",
      sort_by: q.get("sort_by") || "",
      page: Math.max(1, parseInt(q.get("page"), 10) || 1),
    };
  }

  function syncURL() {
    const q = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => {
      if (v !== "" && v !== undefined && v !== null) q.set(k, String(v));
    });
    const qs = q.toString();
    const url = window.location.pathname + (qs ? "?" + qs : "");
    window.history.replaceState(null, "", url);
  }

    function initFilterForm() {
    const cuisineSel = document.getElementById("filterCuisine");
    const citySel = document.getElementById("filterCity");
    const sortSel = document.getElementById("filterSort");

    cuisineSel.innerHTML =
      '<option value="">Любая кухня</option>' +
      CFG.CUISINES.map((c) => '<option value="' + c.id + '">' + c.name + "</option>").join("");
    citySel.innerHTML =
      '<option value="">Любой город</option>' +
      CFG.CITIES.map((c) => '<option value="' + c.value + '">' + c.label + "</option>").join("");
    sortSel.innerHTML =
      CFG.SORTS.map((s) => '<option value="' + s.value + '">' + s.label + "</option>").join("");

    cuisineSel.value = state.cuisine_id;
    citySel.value = state.city;
    sortSel.value = state.sort_by;
    document.getElementById("filterName").value = state.name;
    document.getElementById("filterMinPrice").value = state.min_price;
    document.getElementById("filterMaxPrice").value = state.max_price;

    ["filterName", "filterMinPrice", "filterMaxPrice"].forEach((id) => {
      document.getElementById(id).addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          applyFilters();
        }
      });
    });

    document.getElementById("btnApply").addEventListener("click", applyFilters);
    document.getElementById("btnReset").addEventListener("click", resetFilters);
  }

  function collectForm() {
    return {
      name: document.getElementById("filterName").value.trim(),
      city: document.getElementById("filterCity").value,
      cuisine_id: document.getElementById("filterCuisine").value,
      min_price: document.getElementById("filterMinPrice").value.trim(),
      max_price: document.getElementById("filterMaxPrice").value.trim(),
      sort_by: document.getElementById("filterSort").value,
    };
  }

  function applyFilters() {
    state = { ...DEFAULT_STATE, ...collectForm(), page: 1 };
    syncURL();
    load();
  }

  function resetFilters() {
    state = { ...DEFAULT_STATE };
    syncURL();
    initFilterForm();
    load();
  }

    function buildQuery() {
    const q = new URLSearchParams();
    if (state.name) q.set("name", state.name);
    if (state.city) q.set("city", state.city);
    if (state.cuisine_id) q.set("cuisine_id", state.cuisine_id);
    if (state.min_price) q.set("min_price", state.min_price);
    if (state.max_price) q.set("max_price", state.max_price);
    if (state.sort_by) q.set("sort_by", state.sort_by);
    q.set("limit", String(CFG.PAGE_SIZE));
    q.set("offset", String((state.page - 1) * CFG.PAGE_SIZE));
    return q.toString();
  }

  async function load() {
    if (isFetching) return;
    isFetching = true;

    const grid = document.getElementById("restaurantGrid");
    const paginationEl = document.getElementById("pagination");
    const countEl = document.getElementById("resultCount");

    grid.setAttribute("aria-busy", "true");
    App.renderLoading(grid, "Ищем лучшие рестораны…");
    paginationEl.innerHTML = "";
    countEl.textContent = "";

    try {
      const data = await App.api.get("/catalog/restaurants?" + buildQuery());
      renderCards(data.items || []);
      renderPagination(data.total || 0);
      countEl.textContent =
        "Найдено: " + (data.total || 0) + " " + plural((data.total || 0), "ресторан", "ресторана", "ресторанов");
    } catch (err) {
      App.renderError(grid, err.message || "Не удалось загрузить список ресторанов");
    } finally {
      grid.setAttribute("aria-busy", "false");
      isFetching = false;
    }
  }

  function plural(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
  }

    function renderCards(items) {
    const grid = document.getElementById("restaurantGrid");

    if (!items.length) {
      grid.innerHTML =
        '<div class="col-12"><div class="empty-state">' +
        '<div class="empty-icon"><svg class="icon" aria-hidden="true"><use href="img/sprite.svg#icon-search"></use></svg></div>' +
        '<h3 class="mt-3 fs-5">Ничего не найдено</h3>' +
        "<p class=\"mb-0\">Попробуйте изменить параметры фильтрации или сбросить их.</p>" +
        "</div></div>";
      return;
    }

    grid.innerHTML = items
      .map(function (r) {
        const statusClass = App.statusBadgeClass(r.status);
        return (
          '<div class="col">' +
          '<article class="card card-restaurant">' +
          '<a href="restaurant.html?id=' + r.id + '" class="card-img-wrap">' +
          '<img src="' + App.restaurantPhoto(r) + '" alt="' + App.escapeHtml(r.name) + '" loading="lazy">' +
          '<span class="status-badge ' + statusClass + '">' + App.statusLabel(r.status) + "</span>" +
          '<span class="rating-badge" aria-label="Рейтинг ' + (Number(r.avg_rating) || 0).toFixed(1) + ' из 5"><svg class="icon me-1" aria-hidden="true"><use href="img/sprite.svg#icon-star-fill"></use></svg>' + (Number(r.avg_rating) || 0).toFixed(1) + "</span>" +
          "</a>" +
          '<div class="card-body d-flex flex-column">' +
          '<div class="d-flex justify-content-between align-items-start gap-2 mb-1">' +
          '<h3 class="card-title mb-0"><a href="restaurant.html?id=' + r.id + '" class="text-decoration-none">' +
          App.escapeHtml(r.name) + "</a></h3>" +
          "</div>" +
          '<div class="mb-2"><span class="cuisine-chip">' + App.cuisineName(r.cuisine_id) + "</span></div>" +
          '<p class="card-text meta-text flex-grow-1">' +
          App.escapeHtml((r.description || "").slice(0, 120)) +
          (r.description && r.description.length > 120 ? "…" : "") +
          "</p>" +
          '<div class="d-flex align-items-center gap-2 mb-2">' +
          '<svg class="icon meta-text" aria-hidden="true"><use href="img/sprite.svg#icon-geo-alt"></use></svg><span class="meta-text">' +
          App.cityLabel(r.city) + ", " + App.escapeHtml(r.address || "") +
          "</span></div>" +
          '<div class="d-flex justify-content-between align-items-center border-top pt-3">' +
          '<div><div class="price-text">' + App.formatPrice(r.avg_price_per_person) + '</div>' +
          '<small class="meta-text">средний чек</small></div>' +
          '<div class="text-end">' +
          '<div class="mb-1">' + App.stars(r.avg_rating) + "</div>" +
          '<small class="meta-text">' + (r.reviews_count || 0) + " отзывов</small>" +
          "</div></div>" +
          "</div></article></div>"
        );
      })
      .join("");
  }

    function renderPagination(total) {
    const el = document.getElementById("pagination");
    const totalPages = Math.max(1, Math.ceil(total / CFG.PAGE_SIZE));
    const current = state.page;

    if (totalPages <= 1) {
      el.innerHTML = "";
      return;
    }

    const pageLink = (page, label, active, disabled, ariaLabel) => {
      return (
        '<li class="page-item' + (active ? " active" : "") + (disabled ? " disabled" : "") + '">' +
        '<a class="page-link" href="#" data-page="' + page + '"' +
        (ariaLabel ? ' aria-label="' + ariaLabel + '"' : "") +
        (active ? ' aria-current="page"' : "") +
        (disabled ? ' aria-disabled="true" tabindex="-1"' : "") +
        '>' + label + "</a></li>"
      );
    };

    let html = "";
    html += pageLink(current - 1, '<svg class="icon" aria-hidden="true"><use href="img/sprite.svg#icon-chevron-left"></use></svg>', false, current === 1, "Предыдущая страница");

    const start = Math.max(1, current - 2);
    const end = Math.min(totalPages, current + 2);
    if (start > 1) html += pageLink(1, "1", false, false, "Страница 1");
    if (start > 2) html += '<li class="page-item disabled"><span class="page-link" aria-hidden="true">…</span></li>';

    for (let p = start; p <= end; p++) {
      html += pageLink(p, String(p), p === current, false, "Страница " + p);
    }

    if (end < totalPages - 1) html += '<li class="page-item disabled"><span class="page-link" aria-hidden="true">…</span></li>';
    if (end < totalPages) html += pageLink(totalPages, String(totalPages), false, false, "Страница " + totalPages);

    html += pageLink(current + 1, '<svg class="icon" aria-hidden="true"><use href="img/sprite.svg#icon-chevron-right"></use></svg>', false, current === totalPages, "Следующая страница");
    el.innerHTML = html;

    el.querySelectorAll("[data-page]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const page = parseInt(link.dataset.page, 10);
        if (page >= 1 && page <= totalPages && page !== current) {
          state.page = page;
          syncURL();
          load();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    readFromURL();
    initFilterForm();
    load();
  });
})();