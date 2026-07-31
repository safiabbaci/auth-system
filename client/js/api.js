const API_BASE_URL = "http://localhost:5000/api";

class API {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const token = localStorage.getItem("token");

    const config = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token && {
          Authorization: `Bearer ${token}`,
        }),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);

      const data = await response.json();

      if (!response.ok) {
        throw {
          status: response.status,
          data: data,
          message: data.message || "Request failed",
        };
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Signup
  signup(name, email, password) {
    return this.request("/auth/signup", {
      method: "POST",

      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });
  }

  // Login
  login(email, password) {
    return this.request("/auth/login", {
      method: "POST",

      body: JSON.stringify({
        email,
        password,
      }),
    });
  }

  // Forgot Password
  requestPasswordReset(email) {
    return this.request("/auth/forgot-password", {
      method: "POST",

      body: JSON.stringify({
        email,
      }),
    });
  }

  // Verify reset token
  verifyToken(token) {
    return this.request(`/auth/verify-reset-token/${token}`, {
      method: "GET",
    });
  }

  // Reset Password
  resetPassword(token, password, confirmPassword) {
    return this.request(`/auth/reset-password/${token}`, {
      method: "POST",

      body: JSON.stringify({
        password,
        confirmPassword,
      }),
    });
  }

  // Current User
  getUserProfile() {
    return this.request("/auth/profile");
  }

  // Protected route test
  getDashboard() {
    return this.request("/auth/dashboard");
  }

  logout() {
    localStorage.removeItem("token");
  }

  setToken(token) {
    localStorage.setItem("token", token);
  }

  getToken() {
    return localStorage.getItem("token");
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  removeToken() {
    localStorage.removeItem("token");
  }
}

const api = new API();
