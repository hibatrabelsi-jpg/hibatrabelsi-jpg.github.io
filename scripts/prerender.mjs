// Pré-génération du HTML de chaque page (SEO).
//
// Pourquoi : sur GitHub Pages, /business ou /formule/xxx n'existent pas en
// fichier, donc le serveur répond « 404 » à Google (l'astuce 404.html ne
// fonctionne que pour les humains). Ce script ouvre chaque URL du sitemap
// dans un navigateur headless après le build et enregistre le HTML rendu :
//   /                         -> dist/index.html
//   /business                 -> dist/business.html
//   /formule/sejour-serenite  -> dist/formule/sejour-serenite.html
// GitHub Pages sert ces fichiers avec un code 200, sans redirection.
//
// Lancé automatiquement par `npm run build`.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { preview } from "vite";
import puppeteer from "puppeteer";

const DIST = "dist";
const PORT = 4179;

// Les routes viennent du sitemap : une seule liste à tenir à jour
const sitemap = await readFile("public/sitemap.xml", "utf8");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
  new URL(m[1]).pathname.replace(/\/$/, "") || "/"
);

const server = await preview({ preview: { port: PORT, strictPort: true }, logLevel: "error" });
const launchArgs = { args: ["--no-sandbox", "--disable-setuid-sandbox"] };
// En CI, Puppeteer télécharge son Chrome à l'installation ; en local on peut utiliser le Chrome du Mac
const browser = await puppeteer
  .launch(launchArgs)
  .catch(() => puppeteer.launch({ ...launchArgs, channel: "chrome" }));

let errors = 0;
const outputs = [];
try {
  for (const route of routes) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 900 });

    // Aucun appel externe pendant le rendu (pas de fausse visite dans Google Analytics, etc.)
    await page.setRequestInterception(true);
    page.on("request", (req) => {
      const url = req.url();
      const local = url.startsWith(`http://localhost:${PORT}`) || url.startsWith("data:");
      // Pas besoin de télécharger la vidéo pour générer le HTML
      if (!local || /\.(mp4|webm)$/.test(url)) req.abort();
      else req.continue();
    });

    await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: "networkidle0", timeout: 30000 });
    // Laisser les transitions d'entrée se terminer
    await new Promise((r) => setTimeout(r, 1500));

    const html = await page.evaluate(() => {
      const head = document.head;
      // Titre : React place celui de la page en tête du <head> et le navigateur
      // retient le premier. On ne garde que celui-là.
      const pageTitle = document.title;
      head.querySelectorAll("title").forEach((t) => t.remove());
      const titleEl = document.createElement("title");
      titleEl.textContent = pageTitle;
      head.prepend(titleEl);

      // index.html contient des balises par défaut, puis React ajoute celles de la page
      // à la fin du <head>. On garde la DERNIÈRE occurrence de chaque balise.
      const keyOf = (el) =>
        el.getAttribute("name") ? `name:${el.getAttribute("name")}`
        : el.getAttribute("property") ? `property:${el.getAttribute("property")}`
        : el.getAttribute("rel") === "canonical" ? "canonical" : null;
      const seen = new Set();
      const tags = [...head.querySelectorAll("meta, link[rel=canonical]")].reverse();
      for (const el of tags) {
        const k = keyOf(el);
        if (!k) continue;
        if (seen.has(k)) el.remove();
        else seen.add(k);
      }
      return "<!doctype html>\n" + document.documentElement.outerHTML;
    });

    const file = route === "/" ? join(DIST, "index.html") : join(DIST, `${route.slice(1)}.html`);
    outputs.push([file, html]);

    const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
    if (!title) { errors++; console.error(`✗ ${route} : aucun titre`); }
    else console.log(`✓ ${route} -> ${file}  (${title})`);
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise((r) => server.httpServer.close(r));
}

// Écriture à la fin : pendant le rendu, toutes les pages partent de l'index.html d'origine
for (const [file, html] of outputs) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

if (errors) process.exit(1);
