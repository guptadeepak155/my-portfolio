const SKILLS = [
  { name: "HTML5", category: "frontend", icon: "H" },
  { name: "CSS3", category: "frontend", icon: "C" },
  { name: "JavaScript", category: "frontend", icon: "JS" },
  { name: "React", category: "frontend", icon: "R" },
  { name: "Python", category: "backend", icon: "Py" },
  { name: "Node.js", category: "backend", icon: "N" },
  { name: "MongoDB", category: "backend", icon: "DB" },
  { name: "GitHub", category: "tools", icon: "G" },
  { name: "VS Code", category: "tools", icon: "VS" },
  { name: "Content Moderation", category: "professional", icon: "CM" },
  { name: "Policy Compliance", category: "professional", icon: "PC" },
  { name: "Quality Assurance", category: "professional", icon: "QA" },
  { name: "Process Improvement", category: "professional", icon: "PI" }
];

const PROJECTS = [
  {
    title: "Taste Heaven",
    category: "WEB PROJECT",
    description: "A restaurant-themed website with a user-friendly interface.",
    image: "image/download.jpg",
    technologies: ["Web Development", "Responsive UI"],
    demo: "https://guptadeepak155.github.io/taste-Heaven/",
    github: "https://github.com/guptadeepak155/taste-Heaven.git"
  },
  {
    title: "Ramji Fruit & Veggie Shop",
    category: "E-COMMERCE PROJECT",
    description: "An online fruit and vegetable shop project focused on usability.",
    image: "image/ChatGPT Image Nov 17, 2025, 01_59_12 PM.png",
    technologies: ["E-Commerce", "Web Development"],
    demo: "https://guptadeepak155.github.io/Ramji-Fruit-Veggie-Shop/",
    github: "https://github.com/guptadeepak155/Ramji-Fruit-Veggie-Shop.git"
  }
];

document.addEventListener("DOMContentLoaded", () => {

  // Copyright year
  document.querySelectorAll("#year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  function closeMenu() {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Skills
  const skillsGrid = document.getElementById("skillsGrid");

  function renderSkills(filter = "all") {
    if (!skillsGrid) return;

    skillsGrid.replaceChildren();

    SKILLS.filter(skill =>
      filter === "all" || skill.category === filter
    ).forEach(skill => {
      const card = document.createElement("div");
      card.className = "skill-card";

      const icon = document.createElement("div");
      icon.className = "skill-icon";
      icon.textContent = skill.icon;

      const title = document.createElement("h3");
      title.textContent = skill.name;

      card.append(icon, title);
      skillsGrid.appendChild(card);
    });
  }

  renderSkills();

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      renderSkills(button.dataset.filter);
    });
  });

  // Projects
  const projectsGrid = document.getElementById("projectsGrid");

  if (projectsGrid) {
    PROJECTS.forEach(project => {
      const card = document.createElement("article");
      card.className = "project-card";

      const imageBox = document.createElement("div");
      imageBox.className = "project-image";

      const image = document.createElement("img");
      image.src = project.image;
      image.alt = project.title + " preview";
      image.loading = "lazy";
      imageBox.appendChild(image);

      const content = document.createElement("div");
      content.className = "project-content";

      const category = document.createElement("span");
      category.className = "project-category";
      category.textContent = project.category;

      const title = document.createElement("h3");
      title.textContent = project.title;

      const description = document.createElement("p");
      description.textContent = project.description;

      const techBox = document.createElement("div");
      techBox.className = "project-tech";

      project.technologies.forEach(tech => {
        const tag = document.createElement("span");
        tag.textContent = tech;
        techBox.appendChild(tag);
      });

      const links = document.createElement("div");
      links.className = "project-links";

      const demo = document.createElement("a");
      demo.href = project.demo;
      demo.target = "_blank";
      demo.rel = "noopener noreferrer";
      demo.textContent = "Live Demo ↗";

      const repo = document.createElement("a");
      repo.href = project.github;
      repo.target = "_blank";
      repo.rel = "noopener noreferrer";
      repo.textContent = "Source Code ↗";

      links.append(demo, repo);
      content.append(category, title, description, techBox, links);
      card.append(imageBox, content);
      projectsGrid.appendChild(card);
    });
  }

  // Contact form
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const subject = document.getElementById("contactSubject").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      if (!name || !email || !subject || !message) return;

      const body =
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

      const url =
        "mailto:deepakgupta15505@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      document.getElementById("contactStatus").textContent =
        "Your email application will open. Please send the message there.";

      window.location.href = url;
    });
  }

  // Back to top
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("show", window.scrollY > 450);
    }, { passive: true });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Typing animation
  const typing = document.getElementById("typing-text");

  if (typing) {
    const roles = [
      "Web Developer",
      "Python Enthusiast",
      "IT Graduate",
      "Trust & Safety Professional"
    ];

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let role = 0;
      let position = 0;
      let deleting = false;

      function animate() {
        const text = roles[role];
        position += deleting ? -1 : 1;
        typing.textContent = text.slice(0, position);

        let delay = deleting ? 45 : 90;

        if (!deleting && position === text.length) {
          deleting = true;
          delay = 1500;
        }

        if (deleting && position === 0) {
          deleting = false;
          role = (role + 1) % roles.length;
          delay = 350;
        }

        setTimeout(animate, delay);
      }

      animate();
    }
  }
});
