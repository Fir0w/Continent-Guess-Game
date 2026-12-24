import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const prerenderRoutes = [
  "/",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

const routeMetadata = {
  "/": [
    "Continent Guess Game | Geography Quiz",
    "Play a quick continent geography quiz and practice matching countries and regions to continents.",
  ],
  "/about": [
    "About Continent Guess Game",
    "Learn about the purpose and scope of the continent geography quiz.",
  ],
  "/contact": [
    "Contact Continent Guess Game",
    "Support and content-reporting information for Continent Guess Game.",
  ],
  "/privacy": [
    "Privacy Policy",
    "Privacy, cookies, analytics, advertising, and third-party services policy.",
  ],
  "/terms": [
    "Terms of Use",
    "Terms and limitations for using Continent Guess Game.",
  ],
};

const prerender = () => ({
  name: "static-route-prerender",
  apply: "build",
  async closeBundle() {
    const outDir = path.resolve("build");
    const template = await readFile(path.join(outDir, "index.html"), "utf8");
    const ssrServer = await createServer({
      configFile: false,
      plugins: [react()],
      server: { middlewareMode: true },
      appType: "custom",
      logLevel: "error",
    });

    try {
      const appModule = await ssrServer.ssrLoadModule("/src/App.jsx");

      for (const route of prerenderRoutes) {
        globalThis.__PRERENDER_ROUTE__ = route;
        const appHtml = renderToString(createElement(appModule.default));
        const [title, description] = routeMetadata[route];
        let html = template.replace(
          '<div id="root"></div>',
          `<div id="root">${appHtml}</div>`,
        );
        html = html
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(
            /(<meta\s+name="description"\s+content=")[^"]*(")/,
            `$1${description}$2`,
          );
        const routeDir =
          route === "/" ? outDir : path.join(outDir, route.slice(1));
        await mkdir(routeDir, { recursive: true });
        await writeFile(path.join(routeDir, "index.html"), html);
      }
    } finally {
      await ssrServer.close();
      delete globalThis.__PRERENDER_ROUTE__;
    }
  },
});

export default defineConfig({
  plugins: [react(), prerender()],
  build: {
    outDir: "build",
  },
});
