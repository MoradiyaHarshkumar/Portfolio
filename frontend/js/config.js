(() => {
  const host = window.location.hostname;

  // Prefer current host in browser, then common local dev hosts.
  const candidates = [];
  if (host && host !== "localhost" && host !== "127.0.0.1") {
    candidates.push(`http://${host}:5000/api`);
  }
  candidates.push("http://localhost:5000/api", "http://127.0.0.1:5000/api");

  window.PORTFOLIO_CONFIG = {
    API_BASE_URL: candidates[0],
    API_BASE_URL_FALLBACKS: candidates
  };
})();
