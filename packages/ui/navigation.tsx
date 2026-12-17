import { useEffect, useRef, useState, useId, type ComponentType } from "react";
import { Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./index";
export function Dropdown({
  label,
  options,
  value,
  onChange,
  disabled = false,
}: {
  label: string;
  options: { label: string; icon: ComponentType<{ size: number }> }[];
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  const [open, show] = useState(false),
    root = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    id = useId();
  const selected = options.find((o) => o.label === value) || options[0];
  useEffect(() => {
    if (!open) return;
    root.current
      ?.querySelector<HTMLButtonElement>("[aria-checked=true]")
      ?.focus();
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) show(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  if (!selected) return null;
  return (
    <div
      ref={root}
      className="ui-dropdown"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          show(false);
          trigger.current?.focus();
          return;
        }
        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
        e.preventDefault();
        if (!open) {
          show(true);
          return;
        }
        const buttons = Array.from(
          root.current!.querySelectorAll<HTMLButtonElement>(
            "[role=menuitemradio]",
          ),
        );
        const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
        buttons[
          e.key === "Home"
            ? 0
            : e.key === "End"
              ? buttons.length - 1
              : (i + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) %
                buttons.length
        ].focus();
      }}
    >
      <button
        type="button"
        ref={trigger}
        disabled={disabled}
        aria-label={label + ", " + value}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => show(!open)}
      >
        <selected.icon size={15} />
        {value}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div id={id} role="menu" aria-label={label} inert={!open} aria-hidden={!open} data-open={open}>
          {options.map((o) => (
            <button
              key={o.label}
              type="button"
              role="menuitemradio"
              aria-checked={o.label === value}
              onClick={() => {
                onChange(o.label);
                show(false);
                trigger.current?.focus();
              }}
            >
              <o.icon size={15} />
              {o.label}
              {o.label === value && <Check size={14} />}
            </button>
          ))}
        </div>
    </div>
  );
}
export function Pagination({
  page,
  count,
  onChange,
}: {
  page: number;
  count: number;
  onChange: (n: number) => void;
}) {
  if (count < 1) return null;
  const pages = [...new Set([1, page - 1, page, page + 1, count])]
    .filter((n) => n >= 1 && n <= count)
    .sort((a, b) => a - b);
  return (
    <nav className="ui-pagination" aria-label="Pagination">
      <Button
        variant="ghost"
        disabled={page === 1}
        aria-label="Previous page"
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft size={16} />
      </Button>
      {pages.map((n, i) => (
        <span key={n}>
          {i > 0 && n - pages[i - 1] > 1 && <span aria-hidden="true">…</span>}
          <Button
            aria-current={page === n ? "page" : undefined}
            aria-label={"Page " + n}
            variant={page === n ? "primary" : "ghost"}
            onClick={() => onChange(n)}
          >
            {n}
          </Button>
        </span>
      ))}
      <Button
        variant="ghost"
        disabled={page === count}
        aria-label="Next page"
        onClick={() => onChange(page + 1)}
      >
        <ChevronRight size={16} />
      </Button>
    </nav>
  );
}
