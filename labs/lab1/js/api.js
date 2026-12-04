(function () {
  const App = (window.App = window.App || {});
  const CFG = window.APP_CONFIG;

  const SESSION_KEY = "stolik_session";

  App.session = {
    get() {
      try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
      } catch {
        return null;
      }
    },
    set(session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    },
    clear() {
      localStorage.removeItem(SESSION_KEY);
    },
    token() {
      const s = this.get();
      return s ? s.access_token : null;
    },
    user() {
      const s = this.get();
      return s ? s.user : null;
    },
    isAuthed() {
      return !!this.token();
    },
  };

  App.isDemo = false;

  App.enableDemoMode = function () {
    if (App.isDemo) return;
    App.isDemo = true;

    const existing = document.getElementById("demoModeBanner");
    if (existing || typeof document === "undefined") return;

    const banner = document.createElement("div");
    banner.id = "demoModeBanner";
    banner.className = "demo-banner";
    banner.setAttribute("role", "status");
    banner.innerHTML =
      '<svg class="icon" aria-hidden="true"><use href="img/sprite.svg#icon-info-circle-fill"></use></svg>' +
      "<span>Демо-режим: API-сервер недоступен, используются локальные данные.</span>" +
      '<button type="button" class="btn-close-demo" aria-label="Закрыть">&times;</button>';
    banner.querySelector(".btn-close-demo").addEventListener("click", () => banner.remove());
    document.body.appendChild(banner);
  };

  const REQUEST_TIMEOUT = 6000;

  function isUnavailable(e) {
    return (
      e.name === "TypeError" ||
      e.name === "AbortError" ||
      (typeof e.status === "number" && e.status >= 500)
    );
  }

  App.api = {
    async request(path, options = {}) {
      const headers = Object.assign(
        { "Content-Type": "application/json" },
        options.headers || {}
      );
      if (App.session.token()) headers["Authorization"] = "Bearer " + App.session.token();
      const demoOptions = Object.assign({}, options, { headers });

      if (App.isDemo) return App.demo.request(path, demoOptions);

      const url = CFG.API_BASE_URL + CFG.API_PREFIX + path;

      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

        let res;
        try {
          res = await fetch(url, {
            method: options.method || "GET",
            headers,
            body: options.body,
            signal: controller.signal,
          });
        } finally {
          clearTimeout(timer);
        }

        if (!res.ok) {
          const text = await res.text().catch(() => "");
          const err = new Error(text || "HTTP " + res.status);
          err.status = res.status;
          throw err;
        }

        const raw = await res.text();
        const body = raw.trim();
        if (
          (body.startsWith("{") && body.endsWith("}")) ||
          (body.startsWith("[") && body.endsWith("]"))
        ) {
          try {
            return JSON.parse(body);
          } catch {
            return raw;
          }
        }
        return raw;
      } catch (e) {
        if (CFG.USE_DEMO_FALLBACK && !App.isDemo && isUnavailable(e)) {
          App.enableDemoMode();
          return App.demo.request(path, demoOptions);
        }
        throw e;
      }
    },

    get(path) {
      return this.request(path, { method: "GET" });
    },

    post(path, body) {
      return this.request(path, {
        method: "POST",
        body: JSON.stringify(body || {}),
      });
    },
  };

  function lsGet(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  }
  function lsSet(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  function lsUsers() {
    return lsGet("stolik_demo_users") || [];
  }
  function lsBookings() {
    return lsGet("stolik_demo_bookings") || [];
  }
  function lsReviews() {
    return lsGet("stolik_demo_reviews") || [];
  }

  class DemoError extends Error {
    constructor(status, message) {
      super(message);
      this.status = status;
    }
  }

  function userIdFromToken(token) {
    if (!token || !token.startsWith("demo-")) return null;
    const id = parseInt(token.split("-")[1], 10);
    return Number.isNaN(id) ? null : id;
  }

  App.demo = {
    restaurants() {
      return CFG.DEMO.restaurants.map((r) => ({ ...r }));
    },

    request(path, options = {}) {
      const method = (options.method || "GET").toUpperCase();
      const body = options.body ? JSON.parse(options.body) : null;
      let token = (options.headers && options.headers["Authorization"]) || "";
      if (token.indexOf("Bearer ") === 0) token = token.slice(7);

      const qIndex = path.indexOf("?");
      const query = qIndex >= 0 ? path.slice(qIndex + 1) : "";
      const pathname = qIndex >= 0 ? path.slice(0, qIndex) : path;
      const normalized = pathname.replace(/\/+$/, "") || "/";

      if (method === "POST" && normalized === "/auth/register") {
        return this.register(body);
      }
      if (method === "POST" && normalized === "/auth/login") {
        return this.login(body);
      }

      let m = normalized.match(/^\/catalog\/restaurants\/(\d+)\/tables$/);
      if (method === "GET" && m) {
        return this.tables(parseInt(m[1], 10), this.parseQuery(query));
      }

      m = normalized.match(/^\/catalog\/restaurants\/(\d+)\/menu$/);
      if (method === "GET" && m) {
        return CFG.DEMO.menus[parseInt(m[1], 10)] || [];
      }

      m = normalized.match(/^\/catalog\/restaurants\/(\d+)$/);
      if (method === "GET" && m) {
        return this.restaurant(parseInt(m[1], 10));
      }

      if (method === "GET" && normalized === "/catalog/restaurants") {
        return this.listRestaurants(this.parseQuery(query));
      }

      m = normalized.match(/^\/restaurants\/(\d+)\/reviews$/);
      if (method === "GET" && m) {
        return this.reviews(parseInt(m[1], 10));
      }

      if (method === "POST" && normalized === "/reviews") {
        return this.createReview(body, token);
      }

      if (method === "GET" && normalized === "/bookings") {
        return this.bookings(token);
      }
      if (method === "POST" && normalized === "/bookings") {
        return this.createBooking(body, token);
      }

      throw new DemoError(404, "Неизвестный запрос: " + path);
    },

    parseQuery(raw) {
      const q = {};
      new URLSearchParams(raw || "").forEach((v, k) => {
        q[k] = v;
      });
      return q;
    },

    register(body) {
      if (!body || !body.email || !body.password || !body.full_name || !body.phone) {
        throw new DemoError(400, "Validation failed: заполните все поля");
      }
      const users = lsUsers();
      if (users.some((u) => u.email.toLowerCase() === body.email.toLowerCase())) {
        throw new DemoError(409, "User already exists or registration error");
      }
      const user = {
        id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
        email: body.email,
        password: body.password,
        full_name: body.full_name,
        phone: body.phone,
        role: "guest",
        created_at: new Date().toISOString(),
      };
      users.push(user);
      lsSet("stolik_demo_users", users);
      return { access_token: "demo-" + user.id + "-" + Date.now(), user };
    },

    login(body) {
      const users = lsUsers();
      const user = users.find(
        (u) => u.email.toLowerCase() === (body.email || "").toLowerCase()
      );
      if (!user || user.password !== body.password) {
        throw new DemoError(401, "Invalid email or password");
      }
      return { access_token: "demo-" + user.id + "-" + Date.now(), user };
    },

    listRestaurants(q) {
      let items = this.restaurants();
      if (q.name) {
        items = items.filter((r) =>
          r.name.toLowerCase().includes(q.name.toLowerCase())
        );
      }
      if (q.city) items = items.filter((r) => r.city === q.city);
      if (q.cuisine_id) {
        items = items.filter((r) => r.cuisine_id === parseInt(q.cuisine_id, 10));
      }
      if (parseFloat(q.min_price) > 0) {
        items = items.filter((r) => (r.avg_price_per_person || 0) >= parseFloat(q.min_price));
      }
      if (parseFloat(q.max_price) > 0) {
        items = items.filter((r) => (r.avg_price_per_person || 0) <= parseFloat(q.max_price));
      }

      switch (q.sort_by) {
        case "avg_price_asc": items.sort((a, b) => (a.avg_price_per_person || 0) - (b.avg_price_per_person || 0)); break;
        case "avg_price_desc": items.sort((a, b) => (b.avg_price_per_person || 0) - (a.avg_price_per_person || 0)); break;
        case "name_asc": items.sort((a, b) => a.name.localeCompare(b.name, "ru")); break;
        case "name_desc": items.sort((a, b) => b.name.localeCompare(a.name, "ru")); break;
        case "rating_asc": items.sort((a, b) => a.avg_rating - b.avg_rating); break;
        case "rating_desc": items.sort((a, b) => b.avg_rating - a.avg_rating); break;
        case "reviews_count_asc": items.sort((a, b) => a.reviews_count - b.reviews_count); break;
        case "reviews_count_desc": items.sort((a, b) => b.reviews_count - a.reviews_count); break;
        default: items.sort((a, b) => b.id - a.id);
      }

      const total = items.length;
      const limit = parseInt(q.limit, 10) > 0 ? parseInt(q.limit, 10) : CFG.PAGE_SIZE;
      const offset = parseInt(q.offset, 10) > 0 ? parseInt(q.offset, 10) : 0;
      return { total, items: items.slice(offset, offset + limit) };
    },

    restaurant(id) {
      const r = this.restaurants().find((x) => x.id === id);
      if (!r) throw new DemoError(404, "Restaurant not found");
      return r;
    },

    tables(restaurantId, q) {
      const minCapacity = parseInt(q.capacity, 10) > 0 ? parseInt(q.capacity, 10) : 1;
      const date = q.date || "";
      const all = (CFG.DEMO.tables[restaurantId] || []).filter(
        (t) => t.capacity >= minCapacity
      );
      if (!date) return all;
      const busy = new Set(
        lsBookings()
          .filter(
            (b) =>
              b.restaurant_id === restaurantId && b.booking_date === date &&
              b.status !== "cancelled"
          )
          .map((b) => b.table_id)
      );
      return all.filter((t) => !busy.has(t.id));
    },

    reviews(restaurantId) {
      const seeded = CFG.DEMO.reviews[restaurantId] || [];
      const added = lsReviews().filter((r) => r.restaurant_id === restaurantId);
      return [...added, ...seeded].sort((a, b) => b.id - a.id);
    },

    createReview(body, token) {
      const uid = userIdFromToken(token);
      if (uid === null) throw new DemoError(401, "Invalid token");
      const rating = parseInt(body.rating, 10);
      if (!rating || rating < 1 || rating > 5) {
        throw new DemoError(400, "Rating must be between 1 and 5");
      }
      const list = lsReviews();
      const review = {
        id: list.length ? Math.max(...list.map((r) => r.id)) + 1 : 1000,
        user_id: uid,
        restaurant_id: body.restaurant_id,
        booking_id: body.booking_id || 0,
        rating,
        comment: body.comment || null,
        created_at: new Date().toISOString(),
      };
      list.push(review);
      lsSet("stolik_demo_reviews", list);
      return review;
    },

    bookings(token) {
      const uid = userIdFromToken(token);
      if (uid === null) throw new DemoError(401, "Invalid token");
      return lsBookings()
        .filter((b) => b.user_id === uid)
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    },

    createBooking(body, token) {
      const uid = userIdFromToken(token);
      if (uid === null) throw new DemoError(401, "Invalid token");

      const table = Object.values(CFG.DEMO.tables)
        .flat()
        .find((t) => t.id === parseInt(body.table_id, 10));
      if (!table) throw new DemoError(400, "Invalid table");

      if (parseInt(body.guests_count, 10) > table.capacity) {
        throw new DemoError(422, "Guests count exceeds table capacity");
      }

      const list = lsBookings();
      const booking = {
        id: list.length ? Math.max(...list.map((b) => b.id)) + 1 : 1,
        user_id: uid,
        restaurant_id: parseInt(body.restaurant_id, 10),
        table_id: parseInt(body.table_id, 10),
        booking_date: body.booking_date,
        start_time: body.start_time,
        end_time: body.end_time,
        guests_count: parseInt(body.guests_count, 10),
        status: body.status || "pending",
        created_at: new Date().toISOString(),
      };
      list.push(booking);
      lsSet("stolik_demo_bookings", list);
      return booking;
    },
  };
})();
