/* ==========================================================================
   OBSIDIAN QUANTUM PORTFOLIO INTERACTIVITY
   Developer: Vaidik Chandravanshi
   ========================================================================== */

// Technical Skills Data Matrix
const skillsData = [
  {
    category: "ai",
    title: "Languages & Core",
    icon: "fa-solid fa-code",
    skills: ["Python", "JavaScript (ES6+)", "SQL", "Java", "Data Structures & Algorithms", "OOP", "ML", "DL", "Data Analysis", "Statistics", "EDA", "Feature Engineering", "NLP", "Gen AI", "LLMs", "Agentic AI"]
  },
  {
    category: "ai",
    title: "Data Science & AI",
    icon: "fa-solid fa-brain",
    skills: ["Pandas", "NumPy", "Scikit-Learn", "TensorFlow", "NLTK", "OpenCV", "Matplotlib", "Seaborn", "Model Evaluation", "Recommendation Systems", "Classification", "Regression", "Time Series Forecasting", "Predictive Analytics"]
  },
  {
    category: "backend",
    title: "MERN Stack & Backend",
    icon: "fa-solid fa-server",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Mongoose", "RESTful APIs", "JWT Authentication", "Authorization", "CRUD Operations", "MVC Architecture", "API Integration", "WebSockets"]
  },
  {
    category: "tools",
    title: "Developer Tools & Platforms",
    icon: "fa-solid fa-screwdriver-wrench",
    skills: ["Git", "GitHub", "Docker", "Postman", "MongoDB Atlas", "Jupyter Notebook", "Power BI", "Microsoft Excel", "VS Code", "Windsurf", "Cursor", "Antigravity", "GitHub Copilot"]
  },
  {
    category: "tools",
    title: "Cloud & Deployment",
    icon: "fa-solid fa-cloud-arrow-up",
    skills: ["AWS", "Firebase", "Vercel", "Netlify", "Docker", "Kubernetes", "Streamlit", "MySQL", "Tableau"]
  }
];

// Project Data Details
const projectsDetails = [
  {
    title: "IOTAUTONOMAS – AI-Based Autonomous Agriculture System",
    subtitle: "Research Project Under Dr. Mohit Gang (June 2025)",
    image: "assets/agriculture.png",
    category: "Research / IoT / AI",
    description: "Designed an AI-driven smart agriculture system integrating IoT sensors, robotics, and predictive analytics. Proposed intelligent irrigation, automated pesticide spraying, disease detection, and crop health monitoring. Integrated ESP32, Arduino, NPK, pH, EC, Moisture, GPS, and Temperature sensors to enable autonomous agricultural monitoring.",
    highlights: [
      "Integrated ESP32 & Arduino microcontrollers with multi-sensor arrays (NPK, pH, EC, Moisture, GPS, Temperature).",
      "Automated intelligent precision irrigation and targeted pesticide spraying algorithms.",
      "Implemented computer vision & predictive analytics for early-stage crop disease detection.",
      "Reduced water consumption and optimized fertilizer usage by over 30% through real-time soil telemetry."
    ],
    techStack: ["ESP32", "Arduino", "Python", "Predictive Analytics", "IoT Sensors", "Robotics", "Computer Vision"]
  },
  {
    title: "Amazon Product Recommendation System",
    subtitle: "Self Project (Jan 26)",
    image: "assets/recommendation.png",
    category: "Data Science & Machine Learning",
    description: "Developed a production-ready e-commerce recommendation engine featuring collaborative and model-based filtering algorithms. Implemented User-User Collaborative Filtering, Item-Item Collaborative Filtering, and Singular Value Decomposition (SVD) with k-Nearest Neighbors (kNN). Evaluated recommendation quality using RMSE, Precision@K, Recall@K, and F1-score.",
    highlights: [
      "Engineered matrix factorization pipelines with SVD and kNN for high-density rating predictions.",
      "Evaluated model precision with metrics: RMSE, Precision@K, Recall@K, and F1-Score.",
      "Optimized similarity matrices for sub-second item similarity lookups across large catalog datasets.",
      "Built personalized recommendation feeds handling cold-start item scenarios."
    ],
    techStack: ["Python", "Scikit-learn", "Pandas", "NumPy", "SVD", "kNN", "Collaborative Filtering"]
  },
  {
    title: "Movie Genre Classification System",
    subtitle: "Self Project (April 2024)",
    image: "assets/nlp_genre.png",
    category: "Natural Language Processing (NLP)",
    description: "Built an NLP-based movie genre prediction model trained on 20K+ movie descriptions from Kaggle dataset. Applied text preprocessing techniques including tokenization, stop-word removal, lemmatization, and stemming. Achieved 91.34% classification accuracy by optimizing a Multinomial Naïve Bayes classifier through hyperparameter tuning.",
    highlights: [
      "Trained on 20,000+ complex movie summaries & plot descriptions.",
      "Constructed custom text pre-processing pipelines (Tokenization, Stemming, Lemmatization, TF-IDF).",
      "Achieved 91.34% test classification accuracy via hyperparameter-tuned Multinomial Naïve Bayes.",
      "Developed interactive predictions for multi-genre classification tags."
    ],
    techStack: ["Python", "NLTK", "Scikit-learn", "Multinomial Naïve Bayes", "TF-IDF", "Kaggle Dataset"]
  }
];

