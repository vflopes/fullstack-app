import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  root: resolve(__dirname, "frontend"),
  build: {
    outDir: resolve(__dirname, "frontend", "dist"),
    emptyOutDir: true,
  },
  publicDir: resolve(__dirname, "frontend", "public"),
  plugins: [
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
      routesDirectory: resolve(__dirname, "frontend", "src", "routes"),
      generatedRouteTree: resolve(__dirname, "frontend", "src", "routeTree.ts"),
      quoteStyle: "double",
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "frontend", "src"),
    },
  },
  server: {
    port: 3000,
    https: {
      key: resolve(__dirname, "containers", "certs", "key.pem"),
      cert: resolve(__dirname, "containers", "certs", "cert.pem"),
    },
  },
  preview: {
    port: 3000,
  },
});
