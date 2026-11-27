/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * Updated with all differences across your CVs (Full Stack, Back-End,
 * Front-End, Junior Front-End, and IT Admin CVs).
 * Items marked with [PLACEHOLDER] indicate URLs/details not present in the CVs.
 * ============================================================================
 */
const PORTFOLIO_DATA = {
  profile: {
    name: "Yousef Karam",
    monogram: "YK",
    role: "Full Stack Developer (.NET & Node.js)",
    location: "Giza, Egypt",
    availability: "Full-stack developer",
    email: "Karamyousef925@gmail.com",
    phone: "+20 1555398062",
    photo: {
      src: "Yousef Karam Vice IT.jpg",
      alt: "Portrait of Yousef Karam, Full Stack Developer wearing a dark navy suit and glasses",
      caption: "B.Sc. Computer Science — Ain Shams University"
    },
    cvDownload: {
      label: "Download CV",
      url: "https://docs.google.com/document/d/1qP-IIqZ2PFJUQy5mNv-m4R_ta3fVMiEcHZQ4uQwBck4/edit?usp=sharing",
      isPlaceholder: false
    },
    valueProposition:
      "Full Stack Developer and Computer Science student at Ain Shams University with hands-on experience designing RESTful APIs, relational databases, and responsive Arabic-first (RTL) interfaces — delivering real-world freelance applications and 60+ endpoint platforms from requirements gathering to deployment.",
    summary:
      "Full Stack Developer and Computer Science student at Ain Shams University with over a year of experience delivering real-world freelance web applications, designing relational databases, and building responsive, Arabic-first (RTL) interfaces. Proficient in ASP.NET Core, Node.js/Express.js, RESTful API development, Entity Framework Core, SQL Server, PostgreSQL, JavaScript/TypeScript, and Angular. Built a 60+ endpoint platform with PostgreSQL transactions, MFA security, and live analytics dashboards alongside full-time IT infrastructure administration at DMS. Strong foundation in OOP, SOLID principles, design patterns, debugging, and Git/Agile workflows; currently expanding skills in PHP/Laravel, FastAPI, React, and Next.js.",
    corePillars: [
      "ASP.NET Core & Node.js / Express.js",
      "RESTful APIs, SQL Server & PostgreSQL",
      "Angular & Arabic-First (RTL) Responsive UI",
      "Security (MFA, CSRF, RBAC & Audit Logging)",
      "OOP, SOLID & Clean Architecture",
      "IT Infrastructure & Active Directory"
    ],
    socials: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/yousef-karam-856792215",
        isPlaceholder: false
      },
      {
        label: "GitHub",
        url: "https://github.com/YousefKaram5824",
        isPlaceholder: false
      },
      {
        label: "Email",
        url: "mailto:Karamyousef925@gmail.com",
        isPlaceholder: false
      }
    ]
  },

  experience: [
    {
      id: "sanad",
      role: "Full Stack Developer",
      organization: "SANAD - Donation & Beneficiary Management Platform",
      period: "Aug 2026 - Sep 2026",
      engagementType: "Personal Project",
      category: "fullstack",
      isProject: true,
      isClientWork: false,
      summary:
        "Built an Arabic-first (RTL) platform managing the full in-kind aid lifecycle across 15 relational tables, 60+ REST endpoints, atomic PostgreSQL inventory transactions, TOTP MFA authentication, rule-based + Gemini API beneficiary scoring, and 14 integration test suites.",
      bullets: [
        "Built an Arabic-first (RTL) platform managing the full in-kind aid lifecycle, from donations and inventory to beneficiary verification and field distribution, with 15 relational tables, 60+ REST endpoints, and a live admin dashboard with analytics.",
        "Implemented atomic distribution workflows using PostgreSQL transactions and row-level locking (SELECT ... FOR UPDATE) to deduct inventory, block over-distribution, and restore stock automatically on cancellation.",
        "Designed a secure authentication layer with HttpOnly session cookies, CSRF protection, scrypt password hashing, rate limiting, email verification, and TOTP-based MFA with AES-256-GCM encrypted secrets and recovery codes, plus role-based access for admin, donor, and beneficiary users.",
        "Built a rule-based recommendation engine that scores beneficiary priority (income, family size, health, urgent needs, 30-day duplicate-support detection, inventory matching) and integrated the Gemini API to extract structured data from Arabic case notes, with a timeout and local NLP fallback and human-in-the-loop review.",
        "Protected sensitive data through Egyptian national ID validation and masking, input validation, and audit logging, and wrote 14 integration test suites with Node's built-in test runner covering auth, MFA, RBAC, distributions, AI extraction, and reporting."
      ],
      technologies: [
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "EJS",
        "JavaScript (Vanilla)",
        "HTML5",
        "CSS3",
        "Google Gemini API",
        "Nodemailer",
        "GitHub Actions"
      ],
      links: [
        { label: "GitHub Repo", url: "https://github.com/manar765/SANAD.git", isPlaceholder: false }
      ]
    },
    {
      id: "sphinx-cure",
      role: "Full Stack Developer (Freelance)",
      organization: "Sphinx-Cure - Medical Center Management System",
      period: "Jan 2026 - Present",
      engagementType: "Freelance",
      category: "dotnet",
      isProject: true,
      isClientWork: true,
      summary:
        "Delivered a production-ready medical center management system handling patient records, digital prescriptions, and role-based clinic workflows.",
      bullets: [
        "Delivered a full production-ready medical center management system to a real client, handling the complete SDLC from requirements gathering with the clinic owner to deployment.",
        "Built a patient records management module enabling staff to create, update, and retrieve medical histories, prescriptions, and clinical notes for each patient.",
        "Implemented a prescription management feature allowing medical staff to issue and track medication orders digitally, reducing paperwork and errors.",
        "Developed role-based access control distinguishing between administrative staff and medical staff with different data access privileges.",
        "Maintained direct communication with the hospital owner throughout development, translating clinical workflows into software features."
      ],
      technologies: [
        "ASP.NET Core",
        "MVC",
        "SQL Server",
        "Entity Framework Core",
        "C#",
        "Bootstrap",
        "HTML5",
        "CSS3"
      ],
      links: [
        { label: "GitHub Repo", url: "https://github.com/YousefKaram5824/archiving-system.git", isPlaceholder: false }
      ]
    },
    {
      id: "dms-it-admin",
      role: "IT Administrator",
      organization: "DMS",
      period: "Feb 2024 - Present",
      engagementType: "Full-time",
      category: "it-admin",
      isProject: false,
      isClientWork: false,
      summary:
        "Managing day-to-day IT infrastructure operations, Active Directory administration, network reliability, technical support, and system security.",
      bullets: [
        "Managed day-to-day IT infrastructure operations, including servers, workstations, and network devices, ensuring high availability and minimal downtime.",
        "Administered user accounts, permissions, and Active Directory, handling onboarding and offboarding across the organization.",
        "Provided technical support and troubleshooting for hardware, software, and network issues, resolving employee IT requests in a timely manner.",
        "Maintained system security and reliability through regular backups, software updates, and access control policies."
      ],
      technologies: [
        "Windows Server",
        "Active Directory",
        "Networking (TCP/IP, DNS, DHCP)",
        "Hardware & Software Troubleshooting"
      ],
      links: []
    },
    {
      id: "os-simulator",
      role: "Systems Developer",
      organization: "OS Simulator - Operating System Simulation",
      period: "Sep 2025 - Dec 2025",
      engagementType: "Academic Project",
      category: "systems",
      isProject: true,
      isClientWork: false,
      summary:
        "Engineered low-level process management, inter-process shared memory, and user-space dynamic memory allocation in C.",
      bullets: [
        "Contributed to a team-based OS simulation implementing process management, CPU scheduling, and resource allocation.",
        "Designed and implemented the Shared Memory subsystem enabling safe inter-process communication.",
        "Built the User Heap memory manager handling dynamic memory allocation and deallocation for user-space processes."
      ],
      technologies: ["C", "Low-level Memory Management", "Process Scheduling"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/YousefKaram5824/OS-project.git", isPlaceholder: false }
      ]
    },
    {
      id: "kindergarten-ms",
      role: "Full Stack Developer (Freelance)",
      organization: "Kindergarten Management System",
      period: "Jun 2025 - Sep 2025",
      engagementType: "Freelance - Delivered to Client",
      category: "systems",
      isProject: true,
      isClientWork: true,
      summary:
        "Managed the full project lifecycle to deliver an operational management suite covering student enrollment, attendance, inventory, sales, and child financial balances.",
      bullets: [
        "Delivered a complete kindergarten management system to a real client, managing the full project lifecycle including client meetings, development, and handover.",
        "Built student enrollment and profile management with visit tracking and attendance records per child.",
        "Implemented inventory and sales management to handle supplies and daily transactions.",
        "Developed a financial records module tracking payments and outstanding balances per child, giving the client clear financial visibility."
      ],
      technologies: ["Python", "Flet", "Alembic", "SQLite"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/YousefKaram5824/kindergarten-project.git", isPlaceholder: false }
      ]
    },
    {
      id: "motorak",
      role: "Full Stack Developer",
      organization: "Motorak - Car Showroom Web Application",
      period: "Jan 2025 - Mar 2025",
      engagementType: "Personal Project",
      category: "dotnet",
      isProject: true,
      isClientWork: false,
      summary:
        "Architected a multi-role car showroom and workshop platform supporting Admins, Mechanics, and Buyers using MVC, Repository pattern, and SOLID principles.",
      bullets: [
        "Designed and implemented a multi-role web application with role-based access control for three user types: Admin, Mechanic, and Buyer.",
        "Built a complete car listing and sales management module enabling admins to manage inventory and buyers to browse and purchase vehicles.",
        "Developed a service and repair tracking system linking each vehicle to specific services and assigned mechanics, supporting end-to-end workflow management.",
        "Applied MVC architecture, Repository design pattern, and SOLID principles across the full stack."
      ],
      technologies: [
        "ASP.NET Core",
        "MVC",
        "SQL Server",
        "Entity Framework Core",
        "C#",
        "Bootstrap",
        "HTML5",
        "CSS3"
      ],
      links: [
        { label: "[PLACEHOLDER: Live Demo]", url: "#contact", isPlaceholder: true },
        { label: "[PLACEHOLDER: GitHub Repo]", url: "#contact", isPlaceholder: true }
      ]
    }
  ],

  skills: [
    {
      category: "Languages",
      items: ["C#", "JavaScript", "TypeScript", "Python", "SQL", "C++", "C"]
    },
    {
      category: "Backend",
      items: [
        "ASP.NET Core",
        "Web API",
        "REST API",
        "MVC",
        "Entity Framework Core",
        "LINQ",
        "ADO.NET",
        "Dapper",
        "SignalR",
        "Node.js",
        "Express.js"
      ]
    },
    {
      category: "Frontend",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "Angular",
        "Bootstrap",
        "Blazor",
        "jQuery",
        "AJAX",
        "EJS",
        "Arabic RTL / Localization",
        "Responsive Design"
      ]
    },
    {
      category: "Databases",
      items: ["SQL Server", "PostgreSQL", "MongoDB", "SQLite"]
    },
    {
      category: "Principles",
      items: [
        "OOP",
        "SOLID Principles",
        "Clean Architecture",
        "Design Patterns (Repository, Factory, MVC)",
        "Unit Testing"
      ]
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "GitHub Actions", "Agile/Scrum", "Jira", "UML", "XML", "Swagger / OpenAPI"]
    },
    {
      category: "IT Administration",
      items: [
        "Windows Server",
        "Active Directory",
        "Networking (TCP/IP, DNS, DHCP)",
        "System Administration",
        "Technical Support",
        "Hardware & Software Troubleshooting"
      ]
    },
    {
      category: "Currently Learning",
      items: ["PHP / Laravel", "FastAPI", "React", "Next.js"]
    }
  ],

  education: [
    {
      degree: "Bachelor of Science - Computer Science (Information Systems)",
      institution: "Ain Shams University - Faculty of Computer and Information Science",
      period: "Sep 2024 - 2027",
      gpa: "3.233 / 4.0"
    }
  ],

  certifications: [
    "[PLACEHOLDER: Add Certifications if applicable]"
  ],

  languages: [
    { name: "Arabic", proficiency: "Native" },
    { name: "English", proficiency: "Professional Working Proficiency" }
  ]
};

