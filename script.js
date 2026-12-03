/* ==========================================================================
   Personal Portfolio JavaScript - Nazreen Nazar (BCA 1st-Year Student)
   Written in clean, beginner-friendly Vanilla JavaScript
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // 1. RESPONSIVE HAMBURGER NAVIGATION
  // ------------------------------------------------------------------------
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // ------------------------------------------------------------------------
  // 2. ACTIVE NAVIGATION HIGHLIGHTING & BACK-TO-TOP BUTTON
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll("section[id]");
  const backToTopBtn = document.getElementById("back-to-top");

  function handleScroll() {
    const scrollY = window.scrollY;

    // Show or hide Back-to-Top button
    if (scrollY > 400) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }

    // Highlight current section link in navbar
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", handleScroll);

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ------------------------------------------------------------------------
  // 3. SCROLL-BASED REVEAL ANIMATIONS (IntersectionObserver)
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ------------------------------------------------------------------------
  // 4. HERO TYPING ANIMATION
  // ------------------------------------------------------------------------
  const typingElement = document.getElementById("typing-text");
  const phrases = [
    "C & Python Programming",
    "Web Development (HTML, CSS, JS)",
    "Problem Solving & Logic",
    "Database Basics & MySQL",
    "Continuous Learning in BCA"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let typingSpeed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 1600; // Pause at end of phrase
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // ------------------------------------------------------------------------
  // 5. DARK / LIGHT MODE TOGGLE (Saved in localStorage)
  // ------------------------------------------------------------------------
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  // Load saved theme preference
  if (localStorage.getItem("portfolio-theme") === "light") {
    document.body.classList.add("light-theme");
    themeIcon.textContent = "🌙";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeIcon.textContent = isLight ? "🌙" : "☀️";
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  });

  // ------------------------------------------------------------------------
  // 6. EDITABLE TECHNICAL SKILLS (Add / Remove Skills)
  // ------------------------------------------------------------------------
  const toggleEditSkillsBtn = document.getElementById("toggle-edit-skills");
  const addSkillForm = document.getElementById("add-skill-form");
  const skillsGrid = document.getElementById("skills-grid");
  const resetSkillsBtn = document.getElementById("reset-skills-btn");
  const defaultSkillsHTML = skillsGrid.innerHTML;

  // Toggle Edit Mode
  toggleEditSkillsBtn.addEventListener("click", () => {
    const isEditing = skillsGrid.classList.toggle("edit-mode");
    addSkillForm.classList.toggle("hidden", !isEditing);
    toggleEditSkillsBtn.textContent = isEditing
      ? "✅ Done Editing Skills"
      : "✏️ Customize / Edit Skills";
  });

  // Remove a skill pill when clicking its 'x' button
  skillsGrid.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-skill")) {
      const pill = e.target.closest(".skill-pill");
      if (pill) pill.remove();
    }
  });

  // Add a new skill pill
  addSkillForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const category = document.getElementById("skill-category-select").value;
    const skillNameInput = document.getElementById("new-skill-name");
    const skillLevel = document.getElementById("new-skill-level").value;
    const skillName = skillNameInput.value.trim();

    if (!skillName) return;

    const targetContainer = document.getElementById(`skills-${category}`);
    const newPill = document.createElement("div");
    newPill.className = "skill-pill";
    newPill.innerHTML = `
      <span>${escapeHTML(skillName)}</span>
      <small>${escapeHTML(skillLevel)}</small>
      <button class="remove-skill" aria-label="Remove ${escapeHTML(skillName)}">&times;</button>
    `;

    targetContainer.appendChild(newPill);
    skillNameInput.value = "";
  });

  // Restore default skills
  resetSkillsBtn.addEventListener("click", () => {
    skillsGrid.innerHTML = defaultSkillsHTML;
  });

  // Helper to prevent HTML injection when adding custom skills
  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ------------------------------------------------------------------------
  // 7. ACHIEVEMENTS CATEGORY FILTER
  // ------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const achievementCards = document.querySelectorAll(".achievement-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-filter");

      achievementCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // 8. CERTIFICATE & ACHIEVEMENT PROOF MODAL PREVIEW
  // ------------------------------------------------------------------------
  const modal = document.getElementById("preview-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalDesc = document.getElementById("modal-desc");
  const modalTag = document.getElementById("modal-tag");

  function openModal({ tag, title, org, date, desc }) {
    modalTag.textContent = tag;
    modalTitle.textContent = title;
    modalMeta.textContent = `${org} • ${date}`;
    modalDesc.textContent = desc;
    modal.classList.remove("hidden");
  }

  document.querySelectorAll(".view-cert-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal({
        tag: "Certificate Preview",
        title: btn.dataset.title,
        org: btn.dataset.org,
        date: btn.dataset.date,
        desc: btn.dataset.desc
      });
    });
  });

  document.querySelectorAll(".view-proof-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal({
        tag: "Achievement Proof",
        title: btn.dataset.title,
        org: btn.dataset.org,
        date: btn.dataset.date,
        desc: btn.dataset.desc
      });
    });
  });

  // Interactive feedback for beginner project demo placeholders
  document.querySelectorAll(".demo-placeholder-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal({
        tag: "Project Live Demo",
        title: btn.dataset.project,
        org: "Beginner BCA Project",
        date: "2026",
        desc: "Host this project on GitHub Pages or Replit and replace the Live Demo link in index.html with your live URL."
      });
    });
  });

  modalClose.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  // ------------------------------------------------------------------------
  // 9. CONTACT FORM CLIENT-SIDE VALIDATION
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    let isValid = true;

    // Reset previous errors
    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("subject-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    formFeedback.className = "form-feedback";
    formFeedback.textContent = "";

    if (name.length < 2) {
      document.getElementById("name-error").textContent = "Please enter at least 2 characters.";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      document.getElementById("email-error").textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (subject.length < 3) {
      document.getElementById("subject-error").textContent = "Please enter a brief subject.";
      isValid = false;
    }

    if (message.length < 10) {
      document.getElementById("message-error").textContent = "Message should be at least 10 characters long.";
      isValid = false;
    }

    if (isValid) {
      formFeedback.classList.add("success");
      formFeedback.textContent =
        "✓ Form validated! Since this is a static frontend portfolio without a backend server, please email nazreen.nazar.example@email.com directly or connect via LinkedIn.";
      contactForm.reset();
    }
  });

  // ------------------------------------------------------------------------
  // 10. AUTO-UPDATE FOOTER YEAR
  // ------------------------------------------------------------------------
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
