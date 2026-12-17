import { Foundations, foundationTopics } from "./foundations";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronRight,
  CircleUser,
  Copy,
  Layers,
  BookOpen,
  List,
  MousePointer2,
  PanelTop,
  Search,
  ToggleRight,
  Users,
  Grid2X2,
  Rows3,
  Code2,
} from "lucide-react";
import {
  Dropdown,
  Pagination,
  Table,
  Avatar,
  Badge,
  Button,
  Dialog,
  SearchField,
  SegmentedControl,
  Switch,
  type Tone,
} from "@studio/ui";
import { Header, base, page, repo, sort } from "./shared";
import "./library.css";

const root = base + "design-system/";
type Spec = {
  name: string;
  slug: string;
  icon: typeof Check;
  intro: string;
  apply: string;
  access: string;
  choices: string[];
  defaultValue: string;
  props: string[][];
  example: (v: string) => string;
};
const specs: Spec[] = [
  {
    name: "Avatar",
    slug: "avatar",
    icon: CircleUser,
    intro: "Identify a person by their initials.",
    apply:
      "Use small in dense lists, medium in navigation and large on a profile. Keep the full name nearby when people share initials.",
    access:
      "Pass the full display name. Screen readers announce it instead of the two initials.",
    choices: ["Large", "Medium", "Small"],
    defaultValue: "Medium",
    props: [
      ["name", "string", "Required"],
      ["size", "large | medium | small", "medium"],
    ],
    example: (v) => '<Avatar name="Alex Morgan" size="' + v + '" />',
  },
  {
    name: "Badge",
    slug: "badge",
    icon: BadgeCheck,
    intro: "Give short status labels a consistent visual weight.",
    apply:
      "Use info for active work, neutral for categories, warning for pending work, danger for a blocker and success for a completed action.",
    access: "Include the status in text. Keep actions in a separate Button.",
    choices: ["Danger", "Info", "Neutral", "Success", "Warning"],
    defaultValue: "Neutral",
    props: [
      ["children", "ReactNode", "Required"],
      ["dot", "boolean", "false"],
      ["tone", "danger | info | neutral | success | warning", "neutral"],
    ],
    example: (v) => '<Badge dot tone="' + v + '">' + statuses[v] + "</Badge>",
  },
  {
    name: "Button",
    slug: "button",
    icon: MousePointer2,
    intro: "Trigger an action in the current view.",
    apply:
      "Use one primary action per decision. Use secondary for alternatives and ghost for low-emphasis actions. In a table, use consistent action labels by state and center them within equal-width buttons. Use a link to change pages.",
    access:
      "Name the action with a verb. Give icon-only buttons an aria-label. Enter and Space activate the button.",
    choices: ["Ghost", "Primary", "Secondary"],
    defaultValue: "Primary",
    props: [
      ["children", "ReactNode", "Optional"],
      ["disabled", "boolean", "false"],
      ["onClick", "MouseEventHandler", "Optional"],
      ["size", "medium | small", "medium"],
      ["type", "button | reset | submit", "button"],
      ["variant", "ghost | primary | secondary", "primary"],
    ],
    example: (v) =>
      'const [saved, setSaved] = useState(false)\nreturn (\n  <Button variant="' +
      v +
      '" size="SIZE"DISABLED\n    onClick={() => setSaved(true)}>\n    {saved ? "Saved" : "Save changes"}\n  </Button>\n)',
  },
  {
    name: "Dialog",
    slug: "dialog",
    icon: PanelTop,
    intro: "Pause the current task for a focused decision.",
    apply:
      "Use a single clear title. Let people cancel before committing a change. Keep long workflows on a page.",
    access:
      "The native dialog traps focus, supports Escape and returns focus to its trigger when closed. The title provides its accessible name.",
    choices: ["Confirmation", "Information"],
    defaultValue: "Confirmation",
    props: [
      ["children", "ReactNode", "Required"],
      ["onClose", "() => void", "Required"],
      ["open", "boolean", "Required"],
      ["title", "string", "Required"],
    ],
    example: (v) =>
      'const [open, setOpen] = useState(false)\nreturn <>\n  <Button onClick={() => setOpen(true)}>Open dialog</Button>\n  <Dialog title="' +
      dialogTitle(v) +
      '" open={open}\n    onClose={() => setOpen(false)}>\n    <p>' +
      dialogBody(v) +
      "</p>\n    <Button onClick={() => setOpen(false)}>" +
      dialogCTA(v) +
      "</Button>\n  </Dialog>\n</>",
  },
  {
    name: "Dropdown",
    slug: "dropdown",
    icon: List,
    intro: "Choose one option from a labeled menu.",
    apply:
      "Use for mutually exclusive choices when space is limited. Supply an icon and label for each option.",
    access:
      "Arrow keys move focus. Enter selects and Escape returns focus to the trigger. Dismissal immediately removes the menu from keyboard navigation while it fades out. Reduced motion skips the transition.",
    choices: ["Disabled", "Enabled"],
    defaultValue: "Enabled",
    props: [
      ["disabled", "boolean", "false"],
      ["label", "string", "Required"],
      ["onChange", "(value: string) => void", "Required"],
      ["options", "{ icon, label }[]", "Required"],
      ["value", "string", "Required"],
    ],
    example: (v) =>
      'const [value, setValue] = useState("List")\nreturn <Dropdown label="Layout" options={[{label: "Grid", icon: Grid2X2}, {label: "List", icon: List}]} value={value} onChange={setValue}' +
      (v === "disabled" ? " disabled" : "") +
      " />",
  },
  {
    name: "Pagination",
    slug: "pagination",
    icon: Rows3,
    intro: "Navigate between pages of a collection.",
    apply:
      "Sort and filter the complete collection before dividing it into pages. Keep the current page within the available range.",
    access:
      "Buttons announce their page numbers. The current page is marked and unavailable directions are disabled.",
    choices: ["First page", "Last page"],
    defaultValue: "First page",
    props: [
      ["count", "number", "Required"],
      ["onChange", "(page: number) => void", "Required"],
      ["page", "number (one-based)", "Required"],
    ],
    example: (v) =>
      "const [page, setPage] = useState(" +
      (v === "last page" ? 3 : 1) +
      ")\nreturn <Pagination count={3} page={page} onChange={setPage} />",
  },
  {
    name: "Search field",
    slug: "search-field",
    icon: Search,
    intro: "Filter a collection with a text query.",
    apply:
      "Name the searchable content in the label. Filter results as the query changes and show a helpful empty state if nothing matches.",
    access:
      "Clearing the field restores input focus. Announce result counts in the consuming view when filtering a long list.",
    choices: ["Disabled", "Empty", "Filled"],
    defaultValue: "Empty",
    props: [
      ["disabled", "boolean", "false"],
      ["label", "string", "Required"],
      ["onChange", "(value: string) => void", "Required"],
      ["value", "string", "Required"],
    ],
    example: (v) =>
      'const [query, setQuery] = useState("' +
      (v === "filled" ? "Alex" : "") +
      '")\nreturn (\n  <SearchField label="Search people" value={query}\n    onChange={setQuery}' +
      (v === "disabled" ? " disabled" : "") +
      " />\n)",
  },
  {
    name: "Segmented control",
    slug: "segmented-control",
    icon: Layers,
    intro: "Switch between related views in the same space.",
    apply:
      "Use a short set of mutually exclusive choices. Each label must be unique and match the value passed by the parent.",
    access:
      "Label the group and pair every icon with visible text. Each button announces its pressed state.",
    choices: ["Three options", "Two options"],
    defaultValue: "Two options",
    props: [
      ["label", "string", "Required"],
      ["onChange", "(value: string) => void", "Required"],
      ["options", "{ icon, label }[]", "Required"],
      ["value", "string", "Required"],
    ],
    example: (v) =>
      'const [view, setView] = useState("List")\nreturn (\n  <SegmentedControl label="View" value={view}\n    onChange={setView} options={[\n      { label: "Grid", icon: Grid2X2 },\n      { label: "List", icon: List },' +
      (v === "three options" ? '\n      { label: "Team", icon: Users },' : "") +
      "\n    ]} />\n)",
  },
  {
    name: "Switch",
    slug: "switch",
    icon: ToggleRight,
    intro: "Turn a persistent preference on or off immediately.",
    apply:
      "Name the setting, keep the label stable, and apply changes instantly. Save the value in the host application.",
    access:
      "Use Space to toggle. The switch exposes its checked state and the entire label is clickable.",
    choices: ["Off", "On"],
    defaultValue: "Off",
    props: [
      ["checked", "boolean", "Required"],
      ["label", "string", "Required"],
      ["onChange", "(value: boolean) => void", "Required"],
    ],
    example: (v) =>
      "const [compact, setCompact] = useState(" +
      (v === "on") +
      ')\nreturn (\n  <Switch label="Compact rows" checked={compact}\n    onChange={setCompact} />\n)',
  },
  {
    name: "Table",
    slug: "table",
    icon: Rows3,
    intro: "Align comparable values across rows and columns.",
    apply:
      "Use stable row identifiers and unique column labels. Enable column movement when readers have different priorities. Provide a storage key to remember their order. When the table fills a rounded panel, clip the first and last edges to the panel radius and omit the extra top rule. Place sorting and scope controls in the table header and paginate the filtered rows. Set pinnedStart or pinnedEnd to keep a column at its respective edge while scrolling or reordering.",
    access:
      "Focus a movable header and use the left or right arrow key to move its column. Escape cancels a drag.",
    choices: ["Comfortable", "Compact"],
    defaultValue: "Comfortable",
    props: [
      ["columns", "readonly string[]", "Required"],
      ["density", "comfortable | compact", "comfortable"],
      ["label", "string", "Required"],
      ["pinnedEnd", "string", "Optional"],
      ["pinnedStart", "string", "Optional"],
      ["reorderable", "boolean", "false"],
      ["rows", "{ id, cells }[]", "Required"],
      ["storageKey", "string", "Optional"],
    ],
    example: (v) =>
      '<Table label="Team" columns={["Name", "Role"]} density="' +
      v +
      '" reorderable rows={[{id:"alex",cells:{Name:"Alex",Role:"Lead"}},{id:"maya",cells:{Name:"Maya",Role:"Associate"}}]} />',
  },
];
const statuses: Record<string, string> = {
  neutral: "Standard",
  danger: "Blocked",
  info: "In progress",
  warning: "Pending",
  success: "Complete",
};
const dialogTitle = (v: string) =>
  v === "confirmation" ? "Close this preview?" : "About this preview";
