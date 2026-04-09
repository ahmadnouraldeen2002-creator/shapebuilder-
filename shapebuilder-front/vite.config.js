import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/* Configuration Vite avec proxy vers Spring Boot */
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:18090",
        changeOrigin: true,
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq) => {
            // Avoid backend CORS rejection when frontend runs on a non-default port.
            proxyReq.removeHeader("origin");
          });
        },
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
