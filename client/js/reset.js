/**
 * Reset Password Page Script
 */

document.addEventListener("DOMContentLoaded", function () {
  const params = new URLSearchParams(window.location.search);

  const token = params.get("token");

  if (!token) {
    toast.error("Invalid reset link");

    setTimeout(() => {
      window.location.href = "/client/login.html";
    }, 2000);

    return;
  }

  const form = document.getElementById("resetPasswordForm");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const resetBtn = document.getElementById("resetBtn");
  const togglePassword = document.getElementById("togglePassword");
  const toggleConfirm = document.getElementById("toggleConfirmPassword");

  // Toggle password

  if (togglePassword) {
    togglePassword.onclick = () => {
      passwordInput.type =
        passwordInput.type === "password" ? "text" : "password";

      togglePassword.textContent =
        passwordInput.type === "password" ? "👁️" : "👁️‍🗨️";
    };
  }

  if (toggleConfirm) {
    toggleConfirm.onclick = () => {
      confirmPasswordInput.type =
        confirmPasswordInput.type === "password" ? "text" : "password";

      toggleConfirm.textContent =
        confirmPasswordInput.type === "password" ? "👁️" : "👁️‍🗨️";
    };
  }

  // Password strength

  const strengthBar = document.getElementById("strengthBar");
  const strengthText = document.getElementById("strengthText");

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

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const password = passwordInput.value;

      const confirmPassword = confirmPasswordInput.value;

      const validation = Validation.validateResetForm(
        password,
        confirmPassword,
      );

      if (!validation.isValid) {
        Validation.displayFormErrors(form, validation.errors);

        return;
      }

      try {
        loader.addToButton(resetBtn, "Resetting...");

        await api.resetPassword(token, password, confirmPassword);

        toast.success("Password reset successful");

        setTimeout(() => {
          window.location.href = "/client/login.html";
        }, 2000);
      } catch (error) {
        loader.removeFromButton(resetBtn);

        toast.error(error.data?.message || "Password reset failed");
      }
    });
  }
});