const dialogBody = (v: string) =>
  v === "confirmation"
    ? "You can open it again at any time."
    : "This example uses a native modal dialog.";
const dialogCTA = (v: string) =>
  v === "confirmation" ? "Close preview" : "Got it";
function Sample({
  spec,
  v,
  size,
  disabled,
}: {
  spec: Spec;
  v: string;
  size?: "small" | "medium";
  disabled?: boolean;
}) {
  const [value, set] = useState(
    spec.slug === "segmented-control" ? "List" : v === "filled" ? "Alex" : "",
  );
  const [flag, toggle] = useState(v === "on");
  const [currentPage, setPage] = useState(v === "last page" ? 3 : 1);
  switch (spec.slug) {
    case "dropdown":
      return (
        <Dropdown
          label="Layout"
          options={[
            { label: "Grid", icon: Grid2X2 },
            { label: "List", icon: List },
          ]}
          value={value || "List"}
          onChange={set}
          disabled={v === "disabled"}
        />
      );
    case "pagination":
      return <Pagination count={3} page={currentPage} onChange={setPage} />;
    case "table":
      return (
        <Table
          label="Team"
          columns={["Name", "Role"]}
          density={v === "compact" ? "compact" : "comfortable"}
          reorderable
          rows={[
            { id: "alex", cells: { Name: "Alex", Role: "Lead" } },
            { id: "maya", cells: { Name: "Maya", Role: "Associate" } },
          ]}
        />
      );

    case "avatar":
      return (
        <Avatar name="Alex Morgan" size={v as "small" | "medium" | "large"} />
      );
    case "badge":
      return (
        <Badge dot tone={v as Tone}>
          {statuses[v]}
        </Badge>
      );
    case "button":
      return (
        <Button
          size={size}
          disabled={disabled}
          variant={v as "primary" | "ghost" | "secondary"}
          onClick={() => toggle(true)}
        >
          {flag ? "Saved" : "Save changes"}
        </Button>
      );
    case "dialog":
      return (
        <>
          <Button onClick={() => toggle(true)}>Open dialog</Button>
          <Dialog
            title={dialogTitle(v)}
            open={flag}
            onClose={() => toggle(false)}
          >
            <p>{dialogBody(v)}</p>
            <Button onClick={() => toggle(false)}>{dialogCTA(v)}</Button>
          </Dialog>
        </>
      );
    case "search-field":
      return (
        <SearchField
          label="Search people"
          value={value}
          onChange={set}
          disabled={v === "disabled"}
        />
      );
    case "segmented-control":
      return (
        <SegmentedControl
          label="View"
          value={value}
          onChange={set}
          options={[
            { label: "Grid", icon: Grid2X2 },
            { label: "List", icon: List },
            { label: "Team", icon: Users },
          ].slice(0, v === "two options" ? 2 : 3)}
        />
      );
    case "switch":
      return <Switch label="Compact rows" checked={flag} onChange={toggle} />;
  }
}
function snippet(spec: Spec, v: string, small: boolean, disabled: boolean) {
  const name = spec.name
    .split(" ")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join("");
  const code = spec
    .example(v)
    .replace("SIZE", small ? "small" : "medium")
    .replace("DISABLED", disabled ? " disabled" : "");
  const deps = [
    code.includes("useState") ? 'import { useState } from "react"' : "",
    spec.slug === "dropdown"
      ? 'import { Grid2X2, List } from "lucide-react"'
      : spec.slug === "segmented-control"
        ? "import { Grid2X2, List" +
          (v === "three options" ? ", Users" : "") +
          ' } from "lucide-react"'
        : "",
    "import { " +
      (name === "Dialog" ? "Button, " : "") +
      name +
      ' } from "@studio/ui"',
    'import "@studio/ui/styles.css"',
  ].filter(Boolean);
  return (
    deps.join("\n") +
    "\n\nexport function Example() {\n" +
    (code.startsWith("<")
      ? "  return " + code
      : code
          .split("\n")
          .map((l) => "  " + l)
          .join("\n")) +
    "\n}"
  );
}
function Code({ children }: { children: string }) {
  const [status, set] = useState("Copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      set("Copied");
    } catch {
      set("Select code to copy");
    }
    setTimeout(() => set("Copy"), 2200);
  }
  return (
    <div className="code">
      <div className="between">
        <span className="inline">
          <Code2 size={17} />
          React · TSX
        </span>
        <button onClick={copy}>
          {status === "Copied" ? <Check size={15} /> : <Copy size={15} />}
          {status}
        </button>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}
