import { defineConfig } from "astro/config";

// Static site (like UBFB-Website's home/docs): Fastify serves dist/ and the
// /v1 API from the same origin/process. Interactive panel pages call the
// API client-side; Discord OAuth lives in the Fastify backend.
export default defineConfig({
  output: "static",
  build: { format: "directory" },
});
