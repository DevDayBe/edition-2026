import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Port fixe en local ; Aspire peut le fournir via la variable PORT.
    port: Number(process.env.PORT) || 5173,
    strictPort: true,
  },
});
