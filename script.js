/* ==========================================
   DEEPAK GUPTA - PROFESSIONAL PORTFOLIO
   FINAL JAVASCRIPT
========================================== */


/* ==========================================
   1. SKILLS DATA
========================================== */

const SKILLS = [

    {
        name: "HTML5",
        category: "frontend",
        icon: "H"
    },

    {
        name: "CSS3",
        category: "frontend",
        icon: "C"
    },

    {
        name: "JavaScript",
        category: "frontend",
        icon: "JS"
    },

    {
        name: "React",
        category: "frontend",
        icon: "R"
    },

    {
        name: "Python",
        category: "backend",
        icon: "Py"
    },

    {
        name: "Node.js",
        category: "backend",
        icon: "N"
    },

    {
        name: "MongoDB",
        category: "backend",
        icon: "DB"
    },

    {
        name: "GitHub",
        category: "tools",
        icon: "G"
    },

    {
        name: "VS Code",
        category: "tools",
        icon: "VS"
    },

    {
        name: "Content Moderation",
        category: "professional",
        icon: "CM"
    },

    {
        name: "Policy Compliance",
        category: "professional",
        icon: "PC"
    },

    {
        name: "Quality Assurance",
        category: "professional",
        icon: "QA"
    },

    {
        name: "Process Improvement",
        category: "professional",
        icon: "PI"
    }

];


/* ==========================================
   2. PROJECTS DATA - FOUR PROJECTS
========================================== */

const PROJECTS = [

    // PROJECT 1
    {
        title: "Taste Heaven",

        category: "FOOD ORDERING APPLICATION",

        description:
            "A modern food-ordering web application " +
            "featuring food browsing, cart functionality, " +
            "order placement, and a responsive user interface.",

        image: "image/download.jpg",

        technologies: [
            "Web Development",
            "JavaScript",
            "Responsive UI"
        ],

        demo:
            "https://guptadeepak155.github.io/taste-Heaven/",

        github:
            "https://github.com/guptadeepak155/taste-Heaven.git"
    },

    // PROJECT 2
    {
        title: "Ramji Fruit & Veggie Shop",

        category: "E-COMMERCE APPLICATION",

        description:
            "An e-commerce application for an online " +
            "fruit and vegetable store, featuring product " +
            "categories, search functionality, and a " +
            "responsive interface.",

        image:
            "image/ChatGPT Image Nov 17, 2025, 01_59_12 PM.png",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Node.js",
            "MongoDB"
        ],

        demo:
            "https://guptadeepak155.github.io/Ramji-Fruit-Veggie-Shop/",

        github:
            "https://github.com/guptadeepak155/Ramji-Fruit-Veggie-Shop.git"
    },

    // PROJECT 3
    {
        title: "Employee Management System",

        category: "MERN STACK APPLICATION",

        description:
            "A full-stack employee management platform " +
            "designed to organize employee records, " +
            "track attendance, manage leave requests, " +
            "and generate reports. Includes administrative " +
            "functionality and role-based access.",

        image: "",

        technologies: [
            "MongoDB",
            "Express.js",
            "React",
            "Node.js"
        ],

        demo: "",

        github:
            "https://github.com/guptadeepak155/Employee-Management-System"
    },

    // PROJECT 4
    {
        title: "Society Management System",

        category: "WEB APPLICATION",

        description:
            "A society management project featuring " +
            "modules for resident records, notices, " +
            "complaints, and payment-related administration.",

        image: "",

        technologies: [
            "PHP",
            "HTML",
            "CSS",
            "SQL"
        ],

        demo: "",

        github:
            "https://github.com/guptadeepak155/Society-Management-System"
    }

];


