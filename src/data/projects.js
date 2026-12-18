export const caseStudies = [
  {
    code: '001',
    label: 'AI Platform Foundation',
    highlights: 'Claude Code Team Plugin',
    title: 'Claude Code Team Plugin',
    description:
      "Designed and built my team's base library for AI agents, packaged as a shared Claude Code plugin with agents, MCP servers and skills. New-agent setup went from days to hours, with a model chosen per agent role. Releases 1.3 to 1.5 added team agents, an MCP server for staging logs, and skills for PR review and testing.",
    details: [
      'Claude Code orchestration with a model per agent role',
      'Tests grown from 81 to 132 (+63%)',
      'Team agents, staging-log MCP server, PR review and testing skills',
    ],
    tags: ['Claude Code', 'LiteLLM', 'MCP', 'Spec Driven Development'],
  },
  {
    code: '002',
    label: 'Agentic AI Platform',
    highlights: 'Agentic Integration Builder',
    title: 'Agentic Integration Builder',
    description:
      'Designed and drive end to end a multi-agent AI system that reads everything a client shares, turns it into structured requirements that specialists accept or reject, then builds the credentials, data mappings and integration process. Integration setup went from 2 weeks to 2 hours, 99% less, across 2,500+ client configurations.',
    details: [
      'Multi-agent system that plans, builds and checks its own work',
      'Integration setup from 2 weeks to 2 hours (99%)',
      'Specialists accept or reject every requirement',
    ],
    tags: ['Multi-Agent', 'LLM APIs', 'RAG', 'Cost Tracking'],
  },
  {
    code: '003',
    label: 'Developer Experience',
    highlights: 'One-Command Dev Stack',
    title: 'One-Command Dev Stack',
    description:
      'A one-command local development environment for the whole platform, with per-service logs and a terminal UI built on OpenTUI with themes, live toggles, guided onboarding and saved service profiles, plus a profiles CLI and optional integrated-GPU offload. Replaced hand-built Docker setups; the whole team uses it.',
    details: [
      'One command starts the platform locally',
      'Terminal UI with saved service profiles',
      'Per-service logs and guided onboarding',
    ],
    tags: ['Docker Compose', 'Terminal UI', 'Developer Tooling', 'Onboarding'],
  },
  {
    code: '014',
    label: 'Production AI',
    highlights: 'Data Migration Platform',
    title: 'Data Migration Platform',
    description:
      'My largest build of 2026: a data migration platform and the screens that run it, built from MVP through staging to production hand-off. A Node.js service with PostgreSQL, S3 backup and restore, a durable job queue, a sandbox for custom code, an audit log, observability and security hardening.',
    details: [
      'AI auto-mapping of source fields, behind an AI kill-switch',
      'File-flow guardrails, masking of sensitive values, prompt-injection test cases with model evaluation',
      'Role and feature-flag access, load results with reconciliation',
    ],
    tags: ['Node.js', 'PostgreSQL', 'AWS S3', 'AI Guardrails'],
  },
  {
    code: '015',
    label: 'Production AI',
    highlights: 'Cost-Aware Model Routing',
    title: 'Cost-Aware Model Routing',
    description:
      "An engine selector for the agentic integration builder: it scores each feature's complexity and starts on the cheapest model, moving up a model ladder only when needed. Also fixed timeouts, dead ends, parse failures and empty subprocesses in AI-generated process models.",
    details: [
      'Complexity scoring per feature',
      'Cheapest model first, escalating only when needed',
      'Reliability fixes for AI-generated process models',
    ],
    tags: ['LLM Routing', 'Cost Control', 'Reliability'],
  },
  {
    code: '016',
    label: 'R&D',
    highlights: 'LangChain Agent Server',
    title: 'LangChain Agent Server (R&D, paused)',
    description:
      'An R&D prototype of an agent server on LangChain: a kit of model, tools and helpers that plans and validates process models in segments and extracts lookups and data maps. The project is paused.',
    details: [
      'Agent kit of model, tools and helpers',
      'Process models planned and validated in segments',
      'Paused R&D, not shipped',
    ],
    tags: ['LangChain', 'Agents', 'R&D'],
  },
  {
    code: '004',
    label: 'AI Platform',
    highlights: 'AI Field Recommendations',
    title: 'AI Field Recommendations',
    description:
      'AI field suggestions for data mapping, built on embeddings and reranking with an LLM fallback and caching, reducing manual review time by 50%. Made the output the same on every run, raised the confidence threshold from 0.55 to 0.80, and added AI import of whole workbooks.',
    details: [
      'Embeddings and reranking with an LLM fallback',
      'Deterministic output, confidence threshold 0.55 to 0.80',
      'AI import of whole workbooks',
    ],
    tags: ['Embeddings', 'Reranking', 'LiteLLM', 'Redis'],
  },
  {
    code: '005',
    label: 'AI Product Platform',
    highlights: 'AI Integration Review',
    title: 'AI Integration Review',
    description:
      'Built end to end an AI review of integration processes on Amazon Bedrock that evaluated 50,000+ integrations, with persona-based prompts and blocking when sensitive data is present. Later added pre-deployment risk and impact checks.',
    details: [
      'Persona-based review on Amazon Bedrock',
      'Sensitive-data blocking',
      'Pre-deployment risk and impact checks',
    ],
    tags: ['Amazon Bedrock', 'Guardrails', 'Spring Boot', 'React'],
  },
  {
    code: '006',
    label: 'Full-Stack Product',
    highlights: 'Data Mapping Service',
    title: 'Data Mapping Service',
    description:
      "The full data mapping experience across the platform's web apps: approval and sign-off flows with role-based permissions, mappings with several sources, change requests, templates and re-import.",
    details: [
      'Approval, sign-off and role-based permissions',
      'Multi-source mappings and change requests',
      'Templates and re-import',
    ],
    tags: ['Spring Boot', 'React', 'API Gateway', 'Permissions'],
  },
  {
    code: '007',
    label: 'Cross-Service Feature',
    highlights: 'Webhook Templates',
    title: 'Webhook Templates',
    description:
      "Built webhook templates across the platform's designer, runtime and customer apps, including shared management, synchronization and migration tooling. Moved template data from PostgreSQL to MongoDB and replaced admin-only access with project-level permissions.",
    details: [
      'PostgreSQL to MongoDB data migration',
      'Project-level permissions instead of admin-only',
      'Global and internal template split',
    ],
    tags: ['Cross-Service', 'MongoDB', 'Spring Boot', 'React'],
  },
  {
    code: '008',
    label: 'Full-Stack Product',
    highlights: 'Integration Lifecycle',
    title: 'Integration Lifecycle',
    description:
      'Designed and implemented lifecycle tracking across project and integration flows, with an eight-stage delivery lifecycle and events stored for traceability and debugging. Migrated existing data and built the lifecycle dashboards.',
    details: [
      'Eight-stage delivery lifecycle',
      'Existing data migrated into lifecycle tracking',
      'Lifecycle dashboards',
    ],
    tags: ['React', 'Feature Flags', 'Dashboards', 'Spring Boot'],
  },
  {
    code: '009',
    label: 'Platform Feature',
    highlights: 'Integration Version History',
    title: 'Integration Version History',
    description:
      'Every integration change is versioned with its secrets encrypted, and users compare and restore versions from a history view.',
    details: [
      'Versioned history of every change',
      'Secrets encrypted in every version',
      'Compare and restore from a history view',
    ],
    tags: ['Versioning', 'Encryption', 'React', 'Spring Boot'],
  },
  {
    code: '010',
    label: 'Product & Upgrades',
    highlights: 'Customer Reports',
    title: 'Customer Reports',
    description:
      'Built an account performance report with return on investment and a transaction failure report with CSV export, and upgraded the customer app to React 18.3, Vite 7 and TanStack Query.',
    details: [
      'Account performance report with return on investment',
      'Transaction failure report with CSV export',
      'React 18.3, Vite 7, TanStack Query',
    ],
    tags: ['React 18', 'Vite 7', 'TanStack Query', 'Reporting'],
  },
  {
    code: '011',
    label: 'Full-Stack Ownership',
    highlights: 'File Manager',
    title: 'File Manager',
    description:
      'TypeScript, Node.js, PostgreSQL, AWS S3. Built from scratch as the sole engineer: a production file service with regional storage, event-driven synchronization, permissions, authentication and observability. Later made permissions cascade to every subfolder and added whole-folder download and health checks.',
    details: [
      'Sole-engineer service ownership',
      'Permissions that cascade to every subfolder',
      'Whole-folder download, S3 and SQS health checks',
    ],
    tags: ['Node.js', 'AWS S3', 'SQS', 'PostgreSQL'],
  },
  {
    code: '012',
    label: 'Platform Modernisation',
    highlights: 'Platform Modernisation',
    title: 'Platform Modernisation',
    description:
      'Led the Spring Boot 3 migration for 5 core microservices, reducing API latency by 20%, with Redis caching, faster MongoDB queries, API docs and Node 22.',
    details: [
      'Java 8 to Java 17, Spring Boot 2 to Spring Boot 3',
      'Redis, faster MongoDB queries, Node 22',
      '20% API latency reduction',
    ],
    tags: ['Java 17', 'Spring Boot 3', 'Redis', 'Migration'],
  },
  {
    code: '013',
    label: 'Full-Stack Delivery',
    highlights: 'Credentials Manager',
    title: 'Credentials Manager',
    description:
      'Delivered a credentials manager full-stack for 8,000+ active client integrations: API, connector integration, React UI, secure field handling, notifications and request lifecycle management.',
    details: [
      'API, connector integration and React UI',
      'Secure field handling and notifications',
      'Request lifecycle management for 8,000+ integrations',
    ],
    tags: ['Spring Boot', 'React', 'Encryption', 'Security'],
  },
];

