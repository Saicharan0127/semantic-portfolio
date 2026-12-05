/**
 * Portfolio Interactive Script
 * Handles:
 *  1. Accessible mobile navigation toggle (aria-expanded, Escape key handling)
 *  2. Light/Dark theme persistence respecting prefers-color-scheme
 *  3. Accessible contact form validation with aria-invalid & aria-live feedback
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initThemeToggle();
  initContactForm();
});

/**
 * Accessible Responsive Navigation
 */
function initNavigation() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("primary-menu");

  if (!toggleBtn || !navMenu) return;

  const setExpanded = (expanded) => {
    toggleBtn.setAttribute("aria-expanded", String(expanded));
    navMenu.classList.toggle("is-open", expanded);
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setExpanded(!isExpanded);
  });

  // Close mobile menu on Escape and return focus to toggle button
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      setExpanded(false);
      toggleBtn.focus();
    }
  });
}

/**
 * Accessible Dark / Light Theme Switcher
 */
function initThemeToggle() {
  const themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;

  const root = document.documentElement;
  const storageKey = "portfolio-theme";

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    const labelSpan = themeBtn.querySelector("[data-theme-label]");
    if (labelSpan) {
      labelSpan.textContent = isDark ? "Light Mode" : "Dark Mode";
    }
  };

  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else {
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  themeBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(storageKey, next);
    applyTheme(next);
  });
}

/**
 * Accessible Contact Form Validation & Live Status Announcements
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusBanner = document.getElementById("form-status");
  if (!form || !statusBanner) return;

  const fields = [
    {
      input: document.getElementById("full-name"),
      errorEl: document.getElementById("full-name-error"),
      validate: (value) => {
        if (!value.trim()) return "Please enter your full name.";
        if (value.trim().length < 2) {
          return "Full name must be at least 2 characters long.";
        }
        return "";
      },
    },
    {
      input: document.getElementById("email"),
      errorEl: document.getElementById("email-error"),
      validate: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return "Please enter your email address.";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(trimmed)) {
          return "Please enter a valid email address (for example, name@example.com).";
        }
        return "";
      },
    },
    {
      input: document.getElementById("subject"),
      errorEl: document.getElementById("subject-error"),
      validate: (value) => {
        if (!value.trim()) return "Please enter a subject for your message.";
        if (value.trim().length < 3) {
          return "Subject must be at least 3 characters long.";
        }
        return "";
      },
    },
    {
      input: document.getElementById("message"),
      errorEl: document.getElementById("message-error"),
      validate: (value) => {
        if (!value.trim()) return "Please write a message before submitting.";
        if (value.trim().length < 10) {
          return "Message must be at least 10 characters long.";
        }
        return "";
      },
    },
  ];

  const validateField = (field) => {
    if (!field.input || !field.errorEl) return true;
    const message = field.validate(field.input.value);
    field.errorEl.textContent = message;
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
      return false;
    }
    field.input.removeAttribute("aria-invalid");
    return true;
  };

  // Validate individual fields on blur and clear error as user fixes input
  fields.forEach((field) => {
    if (!field.input) return;
    field.input.addEventListener("blur", () => validateField(field));
    field.input.addEventListener("input", () => {
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    statusBanner.className = "form-status";
    statusBanner.textContent = "";

    let firstInvalidInput = null;
    let errorCount = 0;

    fields.forEach((field) => {
      const valid = validateField(field);
      if (!valid) {
        errorCount += 1;
        if (!firstInvalidInput) {
          firstInvalidInput = field.input;
        }
      }
    });

    if (errorCount > 0) {
      statusBanner.classList.add("is-error");
      statusBanner.textContent = `Please fix ${errorCount} validation ${
        errorCount === 1 ? "error" : "errors"
      } highlighted below before submitting.`;
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    const senderName = fields[0].input.value.trim();
    form.reset();
    fields.forEach((field) => {
      if (field.input) field.input.removeAttribute("aria-invalid");
      if (field.errorEl) field.errorEl.textContent = "";
    });

    statusBanner.classList.add("is-success");
    statusBanner.textContent = `Thank you, ${senderName}. Your message has been validated and prepared locally (static demo form—no server endpoint is connected).`;
  });
}
