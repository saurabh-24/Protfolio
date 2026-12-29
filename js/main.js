(function () {
  const config = window.PORTFOLIO_CONFIG;
  if (!config) return;

  const $ = (id) => document.getElementById(id);

  // Theme initialization & toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", initialTheme);

  const themeToggle = $("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  // Mobile navigation toggle
  const menuBtn = $("mobile-menu-btn");
  const navLinks = $("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hydrate basic profile content
  document.title = `${config.name} — Portfolio`;
  if ($("nav-brand")) $("nav-brand").textContent = config.name;
  if ($("hero-status")) $("hero-status").textContent = config.status;
  if ($("hero-title")) {
    $("hero-title").innerHTML = `Hi, I'm <span class="accent-text"></span>.`;
    $("hero-title").querySelector(".accent-text").textContent = config.name;
  }
  if ($("hero-role")) $("hero-role").textContent = config.role;
  if ($("hero-summary")) $("hero-summary").textContent = config.summary;
  if ($("hero-location")) $("hero-location").textContent = config.location;
  if ($("hero-avatar") && config.avatarUrl) $("hero-avatar").src = config.avatarUrl;

  const resumeLink = $("resume-link");
  if (resumeLink) {
    if (config.resumeUrl && config.resumeUrl !== "#") {
      resumeLink.href = config.resumeUrl;
    } else {
      resumeLink.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Add your resume PDF link in js/config.js (resumeUrl).");
      });
    }
  }

  // Render socials
  function renderSocials(container) {
    if (!container || !Array.isArray(config.socials)) return;
    container.innerHTML = "";
    config.socials.forEach((social) => {
      const a = document.createElement("a");
      a.className = "social-link";
      a.href = social.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = social.label;
      container.appendChild(a);
    });
  }
  renderSocials($("hero-socials"));
  renderSocials($("contact-socials"));

  // Render About section
  const aboutParagraphs = $("about-paragraphs");
  if (aboutParagraphs && config.about?.paragraphs) {
    aboutParagraphs.innerHTML = "";
    config.about.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      aboutParagraphs.appendChild(p);
    });
  }

  const aboutHighlights = $("about-highlights");
  if (aboutHighlights && config.about?.highlights) {
    aboutHighlights.innerHTML = "";
    config.about.highlights.forEach((item) => {
      const card = document.createElement("div");
      card.className = "highlight-card";
      const h3 = document.createElement("h3");
      h3.textContent = item.title;
      const p = document.createElement("p");
      p.textContent = item.description;
      card.append(h3, p);
      aboutHighlights.appendChild(card);
    });
  }

  // Render Projects + Category Filters
  const projectsGrid = $("projects-grid");
  const filtersBar = $("project-filters");
  let activeCategory = "All";

  function renderProjects(category) {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = "";
    const filtered =
      category === "All"
        ? config.projects
        : config.projects.filter((p) => p.category === category);

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const top = document.createElement("div");
      top.className = "project-top";

      const cat = document.createElement("span");
      cat.className = "project-category";
      cat.textContent = project.category;

      const year = document.createElement("span");
      year.className = "project-year";
      year.textContent = project.year || "";

      top.append(cat, year);

      const title = document.createElement("h3");
      title.textContent = project.title;

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.description;

      const tags = document.createElement("div");
      tags.className = "tag-list";
      (project.tags || []).forEach((t) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = t;
        tags.appendChild(span);
      });

      const links = document.createElement("div");
      links.className = "project-links";
      if (project.liveUrl) {
        const live = document.createElement("a");
        live.href = project.liveUrl;
        live.target = "_blank";
        live.rel = "noopener noreferrer";
        live.textContent = "Live Demo ↗";
        links.appendChild(live);
      }
      if (project.repoUrl) {
        const repo = document.createElement("a");
        repo.href = project.repoUrl;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        repo.textContent = "Source Code ↗";
        links.appendChild(repo);
      }

      card.append(top, title, desc, tags, links);
      projectsGrid.appendChild(card);
    });
  }

  if (filtersBar && Array.isArray(config.projects)) {
    const categories = ["All", ...new Set(config.projects.map((p) => p.category))];
    filtersBar.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${cat === activeCategory ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat === activeCategory));
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        filtersBar.querySelectorAll(".filter-btn").forEach((b) => {
          const isActive = b.textContent === cat;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        renderProjects(cat);
      });
      filtersBar.appendChild(btn);
    });
    renderProjects("All");
  }

  // Render Experience
  const expList = $("experience-list");
  if (expList && Array.isArray(config.experience)) {
    expList.innerHTML = "";
    config.experience.forEach((item) => {
      const article = document.createElement("article");
      article.className = "timeline-item";

      const header = document.createElement("div");
      header.className = "timeline-header";

      const left = document.createElement("div");
      const role = document.createElement("h3");
      role.className = "timeline-role";
      role.textContent = item.role;
      const org = document.createElement("span");
      org.className = "timeline-org";
      org.textContent = item.organization;
      left.append(role, org);

      const period = document.createElement("span");
      period.className = "timeline-period";
      period.textContent = item.period;

      header.append(left, period);

      const ul = document.createElement("ul");
      ul.className = "timeline-points";
      (item.points || []).forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        ul.appendChild(li);
      });

      article.append(header, ul);
      expList.appendChild(article);
    });
  }

  // Render Skills
  const skillsGrid = $("skills-grid");
  if (skillsGrid && Array.isArray(config.skills)) {
    skillsGrid.innerHTML = "";
    config.skills.forEach((skillGroup) => {
      const card = document.createElement("div");
      card.className = "skill-group";
      const h3 = document.createElement("h3");
      h3.textContent = skillGroup.group;
      const list = document.createElement("div");
      list.className = "tag-list";
      (skillGroup.items || []).forEach((item) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = item;
        list.appendChild(span);
      });
      card.append(h3, list);
      skillsGrid.appendChild(card);
    });
  }

  // Contact & Footer
  if ($("contact-intro") && config.contactIntro) {
    $("contact-intro").textContent = config.contactIntro;
  }
  const emailEl = $("contact-email");
  if (emailEl && config.email) {
    emailEl.textContent = config.email;
    emailEl.href = `mailto:${config.email}`;
  }

  if ($("footer-copy")) {
    const year = new Date().getFullYear();
    $("footer-copy").textContent = `© ${year} ${config.name}. All rights reserved.`;
  }

  // Contact form submission (Formspree if configured, otherwise mailto fallback)
  const form = $("contact-form");
  const statusEl = $("form-status");
  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("sender-name").value.trim();
      const email = $("sender-email").value.trim();
      const message = $("sender-message").value.trim();

      if (!name || !email || !message) {
        statusEl.textContent = "Please fill in your name, email, and message.";
        statusEl.className = "form-status error";
        return;
      }

      if (config.formspreeEndpoint) {
        statusEl.textContent = "Sending message...";
        statusEl.className = "form-status";
        try {
          const res = await fetch(config.formspreeEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, message })
          });
          if (res.ok) {
            statusEl.textContent = "Message sent successfully. Thank you for reaching out!";
            statusEl.className = "form-status success";
            form.reset();
          } else {
            throw new Error("Submission failed");
          }
        } catch {
          statusEl.textContent = "Could not send right now. Please email directly instead.";
          statusEl.className = "form-status error";
        }
      } else {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}
Email: ${email}

${message}`);
        window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
        statusEl.textContent = "Opening your email client with your message...";
        statusEl.className = "form-status success";
      }
    });
  }
})();
