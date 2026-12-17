import { Account, ProfileAvatar, profileKey, loadProfile } from "./account";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import {
  Avatar,
  Badge,
  Button,
  SearchField,
  SegmentedControl,
} from "@studio/ui";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Bell,
  ChartNoAxesCombined,
  ChevronRight,
  Clock3,
  LayoutDashboard,
  MessagesSquare,
  Package,
  Settings,
  ListOrdered,
  UsersRound,
  PanelLeft,
} from "lucide-react";
import { base, page, sort, FulfillmentBrand } from "./shared";
import "./operations.css";
import { Dropdown, Pagination } from "@studio/ui";
import { WorkTable } from "./work-table";
import { ReviewDrawer } from "./review-drawer";

const pageSize = 5;
const sections = [
  { label: "Dashboard", icon: LayoutDashboard, path: "" },
  { label: "Notifications", icon: Bell, path: "notifications" },
  { label: "Orders", icon: Package, path: "orders" },
  { label: "Recent activity", icon: Activity, path: "recent-activity" },
  { label: "Reports", icon: ChartNoAxesCombined, path: "reports" },
  { label: "Settings", icon: Settings, path: "settings" },
  { label: "Team comms", icon: MessagesSquare, path: "team-comms" },
];
const summaries = [
  "orders",
  "notifications",
  "team-comms",
  "recent-activity",
].map((path) => sections.find((section) => section.path === path)!);
const site = base + "site/";
const me = "Alex Morgan";
const staff = [me, "Jamie Park", "Maya Chen", "Noah Reed"];
export type Item = {
  label: string;
  source: "Orders" | "Notifications" | "Team comms";
  time: string;
  description: string;
  urgent?: boolean;
  owner?: string;
  done?: boolean;
};
const initial: Item[] = [
  {
    label: "Order #4821 · Payment mismatch blocking fulfillment",
    source: "Orders",
    time: "2h overdue",
    urgent: true,
    description:
      "Fulfillment is on hold. The payment amount differs from the order total. Check the payment record and flag the discrepancy to billing before releasing the order.",
  },
  {
    label: "Compliance alert · Annual report due",
    source: "Notifications",
    urgent: true,
    time: "Due today",
    owner: "Maya Chen",
    description:
      "Check the filing status with the compliance team and confirm whether the annual report has been submitted.",
  },
  {
    label: "Jamie flagged you in “Client escalation”",
    source: "Team comms",
    time: "Due today",
    description:
      "Jamie Park asked, “Can someone confirm the next dispatch time for the client?” Check with dispatch and follow up in the thread.",
  },
  {
    label: "Order #4796 · Rush shipping requested",
    source: "Orders",
    time: "Due tomorrow",
    owner: "Noah Reed",
    description:
      "The customer requested rush shipping. Check the carrier cutoff before confirming an earlier dispatch.",
  },
  {
    label: "Order #4833 · Check packing slip",
    source: "Orders",
    time: "Due tomorrow",
    description:
      "Check the item count on the packing slip before sealing the carton.",
    owner: "Maya Chen",
  },
  {
    label: "Dock schedule changed",
    source: "Notifications",
    time: "Due Friday",
    description:
      "The morning pickup has moved to dock 4. Review the updated schedule and confirm the change with dispatch.",
    owner: "Jamie Park",
  },
  {
    label: "#4840 \u00b7 Address confirmation",
    source: "Orders",
    time: "1h overdue",
    owner: "Alex Morgan",
    done: false,
    description: "Dispatch is on hold until the apartment number is confirmed.",
  },
  {
    label: "#4841 \u00b7 Carrier cutoff",
    source: "Orders",
    time: "Due today",
    owner: "Alex Morgan",
    done: false,
    description:
      "Confirm the last pickup with the carrier before promising delivery.",
  },
  {
    label: "#4842 \u00b7 Replacement label",
    source: "Orders",
    time: "Due today",
    owner: "Alex Morgan",
    done: false,
    description: "Check the replacement label against the shipping address.",
  },
  {
    label: "#4843 \u00b7 Split shipment",
    source: "Orders",
    time: "Due tomorrow",
    owner: "Alex Morgan",
    done: false,
    description: "Verify the second carton is ready for collection.",
  },
  {
    label: "#4844 \u00b7 Damaged carton",
    source: "Orders",
    time: "Due tomorrow",
    owner: "Alex Morgan",
    done: false,
    description: "Inspect the carton and request repacking if needed.",
  },
  {
    label: "#4845 \u00b7 Pickup confirmation",
    source: "Orders",
    time: "Due today",
    owner: "Alex Morgan",
    done: true,
    description: "Dispatch confirmed collection at dock 4.",
  },
  {
    label: "#4846 \u00b7 Return inspection",
    source: "Orders",
    time: "Due today",
    owner: "Alex Morgan",
    done: true,
    description: "The returned unit passed inspection.",
  },
];
function dueRank(time: string) {
  if (time.includes("overdue")) return -parseInt(time);
  return ["Due today", "Due tomorrow", "Due Friday"].indexOf(time);
}
const updates = [
  "Maya Chen packed order #4818",
  "Noah Reed printed a label for #4802",
  "Jamie Park confirmed pickup for #4790",
];
const key = "foundey-challenge-shift-v1";
type Shift = { items: Item[]; log: string[] };
const demo = { items: initial, log: updates };
const roles = [
  { label: "My tasks", icon: ListOrdered },
  { label: "Team tasks", icon: UsersRound },
];
export function Operations() {
  const [profile, setProfile] = useState(loadProfile);
  const displayName = (id?: string) =>
    id === me ? profile.first + " " + profile.last : id;
  const [theme, setTheme] = useState(
    () => localStorage.getItem("foundey-challenge-theme") || "light",
  );
  const current =
    sections.find((s) => s.path === (page[1] || "")) || sections[0];
  const [drawer, setDrawer] = useState(false),
    [query, search] = useState(""),
    [queuePage, setQueuePage] = useState(1),
    [ordering, setOrdering] = useState("By urgency"),
    [role, change] = useState("My tasks");
  const [shift, save] = useState<Shift>(() => {
    const saved: Shift | null = JSON.parse(
      sessionStorage.getItem(key) || "null",
    );
    if (!saved) return demo;
    return {
      ...saved,
      log: saved.log.map((entry) => entry.replaceAll(" \u2014 ", " · ")),
      items: initial.map((seed) => {
        const item = saved.items.find(
          (entry) => entry.label.replaceAll(" \u2014 ", " · ") === seed.label,
        );
        if (!item) return seed;
        const label = item.label.replaceAll(" \u2014 ", " · ");
        return {
          ...seed,
          ...item,
          time: seed.time,
          label,
          owner:
            item.owner ?? initial.find((seed) => seed.label === label)?.owner,
        };
      }),
    };
  });
  const [compact, toggle] = useState(
    () => localStorage.getItem(key + "-compact") === "true",
  );
  const [draft, setDraft] = useState(profile);
  const [draftTheme, setDraftTheme] = useState(theme);
  const [draftCompact, setDraftCompact] = useState(compact);
  const [photoBusy, setPhotoBusy] = useState(false);
  const dirty =
    JSON.stringify(draft) !== JSON.stringify(profile) ||
    theme !== draftTheme ||
    compact !== draftCompact;
  function submitSettings(event: React.FormEvent) {
    event.preventDefault();
    const next = {
      ...draft,
      first: draft.first.trim(),
      last: draft.last.trim(),
    };
    if (!next.first || !next.last) {
      say("Enter a first and last name.");
      return;
    }
    try {
      localStorage.setItem(profileKey, JSON.stringify(next));
      localStorage.setItem("foundey-challenge-theme", draftTheme);
      localStorage.setItem(key + "-compact", String(draftCompact));
    } catch {
      say("Unable to save settings on this device.");
      return;
    }
    setProfile(next);
    setDraft(next);
    setTheme(draftTheme);
    toggle(draftCompact);
    window.dispatchEvent(new Event("themechange"));
    say("Settings saved.");
  }
  const [chosen, choose] = useState<Item | null>(null);
  const [notice, say] = useState("");
  useEffect(() => {
    sessionStorage.setItem(key, JSON.stringify(shift));
  }, [shift]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => say(""), 3500);
    return () => clearTimeout(t);
  }, [notice]);
  const queue = shift.items.filter((i) => !i.done);
  const scoped = shift.items.filter(
    (item) => role === "Team tasks" || item.owner === me,
  );
  const pageCount = Math.max(1, Math.ceil(scoped.length / pageSize)),
    activePage = Math.min(queuePage, pageCount);
  const taskPanel = useRef<HTMLElement>(null);
  const lastTableView = useRef({role, ordering, activePage});
  useLayoutEffect(() => {
    const previous = lastTableView.current;
    lastTableView.current = {role, ordering, activePage};
    if (previous.role === role && previous.ordering === ordering && previous.activePage === activePage) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const body = taskPanel.current?.querySelector("tbody");
    const animation = body?.animate(
      [{opacity: 0.74, transform: "translateY(2px)"}, {opacity: 1, transform: "none"}],
      {duration: 150, easing: "cubic-bezier(.2,.75,.25,1)"}
    );
    return () => animation?.cancel();
  }, [role, ordering, activePage]);
  const start = (activePage - 1) * pageSize;
  const end = Math.min(start + pageSize, scoped.length);
  const ordered =
    ordering === "By urgency"
      ? [...scoped].sort(
          (a, b) =>
            Number(!!a.done) - Number(!!b.done) ||
            dueRank(a.time) - dueRank(b.time),
        )
      : [...scoped].sort((a, b) =>
          (ordering === "By item"
            ? a.label
            : displayName(a.owner) || "Unassigned"
          ).localeCompare(
            ordering === "By item"
              ? b.label
              : displayName(b.owner) || "Unassigned",
            "pt-BR",
            { numeric: true },
          ),
        );
  const match = query.trim().toLowerCase();
  const found = sort(
    shift.items.filter((i) =>
      [i.label, i.description, i.source, displayName(i.owner)]
        .join(" ")
        .toLowerCase()
        .includes(match),
    ),
  );
  const people = staff.filter((n) =>
    displayName(n)!.toLowerCase().includes(match),
  );

  function update(item: Item) {
    const done = !!item.owner;
    const change = { ...item, owner: me, done };
    const event =
      displayName(me) +
      (done ? " finished reviewing " : " started reviewing ") +
      item.label;
    save({
      items: shift.items.map((i) => (i === item ? change : i)),
      log: [event, ...shift.log],
    });
    choose(null);
    say(
      done
        ? "Review complete. Activity updated."
        : "Review started. You’re listed in Team.",
    );
  }
  function table(items: Item[]) {
    return items.length ? (
      <WorkTable
        items={items}
        me={me}
        onOpen={choose}
        ownerName={displayName}
        photo={profile.photo}
        compact={compact}
      />
    ) : null;
  }
  const roster = (names: string[]) =>
    names.map((name) => {
      const assigned = queue.filter((i) => i.owner === name);
      return (
        <div key={name} className="person">
          {name === me ? (
            <ProfileAvatar profile={profile} />
          ) : (
            <Avatar name={name} />
          )}
          <div>
            <strong>
              {displayName(name)}
              {name === me ? " (you)" : ""}
            </strong>
            {assigned.length ? (
              sort(assigned).map((i) => (
                <Button variant="ghost" key={i.label} onClick={() => choose(i)}>
                  {i.label}
                  <ArrowUpRight size={14} />
                </Button>
              ))
            ) : (
              <p>No active review</p>
            )}
          </div>
          <Badge tone={assigned.length ? "success" : "neutral"}>
            {assigned.length ? "In progress" : "Available"}
          </Badge>
        </div>
      );
    });
  const dashboard = !current.path && !match;
  const title = match ? "Search results" : current.label;
  return (
    <div className={"ops" + (compact ? " compact" : "")}>
      <aside className="rail">
        <a href={site} className="opsBrand">
          <FulfillmentBrand />
        </a>
        <Button
          className="mobileMenu"
          variant="ghost"
          aria-expanded={drawer}
          onClick={() => setDrawer(!drawer)}
        >
          <PanelLeft size={18} />
          Menu
          <ChevronRight size={16} />
        </Button>
        <div className={drawer ? "railBody open" : "railBody"}>
          <nav aria-label="Operations">
            {sections.map((s) => (
              <a
                key={s.path}
                href={site + (s.path ? s.path + "/" : "")}
                aria-current={current === s ? "page" : undefined}
              >
                <s.icon size={18} />
                {s.label}
              </a>
            ))}
          </nav>
          <a href={base}>
            <ArrowLeft size={17} />
            Challenge
          </a>
        </div>
      </aside>
      <div className="desk">
        <header className="between">
          <SearchField
            label="Search orders, people, messages"
            value={query}
            onChange={search}
          />
          <a
            className="inline"
            href={site + "settings/"}
            aria-label="Profile settings"
          >
            <ProfileAvatar profile={profile} />
            <strong>{displayName(me)}</strong>
          </a>
        </header>
        <main>
          <div className="between opsTitle">
            <h1>{title}</h1>
            {current.path === "settings" && !match && (
              <Button
                type="submit"
                form="page-settings"
                disabled={!dirty || photoBusy}
              >
                Save changes
              </Button>
            )}
          </div>
          {match ? (
            <section className="panel">
              {!people.length && !found.length ? (
                <p className="empty">
                  No matches. Try an order number or teammate’s name.
                </p>
              ) : (
                <>
                  {roster(people)}
                  {table(found)}
                </>
              )}
            </section>
          ) : dashboard ? (
            <>
              <div className="summaries">
                {summaries.map((s) => {
                  const sample =
                    s.path === "recent-activity"
                      ? shift.log
                      : sort(queue.filter((i) => i.source === s.label)).map(
                          (i) => i.label,
                        );
                  return (
                    <a
                      className="panel summary"
                      key={s.path}
                      href={site + s.path + "/"}
                    >
                      <div className="between">
                        <h3>
                          <s.icon size={15} aria-hidden="true" />
                          {s.label === "Team comms"
                            ? "Team updates"
                            : s.label === "Orders"
                              ? "Order tasks"
                              : s.label}
                        </h3>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </div>
                      <div className="summaryMetric">
                        <strong>{sample.length}</strong>
                      </div>
                    </a>
                  );
                })}
              </div>
              <section ref={taskPanel} className="panel">
                <div className="between panelTitle">
                  <h2>Tasks</h2>
                  <div className="taskControls">
                    <Dropdown
                      label="Sort queue"
                      value={ordering}
                      options={[
                        { label: "By item", icon: ListOrdered },
                        { label: "By owner", icon: UsersRound },
                        { label: "By urgency", icon: Clock3 },
                      ]}
                      onChange={(v) => {
                        setOrdering(v);
                        setQueuePage(1);
                      }}
                    />
                    <SegmentedControl
                      label="Task scope"
                      options={roles}
                      value={role}
                      onChange={(v) => {
                        change(v);
                        setQueuePage(1);
                      }}
                    />
                  </div>
                </div>
                {table(ordered.slice(start, end))}
                {!scoped.length && <p className="empty">All caught up.</p>}
                {scoped.length > 0 && (
                  <div className="queuePages">
                    <span>
                      {start + 1 === end ? end : start + 1 + " to " + end} of{" "}
                      {scoped.length} tasks
                    </span>
                    <Pagination
                      page={activePage}
                      count={pageCount}
                      onChange={setQueuePage}
                    />
                  </div>
                )}
              </section>
            </>
          ) : current.path === "recent-activity" ? (
            <section className="panel">
              {shift.log.map((s, i) => (
                <div key={i} className="record">
                  <Activity size={17} />
                  {s}
                </div>
              ))}
            </section>
          ) : current.path === "reports" ? (
            <section className="panel">
              <h2>Shift summary</h2>
              {[
                ["Completed reviews", shift.items.length - queue.length],
                ["In progress", queue.filter((i) => i.owner).length],
                ["Unassigned", queue.filter((i) => !i.owner).length],
              ].map(([name, count]) => (
                <div className="record" key={name}>
                  {name}
                  <strong className="push">{count}</strong>
                </div>
              ))}
            </section>
          ) : current.path === "settings" ? (
            <form
              className="settingsSheet"
              id="page-settings"
              onSubmit={submitSettings}
            >
              <Account
                draft={draft}
                set={setDraft}
                busy={photoBusy}
                loading={setPhotoBusy}
              />
              <section>
                <h2>Appearance</h2>
                <fieldset className="densityOptions">
                  <legend>Color theme</legend>
                  <div>
                    {["Dark", "Light", "System"].map((label) => {
                      const value = label.toLowerCase();
                      return (
                        <label className="densityChoice" key={value}>
                          <input
                            type="radio"
                            name="theme"
                            checked={draftTheme === value}
                            onChange={() => setDraftTheme(value)}
                          />
                          <span
                            className={
                              "densitySketch themePreview " + value + "Preview"
                            }
                            aria-hidden="true"
                          >
                            <span className="miniScreen">
                              <i />
                              <b />
                              <em />
                              <em />
                              <em />
                            </span>
                          </span>
                          <span className="densityLabel">{label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                <fieldset className="densityOptions">
                  <legend>Row density</legend>
                  <div>
                    {["Comfortable", "Compact"].map((label) => {
                      const dense = label === "Compact";
                      return (
                        <label key={label} className="densityChoice">
                          <input
                            type="radio"
                            name="density"
                            checked={draftCompact === dense}
                            onChange={() => setDraftCompact(dense)}
                          />
                          <span
                            aria-hidden="true"
                            className={
                              "densitySketch" + (dense ? " dense" : "")
                            }
                          >
                            <span className="miniQueue">
                              {[0, 1, 2, 3].map((i) => (
                                <span key={i} className="miniRow">
                                  <i />
                                  <b />
                                  <em />
                                </span>
                              ))}
                            </span>
                          </span>
                          <span className="densityLabel">{label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </section>
              <section>
                <h2>Sample shift</h2>
                <p>Restore the original tasks and activity for this demo.</p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    save(demo);
                    say("Sample shift restored.");
                  }}
                >
                  Reset sample shift
                </Button>
              </section>
            </form>
          ) : (
            <section className="panel">
              {table(
                sort(shift.items.filter((i) => i.source === current.label)),
              )}
            </section>
          )}
        </main>
      </div>
      {chosen && (
        <ReviewDrawer
          item={chosen}
          owner={displayName(chosen.owner)}
          canAct={!chosen.done && (!chosen.owner || chosen.owner === me)}
          onClose={() => choose(null)}
          onAction={() => update(chosen)}
          avatar={
            chosen.owner === me ? (
              <ProfileAvatar profile={profile} />
            ) : chosen.owner ? (
              <Avatar name={chosen.owner} size="small" />
            ) : undefined
          }
        />
      )}
      <div role="status" className={notice ? "toast" : ""}>
        {notice}
      </div>
    </div>
  );
}
