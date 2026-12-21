#!/usr/bin/env node
// Builds the self-contained Handover client bundle (React + react-dom +
// flat BloubBot MIT entry + Three.js MIT + KORI interactive runtime)
// inlined into report/index.html so it opens 100% offline with zero CDN dependency.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(root, "package.json"));
const esbuild = require("esbuild");

const args = process.argv.slice(2);
const depsArg = args.includes("--deps") ? args[args.indexOf("--deps") + 1] : undefined;
const candidates = [
  depsArg,
  process.env.BLOUB_DEPS_DIR,
  path.join(root, "node_modules"),
  "/workspace/night-shift/bloub-ui/node_modules",
].filter(Boolean);
const deps = candidates.find(
  (d) =>
    fs.existsSync(path.join(d, "@meowsora/bloub/dist/index.js")) &&
    fs.existsSync(path.join(d, "react")) &&
    fs.existsSync(path.join(d, "three")),
);
if (!deps) {
  console.error("Could not find @meowsora/bloub + react + three. Pass --deps <dir>.");
  process.exit(1);
}

const bloubPkg = JSON.parse(fs.readFileSync(path.join(deps, "@meowsora/bloub/package.json"), "utf8"));
const reactPkg = JSON.parse(fs.readFileSync(path.join(deps, "react/package.json"), "utf8"));
const threePkg = JSON.parse(fs.readFileSync(path.join(deps, "three/package.json"), "utf8"));
const license = fs.readFileSync(path.join(deps, "@meowsora/bloub/LICENSE"), "utf8");
const mitStart = license.lastIndexOf("MIT License");
const mitText = (mitStart >= 0 ? license.slice(mitStart) : license).trim().replace(/\*\//g, "* /");

const outfile = path.join(root, "src/report/crew/crew-bundle.js");
const result = await esbuild.build({
  entryPoints: [path.join(root, "src/report/crew/crew-client.tsx")],
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020"],
  jsx: "automatic",
  outfile,
  write: false,
  nodePaths: [deps],
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
  metafile: true,
  charset: "utf8",
});

const inputs = Object.keys(result.metafile.inputs);
const leaked = inputs.filter((f) => /plush|\.webp|\.png|\.jpg/i.test(f));
if (leaked.length) {
  console.error("Refusing to write bundle: plush/non-MIT inputs detected:\n" + leaked.join("\n"));
  process.exit(1);
}

let code = result.outputFiles[0].text;
code = code.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");

const banner = [
  "/*! NightProof Handover client bundle.",
  " * Contains: React " + reactPkg.version + " and react-dom (MIT, (c) Meta Platforms, Inc. and affiliates),",
  " * Three.js " + threePkg.version + " (MIT, (c) Three.js authors),",
  " * @meowsora/bloub " + bloubPkg.version + " flat entry BloubBot and shared engine (MIT).",
  " * No plush assets (PolyForm Noncommercial) are included.",
  " *",
  ...mitText.split("\n").map((l) => " * " + l),
  " */",
  "",
].join("\n");
fs.writeFileSync(outfile, banner + code, "utf8");
fs.writeFileSync(
  path.join(root, "src/report/crew/crew-bundle.meta.json"),
  JSON.stringify({ bloub: bloubPkg.version, react: reactPkg.version, three: threePkg.version, inputs: inputs.sort((a, b) => a.localeCompare(b)) }, null, 2) + "\n",
);
console.log("Wrote " + path.relative(root, outfile) + " (" + (banner.length + code.length) + " bytes) from " + deps);
