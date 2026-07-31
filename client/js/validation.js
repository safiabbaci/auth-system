/**
 * Validation Module - Form validation and sanitization
 */

class Validation {
  /**
   * Validate email
   */
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate password strength
   * Returns: { isValid: boolean, strength: 'weak'|'fair'|'good'|'strong', score: number }
   */
  static validatePassword(password) {
    let strength = "weak";
    let score = 0;

    if (!password) {
      return { isValid: false, strength: "weak", score: 0 };
    }

    // Length checks
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 1;

    // Character type checks
    if (/[a-z]/.test(password)) score += 1; // lowercase
    if (/[A-Z]/.test(password)) score += 1; // uppercase
    if (/[0-9]/.test(password)) score += 1; // numbers
    if (/[^a-zA-Z0-9]/.test(password)) score += 1; // special characters

    // Determine strength
    if (score <= 2) {
      strength = "weak";
    } else if (score <= 4) {
      strength = "fair";
    } else if (score <= 5) {
      strength = "good";
    } else {
      strength = "strong";
    }

    // Minimum requirements
    const isValid = password.length >= 8 && score >= 3;

    return { isValid, strength, score };
  }

  /**
   * Validate confirm password
   */
  static validateConfirmPassword(password, confirmPassword) {
    return password === confirmPassword && password.length > 0;
  }

  /**
   * Validate required field
   */
  static isRequired(value) {
    return typeof value === "string" ? value.trim().length > 0 : !!value;
  }

  /**
   * Validate field length
   */
  static validateLength(value, min, max) {
    const length = value.length;
    return length >= min && length <= max;
  }

  /**
   * Validate number
   */
  static isValidNumber(value) {
    return !isNaN(value) && isFinite(value);
  }

  /**
   * Validate URL
   */
  static isValidURL(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Validate phone number (basic)
   */
  static isValidPhone(phone) {
    const phoneRegex = /^[0-9\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
  }

  /**
   * Sanitize input - remove dangerous characters
   */
  static sanitizeInput(input) {
    if (typeof input !== "string") return input;

    const div = document.createElement("div");
    div.textContent = input;
    return div.innerHTML;
  }

  /**
   * Trim whitespace
   */
  static trim(input) {
    return typeof input === "string" ? input.trim() : input;
  }

  /**
   * Validate entire login form
   */
  static validateSignupForm(name, email, password, confirmPassword) {
    const errors = {};

    // Name validation
    if (!this.isRequired(name)) {
      errors.name = "Name is required";
    } else if (name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters long";
    }

    

    // Email validation
    if (!this.isRequired(email)) {
      errors.email = "Email is required";
    } else if (!this.isValidEmail(email)) {
      errors.email = "Please enter a valid email";
    }

    // Password validation
    if (!this.isRequired(password)) {
      errors.password = "Password is required";
    } else {
      const passwordValidation = this.validatePassword(password);

      if (!passwordValidation.isValid) {
        errors.password =
          "Password must be at least 8 characters with uppercase, lowercase, and numbers";
      }
    }

    // Confirm password validation
    if (!this.isRequired(confirmPassword)) {
      errors.confirmPassword = "Please confirm your password";
    } else if (!this.validateConfirmPassword(password, confirmPassword)) {
      errors.confirmPassword = "Passwords do not match";
    }

    return {
      isValid: Object.keys(errors).length === 0,

      errors,
    };
  }

  /**
   * Validate password reset form
   */
  static validateResetForm(password, confirmPassword) {
    const errors = {};

    if (!this.isRequired(password)) {
      errors.password = "Password is required";
    } else {
      const passwordValidation = this.validatePassword(password);
      if (!passwordValidation.isValid) {
        errors.password =
          "Password must be at least 8 characters with uppercase, lowercase, and numbers";
      }
    }

    if (!this.isRequired(confirmPassword)) {
      errors.confirmPassword = "Please confirm your password";
    } else if (!this.validateConfirmPassword(password, confirmPassword)) {
      errors.confirmPassword = "Passwords do not match";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }

  /**
   * Mark form group as error
   */
  static showFieldError(fieldElement, message) {
    const formGroup = fieldElement.closest(".form-group");
    if (formGroup) {
      formGroup.classList.add("error");
      formGroup.classList.remove("success");

      let helpText = formGroup.querySelector(".help-text");
      if (!helpText) {
        helpText = document.createElement("div");
        helpText.className = "help-text";
        formGroup.appendChild(helpText);
      }
      helpText.textContent = message;
    }
  }

  /**
   * Mark form group as success
   */
  static showFieldSuccess(fieldElement) {
    const formGroup = fieldElement.closest(".form-group");
    if (formGroup) {
      formGroup.classList.remove("error");
      formGroup.classList.add("success");

      const helpText = formGroup.querySelector(".help-text");
      if (helpText) {
        helpText.textContent = "";
      }
    }
  }

  /**
   * Clear all form errors
   */
  static clearFormErrors(form) {
    const formGroups = form.querySelectorAll(".form-group");
    formGroups.forEach((group) => {
      group.classList.remove("error", "success");
      const helpText = group.querySelector(".help-text");
      if (helpText) {
        helpText.textContent = "";
      }
    });
  }

  /**
   * Display form validation errors
   */
  static displayFormErrors(form, errors) {
    this.clearFormErrors(form);

    Object.keys(errors).forEach((fieldName) => {
      const field = form.querySelector(`[name="${fieldName}"]`);
      if (field) {
        this.showFieldError(field, errors[fieldName]);
      }
    });
  }

  /**
   * Validate real-time as user types
   */
  static setupLiveValidation(fieldElement, validationFn) {
    let timeout;

    fieldElement.addEventListener("input", (e) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        const value = e.target.value;
        const isValid = validationFn(value);

        if (isValid) {
          this.showFieldSuccess(e.target);
        } else if (value.length > 0) {
          this.showFieldError(e.target, "Invalid input");
        }
      }, 300);
    });

    fieldElement.addEventListener("blur", (e) => {
      clearTimeout(timeout);
      const value = e.target.value;
      if (value.length > 0) {
        const isValid = validationFn(value);
        if (isValid) {
          this.showFieldSuccess(e.target);
        } else {
          this.showFieldError(e.target, "Invalid input");
        }
      }
    });
  }

  /**
   * Validate entire login form
   */
  static validateLoginForm(email, password) {
    const errors = {};

    // Email validation
    if (!this.isRequired(email)) {
      errors.email = "Email is required";
    } else if (!this.isValidEmail(email)) {
      errors.email = "Please enter a valid email";
    }

    // Password validation
    if (!this.isRequired(password)) {
      errors.password = "Password is required";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }

}



// Export validation class

