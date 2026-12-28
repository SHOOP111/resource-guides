#!/usr/bin/env node
/**
 * Builds docs/, the copy of this repository that GitHub Pages publishes.
 *
 * The guide folders at the repository root are exact copies of the pages on
 * coreymcdaniel.com. Those pages load their CSS, JavaScript, font and icons with
 * paths that start at the site root, such as /az-resource-guide/assets/..., so
 * they only look right when they are served from the root of coreymcdaniel.com.
 * GitHub Pages serves this repository under /resource-guides/, where those
 * paths point outside the site.
 *
 * This script copies the guides and the shared files into docs/ and rewrites
 * only those root paths to relative paths. The source copies at the root are
 * never changed, so they stay ready to publish on coreymcdaniel.com.
 *
 * Run:   node scripts/build-pages.mjs          (writes docs/)
 *        node scripts/build-pages.mjs --check  (exits 1 if docs/ is out of date)
 * No dependencies. Needs Node 18 or newer.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative, posix } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "docs");
const CHECK = process.argv.includes("--check");

// Guide pages: every folder that holds an index.html and ends in "guide".
function guidePages(base = "") {
  const found = [];
  for (const name of readdirSync(join(ROOT, base))) {
    if (name.startsWith(".") || ["docs", "scripts", "node_modules", "assets", "images"].includes(name)) continue;
    const rel = posix.join(base, name);
    if (!statSync(join(ROOT, rel)).isDirectory()) continue;
    if (existsSync(join(ROOT, rel, "index.html")) && /guide$/.test(name)) found.push(rel);
    else if (!base) found.push(...guidePages(rel));
  }
  return found.sort();
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

// Relative path from the folder that holds "fromFile" to the docs root.
function toRoot(fromFile) {
  const depth = fromFile.split("/").length - 1;
  return depth === 0 ? "./" : "../".repeat(depth);
}

function rewriteHtml(html, file) {
  const up = toRoot(file);
  return html.replace(/\b(href|src|action|poster)="\/(?!\/)([^"]*)"/g, (_, attr, path) => `${attr}="${up}${path}"`);
}

function rewriteCss(css, file) {
  const up = toRoot(file);
  return css.replace(/url\(\s*(['"]?)\/(?!\/)([^'")]*)\1\s*\)/g, (_, q, path) => `url(${q}${up}${path}${q})`);
}

function rewriteManifest(json) {
  const m = JSON.parse(json);
  m.start_url = "./";
  m.scope = "./";
  m.icons = (m.icons || []).map((icon) => ({ ...icon, src: icon.src.replace(/^\/(img\/)/, "assets/$1") }));
  return JSON.stringify(m, null, 2) + "\n";
}

const files = new Map(); // docs-relative path -> Buffer

function add(rel, buf) {
  files.set(rel, buf);
}

function addText(rel, text) {
  add(rel, Buffer.from(text, "utf8"));
}

// Landing page and shared files.
add("index.html", readFileSync(join(ROOT, "index.html")));
add(".nojekyll", Buffer.alloc(0));
for (const f of ["favicon.ico", "favicon.svg", "apple-touch-icon.png"]) add(f, readFileSync(join(ROOT, "assets", f)));
add("assets/fonts/inter-latin-wght-normal.woff2", readFileSync(join(ROOT, "assets/fonts/inter-latin-wght-normal.woff2")));
for (const f of readdirSync(join(ROOT, "assets/img"))) add(`assets/img/${f}`, readFileSync(join(ROOT, "assets/img", f)));
addText("site.webmanifest", rewriteManifest(readFileSync(join(ROOT, "site.webmanifest"), "utf8")));
for (const f of readdirSync(join(ROOT, "images"))) add(`images/${f}`, readFileSync(join(ROOT, "images", f)));

const guides = guidePages();
for (const g of guides) {
  for (const abs of walk(join(ROOT, g))) {
    const rel = relative(ROOT, abs).split("\\").join("/");
    if (rel.endsWith(".html")) addText(rel, rewriteHtml(readFileSync(abs, "utf8"), rel));
    else if (rel.endsWith(".css")) addText(rel, rewriteCss(readFileSync(abs, "utf8"), rel));
    else add(rel, readFileSync(abs));
  }
}

// Any root path left in docs/ would break on GitHub Pages.
const leftovers = [];
for (const [rel, buf] of files) {
  if (!/\.(html|css|webmanifest)$/.test(rel)) continue;
  const text = buf.toString("utf8");
  const hits = text.match(/\b(?:href|src|action|poster)="\/(?!\/)|url\(\s*['"]?\/(?!\/)|"src":\s*"\//g);
  if (hits) leftovers.push(`${rel}: ${hits.length}`);
}
if (leftovers.length) {
  console.error("Root paths remain in docs/:\n" + leftovers.join("\n"));
  process.exit(1);
}

if (CHECK) {
  const problems = [];
  const existing = existsSync(OUT) ? walk(OUT).map((p) => relative(OUT, p).split("\\").join("/")) : [];
  for (const [rel, buf] of files) {
    const p = join(OUT, rel);
    if (!existsSync(p)) problems.push(`missing docs/${rel}`);
    else if (!readFileSync(p).equals(buf)) problems.push(`out of date docs/${rel}`);
  }
  for (const rel of existing) if (!files.has(rel)) problems.push(`unexpected docs/${rel}`);
  if (problems.length) {
    console.error(problems.join("\n") + "\nRun: node scripts/build-pages.mjs");
    process.exit(1);
  }
  console.log(`docs/ is up to date (${guides.length} guide pages).`);
} else {
  rmSync(OUT, { recursive: true, force: true });
  for (const [rel, buf] of files) {
    mkdirSync(dirname(join(OUT, rel)), { recursive: true });
    writeFileSync(join(OUT, rel), buf);
  }
  console.log(`Wrote docs/ with ${guides.length} guide pages: ${guides.join(", ")}`);
}
