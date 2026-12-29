import { useStory } from '../lib/useStory';
import { RESUME } from './Portfolio';

const chapters = [
  { id: 'top', label: 'Two weeks' },
  { id: 's1', label: 'Flexspring' },
  { id: 's2', label: 'The problem' },
  { id: 's3', label: 'The agents' },
  { id: 's4', label: 'The result' },
];

const decisions = [
  {
    head: 'A specialist approves the requirements before anything is built.',
    text: 'The agents list what the client needs, and a specialist accepts or rejects each point. A wrong requirement is cheap to fix on a list and expensive to fix once an integration is built on it.',
  },
  {
    head: 'Start on the cheapest model, then move up.',
    text: 'Each feature is scored for complexity and starts on the cheapest model that should handle it. It moves up only when needed. Simple features don’t need the most expensive model, so the cost goes where the difficulty is.',
  },
  {
    head: 'Check the output before a person sees it.',
    text: 'AI-generated process models hit timeouts, dead ends and replies that could not be parsed, so the result is checked and repaired first.',
  },
  {
    head: 'My part.',
    text: 'I am the main developer, with help from other developers and interns.',
  },
];

function Chips({ items }) {
  return (
    <div className="chips">
      {items.map(([label, color]) => (
        <span key={label}>
          <i style={{ background: color }} />
          {label}
        </span>
      ))}
    </div>
  );
}

// The case study film on its own route, /case-study. worker/index.js serves the app there and sets its title and preview tags.
export default function CaseStudy() {
  const { root, canvas, story, area, solid, index } = useStory();

  return (
    <div className="ff" ref={root}>
      <canvas id="gl" ref={canvas} aria-hidden="true" />
      <header className="nav">
        <a className="brand" href="/">
          Shafiq Imtiaz
        </a>
        <nav aria-label="Primary">
          <a className="pill" href="/#work">
            ← Back to my work
          </a>
        </nav>
      </header>

      <nav className="idx" aria-label="Case study chapters" ref={index}>
        {chapters.map((c, i) => (
          <a key={c.id} href={`#${c.id}`} data-i={i}>
            <span>{c.label}</span>
            <i />
          </a>
        ))}
      </nav>

      <main>
        <section className="story" ref={story}>
          <div className="intro" id="top" data-s="0">
            <h1>How two weeks became two hours</h1>
            <div className="area" ref={area} data-word="2 WEEKS" />
            <div className="pitch">
              <p className="lead">
                At Flexspring I am the main developer of a team of AI agents that sets up a new HR
                and payroll integration in <strong>two hours instead of two weeks</strong>. Here is
                how.
              </p>
              <a className="next" href="#s1">
                Scroll to start ↓
              </a>
            </div>
          </div>

          <div className="stage" id="s1" data-s="1">
            <div className="copy">
              <h2>Flexspring connects companies’ HR and payroll software.</h2>
              <p>
                When someone joins or gets a raise, the HR system knows first and payroll has to
                catch up. The link that carries the change across is called an integration.
              </p>
              <Chips
                items={[
                  ['HR system', 'var(--sky)'],
                  ['integration', 'var(--acc)'],
                  ['payroll', 'var(--peach)'],
                ]}
              />
            </div>
          </div>

          <div className="stage r" id="s2" data-s="2">
            <div className="copy">
              <h2>Each one took two weeks to set up.</h2>
              <p>
                What the client needed was spread across meetings, documents and spreadsheets.
                Specialists worked through all of it by hand before the two systems could talk.
              </p>
              <Chips
                items={[
                  ['meetings', 'var(--sky)'],
                  ['spreadsheets', 'var(--acc)'],
                  ['specifications', 'var(--butter)'],
                  ['notes', 'var(--peach)'],
                  ['logins', 'var(--rose)'],
                ]}
              />
            </div>
          </div>

          <div className="stage" id="s3" data-s="3">
            <div className="copy">
              <h2>A team of AI agents does it.</h2>
              <p>
                They read everything the client shares and list what the integration has to do. A
                specialist approves or rejects each point. One agent then plans the work, others
                build it, and the result is checked and repaired before anyone sees it.
              </p>
              <Chips
                items={[
                  ['specialist approves', 'var(--peach)'],
                  ['planner', 'var(--acc)'],
                  ['builders', 'var(--sky)'],
                  ['checks', 'var(--butter)'],
                ]}
              />
            </div>
          </div>

          <div className="result" id="s4" data-s="4">
            <h2 className="big">
              2 weeks
              <br />→ <em className="grad">2 hours</em>
            </h2>
            <p>
              <strong>To set up one integration.</strong> Specialists still approve what gets built,
              and every feature starts on the cheapest AI model that can handle it.
            </p>
          </div>
        </section>

        <div className="solid" ref={solid}>
          <section className="sec wrap" id="decisions">
            <header>
              <h2>The decisions behind it</h2>
            </header>
            <div className="duo">
              {decisions.map(({ head, text }) => (
                <article key={head}>
                  <h3 className="head">{head}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="wrap end">
            <p className="q">That is one project. See the rest of what I have built.</p>
            <div className="cta">
              <a className="btn p" href="/#work">
                Back to my work
              </a>
              <a className="btn" href={RESUME} download>
                Download résumé
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
