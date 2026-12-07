# Working in This Repo

Notes for anyone, person or coding agent, picking up a task here. The plan is [plan.md](./plan.md): read the task's
row in its task table and the user story it names (S1 to S5) before changing code. Since D14
([#37](https://github.com/JivExperimenters/group-business/issues/37)), Minh builds the app's interface and Jivitesh
builds the logic and runs the checks.

## What Is Where

The repo has two parts:

- **The docs site** (VitePress) at the root: the research, plan and Build record.
- **The demo app** in `app/`: Vite, React, TypeScript, Tailwind and shadcn/ui, with its own `package.json`. It is
  published at `/group-business/app/`: `npm run docs:build` runs `scripts/build-docs.mjs`, which builds the app, builds
  the docs site and copies the app in. D13 in the plan says why.

No requests to other sites (fonts, CDNs, analytics): the font is bundled from npm.

| Path (under `app/`) | What it does | Owner (task) |
| --- | --- | --- |
| `src/lib/quote.js` | Price rules: `daysUntil`, `timingFor`, `validate`, `estimate`. Built; all 36 of its tests pass. Its types are in `quote.d.ts`. | Jivitesh (T3, #23) |
| `src/lib/quote.test.js` | The tests `quote.js` must pass. They describe every rule, label and message. | Minh (T3 spec) |
| `src/lib/storage.js` + `storage.test.js` | Saves requests in this browser (`clubthread:requests:v1`). | Minh (T4, #24) |
| `src/lib/format.ts`, `form.ts`, `rules.ts`, `types.ts` | Money and date text, the field list, a safe way to call `quote.js`, shared types. | Minh (T4, #24) |
| `src/components/quote/` | Shared parts for A, B and Shop: fields, errors, timing, estimate card, hero, receipt, My Requests. | Minh (T4, #24) |
| `src/components/ui/` | shadcn/ui components, added with the shadcn CLI. | Minh (T2, #22) |
| `src/index.css`, `design-system/MASTER.md`, `src/components/site/`, `src/pages/home.tsx`, `src/pages/styleguide.tsx` | Colors, type, logo, page shell, demo home page, live style guide. | Minh (T2, #22) |
| `src/pages/b.tsx`, `src/components/version-b/` | Version B: date first, three steps. | Minh (T6, #26) |
| `src/pages/a.tsx` | Version A: estimate beside the form. | Minh (T5, #25; moved by D14) |
| `src/pages/shop.tsx` | Shop Requests list and Clear Demo Data. | Minh (T7, #27; moved by D14) |

Outside `app/`: `public/explorations/` holds the two hero previews compared for the first look (T1, #21).
`scripts/build-docs.mjs` and `.github/workflows/deploy.yml` publish both parts (Jivitesh, T0, #20).

## Commands

```bash
npm ci && npm --prefix app ci   # install the docs site, then the app
npm test                        # the app's Node tests (quote.js and storage.js)
npm --prefix app run dev        # the app at http://localhost:5173/group-business/app/
npm --prefix app run build      # type-check and build the app into app/dist
npm run docs:build              # build the app and the docs site, combined in .vitepress/dist
npm run docs:dev                # the docs site only; the app is not part of it locally
```

## Rules

- **Make the tests pass by changing `quote.js`, never the tests.** If a test looks wrong, say so in #23.
- **Reuse `src/components/quote/` and `storage.js`.** A, B and Shop must show the same estimate, receipt and list, so
  the A/B test compares order only (D2 in the plan).
- **Build the look from `design-system/MASTER.md`** and the components in `src/components/ui/`. Need another shadcn
  component? Run `npx shadcn@latest add <name>` inside `app/`. Icons come from `reicon-react` only.
- **Ask in the task's issue before adding an npm package.**
- **A and B keep identical fields, copy and prices.** Change one, change both.
- **Every price is fictional and labeled as a demo.** No testimonials, counts, scarcity, countdowns or delivery promises.
- **No personal data fields** (email, phone, names of people). A club name is the only free text.
- Copy: no em dashes, no exclamation marks; headings, buttons and labels in Title Case.
- Dates: read `YYYY-MM-DD` as a local date, `new Date(y, m - 1, d)`. Money: whole cents.

## Shirt Editor Logic (#46)

- The editor is Version B only, agreed in #46; A stays unchanged for the comparison.
- Logic lives in `app/src/lib/design.js` and the design/update functions in `storage.js`; the contract is `design.d.ts` / `storage.d.ts`; components call these and never compute positions or prices themselves.
- To implement a task: fill in the stub bodies, run `npm test`, and when a todo test passes remove its `todo` option. Never change a test's assertions, names or inputs; if a test looks wrong, say so in #46.
- Keep the constants in `design.js` as they are unless #46 changes them.
- Shirt text typed in the editor is the one other free-text field allowed (besides the club name); still no personal data.

## Workflow

One issue per task, one branch per issue, a PR that says `Closes #N`, and the other teammate reviews it
(see [#17](https://github.com/JivExperimenters/group-business/issues/17)). Record what was checked in the PR,
with real results, and in the Build record. Merging to `main` publishes the docs site and the app.
