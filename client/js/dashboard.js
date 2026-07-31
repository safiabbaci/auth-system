/**
 * Dashboard Script
 */

document.addEventListener("DOMContentLoaded", () => {
  protectPage();

  loadUserProfile();

  setupEvents();
});

async function loadUserProfile() {
  try {
    loader.showOverlay("Loading profile...");

    const user = await auth.fetchCurrentUser();

    loader.hideOverlay();

    displayUserProfile(user);
  } catch (error) {
    loader.hideOverlay();

    console.error(error);

    if (error.status === 401) {
      api.removeToken();

      window.location.href = "/client/login.html";
    }
  }
}

function displayUserProfile(user) {
  const name = user.name || user.email.split("@")[0];

  document.querySelector(".dashboard-greeting").textContent =
    `Welcome, ${name} 👋`;

  document.querySelector('[data-profile="name"]').textContent = name;

  document.querySelectorAll('[data-profile="email"]').forEach((el) => {
    el.textContent = user.email;
  });

  const createdAt = document.querySelector('[data-profile="createdAt"]');

  if (createdAt && user.createdAt) {
    createdAt.textContent = new Date(user.createdAt).toLocaleDateString();
  }

  const id = document.querySelector('[data-profile="userId"]');

  if (id) {
    id.textContent = user.id;
  }

  const avatar = document.querySelector(".profile-avatar");

  if (avatar) {
    avatar.textContent = name.substring(0, 2).toUpperCase();
  }

  const status = document.querySelector(".status-badge");

  if (status) {
    status.textContent = "● Active";

    status.classList.add("active");
  }
}

function setupEvents() {
  const logout = document.getElementById("logoutBtn");

  if (logout) {
    logout.onclick = async () => {
      await auth.logout();

      toast.success("Logged out");

      setTimeout(() => {
        window.location.href = "/client/login.html";
      }, 1000);
    };
  }

  function setupEvents() {
  const logout = document.getElementById("logoutBtn");

  if (logout) {
    logout.onclick = async () => {
      await auth.logout();

      toast.success("Logged out");

      setTimeout(() => {
        window.location.href = "/client/login.html";
      }, 1000);
    };
  }

  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle");

  if (themeToggle) {

    // Set initial icon
    themeToggle.textContent = theme.isDark() ? "☀️" : "🌙";

    themeToggle.addEventListener("click", () => {
      theme.toggleTheme();

      // Update icon
      themeToggle.textContent = theme.isDark() ? "☀️" : "🌙";
    });

  }
}

}
