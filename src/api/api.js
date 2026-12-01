import axios from "axios";
import useSessionStore from "../stores/sessionStore.js";

const api = axios.create({
  // In dev, use a relative base so Vite's /api proxy serves requests from the
  // same origin (no CORS). Production uses the deployed API URL.
  // Vite only exposes env vars prefixed with VITE_ to client code.
  baseURL: import.meta.env.DEV ? "" : import.meta.env.VITE_API_URL,
  withCredentials: true,
});
// Intercept 401 responses to show the session expired modal. The modal is
api.interceptors.response.use(
  (response) => response,

  (error) => {
    const url = error.config?.url ?? "";
    const isAuthRequest =
      url.includes("/api/auth/login") || url.includes("/api/auth/logout");

    if (error.response?.status === 401 && !isAuthRequest) {
      useSessionStore.getState().showSessionExpired();

      error.isSessionExpired = true;
    }

    return Promise.reject(error);
  },
);
export default api;
