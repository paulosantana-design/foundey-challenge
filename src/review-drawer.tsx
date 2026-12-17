import { useEffect, useRef, type ReactNode } from "react";
import { Badge, Button } from "@studio/ui";
import { ArrowRight, Clock3, UserRound, X } from "lucide-react";

type Review = {
  label: string;
  description: string;
  source: string;
  time: string;
  urgent?: boolean;
  done?: boolean;
  owner?: string;
};
const guidance: Record<string, [string, string[]]> = {
  "Order #4821 — Payment mismatch blocking fulfillment": [
    "The payment amount differs from the order total. Fulfillment is on hold until billing reconciles the discrepancy.",
    [
      "Compare the payment record with the order total.",
      "Flag the difference to billing before releasing the order.",
    ],
  ],
  "Compliance alert — Annual report due": [
    "The annual report is due today. The team needs confirmation that the filing has been submitted.",
    [
      "Check the filing status with the compliance team.",
      "Confirm submission before closing the review.",
    ],
  ],
  "Jamie flagged you in “Client escalation”": [
    "Jamie Park asked, “Can someone confirm the next dispatch time for the client?”",
    [
      "Confirm the next dispatch time with the dispatch team.",
      "Reply to Jamie in the escalation thread.",
    ],
  ],
  "Order #4796 — Rush shipping requested": [
    "The customer requested an earlier dispatch. Availability depends on the carrier cutoff.",
    [
      "Check the cutoff for the next carrier pickup.",
      "Confirm whether dispatch can accommodate the request.",
    ],
  ],
  "Order #4833 — Check packing slip": [
    "The carton is awaiting a packing check before sealing.",
    [
      "Compare the packed item count with the packing slip.",
      "Resolve any discrepancy before sealing the carton.",
    ],
  ],
  "Dock schedule changed": [
    "Morning pickup has moved to dock 4.",
    ["Review the updated dock schedule.", "Confirm the change with dispatch."],
  ],
};
export function ReviewDrawer({
  item,
  owner,
  canAct,
  onClose,
  onAction,
  avatar,
}: {
  item: Review;
  owner?: string;
  canAct: boolean;
  onClose: () => void;
  onAction: () => void;
  avatar?: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    closing = useRef(false);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  async function dismiss(action: () => void) {
    if (closing.current) return;
    closing.current = true;
    const el = dialog.current!;
    el.classList.add("leaving");
    await Promise.allSettled(
      el.getAnimations().map((animation) => animation.finished),
    );
    el.close();
    action();
  }
  const [context, steps] = guidance[item.label] ?? [item.description, []];
  const [ref, ...subject] = item.label.split(" — ");
  return (
    <dialog
      ref={dialog}
      className="reviewDrawer"
      aria-labelledby="review-title"
      onCancel={(e) => {
        e.preventDefault();
        void dismiss(onClose);
      }}
      onClick={(e) => {
        if (e.target === dialog.current) void dismiss(onClose);
      }}
    >
      <div className="reviewLayout">
        <header>
          <div className="between">
            <span className="reviewSource">
              {item.source}
              {subject.length ? " / " + ref : ""}
            </span>
            <Button
              variant="ghost"
              aria-label="Close review"
              onClick={() => dismiss(onClose)}
            >
              <X size={19} />
            </Button>
          </div>
          <h2 id="review-title">{subject.join(" — ") || ref}</h2>
          <Badge
            tone={item.done ? "success" : item.owner ? "neutral" : "warning"}
          >
            {item.done
              ? "Reviewed"
              : item.owner
                ? "In progress"
                : "Awaiting review"}
          </Badge>
        </header>
        <div className="reviewBody">
          <section>
            <h3>Context</h3>
            <p>{context}</p>
          </section>
          <dl>
            <div>
              <dt>
                <UserRound size={16} />
                Owner
              </dt>
              <dd>
                {avatar}
                {owner || "Unassigned"}
              </dd>
            </div>
            {!item.done && (
              <div>
                <dt>
                  <Clock3 size={16} />
                  Timing
                </dt>
                <dd>
                  <Badge tone={item.urgent ? "danger" : "neutral"}>
                    {item.time}
                  </Badge>
                </dd>
              </div>
            )}
          </dl>
          {steps.length > 0 && (
            <section>
              <h3>Review steps</h3>
              <ol>
                {steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </section>
          )}
        </div>
        <footer>
          {canAct ? (
            <>
              <p>
                {item.owner
                  ? "Finishing records the review in Recent activity."
                  : "Starting assigns this review to you."}
              </p>
              <Button onClick={() => dismiss(onAction)}>
                {item.owner ? "Finish review" : "Start review"}
                <ArrowRight size={16} />
              </Button>
            </>
          ) : (
            <Button variant="secondary" onClick={() => dismiss(onClose)}>
              Close
            </Button>
          )}
        </footer>
      </div>
    </dialog>
  );
}
