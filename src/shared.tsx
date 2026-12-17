import {
  ArrowUpRight,
  ArrowLeft,
  Boxes,
  FileText,
  GitBranch,
  Moon,
  PanelsTopLeft,
  Sun,
  ChevronRight,
} from "lucide-react";
import { Button } from "@studio/ui";
import { useState } from "react";
export const base = import.meta.env.BASE_URL;
export const page = location.pathname
  .slice(base.length)
  .split("/")
  .filter(Boolean);
export const repo = "https://github.com/paulosantana-design/foundey-challenge";
export const links = [
  { label: "Design system", url: base + "design-system/", icon: Boxes },
  { label: "Documentation", url: base + "documentation/", icon: FileText },
  { label: "GitHub", url: repo, icon: GitBranch },
  { label: "Site", url: base + "site/", icon: PanelsTopLeft },
];
export function Theme() {
  const [dark, set] = useState(document.documentElement.className === "dark");
  return (
    <Button
      variant="ghost"
      onClick={() => {
        const mode = dark ? "light" : "dark";
        localStorage.setItem("foundey-challenge-theme", mode);
        document.documentElement.className = mode;
        set(!dark);
      }}
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
      {dark ? "Light" : "Dark"}
    </Button>
  );
}
export function Cover() {
  const [ready, setReady] = useState(false);
  return (
    <main className="cover">
      <header>
        <img className="wordmark" src={base + "foundey.png"} alt="Foundey" />
        <div className="date">December 2026</div>
      </header>
      <section>
        <div className="coverTitle">
          <span className="kicker">
            <i />
            Product Designer
          </span>
          <h1>Challenge</h1>
        </div>
        <a
          href={base + "site/"}
          className={ready ? "parcel ready" : "parcel"}
          aria-label="Open the fulfillment dashboard"
        >
          <img
            src={base + "4821.png"}
            width="1448"
            height="1086"
            alt="Shipping parcel for order #4821"
            fetchPriority="high"
            onLoad={() => setReady(true)}
          />
        </a>
        <nav aria-label="Challenge">
          {links.map(({ label, url, icon: Icon }) => (
            <a key={label} href={url}>
              <Icon size={22} />
              {label}
              <ArrowUpRight size={20} />
            </a>
          ))}
        </nav>
      </section>
      <footer>
        <strong>Paulo Santana</strong>
        <span>Amazon Fulfillment</span>
      </footer>
    </main>
  );
}
export function Header({ title }: { title: string }) {
  return (
    <header className="top">
      <a href={base} className="inline">
        <ArrowLeft size={17} />
        Challenge
      </a>
      <ChevronRight size={15} />
      <strong>{title}</strong>
      <Theme />
    </header>
  );
}
export function sort<T extends { label: string }>(rows: T[]) {
  return [...rows].sort((a, b) =>
    a.label.localeCompare(b.label, "pt-BR", { numeric: true }),
  );
}
