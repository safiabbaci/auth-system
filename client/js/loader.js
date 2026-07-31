/**
 * Loader Module - Loading indicators and spinners
 */

class Loader {
  constructor() {
    this.loaders = new Map();
  }

  /**
   * Create a spinner
   */
  createSpinner(size = 'md') {
    const spinner = document.createElement('div');
    spinner.className = `spinner spinner-${size}`;
    return spinner;
  }

  /**
   * Show global loading overlay
   */
  showOverlay(message = 'Loading...') {
    let overlay = document.getElementById('loader-overlay');
    
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'loader-overlay';
      overlay.className = 'loader-overlay';
      overlay.innerHTML = `
        <div class="loader-content">
          <div class="spinner"></div>
          <p class="loader-text">${this.sanitize(message)}</p>
        </div>
      `;
      document.body.appendChild(overlay);
    } else {
      const text = overlay.querySelector('.loader-text');
      if (text) text.textContent = message;
      overlay.classList.remove('hidden');
    }

    return overlay;
  }

  /**
   * Hide global loading overlay
   */
  hideOverlay() {
    const overlay = document.getElementById('loader-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
    }
  }

  /**
   * Remove global loading overlay
   */
  removeOverlay() {
    const overlay = document.getElementById('loader-overlay');
    if (overlay) {
      overlay.remove();
    }
  }

  /**
   * Add loader to element
   */
  addToElement(element, size = 'md') {
    if (!element) return;

    const loader = this.createSpinner(size);
    element.appendChild(loader);
    element.classList.add('loading');

    return loader;
  }

  /**
   * Remove loader from element
   */
  removeFromElement(element) {
    if (!element) return;

    const spinner = element.querySelector('.spinner');
    if (spinner) {
      spinner.remove();
    }
    element.classList.remove('loading');
  }

  /**
   * Button loader
   */
  addToButton(button, loadingText = '') {
    if (!button) return;

    const originalContent = button.innerHTML;
    const originalText = button.textContent;

    button.disabled = true;
    button.classList.add('loading');
    
    const spinner = this.createSpinner('sm');
    button.innerHTML = '';
    button.appendChild(spinner);
    
    if (loadingText) {
      const text = document.createElement('span');
      text.textContent = loadingText;
      button.appendChild(text);
    }

    // Store original state for restoration
    button._originalContent = originalContent;
    button._originalText = originalText;

    return spinner;
  }

  /**
   * Remove loader from button
   */
  removeFromButton(button) {
    if (!button) return;

    button.disabled = false;
    button.classList.remove('loading');
    
    if (button._originalContent) {
      button.innerHTML = button._originalContent;
    } else {
      button.textContent = button._originalText;
    }

    delete button._originalContent;
    delete button._originalText;
  }

  /**
   * Show modal loader
   */
  showModal(message = 'Processing...') {
    const modal = document.createElement('div');
    modal.id = 'loader-modal';
    modal.className = 'loader-modal';
    modal.innerHTML = `
      <div class="loader-modal-content">
        <div class="spinner spinner-lg"></div>
        <p class="loader-modal-text">${this.sanitize(message)}</p>
      </div>
    `;

    document.body.appendChild(modal);
    return modal;
  }

  /**
   * Hide modal loader
   */
  hideModal() {
    const modal = document.getElementById('loader-modal');
    if (modal) {
      modal.classList.add('hidden');
    }
  }

  /**
   * Remove modal loader
   */
  removeModal() {
    const modal = document.getElementById('loader-modal');
    if (modal) {
      modal.remove();
    }
  }

  /**
   * Progress bar
   */
  showProgressBar(initialProgress = 0) {
    let progressBar = document.getElementById('loader-progress');

    if (!progressBar) {
      progressBar = document.createElement('div');
      progressBar.id = 'loader-progress';
      progressBar.className = 'loader-progress';
      document.body.appendChild(progressBar);
    }

    progressBar.style.width = initialProgress + '%';
    progressBar.classList.remove('hidden');

    return {
      update: (percent) => {
        progressBar.style.width = Math.min(percent, 100) + '%';
      },
      finish: () => {
        progressBar.style.width = '100%';
        setTimeout(() => {
          progressBar.classList.add('hidden');
        }, 300);
      },
      hide: () => {
        progressBar.classList.add('hidden');
      }
    };
  }

  /**
   * Skeleton loader
   */
  createSkeleton(count = 3, height = '20px') {
    const container = document.createElement('div');
    container.className = 'skeleton-loader';

    for (let i = 0; i < count; i++) {
      const skeleton = document.createElement('div');
      skeleton.className = 'skeleton';
      skeleton.style.height = height;
      skeleton.style.marginBottom = '12px';
      container.appendChild(skeleton);
    }

    return container;
  }

  /**
   * Wrap async operation with loading state
   */
  async withLoader(promise, element, loadingText = '') {
    try {
      if (element instanceof HTMLButtonElement) {
        this.addToButton(element, loadingText);
      } else {
        this.addToElement(element);
      }

      const result = await promise;
      return result;
    } finally {
      if (element instanceof HTMLButtonElement) {
        this.removeFromButton(element);
      } else {
        this.removeFromElement(element);
      }
    }
  }

  /**
   * Wrap async operation with global overlay
   */
  async withOverlay(promise, message = 'Loading...') {
    try {
      this.showOverlay(message);
      const result = await promise;
      return result;
    } finally {
      this.hideOverlay();
    }
  }

  /**
   * Sanitize text
   */
  sanitize(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Show spinner animation
   */
  spin(duration = Infinity) {
    const spinner = this.createSpinner();
    spinner.style.display = 'inline-block';
    return spinner;
  }
}

// Export singleton instance
const loader = new Loader();

// Add CSS for loader if not already present
function initLoaderStyles() {
  if (document.getElementById('loader-styles')) return;

  const style = document.createElement('style');
  style.id = 'loader-styles';
  style.textContent = `
    .loader-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9998;
      backdrop-filter: blur(5px);
      animation: fadeIn 0.3s ease-out;
    }

    .loader-overlay.hidden {
      display: none;
    }

    .loader-content {
      text-align: center;
    }

    .loader-text {
      margin-top: 1rem;
      color: white;
      font-weight: 500;
    }

    .loader-modal {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9998;
      backdrop-filter: blur(10px);
    }

    .loader-modal.hidden {
      display: none;
    }

    .loader-modal-content {
      text-align: center;
      background: rgba(15, 23, 42, 0.8);
      padding: 2rem;
      border-radius: 1rem;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .loader-modal-text {
      color: white;
      margin-top: 1rem;
      font-weight: 500;
    }

    .loader-progress {
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      background: linear-gradient(90deg, #2563EB, #3B82F6);
      width: 0;
      z-index: 9999;
      transition: width 0.3s ease;
    }

    .loader-progress.hidden {
      display: none;
    }

    .skeleton-loader {
      animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    .skeleton {
      background: linear-gradient(
        90deg,
        rgba(255, 255, 255, 0.1),
        rgba(255, 255, 255, 0.2),
        rgba(255, 255, 255, 0.1)
      );
      background-size: 1000px 100%;
      animation: skeleton 2s infinite;
      border-radius: 0.5rem;
    }

    @keyframes skeleton {
      0% {
        background-position: -1000px 0;
      }
      100% {
        background-position: 1000px 0;
      }
    }

    .loading {
      opacity: 0.6;
      pointer-events: none;
    }
  `;

  document.head.appendChild(style);
}

// Initialize loader styles on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLoaderStyles);
} else {
  initLoaderStyles();
}
