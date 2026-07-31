/**
 * Theme Module - Dark/Light mode management
 */

class Theme {
  constructor() {
    this.STORAGE_KEY = 'theme_preference';
    this.DARK_THEME = 'dark';
    this.LIGHT_THEME = 'light';
    this.init();
  }

  /**
   * Initialize theme
   */
  init() {
    const savedTheme = this.getSavedTheme();
    const preferredTheme = savedTheme || this.getSystemPreference();
    this.setTheme(preferredTheme);
  }

  /**
   * Get saved theme preference
   */
  getSavedTheme() {
    return localStorage.getItem(this.STORAGE_KEY);
  }

  /**
   * Get system preference
   */
  getSystemPreference() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return this.DARK_THEME;
    }
    return this.LIGHT_THEME;
  }

  /**
   * Set theme
   */
  setTheme(theme) {
    if (![this.DARK_THEME, this.LIGHT_THEME].includes(theme)) {
      theme = this.DARK_THEME;
    }

    // Update HTML attribute
    document.documentElement.setAttribute('data-theme', theme);

    // Update localStorage
    localStorage.setItem(this.STORAGE_KEY, theme);

    // Update meta theme-color
    this.updateMetaTheme(theme);

    // Dispatch custom event
    this.dispatchThemeChange(theme);
  }

  /**
   * Toggle theme
   */
  toggleTheme() {
    const currentTheme = this.getTheme();
    const newTheme = currentTheme === this.DARK_THEME ? this.LIGHT_THEME : this.DARK_THEME;
    this.setTheme(newTheme);
    return newTheme;
  }

  /**
   * Get current theme
   */
  getTheme() {
    return document.documentElement.getAttribute('data-theme') || this.DARK_THEME;
  }

  /**
   * Check if dark mode
   */
  isDark() {
    return this.getTheme() === this.DARK_THEME;
  }

  /**
   * Check if light mode
   */
  isLight() {
    return this.getTheme() === this.LIGHT_THEME;
  }

  /**
   * Update meta theme color
   */
  updateMetaTheme(theme) {
    let metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!metaTheme) {
      metaTheme = document.createElement('meta');
      metaTheme.setAttribute('name', 'theme-color');
      document.head.appendChild(metaTheme);
    }

    const colors = {
      dark: '#0F172A',
      light: '#F8FAFC'
    };

    metaTheme.setAttribute('content', colors[theme] || colors.dark);
  }

  /**
   * Dispatch theme change event
   */
  dispatchThemeChange(theme) {
    const event = new CustomEvent('themechange', {
      detail: { theme, isDark: theme === this.DARK_THEME }
    });
    window.dispatchEvent(event);
  }

  /**
   * Listen to theme changes
   */
  onChange(callback) {
    window.addEventListener('themechange', (e) => {
      callback(e.detail);
    });
  }

  /**
   * Watch for system preference changes
   */
  watchSystemPreference() {
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!this.getSavedTheme()) {
          const theme = e.matches ? this.DARK_THEME : this.LIGHT_THEME;
          this.setTheme(theme);
        }
      });
    }
  }

  /**
   * Reset to system preference
   */
  resetToSystem() {
    localStorage.removeItem(this.STORAGE_KEY);
    const systemTheme = this.getSystemPreference();
    this.setTheme(systemTheme);
  }
}

// Export singleton instance
const theme = new Theme();

// Watch for system preference changes
theme.watchSystemPreference();

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const newTheme = theme.toggleTheme();

      themeToggle.textContent =
        newTheme === "dark" ? "☀️" : "🌙";
    });
  }
});