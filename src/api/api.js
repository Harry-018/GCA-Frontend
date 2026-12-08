import axios from "axios";
import useSessionStore from "../stores/sessionStore.js";

// In dev, use a relative base so Vite's /api proxy serves requests from the
// same origin (no CORS). In production, use the deployed API URL.
// Accept both names so a Vercel env var named either API_URL or VITE_API_URL
// works. Vite only exposes variables listed in `envPrefix` (see vite.config.js).
const API_BASE_URL =
  import.meta.env.VITE_API_URL || import.meta.env.API_URL || "";

const api = axios.create({
  baseURL: import.meta.env.DEV ? "" : API_BASE_URL,
  withCredentials: true,
});
// Intercept 401 responses to show the session expired modal. The modal is
api.interceptors.response.use(
  (response) => response,

  (error) => {
    const url = error.config?.url ?? "";
    const isAuthRequest =
      url.includes("/api/auth/login") ||
      url.includes("/api/auth/logout") ||
      url.includes("/api/auth/me");

    if (error.response?.status === 401 && !isAuthRequest) {
      useSessionStore.getState().showSessionExpired();

      error.isSessionExpired = true;
    }

    return Promise.reject(error);
  },
);
export default api;