// Initialize DOM Events
document.addEventListener("DOMContentLoaded", () => {
  renderSkills("all");
  setupSkillsFilter();
  setupProjectsFilter();
  setupNavbarScroll();
  setupThemeToggle();
  setupMobileMenu();
  setupStatsCounter();
  setupContactForm();
  setupResumeModal();
  setupScrollRevealAnimations();
  setupModalAccessibility();
  setupScrollHudAndNavSpy();
  setupRoleTelemetryTyping();
  setupHeroCardTilt();
  setupCardSpotlight();
  setupNeuralMeshCanvas();
  setupCertificatesFilter();
  setupKeyboardCardTriggers();
  setupCopyEmail();
  setupCommandPalette();
  setupCursorAuraAndMagnetics();
});

// Render Technical Skill Cards with Balanced Bento Layout
function renderSkills(categoryFilter = "all", searchQuery = "") {
  const container = document.getElementById("skills-matrix-container");
  if (!container) return;
  container.innerHTML = "";
  let renderedCount = 0;

  skillsData.forEach(group => {
    if (categoryFilter !== "all" && group.category !== categoryFilter) return;

    // Filter skill tags by search query
    const filteredSkills = group.skills.filter(s => 
      s.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (searchQuery && filteredSkills.length === 0) return;

    renderedCount++;
    const groupCard = document.createElement("div");
    groupCard.className = "skill-group-card";
    groupCard.innerHTML = `
      <div class="skill-group-header">
        <div class="skill-group-icon"><i class="${group.icon}"></i></div>
        <h3 class="skill-group-title">${group.title}</h3>
        <span class="skill-count-pill">${filteredSkills.length}</span>
      </div>
      <div class="tags-container">
        ${filteredSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join("")}
      </div>
    `;
    container.appendChild(groupCard);
  });

  container.classList.remove("bento-1", "bento-2", "bento-5");
  if (renderedCount === 5) container.classList.add("bento-5");
  else if (renderedCount === 2) container.classList.add("bento-2");
  else if (renderedCount === 1) container.classList.add("bento-1");

  if (renderedCount === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "skills-empty-state";
    const msg = document.createElement("p");
    msg.textContent = `No skills matching "${searchQuery}" in this category.`;
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn-outline";
    resetBtn.style.padding = "0.5rem 1.2rem";
    resetBtn.style.fontSize = "0.85rem";
    resetBtn.textContent = "Reset Filters";
    resetBtn.addEventListener("click", () => {
      const searchInput = document.getElementById("skill-search");
      if (searchInput) searchInput.value = "";
      document.querySelectorAll(".skill-tab").forEach(t => t.classList.toggle("active", t.getAttribute("data-category") === "all"));
      renderSkills("all", "");
    });
    emptyBox.appendChild(msg);
    emptyBox.appendChild(resetBtn);
    container.appendChild(emptyBox);
  }
}

// Setup Skill Category Tabs and Search Input
function setupSkillsFilter() {
  const tabs = document.querySelectorAll(".skill-tab");
  const searchInput = document.getElementById("skill-search");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const category = tab.getAttribute("data-category");
      renderSkills(category, searchInput ? searchInput.value : "");
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const activeTab = document.querySelector(".skill-tab.active");
      const category = activeTab ? activeTab.getAttribute("data-category") : "all";
      renderSkills(category, e.target.value);
    });
  }
}