/* ==========================================
   3. INITIALIZE WEBSITE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       COPYRIGHT YEAR
    ====================================== */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* ======================================
       MOBILE NAVIGATION
    ====================================== */

    const menuToggle =
        document.querySelector(".menu-toggle");

    const navLinks =
        document.querySelector(".nav-links");

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.textContent = "☰";
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent =
                isOpen ? "✕" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

    }


    /* ======================================
       RENDER SKILLS
    ====================================== */

    const skillsGrid =
        document.getElementById("skillsGrid");

    function renderSkills(filter = "all") {

        if (!skillsGrid) return;

        skillsGrid.replaceChildren();

        const filteredSkills = SKILLS.filter(skill => {

            return (
                filter === "all" ||
                skill.category === filter
            );

        });

        filteredSkills.forEach(skill => {

            const card =
                document.createElement("div");

            card.className = "skill-card";

            const icon =
                document.createElement("div");

            icon.className = "skill-icon";
            icon.textContent = skill.icon;

            const title =
                document.createElement("h3");

            title.textContent = skill.name;

            card.append(icon, title);

            skillsGrid.appendChild(card);

        });

    }

    renderSkills();


    /* ======================================
       SKILL FILTER BUTTONS
    ====================================== */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

                btn.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });

            button.classList.add("active");

            button.setAttribute(
                "aria-pressed",
                "true"
            );

            renderSkills(button.dataset.filter);

        });

    });


    /* ======================================
       RENDER FOUR PROJECTS
    ====================================== */

    const projectsGrid =
        document.getElementById("projectsGrid");

    if (projectsGrid) {

        projectsGrid.replaceChildren();

        PROJECTS.forEach(project => {

            // Project card
            const card =
                document.createElement("article");

            card.className = "project-card";


            // Project image container
            const imageBox =
                document.createElement("div");

            imageBox.className = "project-image";


            // Image or placeholder
            if (project.image) {

                const image =
                    document.createElement("img");

                image.src = project.image;

                image.alt =
                    project.title + " preview";

                image.loading = "lazy";

                imageBox.appendChild(image);

            } else {

                const placeholder =
                    document.createElement("div");

                placeholder.className =
                    "project-placeholder";

                placeholder.textContent =
                    project.title;

                imageBox.appendChild(placeholder);

            }


            // Project content
            const content =
                document.createElement("div");

            content.className = "project-content";


            // Category
            const category =
                document.createElement("span");

            category.className = "project-category";

            category.textContent =
                project.category;


            // Title
            const title =
                document.createElement("h3");

            title.textContent = project.title;


            // Description
            const description =
                document.createElement("p");

            description.textContent =
                project.description;


            // Technologies
            const techBox =
                document.createElement("div");

            techBox.className = "project-tech";

            project.technologies.forEach(tech => {

                const tag =
                    document.createElement("span");

                tag.textContent = tech;

                techBox.appendChild(tag);

            });


            // Project links
            const links =
                document.createElement("div");

            links.className = "project-links";


            // Live demo link
            if (project.demo) {

                const demo =
                    document.createElement("a");

                demo.href = project.demo;

                demo.target = "_blank";

                demo.rel =
                    "noopener noreferrer";

                demo.textContent =
                    "Live Demo ↗";

                links.appendChild(demo);

            }


            // GitHub source code link
            if (project.github) {

                const repo =
                    document.createElement("a");

                repo.href = project.github;

                repo.target = "_blank";

                repo.rel =
                    "noopener noreferrer";

                repo.textContent =
                    "Source Code ↗";

                links.appendChild(repo);

            }


            // Assemble project card
            content.append(
                category,
                title,
                description,
                techBox,
                links
            );

            card.append(
                imageBox,
                content
            );

            projectsGrid.appendChild(card);

        });

    }


    /* ======================================
       CONTACT FORM
    ====================================== */

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const name =
                document.getElementById("contactName")
                    .value.trim();

            const email =
                document.getElementById("contactEmail")
                    .value.trim();

            const subject =
                document.getElementById("contactSubject")
                    .value.trim();

            const message =
                document.getElementById("contactMessage")
                    .value.trim();

            const status =
                document.getElementById("contactStatus");

            if (!name || !email || !subject || !message) {

                if (status) {
                    status.textContent =
                        "Please complete all fields.";
                }

                return;
            }

            const body =
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`;

            const mailto =
                "mailto:deepakgupta15505@gmail.com" +
                "?subject=" +
                encodeURIComponent(subject) +
                "&body=" +
                encodeURIComponent(body);

            if (status) {
                status.textContent =
                    "Opening your email application. Please send the message there.";
            }

            window.location.href = mailto;

        });

    }


    /* ======================================
       BACK TO TOP BUTTON
    ====================================== */

    const backToTop =
        document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 450
            );

        }, { passive: true });

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* ======================================
       TYPING ANIMATION
    ====================================== */

    const typingElement =
        document.getElementById("typing-text");

    if (typingElement) {

        const roles = [
            "Web Developer",
            "Python Enthusiast",
            "IT Graduate",
            "Trust & Safety Professional"
        ];

        const reducedMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        if (reducedMotion) {

            typingElement.textContent = roles[0];

        } else {

            let roleIndex = 0;
            let charIndex = 0;
            let deleting = false;

            function typingEffect() {

                const currentRole = roles[roleIndex];

                charIndex += deleting ? -1 : 1;

                typingElement.textContent =
                    currentRole.slice(0, charIndex);

                let speed = deleting ? 45 : 90;

                if (
                    !deleting &&
                    charIndex === currentRole.length
                ) {

                    deleting = true;
                    speed = 1500;

                }

                if (
                    deleting &&
                    charIndex === 0
                ) {

                    deleting = false;

                    roleIndex =
                        (roleIndex + 1) % roles.length;

                    speed = 350;

                }

                setTimeout(typingEffect, speed);

            }

            typingEffect();

        }

    }

});
