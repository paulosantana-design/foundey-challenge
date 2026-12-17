import { useRef, useState } from "react";
import { ArrowRight, GripVertical } from "lucide-react";
import { Button } from "@studio/ui";
import type { Item } from "./operations";
const columns = ["Item", "Timing", "Owner", "Source", "Action"] as const;
type Column = (typeof columns)[number];
const storeKey = "foundey-challenge-columns-v1";
function initialOrder(): Column[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) || "null");
    if (
      Array.isArray(saved) &&
      saved.length === columns.length &&
      columns.every((c) => saved.includes(c))
    )
      return saved;
  } catch {}
  return [...columns];
}
const titles: Record<string, string> = {
  "Order #4821 — Payment mismatch blocking fulfillment":
    "#4821 · Payment mismatch",
  "Compliance alert — Annual report due": "Annual report filing",
  "Jamie flagged you in “Client escalation”": "Client escalation",
  "Order #4796 — Rush shipping requested": "#4796 · Rush shipping",
  "Order #4833 — Check packing slip": "#4833 · Packing slip",
};
export function WorkTable({
  items,
  onOpen,
  ownerName,
  me,
}: {
  items: Item[];
  onOpen: (item: Item) => void;
  ownerName: (id?: string) => string | undefined;
  me: string;
}) {
  const [order, setOrder] = useState(initialOrder),
    [target, setTarget] = useState<Column | null>(null),
    [notice, say] = useState("");
  const region = useRef<HTMLDivElement>(null),
    drag = useRef<{ col: Column; x: number } | null>(null);
  function move(from: Column, to: Column) {
    if (from === to) return;
    const next = order.filter((c) => c !== from);
    next.splice(order.indexOf(to), 0, from);
    setOrder(next);
    localStorage.setItem(storeKey, JSON.stringify(next));
    say(from + " moved to position " + (next.indexOf(from) + 1));
  }
  function under(x: number, y: number) {
    return document.elementFromPoint(x, y)?.closest<HTMLElement>("th[data-col]")
      ?.dataset.col as Column | undefined;
  }
  function cell(col: Column, item: Item) {
    if (col === "Item")
      return (
        <button
          className="itemLink"
          title={item.label}
          onClick={() => onOpen(item)}
        >
          {titles[item.label] || item.label}
        </button>
      );
    if (col === "Owner") return ownerName(item.owner) || "Unassigned";
    if (col === "Timing")
      return (
        <span className={item.urgent && !item.done ? "red" : ""}>
          {item.done ? "Reviewed" : item.time}
        </span>
      );
    if (col === "Source") return item.source;
    return (
      <Button size="small" variant="ghost" onClick={() => onOpen(item)}>
        {item.done
          ? "Details"
          : item.owner === me
            ? "Continue"
            : item.owner || item.source === "Team comms"
              ? "Open"
              : "Review"}
        <ArrowRight size={13} />
      </Button>
    );
  }
  return (
    <div
      className="workTableWrap"
      ref={region}
      tabIndex={0}
      role="region"
      aria-label="Work items, scroll horizontally to see all columns"
    >
      <table className="workTable" aria-label="Work items">
        <thead>
          <tr>
            {order.map((col) => (
              <th
                key={col}
                scope="col"
                data-col={col}
                className={target === col ? "dropHere" : ""}
              >
                <button
                  aria-label={"Move " + col + " column"}
                  title="Drag to reorder, or use the left and right arrow keys"
                  onKeyDown={(e) => {
                    const dir =
                      e.key === "ArrowLeft"
                        ? -1
                        : e.key === "ArrowRight"
                          ? 1
                          : 0;
                    if (dir) {
                      e.preventDefault();
                      const next = order[order.indexOf(col) + dir];
                      if (next) move(col, next);
                    }
                  }}
                  onPointerDown={(e) => {
                    if (e.button !== 0) return;
                    drag.current = { col, x: e.clientX };
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (
                      !drag.current ||
                      Math.abs(e.clientX - drag.current.x) < 4
                    )
                      return;
                    const area = region.current!;
                    const bounds = area.getBoundingClientRect();
                    if (e.clientX > bounds.right - 30) area.scrollLeft += 20;
                    else if (e.clientX < bounds.left + 30)
                      area.scrollLeft -= 20;
                    setTarget(under(e.clientX, e.clientY) || null);
                  }}
                  onPointerUp={(e) => {
                    const dest = under(e.clientX, e.clientY);
                    if (drag.current && dest) move(drag.current.col, dest);
                    drag.current = null;
                    setTarget(null);
                  }}
                  onPointerCancel={() => {
                    drag.current = null;
                    setTarget(null);
                  }}
                >
                  <GripVertical size={13} />
                  {col}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr className="workRow" key={item.label}>
              {order.map((col) => (
                <td key={col} data-col={col}>
                  {cell(col, item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <span className="tableAnnounce" role="status">
        {notice}
      </span>
    </div>
  );
}