// Setup Projects Category Filters
function setupProjectsFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const categories = card.getAttribute("data-category");
        if (filter === "all" || categories.includes(filter)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

// Verified Certificates Data Details
const certificatesDetails = [
  {
    title: "Google Analytics Certification (2026)",
    issuer: "Google",
    partners: "Google Skillshop • Google Analytics Certified",
    date: "11 December 2026 (Valid until 11 December 2027)",
    certNo: "Certificate ID: 203628025",
    image: "assets/cert_google_analytics.png",
    pdf: "assets/cert_google_analytics.pdf",
    badge: "Google Certified",
    description: "Certified in Google Analytics (2026), demonstrating proficiency in setting up data collection, configuring analytics properties, analyzing user journeys, attribution modeling, and deriving actionable insights from web and app measurement data.",
    highlights: [
      "Official Credential: Google Analytics Certification (2026)",
      "Certificate ID: 203628025 (QR-verified)",
      "Issue Date: December 11, 2026 | Expiry Date: December 11, 2027"
    ]
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (via Forage)",
    partners: "Deloitte & Forage",
    date: "12 December 2026",
    certNo: "Enrolment Code: 6b1d6800faf61708802a10b9",
    image: "assets/cert_deloitte_analytics.png",
    pdf: "assets/cert_deloitte_analytics.pdf",
    badge: "Deloitte × Forage",
    description: "Completed the Deloitte Data Analytics Job Simulation on Forage over December 2026, executing practical industry tasks in Data Analysis and Forensic Technology.",
    highlights: [
      "Practical Tasks: Data analysis & Forensic technology",
      "Signed by Tina McCreery, Chief Human Resources Officer, Deloitte",
      "Enrolment Verification Code: 6b1d6800faf61708802a10b9",
      "User Verification Code: 6b1acc1e01bade1011c0e836 | Issued by Forage"
    ]
  },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "TATA (via Forage)",
    partners: "TATA & Forage",
    date: "10 December 2026",
    certNo: "Enrolment Code: 6b1acd2b01bade1011c12560",
    image: "assets/cert_tata_genai_analytics.png",
    pdf: "assets/cert_tata_genai_analytics.pdf",
    badge: "TATA × Forage",
    description: "Completed the TATA GenAI Powered Data Analytics Job Simulation on Forage, applying generative AI and predictive modeling workflows to exploratory data analysis, delinquency risk prediction, and collections strategy.",
    highlights: [
      "Exploratory data analysis (EDA) and risk profiling",
      "Predicting delinquency with AI & Implementing an AI-driven collections strategy",
      "Business report and data storytelling for collections strategy",
      "Enrolment Code: 6b1acd2b01bade1011c12560 | User Code: 6b1acc1e01bade1011c0e836"
    ]
  },
  {
    title: "Cyber Security Consulting Simulation",
    issuer: "PwC (via Forage)",
    partners: "PwC & Forage",
    date: "12 December 2026",
    certNo: "Enrolment Code: 6b1d7d9bfaf61708802dae1a",
    image: "assets/cert_pwc_cybersecurity.png",
    pdf: "assets/cert_pwc_cybersecurity.pdf",
    badge: "PwC × Forage",
    description: "Completed the PwC Cyber Security Consulting Simulation on Forage, executing practical consulting engagements covering risk assessment, SDLC security walkthroughs, and IT General Controls (ITGC) testing.",
    highlights: [
      "Risk Assessment & Software Development Lifecycle (SDLC) Walkthrough",
      "IT General Controls (ITGC) Test of Design and Operating Effectiveness",
      "Controls Testing Summary Presentation",
      "Enrolment Code: 6b1d7d9bfaf61708802dae1a | User Code: 6b1acc1e01bade1011c0e836"
    ]
  },
  {
    title: "Cybersecurity Analyst Job Simulation",
    issuer: "TATA (via Forage)",
    partners: "TATA & Forage",
    date: "12 December 2026",
    certNo: "Enrolment Code: 6b1d6af3aa2c40985584a573",
    image: "assets/cert_tata_cybersecurity.png",
    pdf: "assets/cert_tata_cybersecurity.pdf",
    badge: "TATA × Forage",
    description: "Completed the TATA Cybersecurity Analyst Job Simulation on Forage, focusing on Identity and Access Management (IAM) strategy, custom IAM architecture, and enterprise platform integration.",
    highlights: [
      "Identity and access management (IAM) fundamentals & IAM strategy assessment",
      "Crafting custom IAM solutions & Platform integration",
      "Enrolment Code: 6b1d6af3aa2c40985584a573",
      "User Verification Code: 6b1acc1e01bade1011c0e836 | Issued by Forage"
    ]
  },
  {
    title: "Data Science Course Certificate",
    issuer: "Craftedge Academy & IBM SkillsBuild Partner",
    partners: "IBM SkillsBuild Partner, Ministry of Electronics & IT (MeitY), NSDC",
    date: "10 July 2026",
    certNo: "CCC/DS/CESA019",
    image: "assets/cert_ibm_datascience.jpg",
    badge: "IBM SkillsBuild Partner & Govt Approved",
    description: "Successfully completed the 6-month intensive Data Science Course under Craftedge Academy in partnership with IBM SkillsBuild, Ministry of Electronics & Information Technology (Govt. of India), and National Skill Development Corporation (NSDC). Gained industry-relevant hands-on expertise in Data Analysis, Predictive Analytics, Machine Learning, and Python data science workflows.",
    highlights: [
      "Official Partner: IBM SkillsBuild Partner Program",
      "Government Recognition: Ministry of Electronics & IT (MeitY), Govt. of India",
      "Skill Alignment: National Skill Development Corporation (NSDC)",
      "Certificate No.: CCC/DS/CESA019 | Completion Date: 10 July 2026"
    ]
  },
  {
    title: "MERN Full Stack Course Certificate",
    issuer: "Foxtrott Technologies, Bhopal",
    partners: "Digital India & MSME Registered",
    date: "31 August 2025",
    certNo: "Foxtrott Technologies",
    image: "assets/cert_foxtrott_mern.jpg",
    badge: "Foxtrott Technologies Certified",
    description: "Awarded for successfully completing the MERN Full Stack Course from Foxtrott Technologies (Bhopal). Mastered complete full-stack web application development including React frontend interfaces, Node.js and Express.js RESTful APIs, and MongoDB database architecture.",
    highlights: [
      "Full-stack MERN engineering (MongoDB, Express, React, Node.js)",
      "Hands-on full-stack application design & API implementation",
      "Digital India & MSME recognized training | Date: 31/08/2025"
    ]
  },
  {
    title: "Multimedia & Animation Certificate",
    issuer: "BELL & MeitY (Govt. of India)",
    partners: "Ministry of Electronics & IT (MeitY) and Ministry of Information & Broadcasting",
    date: "19 March 2025 (Course: 24 Jan 2025 – 10 Mar 2025)",
    certNo: "BELL/25/01/084",
    image: "assets/cert_becil_multimedia.jpg",
    badge: "Government of India",
    description: "Successfully completed the 'Multimedia & Animation' course under the 'Capacity Building Program in Next Generation Multimedia and Course on Electronics and Information Technology' by BELL under the Ministry of Electronics and Information Technology (MeitY) and Ministry of Information and Broadcasting, Government of India.",
    highlights: [
      "Ministry of Electronics and Information Technology (MeitY), Govt. of India",
      "Ministry of Information and Broadcasting, Govt. of India",
      "Course Duration: 24-01-2025 to 10-03-2025",
      "Certificate No.: BELL/25/01/084 | Issue Date: 19-03-2025"
    ]
  }
];

