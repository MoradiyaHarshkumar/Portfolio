const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const skillsGrid = document.getElementById("skillsGrid");
const skillsState = document.getElementById("skillsState");
const projectsGrid = document.getElementById("projectsGrid");
const projectsState = document.getElementById("projectsState");
const contactForm = document.getElementById("contactForm");
const contactState = document.getElementById("contactState");
const contactSubmit = document.getElementById("contactSubmit");
const year = document.getElementById("year");

menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("show"));
});

year.textContent = String(new Date().getFullYear());

const setState = (el, message, type = "") => {
  el.textContent = message;
  el.className = `state ${type}`.trim();
};

const renderSkills = (skills) => {
  if (!skills.length) {
    setState(skillsState, "No skills found.", "error");
    skillsGrid.innerHTML = "";
    return;
  }

  setState(skillsState, "", "");
  skillsGrid.innerHTML = skills
    .map(
      (skill) => `
      <article class="skill-card">
        <div class="skill-header">
          <strong>${skill.name}</strong>
          <span>${skill.level}%</span>
        </div>
        <div class="progress" aria-label="${skill.name} proficiency">
          <span style="width: ${skill.level}%"></span>
        </div>
      </article>
    `
    )
    .join("");
};

const renderProjects = (projects) => {
  if (!projects.length) {
    setState(projectsState, "No projects available yet.", "error");
    projectsGrid.innerHTML = "";
    return;
  }

  setState(projectsState, "", "");
  projectsGrid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card">
        ${
          project.image
            ? `<img class="project-image" src="${window.PORTFOLIO_CONFIG.API_BASE_URL.replace("/api", "")}${project.image}" alt="${project.title}" />`
            : "<div class=\"project-image\"></div>"
        }
        <div class="project-body">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="tech-list">
            ${(project.techStack || []).map((tech) => `<span class="tech-item">${tech}</span>`).join("")}
          </div>
          <a class="btn btn-outline" href="${project.link}" target="_blank" rel="noreferrer noopener">Visit Project</a>
        </div>
      </article>
    `
    )
    .join("");
};

const loadSkills = async () => {
  setState(skillsState, "Loading skills...");
  try {
    const skills = await window.API.getSkills();
    renderSkills(skills);
  } catch (error) {
    setState(skillsState, error.message || "Failed to load skills", "error");
  }
};

const loadProjects = async () => {
  setState(projectsState, "Loading projects...");
  try {
    const projects = await window.API.getProjects();
    renderProjects(projects);
  } catch (error) {
    setState(projectsState, error.message || "Failed to load projects", "error");
  }
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateContactForm = (values) => {
  const errors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!emailRegex.test(values.email || "")) {
    errors.email = "Please enter a valid email";
  }

  if (!values.message || values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return errors;
};

const showContactErrors = (errors) => {
  document.querySelectorAll("[data-error]").forEach((el) => {
    const key = el.getAttribute("data-error");
    el.textContent = errors[key] || "";
  });
};

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const values = Object.fromEntries(formData.entries());
  const errors = validateContactForm(values);

  showContactErrors(errors);
  if (Object.keys(errors).length) {
    setState(contactState, "Please fix the highlighted errors.", "error");
    return;
  }

  setState(contactState, "Sending message...");
  contactSubmit.disabled = true;

  try {
    await window.API.submitContact(values);
    setState(contactState, "Message sent successfully.", "success");
    contactForm.reset();
    showContactErrors({});
  } catch (error) {
    setState(contactState, error.message || "Failed to send message", "error");
  } finally {
    contactSubmit.disabled = false;
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

loadSkills();
loadProjects();
