/**
 * Authentication Helper
 */

class Auth {
  constructor() {
    this.user = null;
    this.isLoggedIn = !!api.getToken();
  }

  /**
   * Login
   */
  async login(email, password) {
    const response = await api.login(email, password);

    if (response.success && response.token) {
      api.setToken(response.token);

      this.user = response.user;
      this.isLoggedIn = true;
    }

    return response;
  }

  /**
   * Signup
   */
  async signup(name, email, password) {
    try {
      const response = await api.signup(name, email, password);

      if (response.token) {
        api.setToken(response.token);

        this.isLoggedIn = true;

        this.user = response.user;
      }

      return response;
    } catch (error) {
      this.isLoggedIn = false;

      throw error;
    }
  }

  /**
   * Forgot Password
   */
  async forgotPassword(email) {
    return await api.forgotPassword(email);
  }

  /**
   * Reset Password
   */
  async resetPassword(token, password) {
    return await api.resetPassword(token, password);
  }

  /**
   * Fetch User
   */
  async fetchCurrentUser() {
    const response = await api.getDashboard();

    this.user = response.user;

    return response.user;
  }

  /**
   * Dashboard
   */
  async getDashboard() {
    return await api.getDashboard();
  }

  /**
   * Logout
   */
  logout() {
    api.logout();

    this.user = null;
    this.isLoggedIn = false;

    window.location.href = "login.html";
  }

  /**
   * Check Login
   */
  checkAuth() {
    this.isLoggedIn = !!api.getToken();

    return this.isLoggedIn;
  }

  /**
   * Get User
   */
  getUser() {
    return this.user;
  }
}

const auth = new Auth();

/**
 * Protect Dashboard
 */
function protectPage() {
  if (!api.getToken()) {
    window.location.href = "login.html";
  }
}

/**
 * Redirect Logged In Users
 */
function redirectIfLoggedIn() {
  if (api.getToken()) {
    window.location.href = "dashboard.html";
  }
}
