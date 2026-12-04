(function () {
  const App = window.App;

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setInvalid(input, message) {
    const formControl = input.closest(".form-control, .form-select");
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    let feedback = input.parentElement.querySelector(".invalid-feedback");
    if (!feedback && formControl) {
      feedback = formControl.parentElement.querySelector(".invalid-feedback");
    }
    if (feedback) {
      feedback.textContent = message;
      if (feedback.id) input.setAttribute("aria-describedby", feedback.id);
    }
  }

  function setValid(input) {
    input.classList.remove("is-invalid");
    input.setAttribute("aria-invalid", "false");
  }

  function validateField(input, check) {
    const value = (input.value || "").trim();
    if (!check(value)) {
      setInvalid(input, input.dataset.errorMsg || "Некорректное значение");
      return false;
    }
    setValid(input);
    return true;
  }

  function showFormError(alertEl, message) {
    alertEl.textContent = message || "Произошла ошибка";
    alertEl.classList.remove("d-none");
  }

  function hideFormError(alertEl) {
    alertEl.classList.add("d-none");
  }

    function initLogin() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const errorAlert = document.getElementById("loginError");
    const submitBtn = document.getElementById("loginSubmit");

    document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.togglePassword);
        if (!target) return;
        const show = target.type === "password";
        target.type = show ? "text" : "password";
        btn.setAttribute("aria-pressed", show ? "true" : "false");
        btn.setAttribute("aria-label", show ? "Скрыть пароль" : "Показать пароль");
        const icon = btn.querySelector("use");
        if (icon) icon.setAttribute("href", "img/sprite.svg#" + (show ? "icon-eye-slash" : "icon-eye"));
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      hideFormError(errorAlert);

      const okEmail = validateField(emailInput, (v) => EMAIL_RE.test(v));
      const okPass = validateField(passwordInput, (v) => v.length > 0);

      if (!okEmail || !okPass) {
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      submitBtn.disabled = true;
      const spinner = submitBtn.querySelector(".spinner-border");
      if (spinner) spinner.classList.remove("d-none");

      try {
        const data = await App.api.post("/auth/login", {
          email: emailInput.value.trim(),
          password: passwordInput.value,
        });
        App.session.set(data);

        const params = new URLSearchParams(window.location.search);
        const next = params.get("next");
        window.location.href = next || "profile.html";
      } catch (err) {
        showFormError(errorAlert, err.message || "Не удалось войти");
        submitBtn.disabled = false;
        if (spinner) spinner.classList.add("d-none");
      }
    });
  }

    function initRegister() {
    const form = document.getElementById("registerForm");
    if (!form) return;

    const nameInput = document.getElementById("regName");
    const emailInput = document.getElementById("regEmail");
    const phoneInput = document.getElementById("regPhone");
    const passInput = document.getElementById("regPassword");
    const pass2Input = document.getElementById("regPassword2");
    const errorAlert = document.getElementById("registerError");
    const submitBtn = document.getElementById("registerSubmit");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      hideFormError(errorAlert);

      const okName = validateField(nameInput, (v) => v.length >= 2);
      const okEmail = validateField(emailInput, (v) => EMAIL_RE.test(v));
      const okPhone = validateField(phoneInput, (v) => v.replace(/\D/g, "").length >= 6);
      const okPass = validateField(passInput, (v) => v.length >= 6);
      const okPass2 = validateField(pass2Input, (v) => v === passInput.value);

      if (!okName || !okEmail || !okPhone || !okPass || !okPass2) {
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      submitBtn.disabled = true;
      const spinner = submitBtn.querySelector(".spinner-border");
      if (spinner) spinner.classList.remove("d-none");

      try {
        const data = await App.api.post("/auth/register", {
          full_name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          phone: phoneInput.value.trim(),
          password: passInput.value,
        });
        App.session.set(data);
        window.location.href = "profile.html";
      } catch (err) {
        showFormError(errorAlert, err.message || "Не удалось зарегистрироваться");
        submitBtn.disabled = false;
        if (spinner) spinner.classList.add("d-none");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLogin();
    initRegister();
  });
})();
