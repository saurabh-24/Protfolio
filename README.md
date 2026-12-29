# Personal Portfolio Website

A lightweight, zero-dependency static portfolio website built with semantic HTML, modern CSS (with light/dark theme toggle), and vanilla JavaScript.

## Project Structure

```text
portfolio-site/
├── index.html                   # Page layout and semantic structure
├── css/styles.css               # Responsive styles & light/dark theme variables
├── js/config.js                 # Edit this file to customize all your content
├── js/main.js                   # Dynamic rendering, theme toggle, project filters, contact form
├── assets/
│   ├── favicon.svg              # Site favicon
│   └── avatar-placeholder.svg   # Replace with your own photo (e.g., assets/photo.jpg)
├── netlify.toml                 # Security headers & build config for Netlify
└── vercel.json                  # Clean URLs & security headers for Vercel
```

## 1. Customize Your Content

1. Open `js/config.js` and replace the bracketed placeholders (`[Your Name]`, `[Your Role / Title]`, projects, experience, skills, social links, and `email`).
2. Replace `assets/avatar-placeholder.svg` with your own photo (and update `avatarUrl` in `js/config.js`).
3. Optional: Place your resume PDF in `assets/resume.pdf` and set `resumeUrl: "assets/resume.pdf"` in `js/config.js`.
4. Optional: To receive form submissions directly without opening an email client, create a free form at Formspree and paste your endpoint into `formspreeEndpoint` in `js/config.js`.

## 2. Preview Locally

Open `index.html` directly in a browser, or run a local server from the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Deploy

- **Netlify Drop (Fastest):** Go to `app.netlify.com/drop` and drag-and-drop the extracted `portfolio-site` folder.
- **Vercel:** Push this folder to GitHub, import the repository in Vercel, and deploy (no build command needed).
- **GitHub Pages:** Push to a GitHub repository, open **Settings → Pages**, select the `main` branch and `/ (root)` folder, and click **Save**.
