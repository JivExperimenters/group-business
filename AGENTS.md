# Working in This Repo

Notes for anyone, person or coding agent, picking up a task here. The plan is [plan.md](./plan.md): read the task's
row in its task table and the user story it names (S1 to S5) before changing code. The current app direction is D13
in issue [#35](https://github.com/JivExperimenters/group-business/issues/35).

## What Is Where

The repo is a VitePress site with a Vite + React + TypeScript + Tailwind app in `app/`. The app's multi-page build
outputs to `app/dist/`; the Pages workflow copies it into the VitePress artifact at `/group-business/app/`. Figtree is
bundled locally. Do not add CDN fonts, analytics, or other third-party requests.

| File | What it does | Owner (task) |
| --- | --- | --- |
| `app/src/lib/quote.js` | Price rules: `daysUntil`, `timingFor`, `validate`, `estimate`. | Jivitesh (T3, #23) |
| `app/src/lib/quote.test.js` | Contract tests for every rule, label and message. | Minh (T3 spec) |
| `app/src/lib/storage.js` + `storage.test.js` | Saves requests in this browser (`clubthread:requests:v1`). | Minh (T4, #24) |
| `app/src/components/` | Shared `QuoteFields`, `EstimateCard`, `Receipt`, `MyRequests`, `RequestItem` and shadcn-style primitives. | Shared |
| `app/src/pages/ShopPage.tsx` | Shop Requests list and Clear Demo Data. | Jivitesh (T7, #27) |
| `app/src/App.tsx` | Home, A, B, Shop and style-guide page assembly. | Shared |
| `app/src/styles.css`, `app/design-system/MASTER.md` | Warm campus tokens, responsive layout, components and print styles. | Minh (D13, #35) |
| `app/{index,a,b,shop,styleguide}.html` | Vite multi-page entry points preserving the published URLs. | Shared |
| `.github/workflows/deploy.yml` | Builds the app, then the docs site, and publishes the combined artifact. | Jivitesh (T0, #20) |
| `public/explorations/` | The two hero previews compared for the look. | Minh (T1, #21) |

## Commands

```bash
npm ci                       # install VitePress
npm --prefix app ci          # install the app
npm test                     # app's Node test suite
npm --prefix app run build   # emit the app to app/dist/
npm run docs:build           # build the docs site
npm run docs:dev             # run the docs site
npm --prefix app run dev     # run the app at Vite's local address
```

The GitHub Pages workflow combines `app/dist/` with `.vitepress/dist/app/` after both builds complete.

## Rules

- **Make the tests pass by changing `app/src/lib/quote.js`, never the tests.** If a test looks wrong, say so in #23.
- **Reuse shared React components and `storage.js`.** A, B and Shop must show the same estimate, receipt and list, so
  the A/B test compares order only (D2 in the plan).
- **A and B keep identical fields, copy and prices.** Change one, change both.
- **Every price is fictional and labeled as a demo.** No testimonials, counts, scarcity, countdowns or delivery promises.
- **No personal data fields** (email, phone, names of people). A club name is the only free text.
- Copy: no em dashes, no exclamation marks; headings, buttons and labels in Title Case.
- Dates: read `YYYY-MM-DD` as a local date, `new Date(y, m - 1, d)`. Money: whole cents.

## Workflow

One issue per task, one branch per issue, a PR that says `Closes #N`, and the other teammate reviews it
(see [#17](https://github.com/JivExperimenters/group-business/issues/17)). Record what was checked in the PR,
with real results, and in the Build record.
