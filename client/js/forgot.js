/**
 * Forgot Password Page Script
 */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("forgotPasswordForm");

  const emailInput = document.getElementById("email");

  const submitBtn = document.getElementById("submitBtn");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = emailInput.value.trim();

      if (!Validation.isValidEmail(email)) {
        toast.error("Enter a valid email");

        return;
      }

      try {
        loader.addToButton(submitBtn, "Sending...");

        await api.requestPasswordReset(email);

        loader.removeFromButton(submitBtn);

        toast.success("Reset link sent");

        form.style.display = "none";

        document.getElementById("successMessage")?.classList.remove("hidden");
      } catch (error) {
        loader.removeFromButton(submitBtn);

        toast.error(error.data?.message || "Failed to send reset link");
      }
    });
  }
});
