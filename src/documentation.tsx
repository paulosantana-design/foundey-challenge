import { ArrowUpRight, Download } from "lucide-react";
import { Header, base, repo } from "./shared";
import "./submission.css";

const live = "https://paulosantana-design.github.io/foundey-challenge/";
const resources = [
  ["Challenge home", live],
  ["Design system", live + "design-system/"],
  ["Documentation", live + "documentation/"],
  ["Foundations", live + "design-system/foundations/"],
  ["GitHub repository", repo],
  ["Live prototype", live + "site/"],
];
export function Documentation() {
  return (
    <>
      <Header title="Documentation" />
      <main className="submission">
        <article className="briefPage">
          <header className="briefHead">
            <img src={base + "foundey.png"} alt="Foundey" />
            <span>Product Designer Challenge · December 2026</span>
          </header>
          <div className="briefIntro">
            <span className="briefTag">Amazon fulfillment</span>
            <h1>
              What needs my
              <br />
              attention first?
            </h1>
            <p>
              For a worker at the start of a shift, the next decision is which
              order to pick up. For a lead, it is whether someone already owns
              the problem.
            </p>
          </div>
          <figure className="briefFigure">
            <img
              src={base + "task-handoff.png"}
              alt="Team tasks shows an overdue payment mismatch without an owner, followed by work already in progress."
            />
            <figcaption>
              Team tasks · A blocked shipment is visible before the worker opens
              its review.
            </figcaption>
          </figure>
          <div className="briefColumns">
            <section>
              <h2>The cost of a missed handoff</h2>
              <p>
                Activity, orders, alerts and messages compete for attention in
                the original dashboard. A worker can miss a deadline while
                scanning four places. Two workers could investigate the same
                payment while another order waits. A lead may have to interrupt
                both to find out.
              </p>
            </section>
            <section>
              <h2>One queue, two scopes</h2>
              <p>
                I prioritized the worker’s first decision. My tasks opens with
                assigned work ordered by urgency. Team tasks adds everyone’s
                work, including unclaimed orders. The selector lives inside
                Tasks so switching scope has a clear boundary. The four
                shortcuts keep their shift-wide counts.
              </p>
            </section>
          </div>
          <section className="briefFlow">
            <h2>Follow order #4821</h2>
            <ol>
              <li>
                <strong>Find the blocker.</strong> In Team tasks, order #4821 is
                overdue and unassigned. Choose Review to see what is holding up
                fulfillment.
              </li>
              <li>
                <strong>Take ownership.</strong> Start review assigns the order
                to the current worker. A lead can now see the owner and In
                progress status.
              </li>
              <li>
                <strong>Close the loop.</strong> In My tasks, open the order and
                finish the review. Resolved work offers View details. Recent
                activity records the handoff.
              </li>
            </ol>
          </section>
          <footer className="briefFoot">
            <span>Paulo Santana · Product design</span>
            <a href={live + "site/"}>
              Open the prototype <ArrowUpRight size={14} />
            </a>
          </footer>
        </article>
        <article className="briefPage">
          <header className="briefHead">
            <img src={base + "foundey.png"} alt="Foundey" />
            <span>Design decisions &amp; delivery</span>
          </header>
          <div className="briefIntro">
            <span className="briefTag">Behind the prototype</span>
            <h2 className="briefTitle">Designing for the shift.</h2>
            <p>
              The details that matter here are small: a deadline beside a
              status, a stable place to look for an action, and a clear record
              of who took responsibility.
            </p>
          </div>
          <div className="decisionRows">
            <section>
              <h3>Reading the queue</h3>
              <p>
                Due answers “by when?” Status answers “where does it stand?”
                Owner shows a person or an unassigned state. Workers can
                rearrange the middle columns. Items and Actions stay pinned,
                with five rows per page and consistent verbs for each state.
              </p>
            </section>
            <section>
              <h3>Working in context</h3>
              <p>
                A side drawer keeps the queue in view while the worker checks
                the issue, owner and next step. Short transitions connect task
                scopes, menus and pages. Reduced motion is supported. Settings
                gives account and appearance changes one explicit save action.
              </p>
            </section>
            <section>
              <h3>Beyond the brief</h3>
              <p>
                I chose to build a white-label design system so the prototype
                and engineering handoff share one implementation. Ten component
                pages include live variants, props and copyable React examples.
                Foundations documents color, type and iconography. The public
                GitHub repository hosts the source and publishes the site.
              </p>
            </section>
            <section>
              <h3>AI-assisted workflow</h3>
              <p>
                I directed the product and design decisions, reviewed the
                working screens and set the acceptance criteria. I used Codex to
                implement iterations, maintain the library, run browser checks
                and prepare the handoff. My feedback shaped the personal queue,
                table structure, saved settings and motion.
              </p>
            </section>
            <section>
              <h3>What I would validate</h3>
              <p>
                The prototype assumes reliable deadlines, one owner per task and
                a shared understanding of urgency. With two workers and a lead,
                I would observe who picks up #4821, whether anyone starts
                duplicate work, and how quickly the lead can identify its owner.
                The records are illustrative; these outcomes still need user
                testing.
              </p>
            </section>
          </div>
          <section className="briefLinks">
            <h3>Explore the submission</h3>
            <div>
              {resources.map(([label, url]) => (
                <a key={url} href={url}>
                  {label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </section>
          <footer className="briefFoot">
            <span>Paulo Santana · December 2026</span>
            <a
              className="downloadBrief"
              href={base + "fulfillment.pdf"}
              download
            >
              <Download size={14} /> Download PDF
            </a>
          </footer>
        </article>
      </main>
    </>
  );
}
