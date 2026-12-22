// Bundles the workshop into one script for the saved HTML pages: public/standalone/workshop.js.
// Runs before `next build` and `next dev` (see package.json). Uses esbuild, which comes with tsx.
import { build } from "esbuild";
import { mkdirSync } from "node:fs";

mkdirSync("public/standalone", { recursive: true });
const t0 = Date.now();
await build({
  entryPoints: ["src/standalone/workshop.tsx"],
  outfile: "public/standalone/workshop.js",
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2022",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
  // "use client" lines mean nothing outside Next.js.
  logOverride: { "module-level-directive": "silent" },
  logLevel: "warning",
});
console.log(`standalone workshop built in ${Date.now() - t0} ms`);
