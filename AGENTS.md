# Working in This Repo

Notes for anyone, person or coding agent, picking up a task here. The plan is [plan.md](./plan.md): read the task's
row in its task table and the user story it names (S1 to S5) before changing code.

## What Is Where

The repo is a VitePress site. The demo app is plain HTML, CSS and JavaScript modules in `public/app/`. VitePress copies
`public/` as-is, so `public/app/b.html` is served at `/group-business/app/b.html`. No framework, no build step for the app,
no new npm packages, no requests to other sites (fonts, CDNs, analytics).

| File | What it does | Owner (task) |
| --- | --- | --- |
| `public/app/quote.js` | Price rules: `daysUntil`, `timingFor`, `validate`, `estimate`. Still a stub that throws. | Jivitesh (T3, #23) |
| `public/app/quote.test.js` | The tests `quote.js` must pass. They describe every rule, label and message. | Minh (T3 spec) |
| `public/app/storage.js` + `storage.test.js` | Saves requests in this browser (`clubthread:requests:v1`). | Minh (T4, #24) |
| `public/app/ui.js` | Shared rendering for A, B and Shop: errors, timing badge, estimate, receipt, My Requests. | Minh (T4, #24) |
| `public/app/style.css`, `logo.svg`, `styleguide.html`, `index.html` | Look, logo, live style guide, demo home page. | Minh (T2, #22) |
| `public/app/b.html`, `b.js` | Version B: date first, three steps. Built; the working example for A. | Minh (T6, #26) |
| `public/app/a.html`, `a.js`, `a.css` | Version A: estimate beside the form. Page and fields in place; wiring and layout are TODOs. | Jivitesh (T5, #25) |
| `public/app/shop.html`, `shop.js` | Shop Requests list and Clear Demo Data. Page in place; list is a TODO. | Jivitesh (T7, #27) |
| `public/explorations/` | The two hero previews compared for the look. | Minh (T1, #21) |

## Commands

```bash
npm ci              # install (VitePress only)
npm test            # Node's built-in test runner on public/app/*.test.js
npm run docs:dev    # local site; the app is at /group-business/app/
```

`npm test` shows the 36 `quote.js` tests failing until T3 is built. That is expected; the storage tests pass.

## Rules

- **Make the tests pass by changing `quote.js`, never the tests.** If a test looks wrong, say so in #23.
- **Reuse `ui.js` and `storage.js`.** A, B and Shop must show the same estimate, receipt and list, so the A/B test
  compares order only (D2 in the plan).
- **A and B keep identical fields, copy and prices.** Change one, change both.
- **Every price is fictional and labeled as a demo.** No testimonials, counts, scarcity, countdowns or delivery promises.
- **No personal data fields** (email, phone, names of people). A club name is the only free text.
- Copy: no em dashes, no exclamation marks; headings, buttons and labels in Title Case.
- Dates: read `YYYY-MM-DD` as a local date, `new Date(y, m - 1, d)`. Money: whole cents.

## Workflow

One issue per task, one branch per issue, a PR that says `Closes #N`, and the other teammate reviews it
(see [#17](https://github.com/JivExperimenters/group-business/issues/17)). Record what was checked in the PR,
with real results, and in the Build record.
