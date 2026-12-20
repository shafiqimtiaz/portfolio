import { useEffect, useRef, useState } from 'react';

const RESUME = '/docs/Resume-Shafiq-Imtiaz.pdf';

const ROLE_MS = 3200;
const roles = [
  'AI engineer',
  'Principal Software Engineer',
  'Full stack developer',
  'Solutions architect',
];

const heroStats = [
  {
    to: 2500,
    suf: '+',
    text: '2,500+',
    label: 'client configurations on the platform',
    color: 'var(--acc)',
  },
  {
    to: 50000,
    suf: '+',
    text: '50,000+',
    label: 'connections checked by my AI reviewer',
    color: 'var(--peach)',
  },
  {
    to: 50,
    suf: '%',
    text: '50%',
    label: 'less manual review with AI suggestions',
    color: 'var(--sky)',
  },
];

const chapters = [
  { id: 'top', label: 'Shafiq Imtiaz' },
  { id: 's1', label: 'Flexspring' },
  { id: 's2', label: 'The problem' },
  { id: 's3', label: 'The agents' },
  { id: 's4', label: 'The result' },
];

const links = [
  ['#work', 'Work'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#contact', 'Contact'],
];

const work = [
  {
    title: 'AI integration review',
    text: 'AI reviewers check each integration from several points of view, and sensitive data is blocked before it reaches the model. Runs on Amazon Bedrock.',
    stat: '50,000+',
    note: 'integrations reviewed',
  },
  {
    title: 'AI field recommendations',
    text: 'Suggests which field in one system matches which field in the other, so people check less by hand. Uses embeddings and reranking.',
    stat: '50%',
    note: 'less manual review time',
  },
  {
    title: 'Claude Code team plugin',
    text: 'A shared kit for the team’s AI coding assistant: ready-made agents, pull request review, testing and access to staging logs.',
    stat: 'days → hours',
    note: 'to set up a new agent',
  },
  {
    title: 'Data migration platform',
    text: 'Moves client data between systems. AI matches the fields and can be switched off at any time, and sensitive values are masked. Node.js, PostgreSQL and S3.',
    stat: 'End to end',
    note: 'from first version to production',
  },
  {
    title: 'One-command dev stack',
    text: 'Starts the whole platform on a developer’s computer with one command, with a terminal UI and saved profiles.',
    stat: '1 command',
    note: 'used by the whole team',
  },
];

const skills = [
  [
    'AI',
    'Multi-agent systems, MCP, RAG, embeddings, reranking, model routing, guardrails, evaluation, LangChain, LangGraph, Amazon Bedrock, Claude Code',
  ],
  ['Languages', 'TypeScript, Python, Java, Kotlin, SQL'],
  ['Backend', 'Node.js, Spring Boot, PostgreSQL, Redis, REST, GraphQL'],
  ['Cloud', 'AWS (S3, SQS, Bedrock), Docker, Kubernetes, GitHub Actions'],
];

const projects = [
  {
    title: 'KemonPoray',
    stack: 'Next.js, PostgreSQL, OpenRouter',
    head: 'Professor ratings for Bangladesh.',
    text: 'Anonymous ratings with Google sign-in. An LLM screens every written review before it publishes.',
    ms: [
      ['21,000+', 'professors'],
      ['180+', 'universities'],
    ],
    href: 'https://www.kemonporay.com/',
    go: 'kemonporay.com',
  },
  {
    title: 'SolarSync',
    stack: 'Kotlin, Jetpack Compose, Bluetooth LE',
    head: 'Reverse-engineering a smartwatch’s Bluetooth protocol.',
    text: 'Mapped the watch’s BLE commands with an in-app packet log, then built the Android app that syncs heart rate, steps and sleep to the phone.',
    ms: [['18', 'BLE commands mapped']],
    href: 'https://github.com/shafiqimtiaz/SolarSync',
    go: 'GitHub',
  },
  {
    title: 'BRICKS',
    stack: 'Cloudflare Workers, PWA',
    head: 'A brick-breaker that never repeats a level.',
    text: 'Every board is generated from a seed, with a global leaderboard and live multiplayer on one shared board.',
    ms: [['4 players', 'on one live board']],
    href: 'https://bricks.shafq.dev',
    go: 'bricks.shafq.dev',
  },
  {
    title: 'herdr-omarchy',
    stack: 'Herdr layout, open source',
    head: 'One screen for all your AI coding agents.',
    text: 'Shows each agent’s status, AI quota and Git changes. A layout for Herdr in the style of the Omarchy desktop.',
    ms: [
      ['33', 'GitHub stars'],
      ['13', 'forks'],
    ],
    href: 'https://github.com/shafiqimtiaz/herdr-omarchy',
    go: 'GitHub',
  },
];

const experience = [
  {
    when: '2026 to now',
    title: 'Principal Software Engineer',
    where: 'Flexspring, Toronto',
    text: 'The AI agents that build integrations, the data migration platform and the team’s AI tools. I mentor interns and new developers.',
  },
  {
    when: '2024 to 2026',
    title: 'Software Engineer, R&D and AI',
    where: 'Flexspring, Ottawa',
    text: 'AI integration review, AI field recommendations, the team’s agent library. Moved 5 services to Spring Boot 3, 20% faster APIs.',
  },
  {
    when: '2023 to 2024',
    title: 'Software Engineer Intern',
    where: 'Flexspring, Montreal',
    text: '20+ reusable UI components, 40% faster rendering.',
  },
  {
    when: '2019 to 2021',
    title: 'Full Stack Developer',
    where: 'BSRM, Chittagong',
    text: 'Procurement dashboard with 89% more efficient planning, and a supplier platform for 40+ vendors.',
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

export default function Portfolio() {
  const canvasRef = useRef(null);
  const storyRef = useRef(null);
  const solidRef = useRef(null);
  const indexRef = useRef(null);
  const rootRef = useRef(null);
  const menuRef = useRef(null);
  const lenisRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState(0);
  const areaRef = useRef(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setRole((r) => (r + 1) % roles.length), ROLE_MS);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let ff = null;
    let stopCount = null;
    let cancelled = false;
    // three.js is large, so the film loads after the page has painted.
    import('../lib/story').then(({ initStory, initCountUp }) => {
      if (cancelled) return;
      try {
        ff = initStory({
          canvas: canvasRef.current,
          root: storyRef.current,
          area: areaRef.current,
          solid: solidRef.current,
          index: indexRef.current,
        });
        lenisRef.current = ff.lenis;
      } catch {
        // No WebGL: show the name as text; the copy still reads top to bottom.
        rootRef.current.classList.add('flat');
      }
      stopCount = initCountUp(rootRef.current);
    });
    return () => {
      cancelled = true;
      if (stopCount) stopCount();
      if (ff) ff.destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) menuOpen ? lenis.stop() : lenis.start();
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuRef.current?.focus();
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <div className="ff" ref={rootRef}>
      <canvas id="gl" ref={canvasRef} aria-hidden="true" />
      <header className="nav">
        <a className="brand" href="#top">
          Shafiq Imtiaz
        </a>
        <nav aria-label="Primary">
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a className="pill" href={RESUME} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </nav>
        <button
          ref={menuRef}
          className="menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="sheet"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </header>
      <div className="sheet" id="sheet" hidden={!menuOpen}>
        <nav aria-label="Mobile" onClickCapture={() => setMenuOpen(false)}>
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href={RESUME} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </nav>
        <p>shafiqimtiaz@gmail.com</p>
      </div>

      <nav className="idx" aria-label="Case study chapters" ref={indexRef}>
        {chapters.map((c, i) => (
          <a key={c.id} href={`#${c.id}`} data-i={i}>
            <span>{c.label}</span>
            <i />
          </a>
        ))}
      </nav>

      <main>
        <section className="story" ref={storyRef}>
          <div className="intro" id="top" data-s="0">
            <h1>Shafiq Imtiaz</h1>
            <div className="area" ref={areaRef} />
            <div className="pitch">
              <p className="role">
                <span className="sr">{roles.join(', ')}</span>
                <span className="roll" aria-hidden="true" key={role}>
                  {roles[role]}
                </span>
              </p>
              <p className="lead">
                I build AI agents at Flexspring in Toronto. We connect companies’ HR and payroll
                software, and my agents cut the setup of each new connection from{' '}
                <strong>two weeks to two hours</strong>.
              </p>
              <div className="cta">
                <a className="btn p" href={RESUME} download>
                  Download résumé
                </a>
                <a className="btn" href="#work">
                  See my work
                </a>
              </div>
              <div className="hstats">
                {heroStats.map((h) => (
                  <div key={h.label}>
                    <b data-to={h.to} data-suf={h.suf} style={{ color: h.color }}>
                      {h.text}
                    </b>
                    <small>{h.label}</small>
                  </div>
                ))}
              </div>
              <a className="next" href="#s1">
                See how two weeks became two hours ↓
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
              <h2>I designed a team of AI agents to do it.</h2>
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
              <strong>
                <span data-to={99} data-suf="%">
                  99%
                </span>{' '}
                less time
              </strong>{' '}
              to set up each integration. Specialists still approve what gets built, and every
              feature starts on the cheapest AI model that can handle it. I designed the system and
              drive the project end to end.
            </p>
          </div>
        </section>

        <div className="solid" ref={solidRef}>
          <section className="sec wrap" id="work">
            <header>
              <h2>Work</h2>
              <p>
                What I have built at Flexspring. An integration is the link between two systems,
                such as HR and payroll.
              </p>
            </header>
            <div className="work">
              <article className="feat">
                <p className="name">Agentic integration builder</p>
                <h3>AI agents that set up an HR integration in two hours instead of two weeks.</h3>
                <ul>
                  <li>
                    Read every document a client shares and list what the integration must do. A
                    specialist approves each point.
                  </li>
                  <li>
                    Build the integration, including logins and the tables that match fields between
                    systems.
                  </li>
                  <li>Start each feature on the cheapest AI model that can build it.</li>
                </ul>
                <div className="ms">
                  <div>
                    <b>99%</b>
                    <small>less setup time</small>
                  </div>
                  <div>
                    <b>2,500+</b>
                    <small>client configurations</small>
                  </div>
                  <a className="btn" href="#s1">
                    See how it works
                  </a>
                </div>
              </article>
              {work.map((w) => (
                <article key={w.title}>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  <div className="ms">
                    <div>
                      <b>{w.stat}</b>
                      <small>{w.note}</small>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="sec wrap" id="experience">
            <header>
              <h2>Experience</h2>
              <p>From intern to Principal Software Engineer at Flexspring in three years.</p>
            </header>
            <div className="about">
              <ol className="xp">
                {experience.map((x) => (
                  <li key={x.when}>
                    <time>{x.when}</time>
                    <div>
                      <h3>{x.title}</h3>
                      <small>{x.where}</small>
                      <p>{x.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <dl className="skills">
                {skills.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
                <div>
                  <dt>Education</dt>
                  <dd>
                    MEng Software Engineering, Concordia University, 2022 to 2024. BSc Electrical
                    and Electronics Engineering, Islamic University of Technology, Bangladesh.
                  </dd>
                </div>
                <div>
                  <dt>Certified</dt>
                  <dd>AWS Certified AI Practitioner</dd>
                </div>
              </dl>
            </div>
          </section>

          <section className="sec wrap" id="projects">
            <header>
              <h2>Side projects</h2>
              <p>Built on my own time. All live or open source.</p>
            </header>
            <div className="duo">
              {projects.map((p) => (
                <article key={p.title}>
                  <h3>{p.title}</h3>
                  <p className="head">{p.head}</p>
                  <p>{p.text}</p>
                  <small className="stack">{p.stack}</small>
                  <div className="ms">
                    {p.ms.map(([b, small]) => (
                      <div key={small}>
                        <b>{b}</b>
                        <small>{small}</small>
                      </div>
                    ))}
                    <a
                      className="go"
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.title} on ${p.go}`}
                    >
                      {p.go} ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="wrap end" id="contact">
            <p className="q">Building agents or AI platforms? Let&apos;s talk.</p>
            <a className="mail" href="mailto:shafiqimtiaz@gmail.com">
              <span>shafiqimtiaz@gmail.com</span>
            </a>
            <div className="cta">
              <a className="btn p" href={RESUME} download>
                Download résumé
              </a>
              <a
                className="btn"
                href="https://linkedin.com/in/shafiqimtiaz"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn"
                href="https://github.com/shafiqimtiaz"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
            <div className="foot">
              <span>© 2026 Shafiq Imtiaz, Toronto</span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