let activeProjectIndex = null;
let activeCertificateIndex = null;

// Open Project Modal
function openProjectModal(index) {
  const modal = document.getElementById("project-modal");
  const contentContainer = document.getElementById("modal-project-content");
  const project = projectsDetails[index];

  if (!modal || !contentContainer || !project) return;
  activeProjectIndex = index;
  const prevIdx = (index - 1 + projectsDetails.length) % projectsDetails.length;
  const nextIdx = (index + 1) % projectsDetails.length;

  contentContainer.innerHTML = `
    <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;">
      <span class="comp-badge">${project.category}</span>
    </div>
    <h2 style="text-align: left; font-size: 1.8rem; margin-bottom: 0.4rem;" class="gold-gradient-text">${project.title}</h2>
    <p style="color: var(--accent-gold); font-weight: 600; margin-bottom: 1.5rem;">${project.subtitle}</p>
    
    <div class="project-modal-img-wrapper">
      <img src="${project.image}" alt="${project.title}">
    </div>

    <h4 style="color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-heading);">Overview</h4>
    <p style="color: var(--text-secondary); line-height: 1.75; margin-bottom: 1.5rem;">${project.description}</p>

    <h4 style="color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-heading);">Key Implementation Highlights</h4>
    <ul class="timeline-bullets" style="margin-bottom: 1.5rem;">
      ${project.highlights.map(h => `<li>${h}</li>`).join("")}
    </ul>

    <h4 style="color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-heading);">Technologies Used</h4>
    <div class="project-tech-list">
      ${project.techStack.map(t => `<span class="tech-pill">${t}</span>`).join("")}
    </div>

    <div class="modal-nav-footer">
      <button type="button" class="btn-outline" style="padding: 0.55rem 1.1rem; font-size: 0.85rem;" onclick="openProjectModal(${prevIdx})">
        <i class="fa-solid fa-arrow-left"></i> Previous Project
      </button>
      <span class="modal-nav-counter">${index + 1} / ${projectsDetails.length}</span>
      <button type="button" class="btn-outline" style="padding: 0.55rem 1.1rem; font-size: 0.85rem;" onclick="openProjectModal(${nextIdx})">
        Next Project <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>
  `;

  modal.classList.add("active");
  syncModalBodyState();
}

// Open Certificate Modal
function openCertificateModal(index) {
  const modal = document.getElementById("certificate-modal");
  const contentContainer = document.getElementById("modal-certificate-content");
  const cert = certificatesDetails[index];

  if (!modal || !contentContainer || !cert) return;
  activeCertificateIndex = index;
  const prevIdx = (index - 1 + certificatesDetails.length) % certificatesDetails.length;
  const nextIdx = (index + 1) % certificatesDetails.length;

  contentContainer.innerHTML = `
    <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem; flex-wrap: wrap;">
      <span class="comp-badge" style="background: var(--accent-tint); color: var(--accent-gold); border-color: var(--border-color);">
        <i class="fa-solid fa-award"></i> ${cert.badge}
      </span>
      <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 600;"><i class="fa-solid fa-calendar-check"></i> ${cert.date}</span>
    </div>

    <h2 style="text-align: left; font-size: 1.8rem; margin-bottom: 0.4rem;" class="gold-gradient-text">${cert.title}</h2>
    <p style="color: var(--accent-gold); font-weight: 600; margin-bottom: 1.5rem;"><i class="fa-solid fa-building-columns"></i> ${cert.issuer}</p>

    <!-- Certificate Image Preview Frame -->
    <div class="cert-modal-img-container">
      <img src="${cert.image}" alt="${cert.title}">
    </div>

    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
      <span class="cert-id-tag" style="font-size: 0.9rem;"><i class="fa-solid fa-hashtag"></i> ${cert.certNo}</span>
      <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center;">
        ${cert.pdf ? `
          <a href="${cert.pdf}" download class="btn-outline" style="padding: 0.55rem 1.2rem; font-size: 0.85rem; text-decoration: none;">
            <i class="fa-solid fa-file-pdf"></i> Download PDF
          </a>
        ` : ""}
        <a href="${cert.image}" target="_blank" download class="btn-primary" style="padding: 0.55rem 1.3rem; font-size: 0.85rem; text-decoration: none;">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Open High-Res Image
        </a>
      </div>
    </div>

    <h4 style="color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-heading);">Credential Summary</h4>
    <p style="color: var(--text-secondary); line-height: 1.75; margin-bottom: 1.5rem;">${cert.description}</p>

    <h4 style="color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-heading);">Key Verifications & Accreditation</h4>
    <ul class="timeline-bullets" style="margin-bottom: 1rem;">
      ${cert.highlights.map(h => `<li>${h}</li>`).join("")}
    </ul>

    <div class="modal-nav-footer">
      <button type="button" class="btn-outline" style="padding: 0.55rem 1.1rem; font-size: 0.85rem;" onclick="openCertificateModal(${prevIdx})">
        <i class="fa-solid fa-arrow-left"></i> Previous Credential
      </button>
      <span class="modal-nav-counter">${index + 1} / ${certificatesDetails.length}</span>
      <button type="button" class="btn-outline" style="padding: 0.55rem 1.1rem; font-size: 0.85rem;" onclick="openCertificateModal(${nextIdx})">
        Next Credential <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>
  `;

  modal.classList.add("active");
  syncModalBodyState();
}

