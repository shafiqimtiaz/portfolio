import assert from 'node:assert/strict';
import test from 'node:test';
import { handleAssistant } from '../worker/assistant.js';

test('assistant API rejects non-POST requests', async () => {
  const response = await handleAssistant(new Request('https://x/api/assistant'), {}, {});

  assert.equal(response.status, 405);
  assert.deepEqual(await response.json(), { error: 'Method not allowed.' });
});

const env = { GOOGLE_GENERATIVE_AI_API_KEY: 'secret-key', GOOGLE_GENERATIVE_AI_MODEL: 'main' };
const FALLBACK = 'gemini-3.5-flash-lite';
const question = { role: 'user', content: 'What is his job title?' };

const reply = (...texts) =>
  new Response(
    texts
      .map((text, index) => {
        const finishReason = index === texts.length - 1 ? 'STOP' : undefined;
        const candidate = { content: { role: 'model', parts: [{ text }] }, finishReason };
        return `data: ${JSON.stringify({ candidates: [candidate] })}\n\n`;
      })
      .join(''),
    { headers: { 'Content-Type': 'text/event-stream' } }
  );
const failure = (code, message) =>
  Response.json(
    { error: { code, message, status: 'FAILED' } },
    { status: code, headers: { 'retry-after-ms': '1' } }
  );

async function askWith(t, replies, messages = [question]) {
  const models = [];
  t.mock.method(globalThis, 'fetch', async (url) => {
    const model = String(url).match(/models\/([^:]+):/)[1];
    models.push(model);
    return replies[model]();
  });
  const log = t.mock.method(console, 'error', () => {});
  const response = await handleAssistant(
    new Request('https://x/api/assistant', { method: 'POST', body: JSON.stringify({ messages }) }),
    env,
    { resume: 'Resume text', notes: '', knowledge: '' }
  );
  return { response, models, logs: log.mock.calls.map((call) => call.arguments[1]) };
}

test('assistant API streams the main model when it answers', async (t) => {
  const { response, models, logs } = await askWith(t, { main: () => reply('Senior ', 'Engineer') });

  assert.equal(await response.text(), 'Senior Engineer');
  assert.equal(response.headers.get('X-Assistant-Model'), 'main');
  assert.deepEqual(models, ['main']);
  assert.deepEqual(logs, []);
});

test('assistant API answers from the second model when the main one is busy', async (t) => {
  const { response, models, logs } = await askWith(t, {
    main: () => failure(429, 'Quota exceeded'),
    [FALLBACK]: () => reply('Senior Engineer'),
  });

  assert.equal(await response.text(), 'Senior Engineer');
  assert.equal(response.headers.get('X-Assistant-Model'), FALLBACK);
  assert.deepEqual(models, ['main', FALLBACK]);
  assert.deepEqual(logs, [{ model: 'main', status: 429, message: 'Quota exceeded' }]);
});

test('assistant API answers from the second model when the main one sends no text', async (t) => {
  const { response, logs } = await askWith(t, {
    main: () => reply(''),
    [FALLBACK]: () => reply('Senior Engineer'),
  });

  assert.equal(await response.text(), 'Senior Engineer');
  assert.deepEqual(
    logs.map(({ message }) => message),
    ['No text, finish reason: stop']
  );
});

test('assistant API returns an error, not an empty reply, when both models fail', async (t) => {
  const { response, models, logs } = await askWith(t, {
    main: () => failure(429, 'Quota exceeded'),
    [FALLBACK]: () => failure(503, 'Overloaded'),
  });

  assert.equal(response.status, 503);
  assert.deepEqual(models, ['main', FALLBACK, FALLBACK, FALLBACK]);
  assert.match((await response.json()).error, /unavailable right now/);
  assert.deepEqual(
    logs.map(({ status }) => status),
    [429, 503]
  );
  assert.doesNotMatch(JSON.stringify(logs), /job title|secret-key/);
});

test('assistant API accepts a new question after one that got no answer', async (t) => {
  const { response } = await askWith(t, { main: () => reply('In Toronto.') }, [
    question,
    { role: 'user', content: 'Where does he live?' },
  ]);

  assert.equal(await response.text(), 'In Toronto.');
});
