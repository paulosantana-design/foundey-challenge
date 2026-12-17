import { Header, base } from "./shared";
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
          <div className="kicker">
            <i />
            Amazon Fulfillment
          </div>
          <h1>Who’s handling order #4821?</h1>
          <p>
            A payment mismatch has held up the order for two hours. It’s already
            first in the queue. A worker still needs to know whether to pick it
            up, and a manager needs to know if anyone has.
          </p>
        </div>
        <section>
          <h2>Where the handoff breaks</h2>
          <p>
            The dashboard ranks work from four sources, but a “Review” button
            looks the same whether someone has started or nobody has seen the
            issue. Workers report missing important items. Managers say they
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
            Keep the ranked queue and make one handoff visible. Starting a
            review puts a name on the item and updates the team view. Opening
            the details alone leaves it unclaimed. This lets a worker check
            context before taking responsibility.
          </p>
          <ol>
            <li>
              <strong>Worker</strong> · Open #4821, check what’s blocked and
              start the review.
            </li>
            <li>
              <strong>Manager</strong> · Switch to Team and find the person
              handling #4821.
            </li>
            <li>
              <strong>Worker</strong> · Finish the review. The item leaves the
              queue and appears in Recent activity.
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
