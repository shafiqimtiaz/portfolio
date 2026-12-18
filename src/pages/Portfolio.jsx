import { useEffect, useRef, useState } from 'react';

const RESUME = '/docs/Resume-Shafiq-Imtiaz.pdf';

const chapters = [
  { id: 'top', label: 'Shafiq Imtiaz' },
  { id: 's1', label: 'The problem' },
  { id: 's2', label: 'Agents' },
  { id: 's3', label: 'Result' },
];

const links = [
  ['#s1', 'What I did'],
  ['#do', 'What I do'],
  ['#am', 'Who I am'],
  ['#contact', 'Contact'],
];

const heroStats = [
  { to: 99, suf: '%', text: '99%', label: 'less setup time', color: 'var(--acc)' },
  {
    to: 50000,
    suf: '+',
    text: '50,000+',
    label: 'integrations reviewed by AI',
    color: 'var(--peach)',
  },
  { text: '−50%', label: 'manual review time', color: 'var(--sky)' },
];

const does = [
  {
    title: 'Agent systems',
    text: 'Multi-agent systems that plan, build and check their own work, while specialists make the calls.',
    proof: [
      ['2 wks → 2 hrs', 'integration setup with the agentic integration builder'],
      [null, 'LangChain agent server that plans in segments (R&D, paused)'],
    ],
  },
  {
    title: 'Production AI',
    text: 'Guardrails, cost control and evaluation, so AI can run on live client data.',
    proof: [
      [
        null,
        'Data migration platform: AI auto-mapping behind a kill-switch, masking, prompt-injection tests',
      ],
      [null, 'Model routing that starts each feature on the cheapest model that can build it'],
    ],
  },
  {
    title: 'Retrieval and review',
    text: 'Embeddings, reranking and LLM review over messy, real-world integration data.',
    proof: [
      ['−50%', 'manual review time with AI field recommendations'],
      ['50,000+', 'integrations reviewed by AI on Amazon Bedrock'],
    ],
  },
  {
    title: 'Tools for engineers',
    text: 'Claude Code plugins, MCP servers and developer tooling my team builds with.',
    proof: [
      ['days → hours', 'to set up a new agent with the team plugin'],
      ['1 command', 'dev stack and terminal UI, used by the whole team'],
    ],
  },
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
    text: 'Flexspring, Toronto. Agentic integration builder, model routing, data migration, team tooling.',
  },
  {
    when: '2024 to 2026',
    title: 'R&D and AI',
    text: 'Flexspring, Ottawa. AI integration review, AI field recommendations, agent library, File Manager.',
  },
  {
    when: '2023 to 2024',
    title: 'Intern',
    text: 'Flexspring, Montreal. 20+ UI components, 40% better rendering.',
  },
  {
    when: '2019 to 2021',
    title: 'Full stack developer',
    text: 'BSRM, Chittagong. 89% more efficient planning, 40+ vendors.',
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
          solid: solidRef.current,
          index: indexRef.current,
        });
        lenisRef.current = ff.lenis;
      } catch {
        // No WebGL: the copy still reads top to bottom without the particles.
        canvasRef.current.style.display = 'none';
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
      <div className="vig" aria-hidden="true" />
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
          <div className="hero" id="top" data-s="0">
            <h1>Shafiq Imtiaz, AI engineer in Toronto</h1>
            <div className="row">
              <div>
                <div className="role">
                  AI engineer · Principal Software Engineer at Flexspring · Toronto
                </div>
                <p>
                  I build agent systems that do weeks of expert work in hours, and the guardrails
                  that make them safe in production.{' '}
                  <span>
                    Most recently an agentic integration builder: two weeks of integration setup,
                    now two hours.
                  </span>
                </p>
              </div>
              <div className="scroll">scroll</div>
            </div>
            <div className="hfoot">
              <div className="hstats">
                {heroStats.map((s) => (
                  <div key={s.label}>
                    <b
                      {...(s.to != null ? { 'data-to': s.to, 'data-suf': s.suf } : {})}
                      style={{ color: s.color }}
                    >
                      {s.text}
                    </b>
                    <small>{s.label}</small>
                  </div>
                ))}
              </div>
              <div className="cta">
                <a className="btn p" href={RESUME} target="_blank" rel="noreferrer">
                  Résumé
                </a>
                <a className="btn" href="mailto:shafiqimtiaz@gmail.com">
                  Email me
                </a>
              </div>
            </div>
          </div>

          <div className="stage r" id="s1" data-s="1">
            <div className="copy">
              <div className="k">
                <b>Agentic Integration Builder</b>
                <span>01 / the problem</span>
              </div>
              <h2>Every integration began with weeks of reading.</h2>
              <p>
                Before a client&apos;s HR and payroll systems could talk, specialists worked through
                a pile of meetings, specs and spreadsheets by hand. About two weeks per integration.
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
                <span>02 / agentic by design</span>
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
              <span>03 / result</span>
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
              starts on the cheapest model that can build it. I designed it and drive it end to end.
            </p>
          </div>
        </section>

        <div className="solid" ref={solidRef}>
          <section className="sec wrap" id="do">
            <header>
              <h2>What I do</h2>
              <p>AI that ships: agents, guardrails, retrieval, and the tools around them.</p>
            </header>
            <div className="why">
              {does.map((d) => (
                <div key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                  <ul className="proof">
                    {d.proof.map(([stat, text]) => (
                      <li key={text}>
                        {stat && <b>{stat}</b>}
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="sec wrap" id="am">
            <header>
              <h2>Who I am</h2>
              <p>
                Principal Software Engineer at Flexspring in Toronto. Shipping software since 2019,
                MEng from Concordia, AWS Certified AI Practitioner.
              </p>
            </header>
            <div className="xp">
              {experience.map((x) => (
                <div key={x.when}>
                  <time>{x.when}</time>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              ))}
            </div>
            <h3 className="sub">On my own time</h3>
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
              <a className="btn p" href={RESUME} target="_blank" rel="noreferrer">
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
