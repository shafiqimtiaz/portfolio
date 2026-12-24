## portfolio — Portfolio Site Guide

### Build & Dev

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start Vite dev server                   |
| `npm run build`   | Prettier format + Vite production build |
| `npm run preview` | Serve built assets locally              |
| `npm run lint`    | Prettier check + ESLint src             |

### Architecture

Two pages in one app (`src/App.jsx` picks by path). `src/pages/Portfolio.jsx` is the home page: hero, Work, Experience, Side projects, Contact. `src/pages/CaseStudy.jsx` is `/case-study`, the case study film, opened from the Work card's "See how it works"; `worker/index.js` serves the app at that path. `src/lib/story.js` runs the scroll-driven particle film (lazy-loaded three.js) and the number count-up; `src/lib/useStory.js` starts it for either page. `src/styles/portfolio.css` holds the page styles. The AI assistant (`src/components/AssistantChat.jsx` + `worker/assistant.js`, served by the Cloudflare Worker in `worker/index.js`) answers from `src/data/` and the résumé Markdown.

### How to update the site

#### Update page copy and metrics

Edit `src/pages/Portfolio.jsx` (`work`, `projects`, `experience`) or `src/pages/CaseStudy.jsx` (the case study chapters; its title and link-preview text are in `worker/index.js`). Keep the same facts in `src/data/` and the résumé so the assistant and PDF agree with the page.

#### Update the particle film

Each chapter in `CaseStudy.jsx` carries `data-s="<n>"`; `build()` in `src/lib/story.js` returns one shape per chapter in the same order. `OFF`, `LIFT` and `SIZE` next to it place each shape, and `near(n)` in `frame()` names chapters by number, so update them when you add or remove one. Chapter 1 explains what Flexspring and an integration are; write every later line for a reader who knows only that.

#### Update Resume

Edit `public/docs/Resume-Shafiq-Imtiaz.md`, then run `npm run resume` to reprint the one-page PDF with headless Chrome (set `CHROME` if the binary is not `google-chrome`). Check it is still one page. The site links the PDF from the navbar and hero.

#### Update Avatar

Replace `public/docs/developer-avatar.jpg`.

#### Before committing

- Run `npm run build` — this runs prettier + vite build. Must pass.
- Use `workdir: "."` for all bash commands.

### Styling conventions

- Page styles live in `src/styles/portfolio.css`; tokens are the `:root` variables at its top: near-black, brand green `--acc`, and the pastels `--peach`, `--butter`, `--sky`, `--rose`, which are also the particle colours.
- Bricolage Grotesque throughout, heavy and tight for headings. JetBrains Mono is only for the assistant's small labels.
- The hero name is drawn by the particles at natural proportions, fitted to the empty `.area` above the pitch. Keep it modest (about 60% of the width): Shafiq found the full-screen version too big. Upright screens (any width) use the stacked layout, so check 980×1860 as well as 390×780 and 1440×900.
- Every animation has a `prefers-reduced-motion` fallback.

### Notes

- The build fails if GitHub cannot be read, because the assistant's knowledge comes from there. Anonymous requests are limited to 60 an hour (about one build uses half); use `GITHUB_TOKEN=$(gh auth token) npm run deploy` to avoid the limit.
- The particle engine is lazy-loaded from `Portfolio.jsx` so three.js never blocks first paint. Without WebGL the page gets the `flat` class and shows the name as text.
- `src/styles/theme.css` still supplies the `--theme-*` variables the assistant chat uses.
