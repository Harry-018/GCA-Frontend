import process from "node:process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Local backend used by the dev proxy. Override with an exported
// VITE_API_PROXY_TARGET when the API runs somewhere else.
const API_PROXY_TARGET =
  process.env.VITE_API_PROXY_TARGET || "http://localhost:5000";

export default defineConfig({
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
});