/* ==========================================================================
   CLASSIC & LUXURIOUS PORTFOLIO INTERACTIVITY (ENHANCED V2)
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
});

// Render Technical Skill Cards
function renderSkills(categoryFilter = "all", searchQuery = "") {
  const container = document.getElementById("skills-matrix-container");
  if (!container) return;
  container.innerHTML = "";

  skillsData.forEach(group => {
    if (categoryFilter !== "all" && group.category !== categoryFilter) return;

    // Filter skill tags by search query
    const filteredSkills = group.skills.filter(s => 
      s.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (searchQuery && filteredSkills.length === 0) return;

    const groupCard = document.createElement("div");
    groupCard.className = "skill-group-card";
    groupCard.innerHTML = `
      <div class="skill-group-header">
        <div class="skill-group-icon"><i class="${group.icon}"></i></div>
        <h3 class="skill-group-title">${group.title}</h3>
      </div>
      <div class="tags-container">
        ${filteredSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join("")}
      </div>
    `;
    container.appendChild(groupCard);
  });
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
      "Certificate ID: CCC/DS/CESA019 | Completion Date: 10 July 2026"
    ]
  },
  {
    title: "MERN Full Stack Course Certificate",
    issuer: "Foxtrott Technologies, Bhopal",
    partners: "Google Partner & MSME Registered",
    date: "31 August 2025",
    certNo: "Foxtrott Technologies",
    image: "assets/cert_foxtrott_mern.jpg",
    badge: "Foxtrott Technologies Certified",
    description: "Awarded for successfully completing the MERN Full Stack Course from Foxtrott Technologies (Bhopal). Mastered complete full-stack web application development including React frontend interfaces, Node.js and Express.js RESTful APIs, and MongoDB database architecture.",
    highlights: [
      "Full-stack MERN engineering (MongoDB, Express, React, Node.js)",
      "Hands-on full-stack application design & API implementation",
      "Verified by Foxtrott Technologies (Date: 31/08/2025)"
    ]
  },
  {
    title: "Multimedia & Animation Certificate",
    issuer: "BECIL & MeitY (Govt of India)",
    partners: "Ministry of Information & Broadcasting & MeitY",
    date: "18 March 2025 (Course: 25 Jan 2025 - 11 Mar 2025)",
    certNo: "BP/17539/10940",
    image: "assets/cert_becil_multimedia.png",
    badge: "Government of India Enterprise",
    description: "Successfully completed the 'Multimedia & Animation' course under the 'Capacity Building Program in Key IT Technologies & Employability Enhancement'. Funded by Ministry of Electronics and Information Technology (MeitY) and conducted by Broadcast Engineering Consultants India Limited (BECIL - A Govt. of India Enterprise under Ministry of Information & Broadcasting).",
    highlights: [
      "Funded by Ministry of Electronics and Information Technology (MeitY), Govt. of India",
      "Issued by Broadcast Engineering Consultants India Limited (BECIL - A Mini Ratna Company)",
      "Under Ministry of Information & Broadcasting, Govt. of India",
      "Certificate No.: BP/17539/10940 | Issue Date: 18-03-2025"
    ]
  }
];

// Open Project Modal
function openProjectModal(index) {
  const modal = document.getElementById("project-modal");
  const contentContainer = document.getElementById("modal-project-content");
  const project = projectsDetails[index];

  if (!modal || !contentContainer || !project) return;

  contentContainer.innerHTML = `
    <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;">
      <span class="comp-badge">${project.category}</span>
    </div>
    <h2 style="text-align: left; font-size: 1.8rem; margin-bottom: 0.4rem;" class="gold-gradient-text">${project.title}</h2>
    <p style="color: var(--accent-gold); font-weight: 600; margin-bottom: 1.5rem;">${project.subtitle}</p>
    
    <div style="width: 100%; height: 280px; border-radius: 14px; overflow: hidden; margin-bottom: 1.5rem; border: 1px solid var(--glass-border);">
      <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">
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
  `;

  modal.classList.add("active");
}

// Open Certificate Modal
function openCertificateModal(index) {
  const modal = document.getElementById("certificate-modal");
  const contentContainer = document.getElementById("modal-certificate-content");
  const cert = certificatesDetails[index];

  if (!modal || !contentContainer || !cert) return;

  contentContainer.innerHTML = `
    <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem; flex-wrap: wrap;">
      <span class="comp-badge" style="background: rgba(212, 175, 55, 0.15); color: var(--accent-gold); border-color: rgba(212, 175, 55, 0.3);">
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
      <a href="${cert.image}" target="_blank" download class="btn-primary" style="padding: 0.55rem 1.3rem; font-size: 0.85rem; text-decoration: none;">
        <i class="fa-solid fa-arrow-up-right-from-square"></i> Open High-Res Image
      </a>
    </div>

    <h4 style="color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-heading);">Credential Summary</h4>
    <p style="color: var(--text-secondary); line-height: 1.75; margin-bottom: 1.5rem;">${cert.description}</p>

    <h4 style="color: var(--text-primary); margin-bottom: 0.5rem; font-family: var(--font-heading);">Key Verifications & Accreditation</h4>
    <ul class="timeline-bullets" style="margin-bottom: 1rem;">
      ${cert.highlights.map(h => `<li>${h}</li>`).join("")}
    </ul>
  `;

  modal.classList.add("active");
}

// Close Modal Helper
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
}

// Setup Resume Modal Triggers for both nav button and hero button
function setupResumeModal() {
  const openBtn = document.getElementById("open-resume-btn");
  const heroBtn = document.getElementById("hero-resume-btn");
  const modal = document.getElementById("resume-modal");

  const triggerModal = () => {
    if (modal) modal.classList.add("active");
  };

  if (openBtn) openBtn.addEventListener("click", triggerModal);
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
  if (btn && menu) {
    btn.addEventListener("click", () => {
      menu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
      });
    });
  }
}

// Navbar Scroll Effect
function setupNavbarScroll() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.background = "var(--bg-secondary)";
      navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.6)";
    } else {
      navbar.style.background = "var(--glass-bg)";
      navbar.style.boxShadow = "none";
    }
  });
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
      statusDiv.style.background = "rgba(212, 175, 55, 0.1)";
      statusDiv.style.color = "var(--accent-gold)";
      statusDiv.style.border = "1px solid rgba(212, 175, 55, 0.3)";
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
    ".about-card, .timeline-card, .project-card, .certificate-card, .comp-card, .edu-card, .contact-info-card, .contact-form, section h2, .section-subtitle"
  );

  elementsToReveal.forEach(el => {
    el.classList.add("reveal-on-scroll");
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elementsToReveal.forEach(el => observer.observe(el));
}
