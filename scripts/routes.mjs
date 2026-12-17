import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";
const components = [
  "avatar",
  "badge",
  "button",
  "dialog",
  "dropdown",
  "pagination",
  "search-field",
  "segmented-control",
  "switch",
  "table",
];
const views = [
  "notifications",
  "orders",
  "recent-activity",
  "reports",
  "settings",
  "team-comms",
];
// Keep entry URLs available to cached route HTML across Pages deployments.
const home = "dist/index.html";
const html = readFileSync(home, "utf8").replace(
  /assets\/index-([\w-]+)\.(js|css)/g,
  (asset, version, extension) => {
    const entry = "assets/app." + extension;
    copyFileSync("dist/" + asset, "dist/" + entry);
    return entry + "?v=" + version;
  },
);
writeFileSync(home, html);

// Compatibility entries for the two releases immediately before stable URLs.
for (const name of ["index-AbDxmqNf.js", "index-D90zkPkj.js"]) {
  writeFileSync("dist/assets/" + name, 'import "./app.js";');
}
for (const name of ["index-bsINRokI.css", "index-B7FzGhym.css"]) {
  writeFileSync("dist/assets/" + name, '@import "./app.css";');
}

for (const route of [
  "documentation",
  "design-system",
  "design-system/components",
  "design-system/foundations",
  ...["color", "iconography", "geometry", "typography"].map(
    (slug) => "design-system/foundations/" + slug,
  ),
  "site",
  ...components.map((s) => "design-system/" + s),
  ...views.map((s) => "site/" + s),
]) {
  mkdirSync("dist/" + route, { recursive: true });
  copyFileSync("dist/index.html", "dist/" + route + "/index.html");
}

// Only the cover uses the parcel. Keep its preload off deep links.
writeFileSync(
  home,
  readFileSync(home, "utf8").replace(
    "</head>",
    '<link rel="preload" as="image" href="./prime-4821.webp" fetchpriority="high"></head>',
  ),
);
