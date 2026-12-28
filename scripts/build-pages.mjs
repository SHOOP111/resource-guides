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
  const rewritten = html.replace(/\b(href|src|action|poster)="\/(?!\/)([^"]*)"/g, (_, attr, path) => `${attr}="${up}${path}"`);
  return replaceReportForm(rewritten, file);
}

// The "Report a Problem" form posts to forms.coreymcdaniel.com, which only
// accepts requests from coreymcdaniel.com. On the GitHub Pages copies the
// browser blocks the request, so the form can never send. In docs/ the form is
// hidden and a short note is shown instead, linking to the same form on coreymcdaniel.com
// and to this repository's issues. The root copies are not changed.
const REPORT_NOTES = {
  en: {
    text: "This copy is on GitHub Pages, where this form cannot send messages. To report a problem or suggest a resource, please use the same form on coreymcdaniel.com, or open an issue on GitHub.",
    live: "Open the form on coreymcdaniel.com",
    issue: "Open an issue on GitHub",
  },
  es: {
    text: "Esta copia está en GitHub Pages, donde este formulario no puede enviar mensajes. Para reportar un problema o sugerir un recurso, usa el mismo formulario en coreymcdaniel.com o abre un issue en GitHub.",
    live: "Abrir el formulario en coreymcdaniel.com",
    issue: "Abrir un issue en GitHub",
  },
  ru: {
    text: "Эта копия размещена на GitHub Pages, где эта форма не может отправлять сообщения. Чтобы сообщить о проблеме или предложить ресурс, воспользуйтесь той же формой на coreymcdaniel.com или создайте issue на GitHub.",
    live: "Открыть форму на coreymcdaniel.com",
    issue: "Создать issue на GitHub",
  },
};

function replaceReportForm(html, file) {
  // The form stays in the page, hidden, because the guide script attaches to it
  // and to the "report" links. Removing it would stop that script early.
  const form = /<form id="rpform"/;
  if (!form.test(html)) return html;
  const lang = (html.match(/<html lang="([a-z]+)"/) || [])[1] || "en";
  const note = REPORT_NOTES[lang] || REPORT_NOTES.en;
  const canonical = (html.match(/<link rel="canonical" href="(https:\/\/coreymcdaniel\.com\/[^"]*)"/) || [])[1];
  if (!canonical) {
    console.error("No coreymcdaniel.com canonical link in " + file);
    process.exit(1);
  }
  const replacement =
    '<div class="rp-pages-note"><p>' + note.text + "</p>" +
    '<div class="actions"><a class="btn primary" href="' + canonical + '#report">' + note.live + "</a>" +
    '<a class="btn" href="https://github.com/coreymcdaniel/resource-guides/issues">' + note.issue + "</a></div></div>";
  return html.replace(form, replacement + '<form id="rpform" hidden');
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
