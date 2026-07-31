/**
 * Signup Page Script
 */

document.addEventListener("DOMContentLoaded", function () {
  redirectIfLoggedIn();

  const form = document.getElementById("signupForm");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");

  const togglePasswordBtn = document.getElementById("togglePassword");
  const toggleConfirmBtn = document.getElementById("toggleConfirmPassword");

  const strengthBar = document.getElementById("strengthBar");
  const strengthText = document.getElementById("strengthText");

  const signupBtn = document.getElementById("signupBtn");

  // Password toggle

  if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener("click", () => {
      passwordInput.type =
        passwordInput.type === "password" ? "text" : "password";

      togglePasswordBtn.textContent =
        passwordInput.type === "password" ? "👁️" : "👁️‍🗨️";
    });
  }

  if (toggleConfirmBtn) {
    toggleConfirmBtn.addEventListener("click", () => {
      confirmPasswordInput.type =
        confirmPasswordInput.type === "password" ? "text" : "password";

      toggleConfirmBtn.textContent =
        confirmPasswordInput.type === "password" ? "👁️" : "👁️‍🗨️";
    });
  }

  // Password strength

  if (passwordInput) {
    passwordInput.addEventListener("input", function () {
      const result = Validation.validatePassword(this.value);

      if (strengthBar) {
        strengthBar.style.width = `${(result.score / 7) * 100}%`;
      }

      if (strengthText) {
        strengthText.textContent = this.value
          ? result.strength.toUpperCase()
          : "";

        strengthText.className = `strength-text ${result.strength}`;
      }
    });
  }

  // Submit form

  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const name = nameInput.value.trim();

      const email = emailInput.value.trim();

      const password = passwordInput.value;

      const confirmPassword = confirmPasswordInput.value;

      const validation = Validation.validateSignupForm(
        name,
        email,
        password,
        confirmPassword,
      );

      if (!validation.isValid) {
        Validation.displayFormErrors(form, validation.errors);

        toast.error("Please fix the errors");

        return;
      }

      try {
        loader.addToButton(signupBtn, "Creating account...");

        await auth.signup(name, email, password);

        toast.success("Account created successfully");

        setTimeout(() => {
          window.location.href = "../client/dashboard.html";
        }, 1000);
      } catch (error) {
        loader.removeFromButton(signupBtn);

        console.error("Signup error:", error);

        toast.error(error.data?.message || error.message || "Signup failed");
      }
    });
  }
});
