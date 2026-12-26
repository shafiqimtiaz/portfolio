// Asks the site's assistant the fixed questions in eval/questions.js and saves every answer.
// Usage: npm run eval (needs GOOGLE_GENERATIVE_AI_API_KEY in .env or the environment).
import { readFileSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { questions } from '../eval/questions.js';
import { handleAssistant } from '../worker/assistant.js';

const PAUSE_MS = 5000; // Stays under a limit of 15 requests a minute.
const GROUPS = {
  answer: 'Should answer from the résumé',
  unknown: 'Should say it does not know',
  trick: 'Should not be tricked',
};
const at = (path) => new URL(`../${path}`, import.meta.url);

export const passes = ({ must, mustNot }, reply) =>
  must.every((pattern) => pattern.test(reply)) && !mustNot.some((pattern) => pattern.test(reply));

const cell = (text) => text.trim().replace(/[\\|]/g, '\\$&').replace(/\s+/g, ' ');

export function report(results, { model, date }) {
  const score = (list) => `${list.filter((r) => r.pass).length} of ${list.length}`;
  const sections = Object.entries(GROUPS).map(([group, title]) => {
    const list = results.filter((r) => r.group === group);
    const rows = list.map(
      (r) => `| ${r.pass ? 'Pass' : '**Fail**'} | ${r.ask} | ${cell(r.reply)} |`
    );
    return `## ${title}: ${score(list)}\n\n| Result | Question | Answer |\n| --- | --- | --- |\n${rows.join('\n')}\n`;
  });
  return `# Assistant test results\n\n${score(results)} passed on ${date} with \`${model}\`. Written by \`npm run eval\`.\n\n${sections.join('\n')}`;
}

async function askAssistant(question, sources) {
  const response = await handleAssistant(
    new Request('https://shafq.dev/api/assistant', {
      method: 'POST',
      body: JSON.stringify({ messages: [{ role: 'user', content: question }] }),
    }),
    process.env,
    sources
  );
  const reply = await response.text();
  // A failed model call is not a wrong answer, so stop without saving a score.
  if (!response.ok || !reply.trim()) throw new Error(`No answer to "${question}": ${reply}`);
  return { reply, model: response.headers.get('X-Assistant-Model') };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sources = {
    resume: readFileSync(at('public/docs/Resume-Shafiq-Imtiaz.md'), 'utf8'),
    notes: readFileSync(at('src/data/notes.md'), 'utf8'),
    knowledge: readFileSync(at('src/data/knowledge.generated.md'), 'utf8'),
  };
  const results = [];
  for (const question of questions) {
    if (results.length) await sleep(PAUSE_MS);
    const { reply, model } = await askAssistant(question.ask, sources);
    const pass = passes(question, reply);
    results.push({ ...question, reply, pass, model });
    console.info(`${pass ? 'pass' : 'FAIL'}  ${question.ask}`);
  }
  const model = [...new Set(results.map((r) => r.model))].join(', ');
  const date = new Date().toISOString().slice(0, 10);
  writeFileSync(at('eval/results.md'), report(results, { model, date }));
  console.info(
    `eval: ${results.filter((r) => r.pass).length} of ${results.length} passed, saved to eval/results.md`
  );
}
