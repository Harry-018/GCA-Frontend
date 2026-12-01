import axios from "axios";
import useSessionStore from "../stores/sessionStore.js";

const api = axios.create({
  // In dev, use a relative base so Vite's /api proxy serves requests from the
  // same origin (no CORS). Production still talks to VITE_API_URL directly.
  baseURL: import.meta.env.DEV ? "" : import.meta.env.API_URL,
  withCredentials: true,
});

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
