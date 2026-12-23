/*
  Rebuilds sitemap.xml and the plain-HTML article links on the blog and home page.

  GitHub runs this by itself after every change to the main branch
  (.github/workflows/update-sitemap.yml). To run it by hand: node _scripts/update-site.mjs

  A page is listed in the sitemap when it has no "noindex" tag and its canonical
  address matches where the file really is. <lastmod> is the day the file last changed.
*/
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

process.chdir(resolve(dirname(fileURLToPath(import.meta.url)), ".."));

const git = (...args) => execFileSync("git", args, { encoding: "utf8", env: { ...process.env, TZ: "UTC" } }).trim();
const read = (file) => readFileSync(file, "utf8");
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Shows up as a yellow warning on the run in GitHub's Actions tab
const warn = (file, message) => console.log(`::warning file=${file}::${message}`);

const sandbox = { window: {} };
vm.runInNewContext(read("assets/js/config.js") + "\n" + read("assets/js/articles.js"), sandbox);
const { siteUrl, categories } = sandbox.window.AISA_CONFIG;
const articles = [...sandbox.window.AISA_ARTICLES].sort((a, b) => String(b.date).localeCompare(String(a.date)));

/* ---------- 1. Article links in the HTML itself, so crawlers don't depend on JavaScript ---------- */

function card(article, hrefPrefix) {
  return [
    `          <li><article class="article-card"><div class="article-card-body">`,
    `            <h3><a class="stretched" href="${hrefPrefix}${esc(article.slug)}.html">${esc(article.title)}</a></h3>`,
    `            <p class="excerpt">${esc(article.description)}</p>`,
    `          </div></article></li>`,
  ].join("\n");
}

function fillList(file, list, hrefPrefix) {
  const html = read(file);
  const block = /(<!-- ARTICLE LINKS START[^>]*-->)[\s\S]*?([ \t]*<!-- ARTICLE LINKS END -->)/;
  if (!block.test(html)) throw new Error(`${file}: the ARTICLE LINKS markers are missing`);
  const cards = list.map((a) => card(a, hrefPrefix)).join("\n");
  const updated = html.replace(block, (_, start, end) => `${start}\n${cards}${cards ? "\n" : ""}${end}`);
  if (updated !== html) writeFileSync(file, updated);
}

const published = articles.filter((a) => {
  if (existsSync(`blog/${a.slug}.html`)) return true;
  warn("assets/js/articles.js", `"${a.slug}" is in the article list but blog/${a.slug}.html does not exist`);
  return false;
});
fillList("blog/index.html", published, "");
fillList("index.html", published.slice(0, 3), "blog/");

/* ---------- 2. sitemap.xml ---------- */

const pages = git("ls-files", "--cached", "--others", "--exclude-standard", "*.html")
  .split("\n")
  .filter((file) => file && existsSync(file) && !file.startsWith("_") && file !== "404.html");
const changed = new Set(git("status", "--porcelain", "--untracked-files=all").split("\n").map((line) => line.trim().replace(/^\S+\s+/, "")));
const today = new Date().toISOString().slice(0, 10);
const bySlug = new Map(articles.map((a) => [`blog/${a.slug}.html`, a]));

const main = [];
const legal = [];
const byCategory = new Map(categories.map((c) => [c.slug, []]));
const uncategorised = [];

for (const file of pages) {
  // Tags inside HTML comments don't count
  const html = read(file).replace(/<!--[\s\S]*?-->/g, "");
  const url = `${siteUrl}/${file.replace(/(^|\/)index\.html$/, "$1")}`;
  const article = bySlug.get(file);
  const isArticle = file.startsWith("blog/") && file !== "blog/index.html";

  if (isArticle && !article) warn(file, "This article is not in assets/js/articles.js, so no page links to it");
  if (/<meta\s[^>]*name="robots"[^>]*noindex/i.test(html)) {
    if (article && !article.sample) warn(file, "This article still has the noindex line, so Google will not list it");
    continue;
  }
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1];
  if (canonical !== url) {
    warn(file, `Left out of the sitemap: its canonical address is ${canonical ?? "missing"}, expected ${url}`);
    continue;
  }

  const lastmod = changed.has(file) ? today : git("log", "-1", "--format=%cd", "--date=format-local:%Y-%m-%d", "--", file) || today;
  const entry = { file, url, lastmod, date: article?.date ?? "" };
  if (isArticle) (byCategory.get(article?.category) ?? uncategorised).push(entry);
  else if (file.endsWith("index.html")) main.push(entry);
  else legal.push(entry);
}

const depth = (e) => (e.file === "index.html" ? "" : e.file);
main.sort((a, b) => depth(a).localeCompare(depth(b)));
const newestFirst = (a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url);

const sections = [
  ["Main pages", main],
  ...categories.map((c) => [`Articles: ${c.name}`, byCategory.get(c.slug).sort(newestFirst)]),
  ["Articles: other", uncategorised.sort(newestFirst)],
  ["Policies", legal],
].filter(([, entries]) => entries.length);

const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<!-- Generated by _scripts/update-site.mjs after every change to the site. Don't edit by hand. -->`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...sections.flatMap(([name, entries]) => [
    ``,
    `  <!-- ${name.replace(/--+/g, "-")} -->`,
    ...entries.flatMap((e) => [`  <url>`, `    <loc>${esc(e.url)}</loc>`, `    <lastmod>${e.lastmod}</lastmod>`, `  </url>`]),
  ]),
  ``,
  `</urlset>`,
  ``,
].join("\n");
if (!existsSync("sitemap.xml") || read("sitemap.xml") !== xml) writeFileSync("sitemap.xml", xml);

console.log(`sitemap.xml: ${sections.reduce((n, [, e]) => n + e.length, 0)} of ${pages.length} pages listed`);
