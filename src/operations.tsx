import { Account, ProfileAvatar, loadProfile } from "./account";
import { useState, useEffect } from "react";
import {
  Avatar,
  Badge,
  Button,
  Dialog,
  SearchField,
  SegmentedControl,
} from "@studio/ui";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Bell,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  Clock3,
  LayoutDashboard,
  MessagesSquare,
  Package,
  Settings,
  ListOrdered,
  UsersRound,
  PanelLeft,
  CircleAlert,
} from "lucide-react";
import { base, page, sort, FulfillmentBrand } from "./shared";
import "./operations.css";

const sections = [
  { label: "Dashboard", icon: LayoutDashboard, path: "" },
  { label: "Notifications", icon: Bell, path: "notifications" },
  { label: "Orders", icon: Package, path: "orders" },
  { label: "Recent activity", icon: Activity, path: "recent-activity" },
  { label: "Reports", icon: ChartNoAxesCombined, path: "reports" },
  { label: "Settings", icon: Settings, path: "settings" },
  { label: "Team comms", icon: MessagesSquare, path: "team-comms" },
];
const site = base + "site/";
const me = "Alex Morgan";
const staff = [me, "Jamie Park", "Maya Chen", "Noah Reed"];
type Item = {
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
    label: "Order #4821 — Payment mismatch blocking fulfillment",
    source: "Orders",
    time: "2h overdue",
    urgent: true,
    description:
      "Fulfillment is on hold. The payment amount differs from the order total. Check the payment record and flag the discrepancy to billing before releasing the order.",
  },
  {
    label: "Compliance alert — Annual report due",
    source: "Notifications",
    urgent: true,
    time: "Due today",
    description:
      "Check the filing status with the compliance team and confirm whether the annual report has been submitted.",
  },
  {
    label: "Jamie flagged you in “Client escalation”",
    source: "Team comms",
    time: "3h ago",
    description:
      "Jamie Park asked, “Can someone confirm the next dispatch time for the client?” Check with dispatch and follow up in the thread.",
  },
  {
    label: "Order #4796 — Rush shipping requested",
    source: "Orders",
    time: "Due tomorrow",
    description:
      "The customer requested rush shipping. Check the carrier cutoff before confirming an earlier dispatch.",
  },
  {
    label: "Order #4833 — Check packing slip",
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
];
const updates = [
  "Maya Chen packed order #4818",
  "Noah Reed printed a label for #4802",
  "Jamie Park confirmed pickup for #4790",
];
const key = "foundey-challenge-shift-v1";
type Shift = { items: Item[]; log: string[] };
const demo = { items: initial, log: updates };
const roles = [
  { label: "Queue", icon: ListOrdered },
  { label: "Team", icon: UsersRound },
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
    [all, expand] = useState(false),
    [role, change] = useState("Queue");
  const [shift, save] = useState<Shift>(
    () => JSON.parse(sessionStorage.getItem(key) || "null") || demo,
  );
  const [compact, toggle] = useState(
    () => localStorage.getItem(key + "-compact") === "true",
  );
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
  const team = role === "Team";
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
  function row(item: Item, index: number) {
    const Icon = sections.find((s) => s.label === item.source)!.icon;
    return (
      <div key={item.label} className="task">
        <span
          className={
            "signal " +
            (item.done ? "resolved" : item.urgent ? "critical" : "normal")
          }
        >
          {item.done ? <Check size={20} /> : <Icon size={20} />}
        </span>
        <div className="taskText">
          <h3>{item.label}</h3>
          <div className="meta">
            <span>{item.source}</span>
            {!item.done && (
              <span className={item.urgent ? "red" : ""}>
                <Clock3 size={13} />
                {item.time}
              </span>
            )}
            {item.done ? (
              <span>Reviewed</span>
            ) : (
              item.owner && <span>{displayName(item.owner)}</span>
            )}
          </div>
        </div>
        <Button
          size="small"
          variant={index === 0 && !item.owner ? "primary" : "secondary"}
          onClick={() => choose(item)}
        >
          {item.done
            ? "Details"
            : item.owner === me
              ? "Continue"
              : item.owner || item.source === "Team comms"
                ? "Open"
                : "Review"}
        </Button>
      </div>
    );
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
  const summaries = sections.filter((s) =>
    ["notifications", "orders", "recent-activity", "team-comms"].includes(
      s.path,
    ),
  );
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
            {dashboard && (
              <SegmentedControl
                label="Dashboard view"
                options={roles}
                value={role}
                onChange={change}
              />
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
                  {found.map(row)}
                </>
              )}
            </section>
          ) : dashboard ? (
            team ? (
              <>
                <section className="panel">
                  <h2>
                    Team workload <Badge>{staff.length}</Badge>
                  </h2>
                  {roster(staff)}
                </section>
                <section className="panel">
                  <h2>Unassigned</h2>
                  {queue.filter((i) => !i.owner).map(row)}
                  {!queue.some((i) => !i.owner) && (
                    <p className="empty">All open items have an owner.</p>
                  )}
                </section>
              </>
            ) : (
              <>
                <section className="panel">
                  <div className="between panelTitle">
                    <h2>
                      Needs your attention{" "}
                      <Badge tone={queue.length ? "danger" : "success"}>
                        {queue.length}
                      </Badge>
                    </h2>
                    <span className="inline">
                      <Clock3 size={14} />
                      By urgency
                    </span>
                  </div>
                  {queue.slice(0, all ? undefined : 4).map(row)}
                  {!queue.length && <p className="empty">All caught up.</p>}
                  {queue.length > 4 && (
                    <Button
                      variant="ghost"
                      className="more"
                      aria-expanded={all}
                      onClick={() => expand(!all)}
                    >
                      {all
                        ? "Show fewer items"
                        : "View all " + queue.length + " items"}
                      <ChevronRight size={16} />
                    </Button>
                  )}
                </section>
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
                          <s.icon size={19} />
                          <ArrowUpRight size={16} />
                        </div>
                        <h3>
                          {s.label === "Team comms"
                            ? "Team updates"
                            : s.label === "Orders"
                              ? "Orders (tasks)"
                              : s.label}
                        </h3>
                        <p>{sample[0] || "No pending items"}</p>
                      </a>
                    );
                  })}
                </div>
              </>
            )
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
            <div className="settingsSheet">
              <Account profile={profile} onSave={setProfile} />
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
                            checked={theme === value}
                            onChange={() => {
                              localStorage.setItem(
                                "foundey-challenge-theme",
                                value,
                              );
                              window.dispatchEvent(new Event("themechange"));
                              setTheme(value);
                            }}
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
                          <span className="densityLabel">
                            {label}
                            <span aria-hidden="true">
                              {theme === value && <Check size={12} />}
                            </span>
                          </span>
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
                            checked={compact === dense}
                            onChange={() => {
                              toggle(dense);
                              localStorage.setItem(
                                key + "-compact",
                                String(dense),
                              );
                            }}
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
                          <span className="densityLabel">
                            {label}
                            <span aria-hidden="true">
                              {compact === dense && <Check size={12} />}
                            </span>
                          </span>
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
            </div>
          ) : (
            <section className="panel">
              {sort(shift.items.filter((i) => i.source === current.label)).map(
                row,
              )}
            </section>
          )}
        </main>
      </div>
      <Dialog
        open={!!chosen}
        title={chosen?.label || "Details"}
        onClose={() => choose(null)}
      >
        {chosen && (
          <div className="details">
            <div className="inline">
              <Badge>{chosen.source}</Badge>
              {!chosen.done && (
                <Badge tone={chosen.urgent ? "danger" : "warning"}>
                  <CircleAlert size={13} />
                  {chosen.time}
                </Badge>
              )}
            </div>
            <p>{chosen.description}</p>
            <div className="record">
              Owner
              <strong className="push">
                {displayName(chosen.owner) || "Unassigned"}
              </strong>
            </div>
            {chosen.done ? (
              <Badge tone="success">Review complete</Badge>
            ) : chosen.owner && chosen.owner !== me ? (
              <Badge>Review in progress</Badge>
            ) : (
              <Button onClick={() => update(chosen)}>
                {chosen.owner ? "Finish review" : "Start review"}
              </Button>
            )}
          </div>
        )}
      </Dialog>
      <div role="status" className={notice ? "toast" : ""}>
        {notice}
      </div>
    </div>
  );
}
