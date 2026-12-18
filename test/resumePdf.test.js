import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { renderResume } from '../scripts/resume-pdf.js';

test('renderResume lays out the résumé Markdown for print', () => {
  const html = renderResume(
    readFileSync(new URL('../public/docs/Resume-Shafiq-Imtiaz.md', import.meta.url), 'utf8')
  );

  assert.match(html, /<h1>Shafiq Imtiaz<\/h1><p class="contact">/);
  assert.match(html, /<b>Flexspring<\/b><span>Aug 2026 - Present<\/span>/);
  assert.match(html, /<i>Principal Software Engineer<\/i><i>Remote \| Toronto, ON<\/i>/);
  assert.match(html, /<i>Personal project \| Kotlin, Jetpack Compose, Room, Bluetooth LE<\/i>/);
  assert.match(html, /<p class="sk"><b>Languages:<\/b>/);
  assert.equal(html.match(/<ul>/g).length, html.match(/<\/ul>/g).length);
});

test('renderResume keeps a heading without a right-aligned part whole', () => {
  assert.match(renderResume('# A\nc\n\n## Work\n\n### Acme'), /<b>Acme<\/b><span><\/span>/);
});
