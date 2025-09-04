import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Usa plugin react embutido no Vite via deps internas (sem instalar extra)
// Se preferir explicitar, rode: npm i -D @vitejs/plugin-react

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: "0.0.0.0"
  }
});
