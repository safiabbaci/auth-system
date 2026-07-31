/**
 * Login Page Script
 */

document.addEventListener("DOMContentLoaded", function () {
  // Redirect if already logged in
  redirectIfLoggedIn();

  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const rememberMeCheckbox = document.getElementById("rememberMe");
  const togglePasswordBtn = document.getElementById("togglePassword");
  const loginBtn = document.getElementById("loginBtn");

  /*
        Password Visibility Toggle
    */

  if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener("click", function () {
      if (passwordInput.type === "password") {
        passwordInput.type = "text";

        togglePasswordBtn.textContent = "👁️‍🗨️";
      } else {
        passwordInput.type = "password";

        togglePasswordBtn.textContent = "👁️";
      }
    });
  }

  /*
        Login Submit
    */

  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      const validation = Validation.validateLoginForm(email, password);

      if (!validation.isValid) {
        Validation.displayFormErrors(form, validation.errors);
        toast.error("Please check your inputs");
        return;
      }

      try {
        loader.addToButton(loginBtn, "Logging in...");

        const response = await auth.login(email, password);

        loader.removeFromButton(loginBtn);

        toast.success("Login successful!");

        /*
                        Remember Email
                    */

        if (rememberMeCheckbox && rememberMeCheckbox.checked) {
          localStorage.setItem("rememberEmail", email);
        } else {
          localStorage.removeItem("rememberEmail");
        }

        /*
                        Go Dashboard
                    */

        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1000);
      } catch (error) {
        loader.removeFromButton(loginBtn);

        console.error("Login Error:", error);

        const message =
          error.message || error.error || "Login failed. Try again.";

        toast.error(message);
      }
    });
  }

  /*
        Load Remembered Email
    */

  const rememberedEmail = localStorage.getItem("rememberEmail");

  if (rememberedEmail && emailInput) {
    emailInput.value = rememberedEmail;

    if (rememberMeCheckbox) {
      rememberMeCheckbox.checked = true;
    }
  }

  /*
        Live Email Validation
    */

  if (emailInput) {
    Validation.setupLiveValidation(emailInput, (value) => {
      return Validation.isValidEmail(value);
    });
  }

  /*
        Remove Errors
    */

  [emailInput, passwordInput].forEach((input) => {
    if (input) {
      input.addEventListener("focus", () => {
        const group = input.closest(".form-group");

        if (group) {
          group.classList.remove("error");
        }
      });
    }
  });
});
