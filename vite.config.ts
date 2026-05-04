import { defineConfig } from "vite";
import basicSsl from "@vitejs/plugin-basic-ssl";

export default defineConfig({
  base: "./",
  plugins: [basicSsl()],
  server: {
    host: true,
    port: 5173,
    strictPort: false,
    // Vite 6.3+ validates the Host header; allow all hosts so LAN devices work
    allowedHosts: "all",
  },
});
