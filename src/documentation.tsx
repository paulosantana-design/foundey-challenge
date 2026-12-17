import type { ReactNode } from "react";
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

function Masthead() {
  return <header className="caseMasthead">
    <img className="wordmark caseWordmark" src={base + "foundey.png"} alt="Foundey" />
    <time dateTime="2026-12">December 2026</time>
  </header>;
}

function Chapter({ section, number, title, children }: {
  section: string; number: string; title: string; children: ReactNode;
}) {
  return <article className="casePage">
    <Masthead />
    <h2 className="caseTitle">{title}</h2>
    <div className="chapterBody">{children}</div>
    <footer className="caseFooter">
      <span>{section}</span><span>{number} / 05</span><span>Paulo Santana</span>
    </footer>
  </article>;
}

export function Documentation() {
  return <>
    <Header title="Documentation" />
    <main className="submission">
      <article className="casePage caseCover">
        <Masthead />
        <h1 className="caseCoverTitle"><span>Senior Product Designer</span> Challenge</h1>
        <footer className="caseCoverCredit"><strong>Amazon Fulfillment</strong><span>Paulo Santana</span></footer>
      </article>

      <Chapter section="Problem" number="02" title="Task priority and ownership">
        <p className="caseLead">The fulfillment dashboard already ranked work by urgency. A worker could see that a payment mismatch was holding up order #4821. A manager looking at the same row could not tell whether anyone was handling it.</p>
        <figure className="caseFigure originalFigure">
          <img src={base + "brief-queue.png"} alt="The supplied queue combines order exceptions, compliance alerts and team messages. Its first row shows order #4821 and a Review action." />
          <figcaption>Original dashboard, detail from the challenge brief.</figcaption>
        </figure>
        <div className="caseRows">
          <section><h3>Worker</h3><p>All three entries ask for attention. To choose one, the worker has to read each description and work out which tasks belong to them. If two people investigate the payment, another order could miss its cutoff.</p></section>
          <section><h3>Manager</h3><p>The original row shows a deadline and a Review button. It gives the manager no owner or review status to check. Finding out who is investigating the payment can mean interrupting the team.</p></section>
          <section><h3>Design priority</h3><p>I focused on the moment a worker claims a task. It is the point where the worker’s next action also answers the manager’s question about ownership.</p></section>
          <section><h3>Assumptions</h3><p>One person owns a task at a time. Teammates can see assignments, and due times are reliable enough to sort open work.</p></section>
        </div>
      </Chapter>

      <Chapter section="Solution" number="03" title="The dashboard at shift start">
        <p className="caseLead">I separated the shift overview from the work queue. A worker can check the volume of work across the team, then go straight to their own assignments.</p>
        <figure className="caseFigure countFigure"><img src={base + "shift-counts.png"} alt="Four dashboard shortcuts with prominent counts and smaller category labels." />
          <figcaption>Eight open order tasks is a workload signal. I set the count in large type and paired each smaller label with its icon so the worker can scan the numbers and still tell what each one measures.</figcaption>
        </figure>
        <h3>The task list opens on My tasks</h3>
        <p>My tasks shows the worker’s assignments in urgency order. Team tasks adds colleagues’ work and unclaimed tasks. I placed the switch inside the table header so workers can tell which list they are changing. The four counts still describe the whole shift.</p>
        <figure className="caseFigure"><img src={base + "task-handoff.png"} alt="Team tasks selected. The first of five visible tasks is order #4821, two hours overdue, open and unassigned." />
          <figcaption>Team tasks, first page. The order name anchors the row on the left. Its deadline, review status and owner can be compared vertically.</figcaption>
        </figure>
        <section className="queueNote"><h3>Five rows at a time</h3><p>The footer reads “1 to 5 of 13 tasks.” Workers can see that eight more tasks follow without scrolling inside the table. Sorting the full queue before pagination keeps the most urgent open work on page one.</p></section>
      </Chapter>

      <Chapter section="Solution" number="04" title="Assigning order #4821">
        <p className="caseLead">The first row in Team tasks shows two reasons to act: the order is two hours overdue and has no owner. Opening the review keeps the queue in place while the worker checks the discrepancy.</p>
        <div className="caseWalkthrough">
          <figure className="caseFigure"><img src={base + "order-review.png"} alt="Review drawer for order #4821. It shows the payment discrepancy, owner, deadline, review steps and Start review action." /></figure>
          <div className="caseSteps">
            <section><h3>Review</h3><p>Alex opens the drawer. The payment differs from the order total. The review asks Alex to compare the records and flag the difference to billing.</p></section>
            <section><h3>Start review</h3><p>This action assigns the task to Alex. It appears in My tasks, and the team sees Alex Morgan beside In progress. Opening the drawer alone does not claim the task.</p></section>
            <section><h3>Finish review</h3><p>Alex can resume the task with Open. Finishing the review changes its status to Resolved and adds an entry to Recent activity. The row then offers View details.</p></section>
          </div>
        </div>
        <a className="caseLink flowLink" href={live + "site/"}>Open the dashboard prototype <ArrowUpRight size={15} /></a>
      </Chapter>

      <Chapter section="Process" number="05" title="Design decisions and craft">
        <p className="caseLead">I reviewed the prototype first as a worker choosing an order, then as a manager checking its owner. My craft review followed the same row across states, checking what moved, what stayed aligned and whether the next action was clear.</p>
        <div className="caseRows processRows">
          <section><h3>Table structure</h3><p>I gave deadlines their own column and added an explicit owner so workers could compare orders across rows. The order name and action stay at the edges. Workers can move the middle columns to suit the way they scan.</p></section>
          <section><h3>Pixel perfect alignment</h3><p>I used the same right inset for the scope selector and the action buttons. Every action has the same width and a centered label, so the column holds its alignment as Review changes to Open or View details.</p></section>
          <section><h3>Visual consistency</h3><p>Search, sorting and the task selector share an 8 px corner radius. I kept their geometry in a white-label React library so the prototype and the documented examples use the same controls.</p></section>
          <section><h3>Next validation</h3><p>I would ask two workers to choose a task at shift start, then ask a manager who owns #4821 after one worker claims it. I would look for duplicate attempts and check whether the manager can identify the owner unaided.</p></section>
        </div>
        <h3>AI-assisted workflow</h3>
        <p>I directed the design and reviewed the changes in the browser.</p>
        <div className="caseTools">
          <div><img src={base + "tool-chatgpt.png"} alt="" /><p><strong>ChatGPT</strong>Benchmarking dashboard patterns.</p></div>
          <div><img src={base + "tool-codex.png"} alt="" /><p><strong>Codex</strong>Implementation, browser checks and handoff documentation.</p></div>
        </div>
        <section className="briefLinks"><h3>Project links</h3><div>{resources.map(([label, url]) =>
          <a className="caseLink" key={url} href={url} target={url === repo ? "_blank" : undefined} rel={url === repo ? "noopener noreferrer" : undefined}>{label}<ArrowUpRight size={13} /></a>
        )}</div>
          <a className="downloadBrief" href={base + "fulfillment.pdf"} download><Download size={15} /> Download PDF</a>
        </section>
      </Chapter>
    </main>
  </>;
}
