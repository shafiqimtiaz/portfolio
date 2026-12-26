import assert from 'node:assert/strict';
import test from 'node:test';
import {
  appendAssistantText,
  parseStoredMessages,
  readReply,
  scrollAssistantToBottom,
} from '../src/lib/assistantChat.js';

test('appendAssistantText appends streamed text to the pending assistant reply', () => {
  const messages = [
    { role: 'user', content: 'Tell me about Shafiq.' },
    { role: 'assistant', content: '' },
  ];

  assert.deepEqual(appendAssistantText(messages, 'He is a senior engineer.'), [
    { role: 'user', content: 'Tell me about Shafiq.' },
    { role: 'assistant', content: 'He is a senior engineer.' },
  ]);
});

test('scrollAssistantToBottom moves the message viewport to its content end', () => {
  const container = { scrollTop: 0, scrollHeight: 640 };

  scrollAssistantToBottom(container);

  assert.equal(container.scrollTop, 640);
});

test('scrollAssistantToBottom ignores an unavailable viewport', () => {
  assert.doesNotThrow(() => scrollAssistantToBottom(null));
});

test('parseStoredMessages keeps only valid, non-empty messages', () => {
  const raw = JSON.stringify([
    { role: 'user', content: 'Hi' },
    { role: 'assistant', content: '' },
    { role: 'system', content: 'x' },
    { role: 'assistant', content: 'Hello' },
  ]);

  assert.deepEqual(parseStoredMessages(raw), [
    { role: 'user', content: 'Hi' },
    { role: 'assistant', content: 'Hello' },
  ]);
  assert.deepEqual(parseStoredMessages('not json'), []);
  assert.deepEqual(parseStoredMessages(null), []);
});

test('readReply passes on streamed text', async () => {
  let reply = '';
  await readReply(new Response('He is a senior engineer.'), (text) => (reply += text));

  assert.equal(reply, 'He is a senior engineer.');
});

test('readReply treats an empty reply as an error, so the chat offers Retry', async () => {
  for (const body of ['', ' \n']) {
    await assert.rejects(
      readReply(new Response(body), () => {}),
      { message: 'The assistant could not respond.' }
    );
  }
});

test('readReply reports the error the server sent', async () => {
  await assert.rejects(
    readReply(Response.json({ error: 'Busy.' }, { status: 503 }), () => {}),
    { message: 'Busy.' }
  );
});
