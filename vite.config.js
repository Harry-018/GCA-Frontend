import process from "node:process";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  // Vite does not put .env values into process.env, so read them explicitly.
  // In dev the browser calls /api and Vite proxies it, keeping requests
  // same-origin (no CORS and no cross-site cookie issues).
  const env = loadEnv(mode, process.cwd(), ["VITE_", "API_"]);
  const API_PROXY_TARGET =
    env.VITE_API_PROXY_TARGET ||
    env.VITE_API_URL ||
    env.API_URL ||
    process.env.VITE_API_PROXY_TARGET ||
    process.env.VITE_API_URL ||
    "http://localhost:5000";

  return {
    plugins: [react(), tailwindcss()],
    // Vite only exposes VITE_* vars by default. Also expose API_* so a deployment
    // env var named API_URL is available to client code.
    envPrefix: ["VITE_", "API_"],
    server: {
      proxy: {
        // Proxying makes /api requests same-origin in dev, so the browser never
        // applies CORS and the backend's origin allowlist is not involved.
        "/api": {
          target: API_PROXY_TARGET,
          changeOrigin: true,
          secure: true,
        },
      },
    },
    build: {
      rolldownOptions: {
        output: {
          // On slow mobile links, latency matters more than bytes. Vite otherwise
          // emits dozens of tiny lazy chunks for the landing route, each costing
          // a separate round trip. Keep the landing route in a few larger chunks.
          manualChunks(id) {
            if (id.includes("node_modules/lucide-react")) return "icons";
            if (
              id.includes("/src/Components/LandingpageComponents/Home/") ||
              id.includes(
                "/src/Components/LandingpageComponents/Admission/AdmissionOpeningNotice.jsx",
              ) ||
              id.includes("/src/LandingPage/HomePage.jsx") ||
              id.includes("/src/Components/LoginHeader.jsx") ||
              id.includes("/src/Components/HomeSidebar.jsx") ||
              id.includes("/src/Components/Footer.jsx") ||
              id.includes("/src/requests/homepageRequests.js")
            ) {
              return "landing";
            }
            if (id.includes("/src/hooks/queries/")) return "queries";
          },
        },
      },
    },
  };
});
