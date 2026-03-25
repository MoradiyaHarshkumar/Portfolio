const tokenKey = "portfolio_admin_token";

const authSection = document.getElementById("authSection");
const dashboardSection = document.getElementById("dashboardSection");
const loginForm = document.getElementById("loginForm");
const loginState = document.getElementById("loginState");
const logoutBtn = document.getElementById("logoutBtn");

const skillForm = document.getElementById("skillForm");
const skillIdInput = document.getElementById("skillId");
const skillNameInput = document.getElementById("skillName");
const skillLevelInput = document.getElementById("skillLevel");
const skillState = document.getElementById("skillState");
const skillsList = document.getElementById("skillsList");

const projectForm = document.getElementById("projectForm");
const projectIdInput = document.getElementById("projectId");
const projectTitleInput = document.getElementById("projectTitle");
const projectDescriptionInput = document.getElementById("projectDescription");
const projectTechStackInput = document.getElementById("projectTechStack");
const projectLinkInput = document.getElementById("projectLink");
const projectImageInput = document.getElementById("projectImage");
const projectState = document.getElementById("projectState");
const projectsList = document.getElementById("projectsList");

const messagesState = document.getElementById("messagesState");
const messagesList = document.getElementById("messagesList");

const getToken = () => localStorage.getItem(tokenKey);
const setToken = (token) => localStorage.setItem(tokenKey, token);
const clearToken = () => localStorage.removeItem(tokenKey);

const setState = (el, message, type = "") => {
  el.textContent = message;
  el.className = `state ${type}`.trim();
};

const showDashboard = (show) => {
  authSection.classList.toggle("hidden", show);
  dashboardSection.classList.toggle("hidden", !show);
};

loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const payload = Object.fromEntries(formData.entries());

  setState(loginState, "Authenticating...");
  try {
    const result = await window.API.adminLogin(payload);
    setToken(result.token);
    setState(loginState, "Login successful", "success");
    showDashboard(true);
    await loadDashboard();
  } catch (error) {
    const apiBase = typeof window.__ACTIVE_API_BASE__ === "function" ? window.__ACTIVE_API_BASE__() : "unknown";
    setState(loginState, `${error.message || "Login failed"} (API: ${apiBase})`, "error");
  }
});

logoutBtn?.addEventListener("click", () => {
  clearToken();
  showDashboard(false);
});

const renderSkillsList = (skills) => {
  if (!skills.length) {
    skillsList.innerHTML = "<p class='state'>No skills created yet.</p>";
    return;
  }

  skillsList.innerHTML = skills
    .map(
      (skill) => `
      <div class="list-item">
        <strong>${skill.name}</strong> (${skill.level}%)
        <div class="item-actions">
          <button type="button" data-edit-skill="${skill._id}">Edit</button>
          <button type="button" data-delete-skill="${skill._id}" class="delete">Delete</button>
        </div>
      </div>
    `
    )
    .join("");

  skillsList.querySelectorAll("[data-edit-skill]").forEach((button) => {
    button.addEventListener("click", () => {
      const skill = skills.find((item) => item._id === button.dataset.editSkill);
      if (!skill) return;
      skillIdInput.value = skill._id;
      skillNameInput.value = skill.name;
      skillLevelInput.value = skill.level;
      setState(skillState, "Editing skill. Update and save.");
    });
  });

  skillsList.querySelectorAll("[data-delete-skill]").forEach((button) => {
    button.addEventListener("click", async () => {
      const token = getToken();
      if (!token) return;
      try {
        await window.API.deleteSkill(token, button.dataset.deleteSkill);
        setState(skillState, "Skill deleted", "success");
        await loadSkills();
      } catch (error) {
        setState(skillState, error.message || "Delete failed", "error");
      }
    });
  });
};

