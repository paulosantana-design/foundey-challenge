import {
  Activity,
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  Package,
  Palette,
  Shapes,
  Spline,
  Type,
} from "lucide-react";
import "./foundations.css";

const paletteSource: Record<string, string> = {
  action: "ink",
  focus: "orange-10",
  hover: "sand-4",
  ink: "sand-12",
  line: "sand-6",
  muted: "sand-11",
  "on-action": "surface",
  page: "sand-2",
  soft: "sand-3",
  surface: "sand-1",
  "danger-fill": "red-3",
  "danger-text": "red-11",
  "info-fill": "blue-3",
  "info-text": "blue-11",
  "success-fill": "green-3",
  "success-text": "green-11",
  "warning-fill": "amber-3",
  "warning-text": "amber-11",
};
const colors = [
  ["action", "Primary action", "Primary button fill"],
  ["danger-fill", "Danger background", "Overdue timing"],
  ["danger-text", "Danger text", "Overdue label"],
  ["focus", "Focus", "Keyboard focus ring"],
  ["hover", "Hover", "Hover surface"],
  ["info-fill", "Information background", "In-progress badge"],
  ["info-text", "Information text", "In-progress label and dot"],
  ["ink", "Ink", "Primary text and icons"],
  ["line", "Line", "Panel borders and row dividers"],
  ["muted", "Muted", "Supporting text and metadata"],
  ["on-action", "On action", "Text on primary buttons"],
  ["page", "Page", "Application canvas"],
  ["soft", "Soft", "Neutral badges and switch tracks"],
  ["success-fill", "Success background", "Resolved badge"],
  ["success-text", "Success text", "Resolved label and dot"],
  ["surface", "Surface", "Cards and menu backgrounds"],
  ["warning-fill", "Warning background", "Due-today badge"],
  ["warning-text", "Warning text", "Due-today label"],
].sort((a, b) => a[1].localeCompare(b[1], "pt-BR"));

const types = [
  ["body", "14px", "Body", "Order details", "Default reading text"],
  ["caption", "12px", "Caption", "In progress", "Badges and table headers"],
  ["label", "13px", "Label", "Order tasks", "Small buttons and card titles"],
  ["metric", "38px", "Metric", "08", "Dashboard counts"],
  [
    "page",
    "34px desktop · 28px mobile",
    "Page heading",
    "Dashboard",
    "Operations page titles",
  ],
  [
    "section",
    "19px desktop · 17px mobile",
    "Section heading",
    "Tasks",
    "Table panel headings",
  ],
];
const icons = [
  { Icon: Activity, label: "Activity", size: 17, use: "Activity record" },
  {
    Icon: ArrowUpRight,
    label: "ArrowUpRight",
    size: 15,
    use: "Dashboard shortcut",
  },
  { Icon: Bell, label: "Bell", size: 18, use: "Sidebar navigation" },
  { Icon: Check, label: "Check", size: 14, use: "Selected menu option" },
  {
    Icon: ChevronDown,
    label: "ChevronDown",
    size: 14,
    use: "Dropdown trigger",
  },
  { Icon: ChevronLeft, label: "ChevronLeft", size: 16, use: "Previous page" },
  { Icon: Package, label: "Package", size: 15, use: "Order task shortcut" },
];
export const foundationTopics = [
  { slug: "color", name: "Color", icon: Palette },
  { slug: "iconography", name: "Iconography", icon: Shapes },
  { slug: "geometry", name: "Shape and motion", icon: Spline },
  { slug: "typography", name: "Typography", icon: Type },
];
export function Foundations({ slug }: { slug?: string }) {
  const topic = foundationTopics.find((entry) => entry.slug === slug);
  return (
    <article className="foundationPage">
      <h1>{topic?.name ?? "Foundations"}</h1>
      {!topic && (
        <p className="lead">
          The shared styles behind the component library and fulfillment
          dashboard. Switch the page theme to inspect the live colors.
        </p>
      )}
      {(!topic || topic.slug === "color") && (
        <section id="color">
          {!topic && <h2>Color</h2>}
          <p>
            Components consume semantic variables from the shared stylesheet.
            Neutral surfaces use the Radix Sand scale. Blue marks active work,
            green marks completion, amber signals a deadline and red highlights
            overdue work. Each status also has a text label.
          </p>
          <div className="colorGrid">
            {colors.map(([token, name, use]) => (
              <div key={token}>
                <i style={{ background: "var(--" + token + ")" }} />
                <strong>{name}</strong>
                <code>--{token}</code>
                <small>var(--{paletteSource[token]})</small>
                <small>{use}</small>
              </div>
            ))}
          </div>
          <pre className="foundationCode">
            <code>
              {
                ".work-surface {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  color: var(--ink);\n}"
              }
            </code>
          </pre>
        </section>
      )}
      {(!topic || topic.slug === "iconography") && (
        <section id="iconography">
          {!topic && <h2>Iconography</h2>}
          <p>
            Lucide React supplies the SVGs. Icons inherit the text color; the
            shared stroke token is <code>--icon-stroke</code> (1.7). Use the
            component’s size prop in pixels. Pair navigation and selection icons
            with visible labels; give icon-only buttons an accessible name.
          </p>
          <div className="iconGrid">
            {icons.map(({ Icon, label, size, use }) => (
              <div key={label}>
                <span>
                  <Icon size={size} aria-hidden="true" />
                </span>
                <strong>{label}</strong>
                <small>
                  {size} px · {use}
                </small>
              </div>
            ))}
          </div>
        </section>
      )}
      {(!topic || topic.slug === "geometry") && (
        <section id="geometry">
          {!topic && <h2>Shape and motion</h2>}
          <p>
            Use the 8px <code>--radius</code> for search, sorting and scope
            controls, 6px on small buttons and 4px on inset options. Panels use
            16px corners. Navigation opens the destination directly. On arrival, its content settles by 2px. Menus settle in 160ms, page content in 140ms and the
            task scope indicator in 190ms. Respect the system’s reduced-motion
            setting.
          </p>
        </section>
      )}
      {(!topic || topic.slug === "typography") && (
        <section id="typography">
          {!topic && <h2>Typography</h2>}
          <p>
            Inter Variable (<code>--ui-font</code>) carries the working
            interface. DM Sans Variable (<code>--display-font</code>) gives the
            challenge cover its editorial voice. Both are self-hosted with a
            sans-serif fallback.
          </p>
          <p>
            Body text uses weight 400 and 1.5 line height. Dashboard card labels
            use 500, action labels use 550 and headings and counts use 600.
            Metric numerals are tabular so counts line up as the workload
            changes.
          </p>
          <div className="typeList">
            {types.map(([token, size, name, sample, use]) => (
              <div key={token}>
                <span
                  style={{
                    fontSize: "var(--text-" + token + ")",
                    fontWeight:
                      token === "body"
                        ? 400
                        : token === "label"
                          ? 500
                          : token === "caption"
                            ? 550
                            : 600,
                  }}
                >
                  {sample}
                </span>
                <div>
                  <strong>{name}</strong>
                  <code>--text-{token}</code>
                  <small>
                    {size} · {use}
                  </small>
                </div>
              </div>
            ))}
          </div>
          <p className="coverSpecimen">Challenge</p>
          <small>DM Sans Variable · Cover display specimen</small>
        </section>
      )}
    </article>
  );
}
