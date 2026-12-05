# HTML5 Semantic Structure & Accessibility — Personal Portfolio

A multi-page, responsive personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **A.V. Sai Charan** (B.Tech 3rd Year, CSE (CIC), VVIT).

The project demonstrates modern semantic HTML5 landmarks, **WCAG 2.2 AA** accessibility best practices, SEO metadata (including Open Graph and JSON-LD structured data), and zero-dependency client-side performance.

---

## Folder Structure

```text
portfolio/
├── index.html          # Home page (Hero, Core Focus, Academic Snapshot, Featured Projects)
├── about.html          # Personal introduction, VVIT education details, and semantic web rationale
├── skills.html         # Technical skills grouped by domain + accessibility checklist
├── projects.html       # Project cards (Smart Garbage Reporter, IoT Fire Detection, MongoDB/Express)
├── contact.html        # Direct contact details (<address>) + accessible validated contact form
├── css/
│   └── style.css       # Mobile-first CSS3 with Grid, Flexbox, Light/Dark themes, and reduced-motion
├── js/
│   └── script.js       # Accessible mobile menu, theme persistence, and ARIA-live form validation
├── images/
│   ├── profile.jpg
│   ├── project-garbage.jpg
│   ├── project-fire.jpg
│   └── project-mern.jpg
├── assets/
│   └── favicon.svg
└── README.md
```

---

## Key Features Implemented

### 1. Semantic HTML5 Landmarks
- Every page uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`, and `<address>` appropriately.
- Strictly **one `<main>`** and **one `<h1>`** per page with sequential `h1` → `h2` → `h3` heading hierarchy.
- `<div>` elements are restricted strictly to non-semantic layout wrappers (such as `<dl>` grouping rows and grid wrappers).

### 2. WCAG 2.2 AA Accessibility
- **Skip-to-main-content link** as the first focusable element on every page (`href="#main-content"`).
- **Native HTML landmarks** without redundant ARIA roles.
- **Visible `:focus-visible` outlines** and `44px × 44px` minimum interactive target sizing.
- **Accessible mobile navigation** using `aria-expanded`, `aria-controls`, and `Escape` key handling.
- **Light & Dark Theme Toggle** using `aria-pressed`, `localStorage`, and `prefers-color-scheme` with high-contrast text ratios.
- **Accessible Contact Form** in `contact.html` with `<label for="...">`, `aria-describedby` hints and error containers, dynamic `aria-invalid`, and `aria-live="polite"` status feedback.
- **`prefers-reduced-motion`** support in `css/style.css`.

### 3. SEO & Structured Data
- Unique `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<meta name="author">`, `<meta name="robots">`, and `<link rel="canonical">`.
- Open Graph (`og:*`) tags and SVG favicon on all pages.
- JSON-LD (`Person`, `WebSite`, `AboutPage`, `WebPage`, `CollectionPage`, `ContactPage`) structured data.

---

## How to Run the Website in VS Code (Live Server)

1. Open the `portfolio/` folder in **Visual Studio Code**.
2. Install the **Live Server** extension by Ritwick Dey (if not already installed).
3. Right-click `index.html` in the VS Code Explorer and select **Open with Live Server** (or click **Go Live** in the bottom status bar).
4. Your default browser will open the site at `http://127.0.0.1:5500/index.html`.

### Alternative Local Server (Python)
If you prefer running from a terminal inside the `portfolio/` directory:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500/index.html`.

---

## How to Validate Semantic HTML (W3C Validator)

1. Go to the [W3C Markup Validation Service](https://validator.w3.org/).
2. Choose **Validate by File Upload** (or **Validate by Direct Input**).
3. Upload or paste each file (`index.html`, `about.html`, `skills.html`, `projects.html`, `contact.html`) and click **Check**.
4. Verify that each document reports **0 errors** and review any informational notices.

---

## How to Test Accessibility, SEO, and Performance with Google Lighthouse

1. Open the website via **VS Code Live Server** (or `http://localhost:5500/index.html`) in **Google Chrome** (Incognito mode is recommended so browser extensions do not skew results).
2. Press `F12` (or `Ctrl + Shift + I`) to open **Chrome DevTools**.
3. Open the **Lighthouse** tab.
4. Under **Categories**, check:
   - **Performance**
   - **Accessibility**
   - **Best Practices**
   - **SEO**
5. Choose **Mobile** or **Desktop** mode and click **Analyze page load**.
6. Repeat the audit on each of the five pages (`index.html`, `about.html`, `skills.html`, `projects.html`, `contact.html`).

### Fixing Any Reported Lighthouse Issues
- **Contrast issues**: Adjust `--text-*`, `--accent`, or `--bg-*` tokens in `css/style.css` so foreground/background contrast remains at least `4.5:1`.
- **Canonical / SEO URLs**: When deploying to a real domain (for example, GitHub Pages), update the `<link rel="canonical">` and `og:url` / JSON-LD `url` values across all five HTML files to match your live domain.
- **Image sizing / CLS**: Ensure any replacement images keep accurate `width` and `height` attributes on `<img>` tags.

---

## Customizing Personal Information

- Update name, education, location, and bio text in `index.html` and `about.html`.
- Replace `saicharan.placeholder@example.com` in `contact.html` with your real contact email, and connect `<form id="contact-form">` to a backend or form service if live email delivery is needed.
- Replace the placeholder GitHub repository URLs in `projects.html` once individual project repositories are published.
