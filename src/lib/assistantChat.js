export function appendAssistantText(messages, text) {
  return messages.map((message, index) =>
    index === messages.length - 1 && message.role === 'assistant'
      ? { ...message, content: message.content + text }
      : message
  );
}

const NO_REPLY = 'The assistant could not respond.';

export async function readReply(response, onText) {
  if (!response.ok || !response.body) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || NO_REPLY);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let isEmpty = true;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const text = decoder.decode(value, { stream: true });
    if (text.trim()) isEmpty = false;
    onText(text);
  }

  if (isEmpty) throw new Error(NO_REPLY);
}

export function scrollAssistantToBottom(container) {
  if (!container) return;

  container.scrollTop = container.scrollHeight;
}

export function parseStoredMessages(raw) {
  try {
    const messages = JSON.parse(raw);

    return Array.isArray(messages)
      ? messages.filter(
          (message) =>
            (message?.role === 'user' || message?.role === 'assistant') &&
            typeof message.content === 'string' &&
            message.content
        )
      : [];
  } catch {
    return [];
  }
}
