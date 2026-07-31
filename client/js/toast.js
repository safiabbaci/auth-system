/**
 * Toast Notifications Module - Display user feedback messages
 */

class Toast {
  constructor() {
    this.toasts = [];
    this.container = this.getOrCreateContainer();
  }

  /**
   * Get or create toast container
   */
  getOrCreateContainer() {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  /**
   * Show toast notification
   */
  show(message, options = {}) {
    const {
      type = 'info',
      title = this.getTitleForType(type),
      duration = 5000,
      closable = true
    } = options;

    const toastId = this.generateId();
    const toastElement = this.createToastElement(toastId, message, title, type, closable);

    // Add to container
    this.container.appendChild(toastElement);
    this.toasts.push(toastId);

    // Trigger animation
    setTimeout(() => {
      toastElement.classList.add('toast-animate-in');
    }, 10);

    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => {
        this.remove(toastId);
      }, duration);
    }

    return toastId;
  }

  /**
   * Create toast element
   */
  createToastElement(id, message, title, type, closable) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type} toast-item`;
    toast.id = `toast-${id}`;
    toast.setAttribute('role', 'alert');

    const icon = this.getIconForType(type);

    toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-content">
        <div class="toast-title">${this.sanitize(title)}</div>
        <div class="toast-message">${this.sanitize(message)}</div>
      </div>
      ${closable ? `<button class="toast-close" aria-label="Close notification">×</button>` : ''}
      <div class="toast-progress progress-${type}"></div>
    `;

    // Add close button listener
    if (closable) {
      const closeBtn = toast.querySelector('.toast-close');
      closeBtn.addEventListener('click', () => this.remove(id));
    }

    return toast;
  }

  /**
   * Remove toast
   */
  remove(id) {
    const toast = document.getElementById(`toast-${id}`);
    if (toast) {
      toast.classList.add('toast-animate-out');
      setTimeout(() => {
        toast.remove();
        this.toasts = this.toasts.filter(t => t !== id);
      }, 300);
    }
  }

  /**
   * Clear all toasts
   */
  clearAll() {
    this.toasts.forEach(id => this.remove(id));
  }

  /**
   * Success toast
   */
  success(message, options = {}) {
    return this.show(message, { ...options, type: 'success' });
  }

  /**
   * Error toast
   */
  error(message, options = {}) {
    return this.show(message, { ...options, type: 'error', duration: 6000 });
  }

  /**
   * Warning toast
   */
  warning(message, options = {}) {
    return this.show(message, { ...options, type: 'warning' });
  }

  /**
   * Info toast
   */
  info(message, options = {}) {
    return this.show(message, { ...options, type: 'info' });
  }

  /**
   * Get icon for type
   */
  getIconForType(type) {
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };
    return icons[type] || 'ℹ';
  }

  /**
   * Get title for type
   */
  getTitleForType(type) {
    const titles = {
      success: 'Success',
      error: 'Error',
      warning: 'Warning',
      info: 'Info'
    };
    return titles[type] || 'Notification';
  }

  /**
   * Generate unique ID
   */
  generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Sanitize text to prevent XSS
   */
  sanitize(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Show loading toast (no auto-close)
   */
  loading(message) {
    const toastId = this.generateId();
    const toast = document.createElement('div');
    toast.className = 'toast toast-info toast-item';
    toast.id = `toast-${toastId}`;
    toast.setAttribute('role', 'alert');

    toast.innerHTML = `
      <div class="toast-icon">
        <div class="spinner spinner-sm"></div>
      </div>
      <div class="toast-content">
        <div class="toast-title">Loading</div>
        <div class="toast-message">${this.sanitize(message)}</div>
      </div>
    `;

    this.container.appendChild(toast);
    this.toasts.push(toastId);

    setTimeout(() => {
      toast.classList.add('toast-animate-in');
    }, 10);

    return toastId;
  }

  /**
   * Update existing toast
   */
  update(id, message, options = {}) {
    const toast = document.getElementById(`toast-${id}`);
    if (toast) {
      const content = toast.querySelector('.toast-message');
      if (content) {
        content.textContent = message;
      }

      if (options.type) {
        toast.className = `toast toast-${options.type} toast-item`;
      }
    }
  }

  /**
   * Promise-based API
   */
  async promise(promise, messages = {}) {
    const {
      loading: loadingMsg = 'Processing...',
      success: successMsg = 'Done!',
      error: errorMsg = 'Something went wrong'
    } = messages;

    const toastId = this.loading(loadingMsg);

    try {
      const result = await promise;
      this.update(toastId, successMsg, { type: 'success' });
      setTimeout(() => this.remove(toastId), 3000);
      return result;
    } catch (err) {
      this.update(toastId, errorMsg, { type: 'error' });
      setTimeout(() => this.remove(toastId), 4000);
      throw err;
    }
  }
}

// Export singleton instance
const toast = new Toast();
