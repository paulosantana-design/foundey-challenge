import { FulfillmentBrand, Header, base } from "./shared";
import { ArrowUpRight, Download } from "lucide-react";
export function Documentation() {
  return (
    <>
      <Header title="Documentation" />
      <main className="paper">
        <div className="between">
          <img className="wordmark" src={base + "foundey.png"} alt="Foundey" />
          <a className="inline" href={base + "fulfillment.pdf"} download>
            <Download size={16} />
            Download PDF
          </a>
        </div>
        <div className="intro">
          <FulfillmentBrand />
          <h1>Who’s handling order #4821?</h1>
          <p>
            A payment mismatch has held up the order for two hours. It’s already
            first in Team tasks. A worker still needs to know whether to pick it
            up, and a manager needs to know if anyone has.
          </p>
        </div>
        <section>
          <h2>Where the handoff breaks</h2>
          <p>
            The original dashboard spreads orders, alerts and team messages
            across separate sections. Workers must piece together what is due
            and who has taken responsibility. Workers report missing important items. Managers say they
            can’t see what each person is working on.
          </p>
        </section>
        <section>
          <h2>If nothing changes</h2>
          <p>
            Two people could investigate the same payment while a rush request
            goes untouched. A manager may have to interrupt both to find out.
            Those are risks to check on the floor, not measured outcomes.
          </p>
        </section>
        <section>
          <h2>What to try first</h2>
          <p>
            Open on My tasks, with urgent work first. Team tasks includes
            unassigned work. Starting a review records its owner and status. This lets a worker check
            context before taking responsibility.
          </p>
          <ol>
            <li>
              <strong>Worker</strong> · In Team tasks, review #4821 and
              start the review.
            </li>
            <li>
              <strong>Manager</strong> · Check the Owner column in Team tasks to find the person
              handling #4821.
            </li>
            <li>
              <strong>Worker</strong> · In My tasks, open the order and finish the review. Its status changes to Resolved and Recent activity records completion.
            </li>
          </ol>
        </section>
        <section>
          <h2>Assumptions to test</h2>
          <p>
            Urgency data is reliable, one worker owns each review, and workers
            can record a handoff during a shift. If the ranking is wrong,
            showing ownership alone won’t prevent a missed deadline.
          </p>
        </section>
        <section>
          <h2>How to tell if it helps</h2>
          <p>
            Give two workers the same queue and ask a lead to locate the blocked
            order without messaging them. Compare time to the first correct
            action, duplicate starts and missed urgent work with the current
            dashboard.
          </p>
        </section>
        <footer className="between">
          <p>Paulo Santana · December 2026</p>
          <a className="inline" href={base + "site/"}>
            Open prototype <ArrowUpRight size={16} />
          </a>
        </footer>
      </main>
    </>
  );
}
