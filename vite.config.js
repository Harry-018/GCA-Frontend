import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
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