// Sync body scroll lock with active modals
function syncModalBodyState() {
  const hasActiveModal = Boolean(document.querySelector(".modal-overlay.active"));
  document.body.classList.toggle("modal-open", hasActiveModal);
}

// Close Modal Helper
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
  syncModalBodyState();
}

// Setup Resume Modal Triggers for nav, mobile menu, and hero buttons
function setupResumeModal() {
  const openBtn = document.getElementById("open-resume-btn");
  const mobileBtn = document.getElementById("mobile-resume-btn");
  const heroBtn = document.getElementById("hero-resume-btn");
  const modal = document.getElementById("resume-modal");

  const triggerModal = () => {
    const menu = document.getElementById("nav-menu");
    const hamburgerBtn = document.getElementById("hamburger-btn");
    if (menu && menu.classList.contains("active")) {
      menu.classList.remove("active");
      document.body.classList.remove("menu-open");
      if (hamburgerBtn) {
        hamburgerBtn.setAttribute("aria-expanded", "false");
        hamburgerBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
    }
    if (modal) {
      modal.classList.add("active");
      syncModalBodyState();
    }
  };

  if (openBtn) openBtn.addEventListener("click", triggerModal);
  if (mobileBtn) mobileBtn.addEventListener("click", triggerModal);
  if (heroBtn) heroBtn.addEventListener("click", triggerModal);
}

// Setup Theme Toggler
function setupThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem("theme") || "dark";
  htmlEl.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const currentTheme = htmlEl.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;
  toggleBtn.innerHTML = theme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

// Mobile Hamburger Navigation Drawer
function setupMobileMenu() {
  const btn = document.getElementById("hamburger-btn");
  const menu = document.getElementById("nav-menu");
  if (!btn || !menu) return;

  const setMenuState = (isOpen) => {
    menu.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    btn.setAttribute("aria-expanded", String(isOpen));
    btn.setAttribute("aria-label", isOpen ? "Close Menu" : "Open Menu");
    btn.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  };

  btn.addEventListener("click", () => {
    setMenuState(!menu.classList.contains("active"));
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("active")) {
      setMenuState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 992 && menu.classList.contains("active")) {
      setMenuState(false);
    }
  });
}

// Navbar Scroll Effect
function setupNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  const update = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

// Animated Numbers Statistics Counter
function setupStatsCounter() {
  const statNumbers = document.querySelectorAll(".stat-number");
  let animated = false;

  const triggerAnimation = () => {
    const heroSection = document.getElementById("hero");
    if (!heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    if (rect.top <= window.innerHeight && !animated) {
      animated = true;
      statNumbers.forEach(el => {
        const target = parseFloat(el.getAttribute("data-target"));
        let count = 0;
        const speed = target > 5 ? 15 : 150;
        const increment = target / 20;

        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            el.textContent = target % 1 === 0 ? target + (target > 2 ? "+" : "") : target.toFixed(1);
            clearInterval(timer);
          } else {
            el.textContent = count.toFixed(target % 1 === 0 ? 0 : 1);
          }
        }, speed);
      });
    }
  };

  triggerAnimation();
  window.addEventListener("scroll", triggerAnimation);
}

