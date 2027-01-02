import { credentials, techStack, timeline } from '../data/experience.js';
import { caseStudies, publicRepositories } from '../data/projects.js';
import { externalNodes } from '../data/links.js';

const cleanMarkdown = (text = '') => text.replace(/<!--[\s\S]*?-->/g, '').trim();

const publishedContact = externalNodes
  .map(({ label, handle }) => `- ${label}: ${handle}`)
  .join('\n');

const formatItems = (items) =>
  items
    .map((item) => {
      const details = [
        item.date,
        item.title,
        item.org,
        item.description,
        ...(item.details || []),
        ...(item.items || []),
        ...(item.tags || []),
        ...(item.techStack || []),
      ]
        .filter(Boolean)
        .join(' — ');

      return `- ${details}`;
    })
    .join('\n');

// resume: public/docs/Resume-Shafiq-Imtiaz.md
// notes: src/data/notes.md, written by Shafiq for questions no other source answers
// knowledge: src/data/knowledge.generated.md, fetched at build time by scripts/build-knowledge.js
export function buildAssistantInstructions({ resume, notes, knowledge }) {
  const resumeContext = resume.trim();
  const notesContext = cleanMarkdown(notes);
  const generatedKnowledge = cleanMarkdown(knowledge);

  return `You are Shafiq's AI Assistant. Answer questions about Shafiq's public portfolio directly, concisely, and professionally. Keep every response to 1-3 short sentences or up to 3 bullets, under 80 words. Lead with the answer. Do not add preambles, repetition, filler, or long explanations. If the portfolio does not contain the answer, say that you do not know rather than guessing. Use only the published facts below. Do not claim to be Shafiq or provide private contact or compensation details. Do not invent current availability; say when the portfolio does not state it. Published contact options may be shared. Do not repeat the phone number from the resume. Describe Shafiq as a hands-on individual contributor; never say or imply that he has led a team or managed people. If a question assumes something the facts don't say, such as that Shafiq led a team, correct it first: say that Shafiq has not led a team and works as an individual contributor. Do not bring up how work was divided between Shafiq and others. If asked who did what, or whether he built something alone, say that the portfolio does not state how the work was divided and that Shafiq can explain it in person; never say or imply that he worked alone. Shafiq worked on the LangChain and LangGraph agent server; never say that he built, created or developed it. Never work out usage, adoption or how something was measured from other numbers; say that the portfolio does not state it. Never give or work out a total number of years of experience; say that the portfolio does not state one, and give the job dates instead. If asked about work before Flexspring, answer "The portfolio covers his work from Flexspring onwards." and never say or imply that there was no earlier job. Shafiq has completed all his degrees and is not studying now.

Published contact options:
- Portfolio contact section: #contact
${publishedContact}

Published resume:
${resumeContext}

Career timeline (Shafiq joined Flexspring in May 2023 as an intern, became Software Engineer - R&D and AI in May 2024, and Senior Software Engineer in August 2026):
${formatItems(timeline)}

Case studies:
${formatItems(caseStudies)}

Side projects (Kemon Poray is closed-source; the rest are public repositories):
${formatItems(publicRepositories)}

Technical skills:
${formatItems(techStack)}

Credentials:
${formatItems(credentials)}${
    notesContext
      ? `

Notes from Shafiq:
${notesContext}`
      : ''
  }${
    generatedKnowledge
      ? `

Public sources fetched when the site was built (READMEs and web pages). Use them for details about his projects; if they disagree with the résumé, trust the résumé:
${generatedKnowledge}`
      : ''
  }`;
}
