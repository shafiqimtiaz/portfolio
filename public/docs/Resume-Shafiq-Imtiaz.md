# Shafiq Imtiaz
(514) 574-4436 | shafiqimtiaz@gmail.com | [linkedin.com/in/shafiqimtiaz](https://linkedin.com/in/shafiqimtiaz) | [portfolio.shafiqimtiaz.workers.dev](https://portfolio.shafiqimtiaz.workers.dev) | Toronto, ON

## Professional summary

AI engineer and Principal Software Engineer at Flexspring. I build production agent systems and the full-stack products around them: multi-agent orchestration, cost-aware model routing, guardrails and evaluation, in TypeScript, Python, Java, React and Node.js. Cut integration setup from 2 weeks to 2 hours (99%) across 2,500+ B2B client configurations.

## Work experience

### Flexspring | Aug 2026 - Present
*Principal Software Engineer | Remote | Toronto, ON*

- Designed and drive an **agentic integration builder**: a multi-agent system that turns a client's documents into a working HR integration, cutting setup from **2 weeks to 2 hours (99%)** across **2,500+** client configurations. It provisions lookups, mapping tables and credentials itself.
- Built **cost-aware model routing** for it: each feature is scored for complexity and starts on the cheapest model, moving up only when needed. Fixed timeouts, dead ends and parse failures in AI-generated process models.
- Built a **data migration platform** from MVP through staging to production hand-off: a Node.js service with PostgreSQL, S3 backup and restore, a durable job queue, sandboxed custom code and an audit log. AI auto-mapping runs behind a kill-switch, with masking of sensitive values and prompt-injection tests with model evaluation.
- Built **AI-assisted data mapping** from v1 through an overhaul: inline AI recommendations, approval sign-off with edit locks, an audit trail, and import and export that create lookups automatically.
- R&D: prototyped a LangChain agent server that plans and validates process models in segments (paused).
- Built the team's developer tooling: a **Claude Code plugin** (releases 1.3 to 1.5: team agents, an MCP server for staging logs, PR review and testing skills) and a **dev-stack CLI and terminal UI** with saved profiles, used by the whole team. Mentor interns and new developers.

### Flexspring | May 2024 - Aug 2026
*Software Engineer - R&D and AI | Remote | Ottawa, ON*

- Engineered AI field recommendations for data mapping with embeddings, reranking, a LiteLLM fallback and Redis caching, raising the confidence threshold from **0.55** to **0.80** and cutting manual review time by **50%**.
- Built an AI integration review on Amazon Bedrock that evaluated **50,000+** integrations, with persona-based review and sensitive-data blocking.
- Built the team's base library for AI agents (Claude Code, LiteLLM, MCP, spec-driven development): new-agent setup from days to hours, a model per agent role, tests grown from **81** to **132**.
- Built File Manager as the sole engineer: a multi-region, event-driven file sync service on Node.js, PostgreSQL and AWS S3.
- Built Credentials Manager for API credentials across **8,000+** active client integrations, and version history with encrypted secrets.
- Migrated **5** core microservices to Spring Boot 3, improving API latency by **20%**. Runner-up (**$1,000**) at the internal hackathon with a RAG chatbot.

### Flexspring | May 2023 - May 2024
*Software Engineer Intern | Remote | Montreal, QC*

- Moved **3** legacy services to Java 17 and Spring Boot 3; delivered **20+** reusable UI components, improving rendering performance by **40%**.

### BSRM | Apr 2019 - Jun 2021
*Full Stack Software Developer | Chittagong, Bangladesh*

- Built a procurement dashboard (React, Node.js) that improved Material Requirement Planning efficiency by **89%**, and a supplier platform connecting **40+** vendor systems.

## Projects

### [KemonPoray - Professor and University Ratings for Bangladesh](https://www.kemonporay.com/) | Next.js 16, TypeScript, PostgreSQL, Redis, OpenRouter

- Anonymous ratings for **21,000+** professors at **180+** universities, with Google sign-in and LLM screening of every written review.

### [SolarSync - Android App for a Reverse-Engineered Smartwatch](https://github.com/shafiqimtiaz/SolarSync) | Kotlin, Jetpack Compose, Room, Bluetooth LE

- Reverse engineered a smartwatch's BLE protocol, building on community notes: **18** commands mapped, an in-app packet log and raw-send tool, and guards against factory-reset and power-off. The app syncs and backs up data offline, with JVM and screenshot tests.

## Education

- **MEng Software Engineering (Co-op)** *Concordia University, Montreal, QC* | 2022 - 2024
- **BSc Electrical and Electronics Engineering** *Islamic University of Technology, Bangladesh* | 2015 - 2018

## Certifications and volunteer experience

- **AWS Certified AI Practitioner** *Amazon Web Services* | Nov 2025
- **Director of Sponsorship** *HackConcordia*: raised $10,000+ in sponsorship for an 800+ participant hackathon | 2022 - 2023

## Skills

- **AI Engineering:** Multi-agent systems, MCP, RAG, embeddings, reranking, vector databases, model routing, guardrails, AI evaluation, prompt-injection testing, function calling, LangChain, LangGraph, LangSmith, LiteLLM, Amazon Bedrock, Claude Code, Whisper
- **Languages:** TypeScript, Python, Java, JavaScript, Kotlin, SQL
- **Backend:** Node.js, Spring Boot, Quarkus, REST APIs, GraphQL, WebSocket, OpenAPI
- **Frontend:** React, Next.js, Vite, TanStack Query, Chrome Extensions
- **Cloud & Data:** AWS (S3, SQS, Bedrock), PostgreSQL, MongoDB, Redis, Docker, Kubernetes, GitHub Actions, Jenkins