const renderProjectsList = (projects) => {
  if (!projects.length) {
    projectsList.innerHTML = "<p class='state'>No projects created yet.</p>";
    return;
  }

  projectsList.innerHTML = projects
    .map(
      (project) => `
      <div class="list-item">
        <strong>${project.title}</strong>
        <p>${project.description}</p>
        <div class="item-actions">
          <button type="button" data-edit-project="${project._id}">Edit</button>
          <button type="button" data-delete-project="${project._id}" class="delete">Delete</button>
        </div>
      </div>
    `
    )
    .join("");

  projectsList.querySelectorAll("[data-edit-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = projects.find((item) => item._id === button.dataset.editProject);
      if (!project) return;
      projectIdInput.value = project._id;
      projectTitleInput.value = project.title;
      projectDescriptionInput.value = project.description;
      projectTechStackInput.value = (project.techStack || []).join(", ");
      projectLinkInput.value = project.link;
      setState(projectState, "Editing project. Update and save.");
    });
  });

  projectsList.querySelectorAll("[data-delete-project]").forEach((button) => {
    button.addEventListener("click", async () => {
      const token = getToken();
      if (!token) return;
      try {
        await window.API.deleteProject(token, button.dataset.deleteProject);
        setState(projectState, "Project deleted", "success");
        await loadProjects();
      } catch (error) {
        setState(projectState, error.message || "Delete failed", "error");
      }
    });
  });
};

const renderMessages = (messages) => {
  if (!messages.length) {
    messagesList.innerHTML = "<p class='state'>No messages yet.</p>";
    return;
  }

  messagesList.innerHTML = messages
    .map(
      (message) => `
      <div class="list-item">
        <strong>${message.name}</strong> - ${message.email}
        <p>${message.message}</p>
        <small>${new Date(message.createdAt).toLocaleString()}</small>
      </div>
    `
    )
    .join("");
};

const loadSkills = async () => {
  const skills = await window.API.getSkills();
  renderSkillsList(skills);
};

const loadProjects = async () => {
  const projects = await window.API.getProjects();
  renderProjectsList(projects);
};

const loadMessages = async () => {
  const token = getToken();
  if (!token) return;

  setState(messagesState, "Loading messages...");
  try {
    const messages = await window.API.getMessages(token);
    renderMessages(messages);
    setState(messagesState, "");
  } catch (error) {
    setState(messagesState, error.message || "Unable to fetch messages", "error");
  }
};

skillForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const token = getToken();
  if (!token) return;

  const skillName = skillNameInput.value.trim();
  const skillLevel = Number.parseInt(skillLevelInput.value.trim(), 10);

  if (skillName.length < 2) {
    setState(skillState, "Skill name must be at least 2 characters", "error");
    return;
  }

  if (!Number.isInteger(skillLevel) || skillLevel < 1 || skillLevel > 100) {
    setState(skillState, "Skill level must be an integer between 1 and 100", "error");
    return;
  }

  const payload = {
    name: skillName,
    level: skillLevel
  };

  setState(skillState, "Saving skill...");
  try {
    if (skillIdInput.value) {
      await window.API.updateSkill(token, skillIdInput.value, payload);
    } else {
      await window.API.createSkill(token, payload);
    }

    skillForm.reset();
    skillIdInput.value = "";
    setState(skillState, "Skill saved", "success");
    await loadSkills();
  } catch (error) {
    setState(skillState, error.message || "Failed to save skill", "error");
  }
});

projectForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const token = getToken();
  if (!token) return;

  const formData = new FormData();
  formData.append("title", projectTitleInput.value.trim());
  formData.append("description", projectDescriptionInput.value.trim());
  formData.append("techStack", projectTechStackInput.value.trim());
  formData.append("link", projectLinkInput.value.trim());

  const file = projectImageInput.files[0];
  if (file) {
    formData.append("image", file);
  }

  setState(projectState, "Saving project...");
  try {
    if (projectIdInput.value) {
      await window.API.updateProject(token, projectIdInput.value, formData);
    } else {
      await window.API.createProject(token, formData);
    }

    projectForm.reset();
    projectIdInput.value = "";
    setState(projectState, "Project saved", "success");
    await loadProjects();
  } catch (error) {
    setState(projectState, error.message || "Failed to save project", "error");
  }
});

const loadDashboard = async () => {
  try {
    await Promise.all([loadSkills(), loadProjects(), loadMessages()]);
  } catch (error) {
    console.error(error);
  }
};

if (getToken()) {
  showDashboard(true);
  loadDashboard();
}
