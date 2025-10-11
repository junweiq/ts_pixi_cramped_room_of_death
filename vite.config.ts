import { defineConfig } from "vite";
import { autoAlias } from '@wymjs/vite-auto-alias'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    autoAlias(),
  ],
});
