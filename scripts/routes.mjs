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
for (const route of [
  "documentation",
  "design-system",
  "site",
  ...components.map((s) => "design-system/" + s),
  ...views.map((s) => "site/" + s),
]) {
  mkdirSync("dist/" + route, { recursive: true });
  copyFileSync("dist/index.html", "dist/" + route + "/index.html");
}

// Only the cover uses the parcel. Keep its preload off deep links.
const home = "dist/index.html";
writeFileSync(
  home,
  readFileSync(home, "utf8").replace(
    "</head>",
    '<link rel="preload" as="image" href="./prime-4821.webp" fetchpriority="high"></head>',
  ),
);
