import resume from '../public/docs/Resume-Shafiq-Imtiaz.md';
import notes from '../src/data/notes.md';
import knowledge from '../src/data/knowledge.generated.md';
import { handleAssistant } from './assistant.js';

// Link-preview crawlers don't run JavaScript, so the tags must be in the HTML we return.
function withCaseStudyMeta(response) {
  const title = 'How two weeks became two hours | Shafiq Imtiaz';
  const description =
    'At Flexspring I am the main developer of a team of AI agents that sets up a new HR and payroll integration in two hours instead of two weeks. Here is how.';
  const url = 'https://shafq.dev/case-study';
  const set = (name, value) => ({ element: (el) => void el.setAttribute(name, value) });

  return new HTMLRewriter()
    .on('title', { element: (el) => void el.setInnerContent(title) })
    .on('link[rel="canonical"]', set('href', url))
    .on('meta[name="description"]', set('content', description))
    .on('meta[property="og:type"]', set('content', 'article'))
    .on('meta[property="og:title"]', set('content', title))
    .on('meta[property="og:description"]', set('content', description))
    .on('meta[property="og:url"]', set('content', url))
    .on('meta[name="twitter:title"]', set('content', title))
    .on('meta[name="twitter:description"]', set('content', description))
    .transform(response);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/assistant') {
      return handleAssistant(request, env, { resume, notes, knowledge });
    }

    // Search Console needs a 200 at the exact .html path; assets would 307 to the extensionless URL.
    if (/^\/google[0-9a-f]+\.html$/.test(url.pathname)) {
      return env.ASSETS.fetch(new URL(url.pathname.slice(0, -5), url));
    }

    // The case study is a route of the one-page app (src/App.jsx).
    if (/^\/case-study\/?$/.test(url.pathname)) {
      return withCaseStudyMeta(await env.ASSETS.fetch(new URL('/', url)));
    }

    return env.ASSETS.fetch(request);
  },
};
