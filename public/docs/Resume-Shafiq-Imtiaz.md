# Shafiq Imtiaz
(514) 574-4436 | shafiqimtiaz@gmail.com | [linkedin.com/in/shafiqimtiaz](https://linkedin.com/in/shafiqimtiaz) | [shafq.dev](https://shafq.dev) | Toronto, ON

## Professional summary

Software engineer who builds AI agents and full-stack systems. Main developer of a multi-agent system that cut HR integration setup from 2 weeks to 2 hours. Works in TypeScript, Python, Java, React and Node.js, with PostgreSQL and AWS.

## Work experience

### Flexspring | Aug 2026 - Present
*Senior Software Engineer | Remote | Toronto, ON*

- Main developer of an **agentic integration builder**: a multi-agent system that turns a client's documents into a working HR integration, cutting setup from **2 weeks to 2 hours**. It provisions lookups, mapping tables and credentials.
- Built **cost-aware model routing** for it: each feature is scored for complexity and starts on the cheapest model, moving up only when needed. Fixed timeouts, dead ends and parse failures in AI-generated process models.
- Built most of a **data migration platform**, from MVP through staging to production hand-off: a Node.js service with PostgreSQL, S3 backup and restore, a durable job queue, sandboxed custom code and an audit log. AI auto-mapping runs behind a kill-switch, with masking of sensitive values and prompt-injection tests with model evaluation.
- Main developer of **AI-assisted data mapping**: inline AI recommendations, approval sign-off with edit locks, an audit trail, and import and export that create lookups automatically.
- **LangChain and LangGraph agent server**, built with the team: it plans and validates process models in segments.
- Built the team's developer tooling: a **Claude Code plugin** (team agents, an MCP server for staging logs, PR review and testing skills) and a **dev-stack CLI and terminal UI** with saved profiles, used by the whole team. Mentor interns.

### Flexspring | May 2024 - Aug 2026
*Software Engineer - R&D and AI | Remote | Ottawa, ON*

- Engineered AI field recommendations for data mapping with embeddings, reranking, a LiteLLM fallback and Redis caching, cutting manual review time by **50%**.
- Built a persona-based AI integration review on Amazon Bedrock that evaluated **50,000+** integrations and blocks sensitive data.
- Built the team's base library for AI agents (Claude Code, LiteLLM, MCP, spec-driven development): new-agent setup from days to hours, a model per agent role.
- Built File Manager, a multi-region, event-driven file sync service on Node.js, PostgreSQL and AWS S3.
- Main developer of Credentials Manager for **8,000+** active client integrations. Built version history with encrypted secrets.
- Migrated **5** core microservices to newer Java and Spring Boot, improving API latency by **20%**. Runner-up (**$1,000**) at the internal hackathon with a RAG chatbot.

### Flexspring | May 2023 - May 2024
*Software Engineer Intern | Remote | Montreal, QC*

- Moved **3** legacy services to newer Java and Spring Boot; delivered **20+** reusable UI components, making rendering **40%** faster.

### BSRM | Apr 2019 - Jun 2021
*Assistant Executive, Raw Materials Procurement | Chittagong, Bangladesh*

- Handled purchasing with **40+** suppliers. Alongside the job, built a supplier and procurement dashboard in Excel and VBA for purchase quantities, stock and shipment scheduling, improving Material Requirement Planning efficiency by **89%**.

## Projects

### [herdr-omarchy - One Screen for AI Coding Agents](https://github.com/shafiqimtiaz/herdr-omarchy) | Open source, 33 GitHub stars, 13 forks

- Shows which agents are working, which need you and how much AI quota is left. Has automated tests and outside contributors.

### [KemonPoray - Searchable Professor Catalogue for Bangladesh](https://www.kemonporay.com/) | Next.js, TypeScript, PostgreSQL, Redis, OpenRouter

- **21,000+** professors at **180+** universities, with anonymous reviews. An LLM screens every written review before it publishes.

### [SolarSync - Android App for a Reverse-Engineered Smartwatch](https://github.com/shafiqimtiaz/SolarSync) | Kotlin, Jetpack Compose, Room, Bluetooth LE

- Reverse engineered a smartwatch's BLE protocol, building on community notes: **18** commands mapped, an in-app packet log and raw-send tool, and guards against factory-reset and power-off. The app syncs and backs up data offline, with JVM and screenshot tests.

## Education

- **MEng Software Engineering (Co-op)** *Concordia University, Montreal, QC* | 2022 - 2024
- **Graduate Diploma in Computer Science** *Concordia University, Montreal, QC* | 2021 - 2022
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
