# GlassReady

A free study site for students preparing for DECA competitive events: role-plays, team case studies, cluster exams and Personal Financial Literacy. It is plain HTML, CSS and JavaScript, with no build step and no backend.

> Unofficial student-made study resource. Not affiliated with or endorsed by DECA Inc.

## What's inside

- **Dashboard:** readiness stats, a level breakdown, "up next" role-play, and per-topic progress.
- **Role-plays:** 12 original scenarios in a filterable bank (search, difficulty, topic, status, "Practice these"). Each session has a timed prep with notes and a timed presentation with a warning before time runs out. You answer in a **Speak** tab (Web Speech API, live transcript) or a **Type** tab, then score yourself on the 4 goals, check off presentation tips, and practice 5 judge follow-ups.
- **Flashcards:** 63 cards across 7 topics, with flip, shuffle, topic chips, "got it / still learning", and a "still learning only" mode.
- **Learn:** 7 study guides with vocabulary, formulas and calculators, a lesson search, and printable cheat sheets (per topic plus an all-topics one-pager).
- **Quizzes:** 70 questions. Pick one or more topics and a length, then "Practice these". Every answer comes with an explanation, and you can retry the ones you missed.
- **Event info:** night-before tips, nerves, what to bring, and a searchable 60-term glossary.
- **Settings:** display name, light/dark mode, reduce motion, timer lengths, warning time, speech language, backup/restore and reset.
- Dark-first blue-and-gold theme (Montserrat + Nunito Sans), a sidebar you can collapse, a mobile menu and keyboard shortcuts. Progress lives in `localStorage` with a try/catch fallback.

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
js/art.js         topic colors, line-art illustrations, icons, settings
js/app.js         router, sidebar, theme, dashboard/info/settings/progress/about
js/flashcards.js  js/roleplay.js  js/quiz.js  js/guides.js
data/*.js         all content
```

## Content note

All flashcards, scenarios, questions and explanations are original. Rates, deposit-insurance limits, tax brackets and contribution limits change, so check current official figures. Nothing here is financial advice.
