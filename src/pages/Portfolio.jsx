import { useEffect, useRef, useState } from 'react';
import { useStory } from '../lib/useStory';

export const RESUME = '/docs/Resume-Shafiq-Imtiaz.pdf';

const links = [
  ['#work', 'Work'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#contact', 'Contact'],
];

const work = [
  {
    title: 'Data migration platform',
    text: 'Moves client data between systems, from first version to production. I built most of it: a Node.js service on PostgreSQL and S3 with a durable job queue, backup and restore, and an audit log. AI suggests field matches behind an off switch, and sensitive values are masked.',
  },
  {
    title: 'AI field recommendations',
    text: 'Suggests which field in one system matches which in the other, using embeddings and reranking with an LLM as fallback.',
    stat: '50%',
    note: 'less manual review time',
  },
  {
    title: 'AI integration review',
    text: 'Checks integrations from several points of view on Amazon Bedrock and blocks sensitive data before it reaches the model.',
    stat: '50,000+',
    note: 'integrations reviewed',
  },
  {
    title: 'Team AI tooling',
    text: 'A shared Claude Code plugin for agents, pull request review and testing, and a one-command dev stack, used by the whole team.',
    stat: 'days → hours',
    note: 'to set up a new agent',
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
    title: 'herdr-omarchy',
    stack: 'Herdr layout, open source',
    head: 'One screen for all your AI coding agents.',
    text: 'Who is working, who needs you, and how much AI quota is left. Open source, with automated tests and contributions from other developers.',
    ms: [
      ['33', 'GitHub stars'],
      ['13', 'forks'],
    ],
    img: 'herdr-omarchy',
    alt: 'herdr-omarchy: the list of agents, done and idle, beside one agent’s terminal',
    href: 'https://github.com/shafiqimtiaz/herdr-omarchy',
    go: 'GitHub',
  },
  {
    title: 'SolarSync',
    stack: 'Kotlin, Jetpack Compose, Bluetooth LE',
    head: 'An Android app for a smartwatch.',
    text: 'Built by reverse-engineering its Bluetooth protocol from community notes and packet logs.',
    ms: [['18', 'commands mapped']],
    img: 'solarsync',
    alt: 'SolarSync: the today, outdoor run and sleep screens',
    href: 'https://github.com/shafiqimtiaz/SolarSync',
    go: 'GitHub',
  },
  {
    title: 'KemonPoray',
    stack: 'Next.js, PostgreSQL, OpenRouter',
    head: 'A searchable catalogue of professors in Bangladesh, with anonymous reviews.',
    text: 'An LLM screens every written review before it publishes.',
    ms: [
      ['21,000+', 'professors'],
      ['180+', 'universities'],
    ],
    img: 'kemonporay',
    alt: 'KemonPoray: the search box for a professor, department or university',
    href: 'https://www.kemonporay.com/',
    go: 'kemonporay.com',
  },
  {
    title: 'BRICKS',
    stack: 'Cloudflare Workers, PWA',
    head: 'A brick-breaker that never repeats a level.',
    text: 'Every board is generated from a seed, with a global leaderboard and live multiplayer on one shared board.',
    ms: [['4 players', 'on one live board']],
    img: 'bricks',
    alt: 'BRICKS: a generated brick board with the paddle and ball below it',
    href: 'https://bricks.shafq.dev',
    go: 'bricks.shafq.dev',
  },
];

const experience = [
  {
    when: '2026 to now',
    title: 'Senior Software Engineer',
    where: 'Flexspring, Toronto',
    text: 'The AI agents that build integrations, the data migration platform and the team’s AI tools. I mentor interns.',
  },
  {
    when: '2024 to 2026',
    title: 'Software Engineer, R&D and AI',
    where: 'Flexspring, Ottawa',
    text: 'AI integration review, AI field recommendations, the team’s agent library. Migrated 5 services to newer Java and Spring Boot, 20% faster APIs.',
  },
  {
    when: '2023 to 2024',
    title: 'Software Engineer Intern',
    where: 'Flexspring, Montreal',
    text: '20+ reusable UI components, 40% faster rendering.',
  },
  {
    when: '2019 to 2021',
    title: 'Assistant Executive, Raw Materials Procurement',
    where: 'BSRM, Chittagong',
    text: 'Purchasing with 40+ suppliers. Alongside the job, built a procurement dashboard in Excel and VBA that made planning 89% more efficient.',
  },
];

export default function Portfolio() {
  const { root, canvas, story, area, solid, lenis: lenisRef } = useStory();
  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // The page renders after the browser's own jump to a #section, so jump again (e.g. /#work).
  useEffect(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), []);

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
  }, [menuOpen, lenisRef]);

  return (
    <div className="ff" ref={root}>
      <canvas id="gl" ref={canvas} aria-hidden="true" />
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
        <a className="email" href="mailto:shafiqimtiaz@gmail.com">
          shafiqimtiaz@gmail.com
        </a>
      </div>

      <main>
        <section className="story" ref={story}>
          <div className="intro" id="top" data-s="0">
            <h1>Shafiq Imtiaz</h1>
            <div className="area" ref={area} data-word="SHAFIQ IMTIAZ" />
            <div className="pitch">
              <p className="role">AI and full-stack software engineer</p>
              <p className="lead">
                I build AI agents and the systems around them. At Flexspring, they turn a client’s
                documents into a working HR and payroll integration in{' '}
                <strong>two hours instead of two weeks</strong>, and a specialist approves every
                requirement.
              </p>
              <div className="cta">
                <a className="btn p" href={RESUME} download>
                  Download résumé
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
              <a className="next" href="#work">
                Scroll to explore what I do ↓
              </a>
            </div>
          </div>
        </section>

        <div className="solid" ref={solid}>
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
                <p className="name">Agentic integration builder (I’m the main developer)</p>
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
                    <b>2,500+</b>
                    <small>client configurations on the platform</small>
                  </div>
                  <a className="btn" href="/case-study">
                    See how it works
                  </a>
                </div>
              </article>
              {work.map((w) => (
                <article key={w.title}>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  {w.stat && (
                    <div className="ms">
                      <div>
                        <b>{w.stat}</b>
                        <small>{w.note}</small>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="sec wrap" id="experience">
            <header>
              <h2>Experience</h2>
              <p>AI and full-stack work, from data services to the screens people use.</p>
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
                    MEng Software Engineering, Concordia University, 2022 to 2024. Graduate Diploma
                    in Computer Science, Concordia University, 2021 to 2022. BSc Electrical and
                    Electronics Engineering, Islamic University of Technology, Bangladesh.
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
              <p>Built on my own time.</p>
            </header>
            <div className="duo">
              {projects.map((p) => (
                <article key={p.title}>
                  <img
                    src={`/projects/${p.img}.webp`}
                    alt={p.alt}
                    width="1200"
                    height="625"
                    loading="lazy"
                  />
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