export const publicRepositories = [
  {
    title: 'KemonPoray',
    description:
      'Anonymous professor and university ratings for Bangladesh (কেমন পড়ায়?): a catalogue of 180+ universities and 21,000+ professors, Google sign-in with one permanent affiliation, rating limits, and AI-screened written reviews.',
    demoUrl: 'https://www.kemonporay.com/',
    techStack: ['Next.js 16', 'PostgreSQL', 'Drizzle ORM', 'Upstash Redis'],
  },
  {
    title: 'SolarSync',
    description:
      'Android app for the Haylou Solar LS05-1 smartwatch. I reverse engineered its Bluetooth LE protocol, building on community notes: 18 commands mapped (heart rate, steps, sleep, notifications, weather, watch faces), with an in-app packet log, a raw-send tool, and guards that never send factory-reset or power-off. The app syncs, stores and backs up the data offline and has JVM and screenshot tests.',
    repoUrl: 'https://github.com/shafiqimtiaz/SolarSync',
    techStack: ['Kotlin', 'Jetpack Compose', 'Room', 'Bluetooth LE', 'Reverse Engineering'],
  },
  {
    title: 'BRICKS',
    description:
      'A browser brick-breaker where every board is procedurally generated from a seed, with a global leaderboard and live multiplayer for up to four players on one shared board.',
    demoUrl: 'https://bricks.shafq.dev',
    repoUrl: 'https://github.com/shafiqimtiaz/bricks',
    techStack: ['Cloudflare Workers', 'PWA', 'Multiplayer', 'Procedural Generation'],
  },
  {
    title: 'herdr-omarchy',
    description:
      'Open-source Herdr layout in the style of the Omarchy desktop: every coding agent’s status, AI quota and Git changes on one screen, with Omarchy’s themes and keys. 33 GitHub stars and 13 forks (December 2026).',
    repoUrl: 'https://github.com/shafiqimtiaz/herdr-omarchy',
    techStack: ['Herdr', 'Layouts and Mods', 'Open Source'],
  },
  {
    title: 'dash-reader',
    description:
      'Chrome extension for RSVP speed reading: one word at a time at a fixed point, with punctuation-aware timing, multi-word chunks, and read-aloud. 6 Chrome Web Store users (December 2026).',
    demoUrl: 'https://shafiqimtiaz.github.io/dash-reader/',
    storeUrl: 'https://chromewebstore.google.com/detail/mbbngcffdgincdjlpkekhhppeaappaee',
    repoUrl: 'https://github.com/shafiqimtiaz/dash-reader',
    techStack: ['TypeScript', 'Chrome MV3', 'Text-to-Speech', 'RSVP'],
  },
  {
    title: 'portfolio',
    description: 'Personal portfolio with an AI assistant and a scroll-driven three.js case study.',
    demoUrl: 'https://portfolio.shafiqimtiaz.workers.dev/',
    repoUrl: 'https://github.com/shafiqimtiaz/portfolio',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'AI Assistant'],
  },
  {
    title: 'ctx-handoff',
    description: 'Agent-agnostic CLI for handing off live AI coding sessions.',
    repoUrl: 'https://github.com/shafiqimtiaz/ctx-handoff',
    techStack: ['TypeScript', 'AES-256-GCM', 'Deno Deploy', 'CLI'],
  },
  {
    title: 'clean-bookmarks',
    description:
      'Chrome extension organizing bookmark trees with on-device AI. 8 GitHub stars and 16 Chrome Web Store users (December 2026).',
    demoUrl: 'https://shafiqimtiaz.github.io/clean-bookmarks/',
    storeUrl: 'https://chromewebstore.google.com/detail/akjmeddnbohjephmppkmifnljehfhkpb',
    repoUrl: 'https://github.com/shafiqimtiaz/clean-bookmarks',
    techStack: ['TypeScript', 'Chrome MV3', 'Gemini Nano', 'On-Device AI'],
  },
  {
    title: 'pokégent',
    description:
      'Terminal dashboard mapping a local AI coding setup to Pokémon: agents as species, MCP servers as TMs/HMs, and token usage as PP.',
    repoUrl: 'https://github.com/shafiqimtiaz/pokegent',
    techStack: ['TypeScript', 'Ink', 'Node.js', 'CLI'],
  },
  {
    title: 'fetch-markdown',
    description:
      'Chrome extension turning a page, selection, link, or image into clean Markdown, processed entirely on-device. 10 Chrome Web Store users (December 2026).',
    demoUrl: 'https://shafiqimtiaz.github.io/fetch-markdown/',
    storeUrl: 'https://chromewebstore.google.com/detail/akijdplhjdijpcjkgkhhnlhhjopldoml',
    repoUrl: 'https://github.com/shafiqimtiaz/fetch-markdown',
    techStack: ['JavaScript', 'Chrome MV3', 'DOM Parsing'],
  },
  {
    title: 'diet-workout-plan',
    description: 'Google Gemini meal and workout generator with bilingual English/Bengali output.',
    demoUrl: 'https://diet-workout-plan.vercel.app/',
    repoUrl: 'https://github.com/shafiqimtiaz/diet-workout-plan',
    techStack: ['React', 'Vite', 'Gemini AI', 'Bilingual'],
  },
];