function Catalog() {
  return (
    <>
      <h1>Components</h1>
      <p className="lead">
        Ten reusable controls and indicators. Each example runs the same React
        code as the fulfillment prototype.
      </p>
      <div className="gallery">
        {specs.map((s) => (
          <a key={s.slug} href={root + s.slug + "/"}>
            <div className="sample" inert>
              <Sample spec={s} v={s.defaultValue.toLowerCase()} />
            </div>
            <div className="between">
              {s.name}
              <ArrowRight size={17} />
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
function GettingStarted() {
  return (
    <article className="startGuide">
      <h1>Getting started</h1>
      <p className="lead">
        Use the same components and tokens that power the fulfillment dashboard.
        Paulo Santana designed this system for the Foundey challenge.
      </p>
      <section>
        <h2>Use a component</h2>
        <p>
          Choose a control from the{" "}
          <a href={root + "components/"}>component catalog</a>, try its variants
          and copy the example. Each page lists the props, when to use the
          control and how it works with a keyboard.
        </p>
      </section>
      <section>
        <h2>Connect the library</h2>
        <p>
          From the repository root, run <code>npm ci</code> to link the local
          workspace package. Load its stylesheet once at the app entry point and
          import the controls you need.
        </p>
        <Code>
          {
            'import { Button } from "@studio/ui"\nimport "@studio/ui/styles.css"\n\nexport function ReviewAction({ onReview }: { onReview: () => void }) {\n  return <Button variant="secondary" onClick={onReview}>Review</Button>\n}'
          }
        </Code>
      </section>
      <section>
        <h2>Apply the foundations</h2>
        <p>
          Choose a <a href={root + "foundations/color/"}>color token</a> by its
          role. Pair <code>--info-fill</code> with <code>--info-text</code> for
          active work so the pair adapts to the theme. Use the{" "}
          <a href={root + "foundations/typography/"}>type scale</a> for labels,
          headings and counts.
        </p>
        <p>
          Use <a href={root + "foundations/iconography/"}>Lucide icons</a> at
          the documented sizes. Follow the{" "}
          <a href={root + "foundations/geometry/"}>shape and motion rules</a>{" "}
          when nesting controls or moving between views.
        </p>
      </section>
    </article>
  );
}
function Entry({ spec }: { spec: Spec }) {
  const [value, select] = useState(spec.defaultValue),
    [small, setSmall] = useState(false),
    [disabled, disable] = useState(false);
  const v = value.toLowerCase();
  return (
    <>
      <a href={root + "components/"} className="kicker">
        Components <ChevronRight size={14} />
      </a>
      <h1>{spec.name}</h1>
      <p className="lead">{spec.intro}</p>
      <section className="playground">
        <div className="sample">
          <Sample
            key={v + small + disabled}
            spec={spec}
            v={v}
            size={small ? "small" : "medium"}
            disabled={disabled}
          />
        </div>
        <div className="variants">
          <SegmentedControl
            label="Examples"
            options={spec.choices.map((label) => ({ label, icon: spec.icon }))}
            value={value}
            onChange={select}
          />
          {spec.slug === "button" && (
            <>
              <Switch label="Disabled" checked={disabled} onChange={disable} />
              <Switch label="Small" checked={small} onChange={setSmall} />
            </>
          )}
        </div>
      </section>
      <h2>Usage</h2>
      <p>{spec.apply}</p>
      <Code>{snippet(spec, v, small, disabled)}</Code>
      <h2>Accessibility</h2>
      <p>{spec.access}</p>
      <h2>Props</h2>
      <Table
        key={spec.slug}
        label={spec.name + " properties"}
        columns={["Property", "Type", "Default"]}
        rows={spec.props.map(([property, type, initial]) => ({
          id: property,
          cells: { Property: property, Type: type, Default: initial },
        }))}
      />
      <a
        href={repo + "/blob/main/packages/ui/index.tsx"}
        target="_blank"
        rel="noopener noreferrer"
        className="inline source"
      >
        View source on GitHub <ArrowUpRight size={16} />
      </a>
    </>
  );
}
export function Library() {
  const [open, show] = useState(false),
    [term, search] = useState("");
  const foundations = page[1] === "foundations";
  const spec = specs.find((s) => s.slug === page[1]);
  const results = sort(
    specs
      .map((s) => ({ ...s, label: s.name }))
      .filter((s) => s.label.toLowerCase().includes(term.trim().toLowerCase())),
  );
  const topics = foundationTopics.filter((topic) =>
    topic.name.toLowerCase().includes(term.trim().toLowerCase()),
  );
  const menu: ReactNode = (
    <nav aria-label="Design system pages">
      <a
        className="inline"
        href={root}
        aria-current={!page[1] ? "page" : undefined}
      >
        <BookOpen size={17} /> Getting started
      </a>
      {topics.length > 0 && <div className="kicker">Foundations</div>}
      {topics.map(({ slug, name, icon: Icon }) => (
        <a
          className="inline"
          key={slug}
          href={root + "foundations/" + slug + "/"}
          aria-current={foundations && page[2] === slug ? "page" : undefined}
        >
          <Icon size={17} />
          {name}
        </a>
      ))}
      {results.length > 0 && <div className="kicker">Components</div>}
      {results.map((s) => (
        <a
          className="inline"
          key={s.slug}
          href={root + s.slug + "/"}
          aria-current={spec?.slug === s.slug ? "page" : undefined}
        >
          <s.icon size={17} />
          {s.name}
        </a>
      ))}
      {!results.length && !topics.length && <p>No matching pages.</p>}
    </nav>
  );
  return (
    <>
      <Header title="Design system" />
      <div className="library">
        <aside>
          <Button
            variant="ghost"
            aria-expanded={open}
            onClick={() => show(!open)}
          >
            <Layers size={17} />
            Browse library
            <ChevronRight size={16} />
          </Button>
          <div className={open ? "open" : ""}>
            <SearchField
              label="Find a library page"
              value={term}
              onChange={search}
            />
            {menu}
          </div>
        </aside>
        <main>
          {foundations ? (
            <Foundations slug={page[2]} />
          ) : spec ? (
            <Entry spec={spec} />
          ) : page[1] === "components" ? (
            <Catalog />
          ) : (
            <GettingStarted />
          )}
        </main>
      </div>
    </>
  );
}
