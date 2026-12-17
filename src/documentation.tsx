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
      <span>Amazon Fulfillment</span>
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
          <img className="wordmark caseWordmark" src={base + "foundey.png"} alt="Foundey" />
          <h1 className="caseCoverTitle">
            <span>Senior Product Designer</span> Challenge
          </h1>
          <footer className="caseCoverCredit">
            <strong>Amazon Fulfillment</strong>
            <span>Paulo Santana</span>
          </footer>
        </article>

        <article className="casePage">
          <Folio section="Problem" number="02" />
          <h2 className="caseTitle">Task priority and ownership</h2>
          <p className="caseLead">
            The brief describes two problems with the fulfillment dashboard. Workers
            have trouble identifying what needs their attention first. Managers
            have trouble seeing what each worker is doing.
          </p>
          <div className="caseRows">
            <section>
              <h3>Worker’s view</h3>
              <p>
                Orders, notifications, team messages and recent activity describe
                different parts of the same shift. A worker scanning them needs
                to distinguish an order that requires action from an update
                about work someone has already done.
              </p>
            </section>
            <section>
              <h3>Manager’s view</h3>
              <p>
                A deadline tells the manager when an order is due. It leaves
                open whether anyone has taken responsibility. Two people could
                investigate the same payment discrepancy while another order
                misses its shipping cutoff.
              </p>
            </section>
            <section>
              <h3>Design priority</h3>
              <p>
                I focused on the point when a worker picks up a task. The worker
                needs to know which order comes first, and the manager needs to
                see who claimed it. Both decisions depend on the same task record.
              </p>
            </section>
            <section>
              <h3>Assumptions</h3>
              <p>
                A task can have one owner at a time, the team can see assignments,
                and deadlines are reliable enough to order the queue. These were
                assumptions for the prototype.
              </p>
            </section>
          </div>
        </article>

        <article className="casePage">
          <Folio section="Solution" number="03" />
          <h2 className="caseTitle">The task queue</h2>
          <p className="caseLead">
            The dashboard opens on My tasks, with the worker’s assignments
            ordered by urgency. Team tasks includes colleagues’ assignments and
            unclaimed work. Switching views updates the table and its pagination.
            The four summaries above it continue to show the whole shift.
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
          <h3 className="caseSub">How the assignment changes</h3>
          <ol className="caseFlow">
            <li><strong>Open.</strong> Order #4821 has a payment discrepancy and no owner.
              Review opens a drawer with the order details.</li>
            <li><strong>In progress.</strong> When Alex Morgan selects Start review,
              the order appears in My tasks. The team sees Alex in the Owner column.</li>
            <li><strong>Resolved.</strong> Finish review records the change in Recent
              activity. The table now offers View details for the completed task.</li>
          </ol>
          <a className="caseLink" href={live + "site/"}>
            Dashboard prototype <ArrowUpRight size={16} />
          </a>
        </article>

        <article className="casePage">
          <Folio section="Process" number="04" />
          <h2 className="caseTitle">Design process</h2>
          <p className="caseLead">
            I used the supplied dashboard and the two complaints in the brief
            to define a sample shift. I reviewed the prototype from the worker’s
            and manager’s perspectives as it was built.
          </p>
          <div className="caseRows">
            <section>
              <h3>Table revisions</h3>
              <p>
                The first queue mixed deadlines, updates and assignments. I
                separated Due, Status and Owner into columns, then moved the scope
                selector inside Tasks. Items and Actions stay at the edges while
                workers can reorder the middle columns.
              </p>
            </section>
            <section>
              <h3>Handoff</h3>
              <p>
                I used the same React components and design tokens in the
                dashboard and in a white-label design system. Each component
                page documents its variants, props and usage with a working example.
              </p>
            </section>
            <section>
              <h3>Validation plan</h3>
              <p>
                The records are illustrative. In a session with two workers and
                a manager, I would observe which order the workers pick up first
                and ask the manager to identify its owner after assignment.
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
            <h3 className="caseSub">Project links</h3>
            <div>
              {resources.map(([label, url]) => (
                <a className="caseLink" key={url} href={url} target={url === repo ? "_blank" : undefined} rel={url === repo ? "noopener noreferrer" : undefined}>
                  {label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
            <a className="downloadBrief" href={base + "fulfillment.pdf"} download>
              <Download size={16} /> Download PDF
            </a>
          </section>
        </article>
      </main>
    </>
  );
}
