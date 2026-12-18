<div align="center">

# Shafiq Imtiaz

Senior Software Engineer &nbsp;·&nbsp; AWS Certified AI Practitioner &nbsp;·&nbsp; Toronto, ON

[![Portfolio](https://img.shields.io/badge/🌐_Portfolio-000000?style=flat-square&logo=cloudflare&logoColor=white)](https://portfolio.shafiqimtiaz.workers.dev/)
[![LinkedIn](https://img.shields.io/badge/💼_LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/shafiqimtiaz)
[![GitHub](https://img.shields.io/badge/⌥_GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/shafiqimtiaz)
[![Email](https://img.shields.io/badge/📧_Email-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:shafiqimtiaz@gmail.com)
[![Resume](https://img.shields.io/badge/📄_Resume-BA7517?style=flat-square&logo=adobeacrobatreader&logoColor=white)](https://portfolio.shafiqimtiaz.workers.dev/docs/Resume-Shafiq-Imtiaz.pdf)

</div>

---

### Current Role

**Senior Software Engineer · [Flexspring](https://flexspring.com)** &nbsp;`May 2026 – Present` &nbsp;·&nbsp; Toronto, ON
_B2B HR integration platform serving 2,500+ client configurations_

- **Data Mapping (AI)**: built an AI-driven field recommendation system with embedding-based reranking, cosine-similarity matching, Redisson caching, and LiteLLM fallback. Shipped as a self-service spec tool that replaced manual spreadsheet workflows.
- **LLM integration hardening**: productionized platform-wide LLM use (unit tests, SonarQube fixes, secret removal → secure config layer) into a reusable service adopted across the platform's apps, and shared libraries.
- **`flexspring-agent-core`**: sole architect of the platform's foundational AI agent library (TypeScript/Node.js + LiteLLM, Spec-Driven Development). Overhauled the installer with MCP setup and skill-registry config.
- **Platform modernisation**: led Spring Boot 3 / Java 17 migrations and modernised the customer app's front-end (React 18.3, React Router v7, Vite).
- **Hackathon Runner-Up**: won a $1,000 prize with a RAG-powered chatbot that seeded the company's ongoing AI initiative.

---

### Tech Stack

| Layer               | Technologies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **AI & LLM**        | ![LiteLLM](https://img.shields.io/badge/LiteLLM-000000?style=flat-square) ![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white) `LangGraph` &nbsp;`RAG` &nbsp;`MCP` &nbsp;`Embeddings` &nbsp;`Spec-Driven Dev`                                                                                                                                                                                                                                                                             |
| **Backend**         | ![Java 17](https://img.shields.io/badge/Java_17-ED8B00?style=flat-square&logo=openjdk&logoColor=white) ![Spring Boot 3](https://img.shields.io/badge/Spring_Boot_3-6DB33F?style=flat-square&logo=spring-boot&logoColor=white) ![Quarkus](https://img.shields.io/badge/Quarkus-4695EB?style=flat-square&logo=quarkus&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) |
| **Frontend**        | ![React 18](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)                                                                                                                |
| **Data**            | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL_/_pgvector-316192?style=flat-square&logo=postgresql&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat-square&logo=mongodb&logoColor=white) ![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white) ![Redis](https://img.shields.io/badge/Redis_/_Redisson-DC382D?style=flat-square&logo=redis&logoColor=white)                                                                                                    |
| **Cloud & Infra**   | ![AWS](https://img.shields.io/badge/AWS_S3%2FSQS-FF9900?style=flat-square&logo=amazon-aws&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white) ![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white) ![Jenkins](https://img.shields.io/badge/Jenkins-D24939?style=flat-square&logo=jenkins&logoColor=white) ![Sentry](https://img.shields.io/badge/Sentry-362D59?style=flat-square&logo=sentry&logoColor=white)         |
| **Messaging & API** | ![JMS/ActiveMQ](https://img.shields.io/badge/JMS%2FActiveMQ-C71A36?style=flat-square&logo=apache&logoColor=white) ![OpenAPI](https://img.shields.io/badge/OpenAPI_3-6BA539?style=flat-square&logo=openapiinitiative&logoColor=white)                                                                                                                                                                                                                                                                                                              |

---

### Selected Achievements

- **AI Platform Foundation**: designed `flexspring-agent-core`, the platform's AI agent framework with model-agnostic LLM orchestration, Spec-Driven Development, and MCP server integration for safe, scalable tool use.
- **AI Productionization**: hardened platform-wide LLM integration (caching, fallback, gating) and shipped Data Mapping, replacing manual spreadsheet workflows with AI field recommendations.
- **Microservice Ownership**: sole engineer on `flexspring-file-manager`, a Quarkus service with multi-region AWS S3 (US/EU), MongoDB metadata, per-item permissions, SQS reconciliation, and a React UI. Built from greenfield to production.
- **Platform Modernisation**: Spring Boot 2→3 migrations across two production services (Java 8→17) plus a full customer-app front-end upgrade (React 18.3, React Router v7, Vite).
- **Production Incident Resolution**: diagnosed corrupted DB records blocking client integrations and authored idempotent correction scripts across PostgreSQL and MongoDB under live conditions.

---

### Featured Projects

| Project                                                                                  | Stack                                   |           |
| ---------------------------------------------------------------------------------------- | --------------------------------------- | --------- |
| [flexspring-agent-core](https://portfolio.shafiqimtiaz.workers.dev/#projects)            | TypeScript · Node.js · LiteLLM · MCP    | `private` |
| [Data Mapping](https://portfolio.shafiqimtiaz.workers.dev/#projects)                     | LiteLLM · Embeddings · Redisson · React | `private` |
| [flexspring-file-manager](https://portfolio.shafiqimtiaz.workers.dev/#projects)          | Quarkus · AWS S3 · MongoDB · React      | `private` |
| [RecycleVision](https://github.com/shafiqimtiaz/RecycleVision)                           | Python · TensorFlow · Computer Vision   |           |
| [GenAI4SE](https://github.com/shafiqimtiaz/GenAI4SE)                                     | Python · LLMs · Prompt Engineering      |           |
| [Medical Appointment System](https://github.com/shafiqimtiaz/Medical-Appointment-System) | MERN · MongoDB · React                  |           |

---

### Education & Certifications

**MEng Software Engineering (Co-op)** · Concordia University, Montreal · `2022–2024`
**BSc Electrical & Electronics Engineering** · Islamic University of Technology · `2015–2018`

[![AWS AI Practitioner](https://img.shields.io/badge/✓_AWS_Certified_AI_Practitioner-FF9900?style=flat-square&logo=amazon-aws&logoColor=white)](https://www.credly.com/badges/f33dbc99-4952-4c46-ab20-0e303d253724)

---

### About This Repository

This repo is the source of my portfolio at **[portfolio.shafiqimtiaz.workers.dev](https://portfolio.shafiqimtiaz.workers.dev/)**: a single-page site that tells an agentic AI case study as a scroll-driven three.js particle film, followed by my work, each with its number.

**Built with** ![React 18](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![Tailwind v4](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![three.js](https://img.shields.io/badge/three.js-000000?style=flat-square&logo=threedotjs&logoColor=white) · deployed on **Cloudflare Workers**.

```bash
npm install      # install dependencies
npm run dev      # start dev server (Vite)
npm run build    # production build to dist/
npm run preview  # preview the production build
```

```
src/
├─ pages/        # Portfolio.jsx, the whole one-page site
├─ components/   # AssistantChat and the Icon primitive
├─ lib/          # story.js particle engine, assistant helpers
├─ data/         # content the AI assistant answers from
└─ styles/       # portfolio.css (page), theme.css + global.css (assistant)
```
