import { useRef, useState, type ReactNode } from "react";
import { GripVertical } from "lucide-react";
import { useColumnMotion } from "./column-motion";
function initialOrder(columns: readonly string[], storeKey?: string): string[] {
  if (!storeKey) return [...columns];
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
export function Table({
  columns,
  rows,
  label,
  reorderable = false,
  pinnedStart,
  pinnedEnd,
  storageKey,
  density = "comfortable",
}: {
  columns: readonly string[];
  rows: { id: string; cells: Record<string, ReactNode> }[];
  label: string;
  reorderable?: boolean;
  pinnedStart?: string;
  pinnedEnd?: string;
  storageKey?: string;
  density?: "comfortable" | "compact";
}) {
  const [savedOrder, setOrder] = useState<string[]>(() =>
      initialOrder(columns, storageKey),
    ),
    [notice, say] = useState("");
  const region = useRef<HTMLDivElement>(null);
  const movable = savedOrder.filter(
    (col) => col !== pinnedEnd && col !== pinnedStart,
  );
  const arrange = (middle: string[]) => [
    ...columns.filter((c) => c === pinnedStart),
    ...middle,
    ...columns.filter((c) => c === pinnedEnd && c !== pinnedStart),
  ];
  const order = arrange(movable);
  const motion = useColumnMotion(region, movable, (moved, col) => {
    const next = arrange(moved);
    if (next.every((c, i) => c === order[i])) return;
    setOrder(next);
    if (storageKey) localStorage.setItem(storageKey, JSON.stringify(next));
    say(col + " moved to position " + (next.indexOf(col) + 1));
  });
  return (
    <div
      className={
        "ui-table-wrap " + (density === "compact" ? "compactTable" : "")
      }
      ref={region}
      tabIndex={0}
      role="region"
      aria-label={label}
    >
      <table className="ui-table" aria-label={label}>
        <thead>
          <tr>
            {order.map((col) => (
              <th
                key={col}
                scope="col"
                data-col={col}
                data-pinned={
                  col === pinnedStart
                    ? "start"
                    : col === pinnedEnd
                      ? "end"
                      : undefined
                }
              >
                {reorderable && movable.includes(col) ? (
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
                        motion.keyboard(col, dir);
                      } else if (e.key === "Escape") {
                        motion.cancel();
                      }
                    }}
                    onPointerDown={(e) => motion.start(e, col)}
                    onPointerMove={motion.track}
                    onPointerUp={motion.release}
                    onPointerCancel={motion.cancel}
                    onLostPointerCapture={motion.cancel}
                  >
                    <GripVertical size={13} />
                    {col}
                  </button>
                ) : (
                  col
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((item) => (
            <tr key={item.id}>
              {order.map((col) => (
                <td
                  key={col}
                  data-col={col}
                  data-pinned={
                    col === pinnedStart
                      ? "start"
                      : col === pinnedEnd
                        ? "end"
                        : undefined
                  }
                >
                  {item.cells[col]}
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
