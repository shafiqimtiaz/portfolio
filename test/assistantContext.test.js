import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { buildAssistantInstructions } from '../src/lib/assistantContext.js';
import { timeline } from '../src/data/experience.js';
import { publicRepositories } from '../src/data/projects.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const sources = {
  resume: read('../public/docs/Resume-Shafiq-Imtiaz.md'),
  notes: read('../src/data/notes.md'),
  knowledge: '',
};

test('buildAssistantInstructions includes published portfolio facts', () => {
  const instructions = buildAssistantInstructions(sources);

  assert.match(instructions, /Claude Code Team Plugin/);
  assert.match(instructions, /AWS Certified AI Practitioner/);
  assert.match(instructions, /Shafiq's public portfolio/);
});

test('buildAssistantInstructions keeps the assistant within portfolio context', () => {
  const instructions = buildAssistantInstructions(sources);

  assert.match(instructions, /do not know/);
  assert.match(instructions, /concise/);
});

test('buildAssistantInstructions requires short direct responses', () => {
  const instructions = buildAssistantInstructions(sources);

  assert.match(instructions, /1-3 short sentences or up to 3 bullets/);
  assert.match(instructions, /under 80 words/);
  assert.match(instructions, /Lead with the answer/);
});

test('buildAssistantInstructions includes published contact options', () => {
  const instructions = buildAssistantInstructions(sources);

  assert.match(instructions, /portfolio contact section/i);
  assert.match(instructions, /shafiqimtiaz@gmail\.com/);
  assert.match(instructions, /linkedin\.com\/in\/shafiqimtiaz/);
  assert.match(instructions, /github\.com\/shafiqimtiaz/);
  assert.match(instructions, /do not repeat the phone number/i);
});

test('buildAssistantInstructions distinguishes contact facts from availability', () => {
  const instructions = buildAssistantInstructions(sources);

  assert.match(instructions, /published contact options may be shared/i);
  assert.match(instructions, /do not invent current availability/i);
});

test('buildAssistantInstructions corrects false claims and does not infer usage', () => {
  const instructions = buildAssistantInstructions(sources);

  assert.match(instructions, /correct it first: say that Shafiq has not led a team/);
  assert.match(instructions, /does not state how the work was divided/);
  assert.match(instructions, /worked on the LangChain and LangGraph agent server/);
  assert.match(instructions, /joined Flexspring in May 2023 as an intern/);
  assert.match(instructions, /Never work out usage, adoption or how something was measured/);
});

test('buildAssistantInstructions includes the public resume context', () => {
  const instructions = buildAssistantInstructions(sources);

  assert.match(instructions, /Published resume:/);
  assert.match(instructions, /Senior Software Engineer \| Remote \| Toronto, ON/);
  assert.match(instructions, /MEng, Software Engineering \(Co-op\) — .* — Completed in 2024\./);
  assert.doesNotMatch(instructions, /six years|BSRM|main developer|built most|with the team/i);
  assert.match(instructions, /2,500\+/);
  assert.doesNotMatch(instructions, /99%|sole.engineer/i);
  assert.match(instructions, /Kemon Poray - Searchable Professor Catalogue for Bangladesh/);
});

test('timeline publishes the role titles', () => {
  assert.equal(timeline[0].title, 'Senior Software Engineer');
  assert.equal(timeline[1].title, 'Software Engineer - R&D and AI');
  assert.equal(timeline.length, 3);
  assert.equal(timeline[0].org, 'Flexspring | Remote | Toronto, ON');
  assert.equal(timeline[1].org, 'Flexspring | Remote | Ottawa, ON');
  assert.equal(timeline[2].org, 'Flexspring | Remote | Montreal, QC');
  assert.equal(timeline[0].orgUrl, 'https://www.flexspring.com/');
  assert.equal(timeline[1].orgUrl, 'https://www.flexspring.com/');
  assert.equal(timeline[2].orgUrl, 'https://www.flexspring.com/');
  assert.doesNotMatch(
    timeline[0].details.join(' '),
    /Flexspring is a B2B content management and delivery platform serving 2,500\+ client configurations\./
  );
});

test('public repositories are ordered by portfolio impact', () => {
  assert.deepEqual(
    publicRepositories.map(({ title }) => title),
    [
      'herdr-omarchy',
      'SolarSync',
      'Kemon Poray',
      'BRICKS',
      'dash-reader',
      'portfolio',
      'ctx-handoff',
      'clean-bookmarks',
      'pokégent',
      'fetch-markdown',
      'diet-workout-plan',
    ]
  );
});

test('portfolio repository publishes its live project links', () => {
  const portfolio = publicRepositories.find(({ title }) => title === 'portfolio');

  assert.ok(portfolio);
  assert.equal(portfolio.repoUrl, 'https://github.com/shafiqimtiaz/portfolio');
  assert.equal(portfolio.demoUrl, 'https://shafq.dev/');
});

test('buildAssistantInstructions leaves out the notes template comment', () => {
  assert.doesNotMatch(
    buildAssistantInstructions(sources),
    /HTML comments like this one are ignored/
  );
});
