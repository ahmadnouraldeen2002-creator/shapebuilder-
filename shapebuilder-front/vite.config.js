import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/* Configuration Vite avec proxy vers Spring Boot */
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});