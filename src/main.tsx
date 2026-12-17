import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "@studio/ui/styles.css";
import "./site.css";
import { Cover, page } from "./shared";
import { Library } from "./library";
import { Documentation } from "./documentation";
import { Operations } from "./operations";
const sections: Record<string, [string, () => React.JSX.Element]> = {
  "design-system": ["Design system", Library],
  documentation: ["Documentation", Documentation],
  site: ["Fulfillment", Operations],
};
const [title, Page] = sections[page[0]] ?? ["Challenge", Cover];
document.title = [page[1]?.replaceAll("-", " "), title, "Foundey"]
  .filter(Boolean)
  .join(" · ");
const root = createRoot(document.getElementById("root")!);
flushSync(() => root.render(<Page />));