// Contact Form Submission (Web3Forms API Integration with Fallback)
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("form-submit-btn");
  const statusDiv = document.getElementById("form-status");

  // Web3Forms Access Key (Get your free access key at https://web3forms.com)
  // Enter key here once obtained from web3forms.com
  const WEB3FORMS_ACCESS_KEY = "82c15afd-374a-431f-898b-e3a1185e8842"; 

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const message = document.getElementById("form-message").value.trim();

    if (!name || !email || !message) return;

    // Show loading UI state
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...`;
    }

    if (statusDiv) {
      statusDiv.style.display = "block";
      statusDiv.style.background = "var(--accent-tint)";
      statusDiv.style.color = "var(--accent-gold)";
      statusDiv.style.border = "1px solid var(--border-color)";
      statusDiv.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Transmitting message...`;
    }

    // Check if key is configured
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      // Direct mailto fallback if API key is not yet set
      setTimeout(() => {
        const mailtoUrl = `mailto:126126126.vaidik@gmail.com?subject=${encodeURIComponent("Portfolio Message from " + name)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
        window.location.href = mailtoUrl;

        if (statusDiv) {
          statusDiv.style.background = "rgba(46, 204, 113, 0.15)";
          statusDiv.style.color = "#2ecc71";
          statusDiv.style.border = "1px solid rgba(46, 204, 113, 0.3)";
          statusDiv.innerHTML = `<i class="fa-solid fa-envelope-open-text"></i> Opening mail client to send email to <strong>126126126.vaidik@gmail.com</strong>...<br><span style="font-size:0.8rem; opacity:0.8;">(To enable direct background sending without opening mail client, add a free key from web3forms.com to app.js)</span>`;
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Send Message`;
        }
        form.reset();
      }, 600);
      return;
    }

    // Web3Forms API payload
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", `New Portfolio Contact Message from ${name}`);
    formData.append("from_name", "Portfolio Contact Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        if (statusDiv) {
          statusDiv.style.background = "rgba(46, 204, 113, 0.15)";
          statusDiv.style.color = "#2ecc71";
          statusDiv.style.border = "1px solid rgba(46, 204, 113, 0.3)";
          statusDiv.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, ${name}! Your message has been delivered to Vaidik's inbox.`;
        }
        form.reset();
      } else {
        throw new Error(data.message || "Failed to submit message.");
      }
    } catch (err) {
      console.error("Form submission error:", err);
      // Fallback to mailto on API failure
      const mailtoUrl = `mailto:126126126.vaidik@gmail.com?subject=${encodeURIComponent("Portfolio Message from " + name)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
      window.location.href = mailtoUrl;

      if (statusDiv) {
        statusDiv.style.background = "rgba(231, 76, 60, 0.15)";
        statusDiv.style.color = "#e74c3c";
        statusDiv.style.border = "1px solid rgba(231, 76, 60, 0.3)";
        statusDiv.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Network delivery error. Opening your email app to send directly...`;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Send Message`;
      }
    }
  });
}

// Intersection Observer for Smooth Scroll Reveal Animations
function setupScrollRevealAnimations() {
  const elementsToReveal = document.querySelectorAll(
    ".about-card, .timeline-card, .project-card, .certificate-card, .comp-card, .edu-card, .pillar-card, .contact-info-card, .contact-form, section h2, .section-subtitle"
  );

  elementsToReveal.forEach(el => {
    el.classList.add("reveal-on-scroll");
  });

  const observer = new IntersectionObserver((entries, obs) => {
    let batchDelay = 0;
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = Math.min(batchDelay, 280);
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add("is-visible");
        setTimeout(() => {
          entry.target.style.transitionDelay = "";
        }, delay + 850);
        batchDelay += 60;
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elementsToReveal.forEach(el => observer.observe(el));
}

// Close Modals on Backdrop Click or Escape Key
function setupModalAccessibility() {
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.classList.remove("active");
        syncModalBodyState();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach(modal => {
        modal.classList.remove("active");
      });
      syncModalBodyState();
      return;
    }

    const projectModal = document.getElementById("project-modal");
    const certModal = document.getElementById("certificate-modal");
    if (projectModal?.classList.contains("active") && activeProjectIndex !== null) {
      if (e.key === "ArrowRight") openProjectModal((activeProjectIndex + 1) % projectsDetails.length);
      if (e.key === "ArrowLeft") openProjectModal((activeProjectIndex - 1 + projectsDetails.length) % projectsDetails.length);
    } else if (certModal?.classList.contains("active") && activeCertificateIndex !== null) {
      if (e.key === "ArrowRight") openCertificateModal((activeCertificateIndex + 1) % certificatesDetails.length);
      if (e.key === "ArrowLeft") openCertificateModal((activeCertificateIndex - 1 + certificatesDetails.length) % certificatesDetails.length);
    }
  });
}

// Scroll Progress Bar, Back-to-Top HUD & Active Nav Link Spy
function setupScrollHudAndNavSpy() {
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${pct}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollTop > 450);
    }

    let currentId = "";
    sections.forEach(sec => {
      const top = sec.offsetTop - 160;
      if (scrollTop >= top) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

// Futuristic Terminal Role Telemetry Typing Effect
function setupRoleTelemetryTyping() {
  const typedEl = document.getElementById("typed-role");
  if (!typedEl) return;

  const roles = [
    "AI / ML & NLP Engineer",
    "Full-Stack MERN Architect",
    "Autonomous IoT Systems Dev",
    "Data & Security Analyst"
  ];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    typedEl.textContent = roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = true;

  const tick = () => {
    const current = roles[roleIdx];
    if (isDeleting) {
      charIdx--;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx <= 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 380);
        return;
      }
      setTimeout(tick, 38);
    } else {
      charIdx++;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        isDeleting = true;
        setTimeout(tick, 1900);
        return;
      }
      setTimeout(tick, 68);
    }
  };

  setTimeout(tick, 1800);
}

// 3D Holographic Tilt on Hero Profile Card
function setupHeroCardTilt() {
  const card = document.getElementById("hero-profile-card");
  if (!card) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * 10).toFixed(2);
    const rotateY = (x * 10).toFixed(2);
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    const glare = card.querySelector(".profile-glare");
    if (glare) {
      glare.style.setProperty("--glare-x", `${px.toFixed(1)}%`);
      glare.style.setProperty("--glare-y", `${py.toFixed(1)}%`);
    }
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
  });
}

// Interactive Radial Spotlight on Cards
function setupCardSpotlight() {
  const selector = ".about-card, .skill-group-card, .timeline-card, .project-card, .certificate-card, .comp-card, .edu-card, .contact-info-card, .contact-form";
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(selector);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, { passive: true });
}

// Interactive AI Neural Mesh Particle Field
function setupNeuralMeshCanvas() {
  const canvas = document.getElementById("neural-canvas");
  const toggleBtn = document.getElementById("fx-toggle");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let enabled = !reducedMotion && localStorage.getItem("neuralFX") !== "off";
  let animId = null;
  let width = 0;
  let height = 0;
  let mouseX = -9999;
  let mouseY = -9999;
  const nodes = [];

  const updateToggleUI = () => {
    if (!toggleBtn) return;
    toggleBtn.classList.toggle("active", enabled);
    toggleBtn.title = enabled ? "Disable Neural Mesh FX" : "Enable Neural Mesh FX";
    canvas.style.opacity = enabled ? "1" : "0";
  };

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  const nodeColors = [
    "rgba(56, 189, 248, ",  // Electric cyan
    "rgba(16, 185, 129, ",  // Precision emerald
    "rgba(129, 140, 248, "  // Deep indigo
  ];

  const initNodes = () => {
    nodes.length = 0;
    const count = Math.min(64, Math.max(28, Math.floor((width * height) / 28000)));
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: 1.3 + Math.random() * 1.4,
        alpha: 0.35 + Math.random() * 0.4,
        colorPrefix: nodeColors[i % nodeColors.length]
      });
    }
  };

  const renderFrame = () => {
    if (!enabled) return;
    ctx.clearRect(0, 0, width, height);

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const alphaScale = isLight ? 0.55 : 1;
    const maxDist = 135;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x <= 0 || a.x >= width) a.vx *= -1;
      if (a.y <= 0 || a.y >= height) a.vy *= -1;

      // Subtle cursor repulsion
      const mdx = a.x - mouseX;
      const mdy = a.y - mouseY;
      const mDist = Math.hypot(mdx, mdy);
      if (mDist < 150 && mDist > 0) {
        const lineAlpha = ((150 - mDist) / 150) * 0.28 * alphaScale;
        ctx.beginPath();
        ctx.moveTo(mouseX, mouseY);
        ctx.lineTo(a.x, a.y);
        ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        if (mDist < 85) {
          const push = (85 - mDist) / 85;
          a.x += (mdx / mDist) * push * 0.7;
          a.y += (mdy / mDist) * push * 0.7;
        }
      }

      // Connect nearby neural nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const lineAlpha = ((maxDist - dist) / maxDist) * 0.16 * alphaScale;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = `${a.colorPrefix}${(a.alpha * alphaScale).toFixed(2)})`;
      ctx.fill();
    }

    animId = requestAnimationFrame(renderFrame);
  };

  const start = () => {
    if (animId) cancelAnimationFrame(animId);
    if (enabled) animId = requestAnimationFrame(renderFrame);
  };

  resize();
  initNodes();
  updateToggleUI();
  start();

  window.addEventListener("resize", () => {
    resize();
    initNodes();
  });

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      enabled = !enabled;
      localStorage.setItem("neuralFX", enabled ? "on" : "off");
      updateToggleUI();
      if (enabled) {
        start();
      } else if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
        ctx.clearRect(0, 0, width, height);
      }
      showToast(enabled ? "Neural Mesh FX Enabled" : "Neural Mesh FX Paused", "fa-diagram-project");
    });
  }
}

// Toast Notification Helper
let toastTimer = null;
function showToast(message, icon = "fa-circle-check") {
  const toast = document.getElementById("toast-hud");
  if (!toast) return;
  toast.innerHTML = `<i class="fa-solid ${icon}" style="color: var(--accent-emerald);"></i><span>${message}</span>`;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// Certificates Category Filters
function setupCertificatesFilter() {
  const btns = document.querySelectorAll(".cert-filter-btn");
  const cards = document.querySelectorAll(".certificate-card");
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-cert-filter");

      cards.forEach(card => {
        const cat = card.getAttribute("data-cert-cat");
        card.style.display = filter === "all" || cat === filter ? "flex" : "none";
      });
    });
  });
}

// Keyboard Activation for Project & Certificate Cards
function setupKeyboardCardTriggers() {
  document.querySelectorAll(".project-card, .certificate-card").forEach(card => {
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });
}

// One-Click Copy Email Address
function setupCopyEmail() {
  document.querySelectorAll(".copy-email-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "126126126.vaidik@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

// Command Palette (Ctrl+K / Cmd+K)
function setupCommandPalette() {
  const modal = document.getElementById("cmd-modal");
  const openBtn = document.getElementById("open-cmd-btn");
  const input = document.getElementById("cmd-search-input");
  const listEl = document.getElementById("cmd-results-list");
  if (!modal || !input || !listEl) return;

  const actions = [
    { label: "Jump to About Me", tag: "Section", icon: "fa-user", run: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Technical Skills", tag: "Section", icon: "fa-code", run: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Work Experience", tag: "Section", icon: "fa-briefcase", run: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Featured Projects", tag: "Section", icon: "fa-rocket", run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Certifications", tag: "Section", icon: "fa-award", run: () => document.getElementById("certificates")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Hackathons & Competitions", tag: "Section", icon: "fa-trophy", run: () => document.getElementById("competitions")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Education & Engineering Pillars", tag: "Section", icon: "fa-graduation-cap", run: () => document.getElementById("education")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Contact", tag: "Section", icon: "fa-envelope", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Open Official Resume CV", tag: "Action", icon: "fa-file-pdf", run: () => { document.getElementById("resume-modal")?.classList.add("active"); syncModalBodyState(); } },
    { label: "Copy Email (126126126.vaidik@gmail.com)", tag: "Action", icon: "fa-copy", run: () => document.querySelector(".copy-email-btn")?.click() },
    { label: "Toggle Dark / Light Theme", tag: "Setting", icon: "fa-circle-half-stroke", run: () => document.getElementById("theme-toggle")?.click() },
    { label: "Toggle Neural Mesh Background", tag: "Setting", icon: "fa-diagram-project", run: () => document.getElementById("fx-toggle")?.click() },
    ...projectsDetails.map((p, idx) => ({
      label: `Project: ${p.title}`,
      tag: "Project",
      icon: "fa-cube",
      run: () => openProjectModal(idx)
    })),
    ...certificatesDetails.map((c, idx) => ({
      label: `Certificate: ${c.title}`,
      tag: "Credential",
      icon: "fa-certificate",
      run: () => openCertificateModal(idx)
    }))
  ];

  let selectedIdx = 0;
  let currentMatches = actions;

  const renderList = (query = "") => {
    const q = query.trim().toLowerCase();
    currentMatches = q
      ? actions.filter(a => a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q))
      : actions;
    selectedIdx = 0;

    if (!currentMatches.length) {
      listEl.innerHTML = `<div style="padding: 1.4rem; text-align: center; color: var(--text-muted); font-size: 0.9rem;">No matching commands found.</div>`;
      return;
    }

    listEl.innerHTML = currentMatches.map((item, idx) => `
      <button type="button" class="cmd-item ${idx === 0 ? "selected" : ""}" data-cmd-idx="${idx}">
        <span class="cmd-item-left">
          <i class="fa-solid ${item.icon}"></i>
          <span>${item.label}</span>
        </span>
        <span class="cmd-item-tag">${item.tag}</span>
      </button>
    `).join("");

    listEl.querySelectorAll(".cmd-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-cmd-idx"));
        executeItem(idx);
      });
    });
  };

  const executeItem = (idx) => {
    const item = currentMatches[idx];
    if (!item) return;
    modal.classList.remove("active");
    syncModalBodyState();
    item.run();
  };

  const openPalette = () => {
    modal.classList.add("active");
    syncModalBodyState();
    input.value = "";
    renderList("");
    setTimeout(() => input.focus(), 40);
  };

  if (openBtn) openBtn.addEventListener("click", openPalette);

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.classList.contains("active")) {
        modal.classList.remove("active");
        syncModalBodyState();
      } else {
        openPalette();
      }
    }
  });

  input.addEventListener("input", (e) => renderList(e.target.value));

  input.addEventListener("keydown", (e) => {
    if (!currentMatches.length) return;
    const items = listEl.querySelectorAll(".cmd-item");
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[selectedIdx]?.classList.remove("selected");
      selectedIdx = (selectedIdx + 1) % currentMatches.length;
      items[selectedIdx]?.classList.add("selected");
      items[selectedIdx]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[selectedIdx]?.classList.remove("selected");
      selectedIdx = (selectedIdx - 1 + currentMatches.length) % currentMatches.length;
      items[selectedIdx]?.classList.add("selected");
      items[selectedIdx]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      executeItem(selectedIdx);
    }
  });
}

// Smooth Ambient Cursor Aura & Magnetic Button Pull
function setupCursorAuraAndMagnetics() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const aura = document.getElementById("cursor-aura");
  if (aura) {
    let targetX = -500;
    let targetY = -500;
    let currentX = -500;
    let currentY = -500;
    let active = false;

    const step = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      aura.style.transform = `translate3d(${(currentX - 170).toFixed(1)}px, ${(currentY - 170).toFixed(1)}px, 0)`;
      if (active) requestAnimationFrame(step);
    };

    document.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        currentX = targetX;
        currentY = targetY;
        aura.style.opacity = "1";
        requestAnimationFrame(step);
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      active = false;
      aura.style.opacity = "0";
    });
  }

  // Subtle magnetic pull on hero CTAs & social icons
  document.querySelectorAll(".hero-ctas .btn-primary, .hero-ctas .btn-outline, .profile-socials .social-icon").forEach(el => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}
