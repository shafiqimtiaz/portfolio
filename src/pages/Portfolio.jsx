import { useEffect, useRef, useState } from 'react';

const RESUME = '/docs/Resume-Shafiq-Imtiaz.pdf';
const ROLE_MS = 2800;
const roles = [
  'AI engineer',
  'Full stack developer',
  'Principal Software Engineer',
  'Solutions architect',
];

const chapters = [
  { id: 'film', label: 'Demo' },
  { id: 's1', label: 'The problem' },
  { id: 's2', label: 'Agents' },
  { id: 's3', label: 'Result' },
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
    text: 'Reviews every integration on Amazon Bedrock with reviewer personas, and blocks sensitive data before it reaches the model.',
    stat: '50,000+',
    note: 'integrations reviewed',
  },
  {
    title: 'AI field recommendations',
    text: 'Embeddings and reranking suggest data mappings, with a model fallback and caching. Confidence threshold raised from 0.55 to 0.80.',
    stat: '−50%',
    note: 'manual review time',
  },
  {
    title: 'Claude Code team plugin',
    text: 'Shared agents, an MCP server for staging logs, and skills for PR review and testing.',
    stat: 'days → hours',
    note: 'to set up a new agent',
  },
  {
    title: 'Data migration platform',
    text: 'Node.js, PostgreSQL and S3 with a durable job queue. AI auto-mapping runs behind a kill-switch, with masking and prompt-injection tests.',
    stat: 'MVP → prod',
    note: 'built end to end',
  },
  {
    title: 'One-command dev stack',
    text: 'The whole platform running locally from one command, with a terminal UI and saved profiles.',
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
    head: 'The Omarchy desktop, built for coding agents.',
    text: 'Every agent’s status, AI quota and Git changes on one screen, in Omarchy’s themes and keys.',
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
    text: 'Agentic integration builder, data migration platform, team AI tooling. Mentor interns and new developers.',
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

function Stat({ to, suf = '', text, note, color }) {
  return (
    <div className="stat" style={color ? { '--c': color } : undefined}>
      <b {...(to != null ? { 'data-to': to, 'data-suf': suf } : {})}>{text}</b>
      <small>{note}</small>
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
  const [demo, setDemo] = useState(false);
  const [role, setRole] = useState(0);
  const openDemo = () => (demo ? storyRef.current.scrollIntoView() : setDemo(true));

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setRole((r) => (r + 1) % roles.length), ROLE_MS);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!demo) return undefined;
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
          solid: solidRef.current,
          index: indexRef.current,
        });
        lenisRef.current = ff.lenis;
      } catch {
        // No WebGL: the copy still reads top to bottom without the particles.
        canvasRef.current.style.display = 'none';
      }
      stopCount = initCountUp(rootRef.current);
      storyRef.current.scrollIntoView();
    });
    return () => {
      cancelled = true;
      if (stopCount) stopCount();
      if (ff) ff.destroy();
    };
  }, [demo]);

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
      {demo && <canvas id="gl" ref={canvasRef} aria-hidden="true" />}
      {demo && <div className="vig" aria-hidden="true" />}
      <header className="nav">
        <a className="brand" href="#top">
          <b>SI</b>Shafiq Imtiaz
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

      {demo && (
        <nav className="idx" aria-label="Demo chapters" ref={indexRef}>
          {chapters.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} data-i={i}>
              <span>{c.label}</span>
              <i />
            </a>
          ))}
        </nav>
      )}

      <main>
        <section className="intro" id="top">
          <h1>Shafiq Imtiaz</h1>
          <p className="role">
            <span className="all">{roles.join(' · ')}</span>
            <span className="roll" aria-hidden="true" key={role} style={{ '--t': `${ROLE_MS}ms` }}>
              {roles[role]}
              <i />
            </span>
          </p>
          <p className="lead">
            At Flexspring in Toronto, I designed the multi-agent system that cut HR integration
            setup from two weeks to two hours.
          </p>
          <div className="cta">
            <a className="btn p" href={RESUME} download>
              Download résumé
            </a>
            <button className="btn" type="button" onClick={openDemo}>
              Watch demo
            </button>
            <a className="btn" href="#work">
              See the work
            </a>
          </div>
        </section>

        {demo && (
          <section className="story" ref={storyRef}>
            <div className="stage" id="film" data-s="0">
              <div className="copy">
                <div className="k">
                  <b>Demo</b>
                  <span>the agentic integration builder</span>
                </div>
                <h2>Scroll to see how it works.</h2>
                <a className="skip" href="#work">
                  Skip to the work
                </a>
              </div>
            </div>

            <div className="stage r" id="s1" data-s="1">
              <div className="copy">
                <div className="k">
                  <b>Agentic Integration Builder</b>
                  <span>the problem</span>
                </div>
                <h2>Every integration began with weeks of reading.</h2>
                <p>
                  Before a client&apos;s HR and payroll systems could talk, specialists worked
                  through a pile of meetings, specs and spreadsheets by hand. About two weeks per
                  integration.
                </p>
                <Chips
                  items={[
                    ['meetings', 'var(--sky)'],
                    ['spreadsheets', 'var(--acc)'],
                    ['specs', 'var(--butter)'],
                    ['notes', 'var(--peach)'],
                    ['credentials', 'var(--rose)'],
                  ]}
                />
                <Stat
                  to={2}
                  suf=" weeks"
                  text="2 weeks"
                  note="of reading per integration, by hand"
                  color="var(--peach)"
                />
              </div>
            </div>

            <div className="stage" id="s2" data-s="2">
              <div className="copy">
                <div className="k">
                  <b>Case study</b>
                  <span>agentic by design</span>
                </div>
                <h2>So I built a team of agents that reads all of it.</h2>
                <p>
                  It turns everything a client shares into structured requirements. A specialist
                  accepts or rejects each one; then one agent plans, others build the credentials,
                  mappings and process, and the work is checked and repaired before anyone sees it.
                </p>
                <Chips
                  items={[
                    ['specialist decides', 'var(--peach)'],
                    ['planner', 'var(--acc)'],
                    ['builders', 'var(--sky)'],
                    ['checks', 'var(--butter)'],
                  ]}
                />
              </div>
            </div>

            <div className="result" id="s3" data-s="3">
              <div className="k">
                <b>Case study</b>
                <span>result</span>
              </div>
              <div className="big">
                2 weeks
                <br />→ <em className="grad">2 hours</em>
              </div>
              <p>
                <strong>
                  <span data-to={99} data-suf="%">
                    99%
                  </span>{' '}
                  less setup time
                </strong>{' '}
                per integration, on a platform serving 2,500+ client configurations. Each feature
                starts on the cheapest model that can build it. I designed it and drive it end to
                end.
              </p>
            </div>
          </section>
        )}

        <div className="solid" ref={solidRef}>
          <section className="sec wrap" id="work">
            <header>
              <h2>Work</h2>
              <p>Production AI at Flexspring, where client HR and payroll systems connect.</p>
            </header>
            <div className="work">
              <article className="feat">
                <div className="k">
                  <b>Featured</b>
                  <span>Agentic integration builder</span>
                </div>
                <h3>A team of agents that sets up a client integration in two hours.</h3>
                <ul>
                  <li>
                    Reads every document a client shares and turns it into requirements a specialist
                    approves.
                  </li>
                  <li>Builds the credentials, lookups, mapping tables and integration process.</li>
                  <li>Starts each feature on the cheapest model that can build it.</li>
                </ul>
                <div className="ms">
                  <div>
                    <b>2 wks → 2 hrs</b>
                    <small>setup per integration</small>
                  </div>
                  <div>
                    <b>2,500+</b>
                    <small>client configurations</small>
                  </div>
                  <button className="btn" type="button" onClick={openDemo}>
                    Watch demo
                  </button>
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
              <p>
                Shipping software since 2019. Three roles at Flexspring, from intern to principal.
              </p>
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
                  <dd>MEng Software Engineering, Concordia. BSc EEE, IUT.</dd>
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
                  <div className="k">
                    <b>{p.title}</b>
                    <span>{p.stack}</span>
                  </div>
                  <h4>{p.head}</h4>
                  <p>{p.text}</p>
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
              <span>AWS Certified AI Practitioner</span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
