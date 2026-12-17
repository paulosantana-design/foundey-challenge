import { mkdirSync, copyFileSync } from "node:fs";
const components = [
  "avatar",
  "badge",
  "button",
  "dialog",
  "search-field",
  "segmented-control",
  "switch",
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
