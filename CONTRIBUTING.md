# Contributing to Sokrat Study

Thanks for wanting to help. Sokrat is a free study platform used by real students before real exams, so the bar is:
**it must keep working**. Every change goes through tests and review, and that's what lets us move fast without
breaking things for people the night before an exam.

## Ways to help

- **Code:** frontend (vanilla JS/CSS), accessibility, performance, tests, Supabase (SQL/RLS).
- **Design:** UI polish, illustrations for the video character library, icons.
- **Content:** fixing mistakes in subject material, quiz questions or translations (EN ⇄ HR).
- **Testing:** use the site on your phone and open issues for anything broken or confusing.

New here? Pick an issue labelled
[`good first issue`](https://github.com/leonkreso784-bit/sokratstudy/labels/good%20first%20issue). For anything
bigger than a small fix, **open an issue first** so we agree on the approach before you spend time on it.

## Setup

```bash
git clone https://github.com/<you>/sokratstudy.git   # your fork
cd sokratstudy
nvm use                                # Node 24 (.nvmrc)
npm ci                                 # dependencies are pinned exactly; use npm ci, not npm install
git config core.hooksPath .githooks    # repo git hooks
npm run serve:test                     # → http://localhost:5050
```

No secrets are needed for frontend or content work. The site reads public data with the public key.

## Workflow

1. Create a branch from `main` (`feat/…`, `fix/…`, `docs/…`).
2. Make a focused change. One topic per PR is much easier to review.
3. Run the checks below.
4. Open a PR against `main` and describe **what** changed, **why**, and **how you checked it** (with screenshots for UI).
5. The maintainer reviews and merges. **Merging to `main` deploys to production**, so please be patient with reviews.

## Checks before you open a PR

```bash
npm run verify                              # catalog integrity
npm run test:unit                           # unit tests
npm run typecheck                           # JS type-check
npx playwright test tests/<relevant>.spec.js  # browser tests for what you touched (iPhone sizes)
```

If you want to run everything at once, use `npm run preflight`. One of its checks, `check:names`, reads a private
list that only the maintainer has, so in your clone run it as:

```bash
CHECK_NAMES_SKIP=1 npm run preflight
```

That skips only the names check, and the maintainer runs it before merging. When an issue says "`npm run preflight`
passes", this is the command it means.

CI runs the full set on your PR. One job, **"Authed admin suite"**, needs secrets for our staging database that PRs
from forks don't get, so **it will fail on fork PRs. That's expected.** The maintainer runs it before merging.

## House rules (the ones that bite)

These come from real bugs. Each one has a guard in CI, so breaking one fails the build.

1. **Cache tokens.** After changing any `css/*.css`, `js/*.js` or `data*.js`, run **`npm run bump`**. Assets are
   cached for a year, and without a bump your change is invisible in production.
2. **CSS bundle.** After changing CSS, run **`npm run build:css`** and commit `styles.bundle.css`.
3. **No frameworks, no build step.** Plain JS that the browser runs as-is. Libraries are fine when vendored or loaded
   from a CDN with a pinned version and SRI hash.
4. **Escape everything that comes from data.** Any text from content or users that goes into `innerHTML` must go
   through `SokratBlocks.esc` (icons through `safeIcon`, URLs through `safeUrl`). No exceptions.
5. **No inline scripts or `on*=` attributes** in HTML. The CSP forbids them.
6. **No user-visible text hard-coded in JS/HTML.** It goes through `js/i18n.js` (English + Croatian).
7. **New features load as packages.** Add your file to a package in `js/loader.js`, don't add a `<script>` tag to
   `index.html`.
8. **Dependencies are pinned exactly.** No `^` or `~` versions.
9. **Phones are measured.** The phone tests (`tests/phone.spec.js`) must stay at zero findings. Don't fix layout by
   eye, measure it.
10. **Math in content** uses `\( … \)` or `\[ … \]`, **never** a single `$` (that's currency).

The *why* behind each guard is written at the top of its script in `scripts/`.

## Content contributions

- Content lives in `data/<subject>/` and must pass `npm run validate:content <id>` and `npm run validate:schema <id>`.
  The schema is documented in `docs/architecture/CONTENT_SCHEMA.md`.
- After editing a subject that's mirrored to the database, run `npm run export:json <id>`.
- Only add material you have the right to share. Write it in your own words, and **don't copy** textbooks or other
  people's notes. Study content is not under the AGPL (see [NOTICE](./NOTICE)). By contributing content, you agree it
  may be used on Sokrat Study.

## Security

- **Never commit secrets.** `.env` is git-ignored. If you find a vulnerability, **don't open a public issue**. See
  [SECURITY.md](./SECURITY.md).
- The browser only ever has the public key, and Row-Level Security in the database decides what's allowed.
  Changes to RLS, RPCs or Edge Functions get extra-careful review.

## AI-assisted contributions

Using AI tools is fine, and the maintainer uses them heavily too. But **you** are responsible for the PR: understand
every line, run the checks, and say in the PR description that AI helped.

## Language

Internal docs and many commit messages are in Croatian. Issues, PRs and commit messages in **English** are welcome,
and you'll get answers in English.

## Code of conduct

Be kind, be specific, assume good intent. Critique code, not people. The full text is in
[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) (Contributor Covenant 2.0).

## License

By contributing code, you agree that your contribution is licensed under the project's license,
**GNU AGPL v3.0** ([LICENSE](./LICENSE)).
