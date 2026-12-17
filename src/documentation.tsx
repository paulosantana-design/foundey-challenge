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

function Folio({ section, number }: { section: string; number: string }) {
  return (
    <header className="caseFolio">
      <span>Amazon fulfillment</span>
      <span>
        {section} <b>{number} / 04</b>
      </span>
    </header>
  );
}

export function Documentation() {
  return (
    <>
      <Header title="Documentation" />
      <main className="submission">
        <article className="casePage caseCover">
          <header className="caseFolio">
            <img src={base + "foundey.png"} alt="Foundey" />
            <span>December 2026</span>
          </header>
          <div className="caseCoverTitle">
            <p>Product Designer</p>
            <h1>Challenge</h1>
          </div>
          <img
            className="caseParcel"
            src={base + "prime-4821.webp"}
            alt="Amazon parcel with shipping label #4821"
          />
          <div className="caseCoverCredit">
            <div>
              <h2>Amazon fulfillment</h2>
              <p>Helping a worker decide which order to pick up next.</p>
            </div>
            <span>
              Paulo Santana
              <br />
              Product design
            </span>
          </div>
          <a className="downloadBrief" href={base + "fulfillment.pdf"} download>
            <Download size={16} /> Download PDF
          </a>
        </article>

        <article className="casePage">
          <Folio section="The challenge" number="02" />
          <h2 className="caseTitle">
            What needs my
            <br />
            attention first?
          </h2>
          <p className="caseLead">
            At the start of a shift, the dashboard brings orders, notifications,
            recent activity and team messages into one place. Workers still have
            to decide which signal calls for action.
          </p>
          <blockquote>
            <p>“I never know what needs my attention first.”</p>
            <cite>Fulfillment worker, challenge brief</cite>
          </blockquote>
          <div className="caseRows">
            <section>
              <h3>What is at risk?</h3>
              <p>
                A payment mismatch can hold an order past its shipping cutoff.
                If ownership is unclear, two people might investigate the same
                order while another waits.
              </p>
            </section>
            <section>
              <h3>Who needs visibility?</h3>
              <p>
                The worker needs a short list of commitments. The shift lead
                needs to see what each person has taken on and which urgent
                orders still need an owner.
              </p>
            </section>
            <section>
              <h3>What comes first?</h3>
              <p>
                I prioritized the moment someone picks up a task. Recording
                ownership at that point also gives the lead a current view of
                the shift.
              </p>
            </section>
            <section>
              <h3>Working assumptions</h3>
              <p>
                Each task can have one accountable owner. Deadlines are reliable
                enough to rank open work, and teammates can see one another’s
                assignments.
              </p>
            </section>
          </div>
        </article>

        <article className="casePage">
          <Folio section="The solution" number="03" />
          <h2 className="caseTitle">
            One queue.
            <br />
            Two views of the shift.
          </h2>
          <p className="caseLead">
            My tasks opens with the worker’s assignments. Team tasks includes
            unclaimed work and colleagues’ tasks. The switch sits inside the
            table so its scope is visible.
          </p>
          <figure className="caseFigure">
            <img
              src={base + "task-handoff.png"}
              alt="The Team tasks table shows five tasks ordered by urgency, with their deadlines, status, owners, actions and pagination."
            />
            <figcaption>
              Order #4821 is overdue, still open and waiting for someone to
              claim it.
            </figcaption>
          </figure>
          <h3 className="caseSub">Follow order #4821</h3>
          <ol className="caseFlow">
            <li>
              <strong>Review the blocker.</strong> Choose Review in Team tasks.
              The drawer shows the payment discrepancy alongside the order
              context.
            </li>
            <li>
              <strong>Claim the task.</strong> Start review assigns it to the
              current worker. The lead sees the owner and the In progress
              status.
            </li>
            <li>
              <strong>Finish the handoff.</strong> Open the order from My tasks
              and finish the review. The action becomes View details, and Recent
              activity records the change.
            </li>
          </ol>
          <a className="caseLink" href={live + "site/"}>
            Try the flow in the prototype <ArrowUpRight size={16} />
          </a>
        </article>

        <article className="casePage">
          <Folio section="Process and tools" number="04" />
          <h2 className="caseTitle">
            From a wireframe
            <br />
            to a working shift.
          </h2>
          <p className="caseLead">
            I led the product decisions and reviewed each iteration in the
            running prototype. A recurring question guided the edits: can a
            worker see what is due, who owns it and what to do next?
          </p>
          <div className="caseRows">
            <section>
              <h3>Design decisions</h3>
              <p>
                I separated deadline from status, kept the task name and action
                fixed, and let workers reorder the middle columns. Five rows per
                page make the queue easy to scan. Review, Open and View details
                give each state a predictable action.
              </p>
            </section>
            <section>
              <h3>Beyond the brief</h3>
              <p>
                I built a white-label system alongside the prototype. Both use
                the same React components and tokens. Each component has a
                working example, variants and code. The public repository
                connects the design decisions to the implementation.
              </p>
            </section>
            <section>
              <h3>Next validation</h3>
              <p>
                With two workers and a lead, I would observe how quickly they
                spot the overdue order, whether two people try to claim it, and
                whether the lead can identify its owner. The prototype uses
                sample records.
              </p>
            </section>
          </div>
          <h3 className="caseSub">AI-assisted workflow</h3>
          <div className="caseTools">
            <div>
              <img src={base + "tool-chatgpt.png"} alt="" />
              <p>
                <strong>ChatGPT</strong>Benchmarking and comparison of dashboard
                patterns.
              </p>
            </div>
            <div>
              <img src={base + "tool-codex.png"} alt="" />
              <p>
                <strong>Codex</strong>Implementation, browser checks and handoff
                documentation under my direction.
              </p>
            </div>
          </div>
          <section className="briefLinks">
            <h3 className="caseSub">Explore the work</h3>
            <div>
              {resources.map(([label, url]) => (
                <a className="caseLink" key={url} href={url} target={url === repo ? "_blank" : undefined} rel={url === repo ? "noopener noreferrer" : undefined}>
                  {label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
