// Prints public/docs/Resume-Shafiq-Imtiaz.pdf from its Markdown source with headless Chrome.
// Usage: npm run resume (set CHROME to the browser binary if it is not `google-chrome`).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = fileURLToPath(new URL('../public/docs/', import.meta.url));
const SOURCE = join(DOCS, 'Resume-Shafiq-Imtiaz.md');
const OUTPUT = join(DOCS, 'Resume-Shafiq-Imtiaz.pdf');
const ROW_SECTIONS = ['Education', 'Certifications and volunteer experience'];

const CSS = `
@page { size: Letter; margin: 0.3in 0.45in; }
* { margin: 0; padding: 0; }
body { font: 9.55pt/1.17 'Liberation Serif', 'Times New Roman', serif; color: #000; }
a { color: #000; }
h1 { text-align: center; font-size: 19pt; font-weight: 400; }
.contact { text-align: center; font-size: 9pt; margin: 1px 0 2px; }
h2 { font-variant: small-caps; font-weight: 400; font-size: 11.5pt; border-bottom: 0.8px solid #000; margin: 4px 0 2px; }
.row { display: flex; justify-content: space-between; gap: 12px; }
.row > :last-child { white-space: nowrap; }
.row + .row.sub { margin-bottom: 1px; }
ul { margin: 0 0 3px 18px; }
.sk { margin: 0.5px 0; }
`;

const inline = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\*([^*]+)\*/g, '<i>$1</i>');

// "a | b | c" -> ["a | b", "c"]: the last part is right-aligned (dates, locations).
const splitLast = (text) => {
  const i = text.lastIndexOf(' | ');
  return i < 0 ? [text, ''] : [text.slice(0, i), text.slice(i + 3)];
};
const row = (left, right, cls = 'row') =>
  `<div class="${cls}">${left}<span>${inline(right)}</span></div>`;

export function renderResume(markdown) {
  const body = [];
  let section = '';
  let inList = false;
  markdown.split('\n').forEach((line, i) => {
    if (inList && !line.startsWith('- ')) {
      body.push('</ul>');
      inList = false;
    }
    if (line.startsWith('# ')) body.push(`<h1>${inline(line.slice(2))}</h1>`);
    else if (i === 1) body.push(`<p class="contact">${inline(line)}</p>`);
    else if (line.startsWith('## ')) {
      section = line.slice(3);
      body.push(`<h2>${inline(section)}</h2>`);
    } else if (line.startsWith('### ')) {
      const text = line.slice(4);
      if (section === 'Projects') {
        const [title, stack] = text.split(/ \| (.*)/);
        body.push(
          `<div class="row"><span>${inline(title)} <i>Personal project | ${inline(stack)}</i></span></div>`
        );
      } else {
        const [left, right] = splitLast(text);
        body.push(row(`<b>${inline(left)}</b>`, right));
      }
    } else if (/^\*[^*].*\*$/.test(line)) {
      const [title, place] = line.slice(1, -1).split(/ \| (.*)/);
      body.push(`<div class="row sub"><i>${inline(title)}</i><i>${inline(place)}</i></div>`);
    } else if (line.startsWith('- ')) {
      const text = line.slice(2);
      if (ROW_SECTIONS.includes(section)) {
        const [left, right] = splitLast(text);
        body.push(row(`<span>${inline(left)}</span>`, right));
      } else if (section === 'Skills') body.push(`<p class="sk">${inline(text)}</p>`);
      else {
        if (!inList) body.push('<ul>');
        inList = true;
        body.push(`<li>${inline(text)}</li>`);
      }
    } else if (line.trim()) body.push(`<p>${inline(line)}</p>`);
  });
  if (inList) body.push('</ul>');
  return `<!doctype html><html><head><meta charset="utf-8"><title>Shafiq Imtiaz - Resume</title><style>${CSS}</style></head><body>${body.join('')}</body></html>`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = mkdtempSync(join(tmpdir(), 'resume-'));
  const html = join(dir, 'resume.html');
  writeFileSync(html, renderResume(readFileSync(SOURCE, 'utf8')));
  execFileSync(process.env.CHROME || 'google-chrome', [
    '--headless',
    '--no-sandbox',
    '--no-pdf-header-footer',
    `--print-to-pdf=${OUTPUT}`,
    `file://${html}`,
  ]);
  rmSync(dir, { recursive: true });
  console.info(`resume: wrote ${OUTPUT}`);
}
