import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  base: "/trip-planner/preview",
  compressHTML: true,
  build: { format: "directory" },
  devToolbar: { enabled: false },
});
