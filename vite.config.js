import { assets, publicAssets } from "./scripts/public-assets.mjs";
import { headers, cloudflareHeaders, verifyOutput } from "./scripts/site-security.mjs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss(), publicAssets(), {
    name: 'standalone-security',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: '_headers', source: cloudflareHeaders });
    },
    writeBundle({ dir }) { verifyOutput(dir, assets); },
  }],
  // O salão manual não precisa de nenhuma variável do ambiente no JavaScript.
  envPrefix: [],
  build: { copyPublicDir: false, sourcemap: false },
  publicDir: "apps/web/public",
  server: { host: "127.0.0.1", port: 3000, strictPort: true },
  preview: { host: "127.0.0.1", port: 3000, headers },
});
