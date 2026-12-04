# PFL Role-Play Prep

A free study site for students preparing for Personal Financial Literacy role-play events. It is plain HTML, CSS and JavaScript, with no build step and no backend.

> Unofficial student-made study resource. Not affiliated with or endorsed by DECA Inc.

## What's inside

- **Role-plays:** 12 original scenarios. Each has a 10-minute prep timer with notes, a 10-minute presentation timer that warns at 2 minutes left, and a typed or spoken response (Web Speech API). Afterward you get a self-scoring checklist, presentation tips and 5 judge follow-up questions.
- **Flashcards:** 63 cards across 7 topics. Cards flip, and you can shuffle, filter by topic, mark "got it / still learning" and watch a progress bar.
- **Study guides:** one guide per topic with vocabulary, formulas and mini calculators, plus printable cheat sheets.
- **Quizzes:** 70 questions (10 per topic) plus a mixed mode. You get instant feedback, explanations and a "retry missed" option.
- **Info and glossary:** tips for the night before, nerves and what to bring, plus a 60-term glossary you can search.
- Light/dark mode, a sidebar you can collapse, a mobile menu and keyboard shortcuts. Progress saves to `localStorage`, and the site still works when storage is blocked.

## Run it locally

Option 1: double-click `index.html`. Everything works except speech-to-text, which browsers only allow on `http://localhost` or `https://`.

Option 2 (recommended): serve the folder.

```powershell
npx http-server . -p 8080
```

or, with Python:

```powershell
python -m http.server 8080
```

Then open http://localhost:8080. For speech-to-text, use Chrome or Edge (Safari also works) and allow the microphone.

## Deploy for free

**GitHub Pages**
1. Create a public GitHub repo and upload the contents of this folder (`index.html` at the top level).
2. Go to repo **Settings → Pages**, set *Source* to "Deploy from a branch", choose `main` and `/ (root)`, then save.
3. Your site will be live at `https://<username>.github.io/<repo>/` within a minute or two.

**Netlify**
1. Go to app.netlify.com/drop.
2. Drag this folder onto the page. You get a live `https://….netlify.app` link right away.
3. (Optional) Connect the GitHub repo instead, so every push redeploys. There's no build command, and the publish directory is `/`.

Both give you HTTPS, which speech-to-text needs.

## Adding content

All content lives in `data/` as plain JavaScript arrays and objects. Copy an entry and edit it:

| File | What it holds |
|---|---|
| `data/flashcards.js` | `PFL_TOPICS` and `PFL_FLASHCARDS` (`id`, `topic`, `term`, `def`) |
| `data/scenarios.js` | `PFL_SCENARIOS` (`goals`: 4 items, `followUps`: 5 `{q, tip}`) |
| `data/quizzes.js` | `PFL_QUIZZES[topic]` (`q`, `o`: 4 options, `a`: correct index, `x`: explanation) |
| `data/guides.js` | `PFL_GUIDES[topic]` (sections, vocab, formulas, notes, cheat bullets) |
| `data/glossary.js` | `PFL_GLOSSARY` (`[term, meaning]`) |

The data files are `.js` rather than `.json` so the site also works when opened directly from disk (browsers block `fetch` on `file://`).

## File structure

```
index.html        page shell, sidebar, footer
css/styles.css    themes, layout, print styles
js/storage.js     localStorage wrapper (try/catch with in-memory fallback)
js/utils.js       helpers + accurate countdown timer
js/app.js         router, sidebar, theme, home/info/about/progress pages
js/flashcards.js  js/roleplay.js  js/quiz.js  js/guides.js
data/*.js         all content
```

## Content note

All flashcards, scenarios, questions and explanations are original. Rates, deposit-insurance limits, tax brackets and contribution limits change, so check current official figures. Nothing here is financial advice.
