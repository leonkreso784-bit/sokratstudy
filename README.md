# Sokrat Study

**A free, interactive study platform for university students.** Flashcards, quizzes, fill-in-the-blank, worked
exercises, a map game and your own study materials, all in one place, all free, and no sign-up needed to start.

[![Live](https://img.shields.io/badge/live-www.sokratstudy.com-4f46e5?style=flat-square)](https://www.sokratstudy.com)
[![CI](https://img.shields.io/github/actions/workflow/status/leonkreso784-bit/sokratstudy/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/leonkreso784-bit/sokratstudy/actions/workflows/ci.yml)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue?style=flat-square)](./LICENSE)
[![Contributions welcome](https://img.shields.io/badge/contributions-welcome-22c55e?style=flat-square)](./CONTRIBUTING.md)

👉 **Try it:** [www.sokratstudy.com](https://www.sokratstudy.com) · 🤝 **Want to help?** Read [CONTRIBUTING.md](./CONTRIBUTING.md)

<p align="center">
  <a href="https://www.sokratstudy.com">
    <img src=".github/media/hero.png" alt="Sokrat Study on a phone: the home screen, the study text, flashcards in the dark theme, a quiz question and a short animated video" width="100%">
  </a>
</p>

---

## Why this exists

Studying for university exams is mostly the same loop: read the material, test yourself, find the gaps, repeat.
Most tools do one part of that loop, cost money, or need an account before you see anything. Sokrat puts the whole
loop in one place, for free, and you can start without an account.

It started at one faculty in Opatija, Croatia, and now covers **64 subjects at 3 faculties** (Faculty of Tourism and
Hospitality Management, Faculty of Law Rijeka, and Faculty of Maritime Studies Rijeka). The longer-term goal is a
platform where **any student can build and share study material for any course**, with AI doing the heavy lifting.

## What you can do on it

| Mode | What it does |
| --- | --- |
| 📚 **Learn** | full study text for every lesson, with images and math (KaTeX) |
| 🎴 **Flashcards** | active recall with progress tracking |
| ❓ **Quiz** and ✏️ **Fill-in-the-blank** | instant feedback, checked so the answer can't be guessed from the wording |
| 🧮 **Exercises** | 7 auto-graded exercise types for quantitative subjects (numeric, journal entries, ratios…) |
| 🎬 **Short videos** *(hidden for now)* | 30–60 s videos with narration, music and animated characters, generated **from data**, not filmed |
| 🗂️ **My materials** | build your own study sets, by hand or through your own AI assistant (MCP connector) |
| 🗺️ **Blind maps** | visual geography practice |
| ☁️ **Sync** | optional account, so progress follows you across devices. Works offline as a PWA |

Interface in **English and Croatian** (Italian and German in beta). Light and dark themes. Built phone-first.

## How it's built

- **Frontend:** vanilla JavaScript, HTML and CSS. **No framework and no build step**: what's in the repo is what the
  browser runs. Tailwind v4 is used through its CLI, and the generated CSS is committed.
- **Backend:** [Supabase](https://supabase.com): Postgres with Row-Level Security, Auth, Storage and Edge Functions.
  The browser talks to it directly with the public key, and RLS decides what is allowed. Privileged work runs only
  in Edge Functions.
- **Hosting:** Vercel, as a static site. A push to `main` is a production deploy.
- **Content is data:** every subject is a JSON-shaped file validated against a JSON Schema (`schema/`). Videos are
  data too: a scene list that our player draws.
- **Tests:** Playwright on real iPhone viewport sizes (phones are a measured surface), unit tests with `node:test`,
  and about 30 automated guards (`npm run preflight`) for things like contrast, CSP, i18n, cache tokens and docs.

```mermaid
flowchart LR
    U["📱 Browser<br/>vanilla JS, no build"] -->|"public key + RLS"| DB[("Supabase<br/>Postgres")]
    U -->|"fallback"| F["data/*.json<br/>in the repo"]
    U -->|"user token"| EF["Edge Functions<br/>privileged work"]
    EF --> DB
    AI["🤖 Your AI assistant"] -->|"MCP connector"| MCP["MCP endpoint<br/>drafts only"]
    MCP --> DB
    V["Vercel<br/>static hosting"] -.->|"serves"| U
```

Much of the code is written together with an AI pair programmer (Claude Code). Every change, human or AI, goes
through the same tests, guards and review.

## Run it locally

You need **Node 24** (see `.nvmrc`) and Git.

```bash
git clone https://github.com/leonkreso784-bit/sokratstudy.git
cd sokratstudy
npm ci
git config core.hooksPath .githooks   # enables the repo's git hooks
npm run serve:test                    # → http://localhost:5050
```

The site works out of the box. It reads the public catalog from the production database with the public key,
falling back to the files in `data/`. You don't need any secrets to work on the frontend or the content.

Useful commands:

```bash
npm run verify             # catalog integrity
npm run test:unit          # unit tests
npm run typecheck          # type-check the JS (no build)
npx playwright test tests/<file>.spec.js   # the browser tests that touch what you changed
npm run bump               # REQUIRED after changing any css/*.css, js/*.js or data*.js (cache tokens)
npm run build:css          # REQUIRED after changing CSS (regenerates the committed bundle)
```

## Project layout

```text
index.html, *.html     pages (the app is one page, index.html, with sections)
js/                    app code: loader.js loads named packages per route
css/                   styles; css/app.css is the manifest for styles.bundle.css
data/                  subject content (catalog.js is the single source of truth)
schema/                JSON Schema for content
supabase/              SQL for the database (RLS, RPCs, buckets) + Edge Functions
scripts/               guards, generators, migrations
tests/                 Playwright specs + tests/unit
docs/                  documentation (mostly in Croatian). Start at docs/README.md
```

## Where Sokrat is going

Sokrat started as flashcards for one faculty. Where it's heading is bigger: **a social network for learning**.
Think of a feed like X or TikTok, except everything in it helps you learn.

- **A feed of short videos and posts made from real study material**, one idea per post, under a minute.
- **Follow subjects, classmates and creators**, and share the material you've made.
- **Jump from anything in the feed straight into flashcards or a quiz** on that exact topic.
- **Learn together**: streaks, challenges and friendly competition.

What exists today: the study modes, 64 subjects, your own materials (also through your AI assistant), and
168 short videos generated from data (currently hidden on the site). Subject communities are what's next.

## Bring your own ideas

You don't have to wait for an issue. If you'd build something differently, see a feature that's missing, or have
an idea for how studying could feel more like scrolling and less like homework, **pitch it**: open an
[issue](https://github.com/leonkreso784-bit/sokratstudy/issues/new?template=feature_request.yml) or start a
[discussion](https://github.com/leonkreso784-bit/sokratstudy/discussions). Some of the best ideas for this project
will come from people who aren't me.

Prefer a small, concrete start? There are issues labelled
[`good first issue`](https://github.com/leonkreso784-bit/sokratstudy/labels/good%20first%20issue).

## Contributing

Help is very welcome: code, design, ideas, content, testing or translations. Start with
**[CONTRIBUTING.md](./CONTRIBUTING.md)**. For anything bigger than a small fix, open an issue or a discussion first,
so we can agree on the approach before you spend time on it.

The internal docs and most commit messages are in Croatian. That's fine: issues and PRs in English are welcome, and
you'll get answers in English.

Everyone taking part is expected to follow the [Code of Conduct](./CODE_OF_CONDUCT.md). Found a security problem?
Please read [SECURITY.md](./SECURITY.md) and report it privately.

### Contributors

Thank you to everyone who has helped build Sokrat! 💙

<a href="https://github.com/leonkreso784-bit/sokratstudy/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=leonkreso784-bit/sokratstudy" alt="Contributors to Sokrat Study" />
</a>

New contributors show up here automatically once their first pull request is merged.

## License

The **code** is licensed under the **GNU Affero General Public License v3.0**. See [LICENSE](./LICENSE). In short:
you may use, study, change and share it, but if you run a modified version as a public website, you must publish your
source code under the same license.

The **study content** (`data/`, subject material, videos and narration), the **Sokrat Study name and logo**, and other
**images in `assets/`** are **not** covered by the AGPL. All rights reserved. See [NOTICE](./NOTICE).

## Contact

Maintainer: **Leon Kreso**, a student and self-taught developer from Opatija, Croatia.
Questions, ideas, bug reports: open an issue, or email [sokrat@sokratstudy.com](mailto:sokrat@sokratstudy.com).

If Sokrat helped you study, a ⭐ helps other students find it.
