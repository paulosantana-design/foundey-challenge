import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type ReactNode,
  type ButtonHTMLAttributes,
  type ComponentType,
} from "react";
import { Search, X } from "lucide-react";

export type Tone = "danger" | "info" | "neutral" | "success" | "warning";
export function Badge({
  children,
  dot = false,
  tone = "neutral",
}: {
  children: ReactNode;
  dot?: boolean;
  tone?: Tone;
}) {
  return <span className={"ui-badge " + tone} data-dot={dot || undefined}>{children}</span>;
}
export function Avatar({
  name,
  size = "medium",
}: {
  name: string;
  size?: "small" | "medium" | "large";
}) {
  const initials = name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span role="img" aria-label={name} className={"ui-avatar " + size}>
      {initials}
    </span>
  );
}
export function Button({
  variant = "primary",
  size = "medium",
  className = "",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "small" | "medium";
}) {
  return (
    <button
      {...props}
      type={type}
      className={["ui-button", variant, size, className].join(" ")}
    />
  );
}
export function SearchField({
  label,
  value,
  onChange,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="ui-search">
      <Search aria-hidden size={17} />
      <input
        ref={ref}
        type="search"
        placeholder={label}
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          disabled={disabled}
          onClick={() => {
            onChange("");
            ref.current?.focus();
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
export type Option = { label: string; icon: ComponentType<{ size: number }> };
export function SegmentedControl({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  const group = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = group.current;
    const selected = el?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (!el || !selected) return;
    const measure = () => {
      el.style.setProperty("--selected-left", selected.offsetLeft + "px");
      el.style.setProperty("--selected-width", selected.offsetWidth + "px");
    };
    measure();
    const observer = new ResizeObserver(measure);
    for (const button of el.children) observer.observe(button);
    return () => observer.disconnect();
  }, [value, options]);
  return (
    <div ref={group} className="ui-segments" role="group" aria-label={label}>
      {options.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          aria-pressed={label === value}
          onClick={() => onChange(label)}
        >
          <Icon size={15} />
          {label}
        </button>
      ))}
    </div>
  );
}
export function Switch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      className="ui-switch"
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    >
      {label}
      <span />
    </button>
  );
}
export function Dialog({
  title,
  open,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const id = useId(),
    ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (open) el.showModal();
    else el.close();
  }, [open]);
  return (
    <dialog
      className="ui-dialog"
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div>
        <header>
          <h2 id={id}>{title}</h2>
          <Button variant="ghost" aria-label="Close dialog" onClick={onClose}>
            <X size={18} />
          </Button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
export { Dropdown, Pagination } from "./navigation";

export { Table } from "./table";
