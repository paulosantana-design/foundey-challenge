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
import { useState, useEffect } from "react";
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
  useEffect(() => {
    const observer = new MutationObserver(() =>
      set(document.documentElement.classList.contains("dark")),
    );
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);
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
export function FulfillmentBrand() {
  return (
    <span className="fulfillmentBrand">
      <img className="amazonStandard" src={base + "amazon.png"} alt="Amazon" />
      <img
        className="amazonReversed"
        src={base + "amazon-reversed.png"}
        alt="Amazon"
      />
      <span>Fulfillment</span>
    </span>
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
          <span className="parcelSurface">
            <img
              src={base + "prime-4821.webp"}
              width="1448"
              height="1086"
              alt="Amazon shipping parcel for order #4821"
              fetchPriority="high"
              onLoad={() => setReady(true)}
            />
          </span>
        </a>
        <nav aria-label="Challenge">
          {links.map(({ label, url, icon: Icon }) => (
            <a key={label} href={url} target={url === repo ? "_blank" : undefined} rel={url === repo ? "noopener noreferrer" : undefined}>
              <Icon size={22} />
              {label}
              <ArrowUpRight size={20} />
            </a>
          ))}
        </nav>
      </section>
      <footer>
        <strong>Paulo Santana</strong>
        <FulfillmentBrand />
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
