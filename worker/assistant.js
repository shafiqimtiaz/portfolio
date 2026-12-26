import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText } from 'ai';
import { buildAssistantInstructions } from '../src/lib/assistantContext.js';
import { validateAssistantMessages } from '../src/lib/assistantRequest.js';

// Tried when the main model fails or sends no text. Google limits requests per model.
const FALLBACK_MODEL = 'gemini-3.5-flash-lite';

const json = (body, status) => Response.json(body, { status });

// Leaves out the request, which holds the visitor's question.
function logFailure(model, error) {
  const cause = error.lastError ?? error;
  console.error('assistant: model failed', {
    model,
    status: cause.statusCode,
    message: cause.message,
  });
}

async function firstText(reader) {
  while (true) {
    const { done, value } = await reader.read();
    if (done || value.trim()) return value;
  }
}

function streamReply(first, reader) {
  return new ReadableStream({
    start: (controller) => controller.enqueue(first),
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) controller.close();
      else controller.enqueue(value);
    },
    cancel: (reason) => reader.cancel(reason),
  }).pipeThrough(new TextEncoderStream());
}

export async function handleAssistant(request, env, sources) {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed.' }, 405);
  }

  const token = env.GOOGLE_GENERATIVE_AI_API_KEY;
  const mainModel = env.GOOGLE_GENERATIVE_AI_MODEL || 'gemini-2.5-flash-lite';

  if (!token) {
    return json({ error: 'Assistant configuration is unavailable.' }, 503);
  }

  try {
    const body = await request.json().catch(() => ({}));
    const { messages, error } = validateAssistantMessages(body?.messages);

    if (error) {
      return json({ error }, 400);
    }

    const google = createGoogleGenerativeAI({ apiKey: token });
    const system = buildAssistantInstructions(sources);

    for (const model of new Set([mainModel, FALLBACK_MODEL])) {
      let failed = false;
      let finishReason;
      const { textStream } = streamText({
        model: google(model),
        maxOutputTokens: 160,
        maxRetries: model === FALLBACK_MODEL ? 2 : 0,
        system,
        messages,
        onError: ({ error }) => {
          failed = true;
          logFailure(model, error);
        },
        onFinish: (result) => {
          finishReason = result.finishReason;
        },
      });
      const reader = textStream.getReader();
      const first = await firstText(reader);

      if (first) {
        return new Response(streamReply(first, reader), {
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Assistant-Model': model },
        });
      }
      if (!failed) logFailure(model, new Error(`No text, finish reason: ${finishReason}`));
    }
  } catch (error) {
    logFailure(mainModel, error);
  }

  return json(
    { error: 'Shafiq’s AI Assistant is unavailable right now. Please try again shortly.' },
    503
  );
}
