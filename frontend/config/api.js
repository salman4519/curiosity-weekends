// API Configuration
// Define API_BASE_URL in frontend/config/env.js by setting window.__APP_ENV__
(function(global) {
  const env = (global && global.__APP_ENV__) ? global.__APP_ENV__ : {};
  const apiBaseUrl = env.API_BASE_URL;

  if (!apiBaseUrl) {
    console.warn('[API CONFIG] API_BASE_URL is not defined in frontend/config/env.js');
    console.warn('[API CONFIG] Falling back to same origin /api endpoint');
  }

  const API_BASE_URL = apiBaseUrl || `${global.location.origin}/api`;

  if (global) {
    global.API_BASE_URL = API_BASE_URL;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_BASE_URL };
  }
})(typeof window !== 'undefined' ? window : globalThis);





