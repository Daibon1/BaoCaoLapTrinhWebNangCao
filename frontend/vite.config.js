import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const { API_TARGET: backend = "http://127.0.0.1:3000" } = loadEnv(mode, import.meta.dirname, "API_TARGET");
  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        "/api": backend,
        "/uploads": backend,
        "/tinymce": backend,
        "/socket.io": { target: backend, ws: true },
        "^/user/(google|github|facebook)(/|$)": backend,
      },
    },
  };
});