/* ============================================================================
   DOM Rendering & Interactive Behavior
   ============================================================================ */
(function initPortfolio() {
  const { profile, experience, skills, education, certifications, languages } = PORTFOLIO_DATA;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function renderProfile() {
    document.getElementById("nav-name").textContent = profile.name;
    document.getElementById("nav-role").textContent = profile.role;
    document.getElementById("hero-location").textContent = profile.location;
    document.getElementById("hero-availability").textContent = profile.availability;
    document.getElementById("hero-name").textContent = profile.name;
    document.getElementById("hero-role").textContent = profile.role;
    document.getElementById("hero-value-prop").textContent = profile.valueProposition;

    const photo = document.getElementById("hero-photo");
    photo.src = profile.photo.src;
    photo.alt = profile.photo.alt;
    document.getElementById("hero-caption").textContent = profile.photo.caption;

    const cvBtn = document.getElementById("hero-cv-btn");
    document.getElementById("hero-cv-label").textContent = profile.cvDownload.label;
    cvBtn.href = profile.cvDownload.url;
    if (profile.cvDownload.isPlaceholder) {
      cvBtn.removeAttribute("download");
      cvBtn.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("Placeholder link: Replace profile.cvDownload.url in script.js with your CV PDF path.");
      });
    } else if (/^https?:\/\//.test(profile.cvDownload.url)) {
      cvBtn.removeAttribute("download");
      cvBtn.setAttribute("target", "_blank");
      cvBtn.setAttribute("rel", "noopener noreferrer");
    }

    const renderSocialLinks = (containerId) => {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.innerHTML = profile.socials
        .map((social) => {
          const badge = social.isPlaceholder
            ? `<span class="placeholder-tag">${social.placeholderText}</span>`
            : "";
          return `
            <a
              href="${social.url}"
              class="social-pill"
              ${social.isPlaceholder ? 'data-placeholder="true"' : 'target="_blank" rel="noopener noreferrer"'}
            >
              <span>${social.label}</span>
              ${badge}
            </a>
          `;
        })
        .join("");

      container.querySelectorAll('[data-placeholder="true"]').forEach((link) => {
        link.addEventListener("click", (event) => {
          event.preventDefault();
          showToast("Placeholder URL: Update profile.socials in script.js with your profile link.");
        });
      });
    };

    renderSocialLinks("hero-socials");
    renderSocialLinks("footer-socials");
  }

  function renderAbout() {
    document.getElementById("about-summary").textContent = profile.summary;

    const pillarsContainer = document.getElementById("about-pillars");
    pillarsContainer.innerHTML = profile.corePillars
      .map((pillar) => `<span class="pillar-chip">${pillar}</span>`)
      .join("");

    const edu = education[0];
    const facts = [
      { term: "Location", detail: profile.location },
      { term: "Current Role", detail: "IT Administrator at DMS (Full-time) & Freelance Full Stack Developer" },
      { term: "Education", detail: `${edu.degree} (${edu.period})` },
      { term: "University", detail: edu.institution },
      { term: "GPA", detail: edu.gpa },
      { term: "Languages", detail: languages.map((l) => `${l.name} (${l.proficiency})`).join(" • ") }
    ];

    document.getElementById("about-facts").innerHTML = facts
      .map(
        (item) => `
          <div class="meta-item">
            <dt>${item.term}</dt>
            <dd>${item.detail}</dd>
          </div>
        `
      )
      .join("");
  }

  function renderExperience() {
    const timeline = document.getElementById("experience-timeline");
    timeline.innerHTML = experience
      .map(
        (item) => `
          <article class="card timeline-item">
            <span class="timeline-marker" aria-hidden="true"></span>
            <div class="timeline-header">
              <div>
                <h3 class="timeline-role">${item.role}</h3>
                <p class="timeline-org">${item.organization}</p>
              </div>
              <div class="timeline-meta">
                <span class="date-badge">${item.period}</span>
                <span class="type-badge">${item.engagementType}</span>
              </div>
            </div>
            <ul class="impact-list">
              ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
            </ul>
            <div class="tech-tags" aria-label="Technologies used">
              ${item.technologies.map((tech) => `<span class="tech-tag">${tech}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderProjects(activeFilter = "all") {
    const filterContainer = document.getElementById("project-filters");
    const filters = [
      { id: "all", label: "All Projects" },
      { id: "client", label: "Client / Freelance" },
      { id: "fullstack", label: "Node.js & PostgreSQL" },
      { id: "dotnet", label: ".NET Stack" },
      { id: "systems", label: "Python & Systems" }
    ];

    filterContainer.innerHTML = filters
      .map(
        (f) => `
          <button
            type="button"
            class="filter-btn ${activeFilter === f.id ? "is-active" : ""}"
            data-filter="${f.id}"
            aria-pressed="${activeFilter === f.id}"
          >
            ${f.label}
          </button>
        `
      )
      .join("");

    filterContainer.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderProjects(btn.dataset.filter);
      });
    });

    const projectItems = experience.filter((item) => item.isProject);
    const filtered = projectItems.filter((project) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "client") return project.isClientWork;
      return project.category === activeFilter;
    });

    const grid = document.getElementById("projects-grid");
    grid.innerHTML = filtered
      .map(
        (project) => `
          <article class="card project-card">
            <div>
              <div class="project-top">
                <span class="type-badge">${project.engagementType}</span>
                <span class="date-badge">${project.period}</span>
              </div>
              <h3 class="project-title">${project.organization}</h3>
              <p class="project-role">${project.role}</p>
              <p class="project-outcome">${project.summary}</p>
              <ul class="project-highlights">
                ${project.bullets.slice(0, 3).map((b) => `<li>${b}</li>`).join("")}
              </ul>
            </div>

            <div>
              <div class="tech-tags" aria-label="Tools used">
                ${project.technologies.map((tech) => `<span class="tech-tag">${tech}</span>`).join("")}
              </div>

              <div class="project-footer">
                ${project.links
                  .map(
                    (link) => `
                      <a
                        href="${link.url}"
                        class="project-link-btn ${link.isPlaceholder ? "is-placeholder" : ""}"
                        ${link.isPlaceholder ? 'data-placeholder="true"' : 'target="_blank" rel="noopener noreferrer"'}
                      >
                        <span>${link.label}</span>
                      </a>
                    `
                  )
                  .join("")}
              </div>
            </div>
          </article>
        `
      )
      .join("");

    grid.querySelectorAll('[data-placeholder="true"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("Placeholder link: Add your project URL inside PORTFOLIO_DATA.experience in script.js.");
      });
    });
  }

  function renderSkillsAndEducation() {
    document.getElementById("skills-grid").innerHTML = skills
      .map(
        (group) => `
          <article class="card skill-group-card">
            <h4 class="skill-group-title">${group.category}</h4>
            <div class="tech-tags">
              ${group.items.map((skill) => `<span class="tech-tag">${skill}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");

    const eduCards = education
      .map(
        (edu) => `
          <article class="card">
            <h4 class="edu-degree">${edu.degree}</h4>
            <p class="edu-school">${edu.institution}</p>
            <div class="edu-badges">
              <span class="date-badge">${edu.period}</span>
              <span class="type-badge">GPA: ${edu.gpa}</span>
            </div>
          </article>
        `
      )
      .join("");

    const certCard = `
      <article class="card">
        <h4 class="card-heading">Certifications</h4>
        <div class="tech-tags">
          ${certifications.map((cert) => `<span class="placeholder-tag">${cert}</span>`).join("")}
        </div>
      </article>
    `;

    const langCard = `
      <article class="card">
        <h4 class="card-heading">Languages</h4>
        <ul class="language-list">
          ${languages
            .map(
              (lang) => `
                <li class="language-item">
                  <strong>${lang.name}</strong>
                  <span class="language-level">${lang.proficiency}</span>
                </li>
              `
            )
            .join("")}
        </ul>
      </article>
    `;

    document.getElementById("education-container").innerHTML = eduCards + certCard + langCard;
  }

  function renderContactFooter() {
    const methods = [
      {
        label: "Email",
        value: profile.email,
        href: `mailto:${profile.email}`,
        copyable: true
      },
      {
        label: "Phone",
        value: profile.phone,
        href: `tel:${profile.phone.replace(/\s+/g, "")}`,
        copyable: false
      },
      {
        label: "Location",
        value: profile.location,
        href: null,
        copyable: false
      }
    ];

    document.getElementById("contact-methods").innerHTML = methods
      .map(
        (m) => `
          <div class="contact-item">
            <div>
              <span class="contact-item-label">${m.label}</span>
              ${
                m.href
                  ? `<a href="${m.href}" class="contact-item-value">${m.value}</a>`
                  : `<span class="contact-item-value">${m.value}</span>`
              }
            </div>
            ${
              m.copyable
                ? `<button type="button" class="copy-btn" id="copy-email-btn">Copy Email</button>`
                : ""
            }
          </div>
        `
      )
      .join("");

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          copyBtn.textContent = "Copied!";
          showToast(`Copied ${profile.email} to clipboard.`);
          setTimeout(() => {
            copyBtn.textContent = "Copy Email";
          }, 2200);
        } catch {
          showToast(`Email: ${profile.email}`);
        }
      });
    }

    const contactForm = document.getElementById("contact-form");
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const subject = document.getElementById("sender-subject").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      if (!name || !email || !subject || !message) {
        showToast("Please fill in all fields before sending.");
        return;
      }

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      showToast("Opening your email client...");
    });

    document.getElementById("footer-copyright").textContent =
      `© ${new Date().getFullYear()} ${profile.name}. Built with semantic HTML, CSS, and JavaScript.`;
  }

  function setupNavigationAndTheme() {
    const themeToggle = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("yk-portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }

    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("yk-portfolio-theme", next);
    });

    const menuBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    menuBtn.addEventListener("click", () => {
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isExpanded));
      drawer.hidden = isExpanded;
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        drawer.hidden = true;
      });
    });

    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                "is-active",
                link.getAttribute("href") === `#${entry.target.id}`
              );
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  renderProfile();
  renderAbout();
  renderExperience();
  renderProjects("all");
  renderSkillsAndEducation();
  renderContactFooter();
  setupNavigationAndTheme();
})();
