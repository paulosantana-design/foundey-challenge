import { UserRound } from "lucide-react";

import { Avatar, Badge, Button, Table } from "@studio/ui";
import type { Item } from "./operations";
const columns = ["Items", "Due", "Status", "Owner", "Actions"] as const;
type Column = (typeof columns)[number];
const storeKey = "foundey-challenge-columns-v1";
const titles: Record<string, string> = {
  "Order #4821 · Payment mismatch blocking fulfillment":
    "#4821 · Payment mismatch",
  "Compliance alert · Annual report due": "Annual report filing",
  "Jamie flagged you in “Client escalation”": "Client escalation",
  "Order #4796 · Rush shipping requested": "#4796 · Rush shipping",
  "Order #4833 · Check packing slip": "#4833 · Packing slip",
};
export function WorkTable({
  items,
  onOpen,
  ownerName,
  photo,
  compact,
  me,
}: {
  items: Item[];
  onOpen: (item: Item) => void;
  compact: boolean;
  photo: string;
  ownerName: (id?: string) => string | undefined;
  me: string;
}) {
  function cell(col: Column, item: Item) {
    if (col === "Items")
      return (
        <button
          className="itemLink"
          title={item.label}
          onClick={() => onOpen(item)}
        >
          {titles[item.label] || item.label}
        </button>
      );
    if (col === "Owner")
      return (
        <span className="ownerCell">
          {item.owner ? (
            photo && item.owner === me ? (
              <img className="ui-avatar small" alt="" src={photo} />
            ) : (
              <Avatar size="small" name={ownerName(item.owner)!} />
            )
          ) : (
            <i aria-hidden="true">
              <UserRound size={14} />
            </i>
          )}
          {ownerName(item.owner) || "Unassigned"}
        </span>
      );
    if (col === "Due")
      return (
        <Badge
          tone={
            item.done
              ? "neutral"
              : item.time.includes("overdue")
                ? "danger"
                : item.time === "Due today"
                  ? "warning"
                  : "neutral"
          }
        >
          {item.time}
        </Badge>
      );
    if (col === "Status")
      return (
        <Badge dot tone={item.done ? "success" : item.owner ? "info" : "neutral"}>
          {item.done ? "Resolved" : item.owner ? "In progress" : "Open"}
        </Badge>
      );
    return (
      <Button size="small" variant="secondary" onClick={() => onOpen(item)}>
        {item.done || (item.owner && item.owner !== me)
          ? "View details"
          : item.action || "Review task"}
      </Button>
    );
  }
  return (
    <Table
      label="Work items"
      columns={columns}
      storageKey={storeKey}
      pinnedStart="Items"
      pinnedEnd="Actions"
      reorderable
      density={compact ? "compact" : "comfortable"}
      rows={items.map((item) => ({
        id: item.label,
        cells: Object.fromEntries(columns.map((col) => [col, cell(col, item)])),
      }))}
    />
  );
}
