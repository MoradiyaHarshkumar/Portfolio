const configuredBase = window.PORTFOLIO_CONFIG?.API_BASE_URL || "http://localhost:5000/api";
const fallbackBases = window.PORTFOLIO_CONFIG?.API_BASE_URL_FALLBACKS || [configuredBase, "http://127.0.0.1:5000/api"];
const API_BASES = [...new Set([configuredBase, ...fallbackBases])];

let activeBaseIndex = 0;

const getActiveBase = () => API_BASES[activeBaseIndex] || configuredBase;

const rotateBase = () => {
  activeBaseIndex = (activeBaseIndex + 1) % API_BASES.length;
};

const request = async (endpoint, options = {}) => {
  let response;
  let lastNetworkError;

  for (let attempt = 0; attempt < API_BASES.length; attempt += 1) {
    const baseUrl = getActiveBase();
    try {
      response = await fetch(`${baseUrl}${endpoint}`, {
        headers: {
          ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
          ...(options.headers || {})
        },
        ...options
      });
      break;
    } catch (error) {
      lastNetworkError = error;
      rotateBase();
    }
  }

  if (!response) {
    throw new Error(
      `Unable to reach backend API (${API_BASES.join(" or ")}). Ensure backend is running on port 5000.`
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detailedError = Array.isArray(data.errors) && data.errors.length
      ? data.errors.map((item) => item.msg).join(" | ")
      : "";
    const errorMessage = detailedError || data.message || "Something went wrong";
    throw new Error(errorMessage);
  }

  return data;
};

window.__ACTIVE_API_BASE__ = () => getActiveBase();

window.API = {
  getProjects: () => request("/projects"),
  getSkills: () => request("/skills"),
  submitContact: (payload) => request("/contact", { method: "POST", body: JSON.stringify(payload) }),
  adminLogin: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  getMessages: (token) =>
    request("/contact", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` }
    }),
  createSkill: (token, payload) =>
    request("/skills", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload)
    }),
  updateSkill: (token, id, payload) =>
    request(`/skills/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload)
    }),
  deleteSkill: (token, id) =>
    request(`/skills/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }),
  createProject: (token, formData) =>
    request("/projects", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    }),
  updateProject: (token, id, formData) =>
    request(`/projects/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    }),
  deleteProject: (token, id) =>
    request(`/projects/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    })
};
