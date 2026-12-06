# Build A/B: Two Ways to Get an Estimate

**Team:** Jivitesh Duddu ([`JivExperimenters`](https://github.com/JivExperimenters)) and Minh Nguyen ([`mnguyenht`](https://github.com/mnguyenht)) ·
**Repository:** [JivExperimenters/group-business](https://github.com/JivExperimenters/group-business) ·
**Plan:** [Two Ways to Get an Estimate](./plan.md) · **Tracking issue:** [#31](https://github.com/JivExperimenters/group-business/issues/31)

**Status, December 6, 2026:** this working branch contains the Vite + React + TypeScript + Tailwind rebuild in `app/`,
including A, B, Shop Requests, the home page, and the style guide. The app's production build passes. The combined docs
build, Node tests, browser checks, teammate review, peer test, and launch choice are still pending. Every price shown is
a made-up demo price.

## Live Versions

These links work once the build branch is merged and the site redeploys.

| Page | Live link | Built? |
| --- | --- | --- |
| Version A: Estimate Beside the Form | [app/a.html](https://jivexperimenters.github.io/group-business/app/a.html) | Built in this branch; review and browser checks pending ([#25](https://github.com/JivExperimenters/group-business/issues/25)). |
| Version B: Date First, Three Steps | [app/b.html](https://jivexperimenters.github.io/group-business/app/b.html) | Built in this branch; review and browser checks pending ([#26](https://github.com/JivExperimenters/group-business/issues/26)). |
| Shop Requests | [app/shop.html](https://jivexperimenters.github.io/group-business/app/shop.html) | Built in this branch; review and browser checks pending ([#27](https://github.com/JivExperimenters/group-business/issues/27)). |
| Style Guide | [app/styleguide.html](https://jivexperimenters.github.io/group-business/app/styleguide.html) | Rebuilt in this branch from the warm-campus design system ([#35](https://github.com/JivExperimenters/group-business/issues/35)). |
| Hero previews | [Modernist](https://jivexperimenters.github.io/group-business/explorations/hero-modernist.html) · [Postmodern](https://jivexperimenters.github.io/group-business/explorations/hero-postmodern.html) | Built. Modernist chosen (D12, provisional). |

## The Task, and What Stays the Same

A club treasurer prices 40 club shirts, checks the event date fits, saves the request and finds it again after a
reload ([S1 to S5](./plan.md#user-stories-steps-and-expected-results)). A and B differ only in order (D2): A shows the
estimate beside the form as you type; B asks the event date first and shows the estimate last. The fields, copy,
prices, saved data and look are the same in both. A check in the browser confirmed A's six fields match B's exactly
(labels, hints and options).

## Repository and Setup

```bash
git clone https://github.com/JivExperimenters/group-business.git
cd group-business
npm ci
npm --prefix app ci
npm test                # quote and storage tests
npm run docs:build      # builds the app, then the docs site and combined output
npm run docs:dev        # run the docs site
npm --prefix app run dev # run the app directly during development
```

App source is in `app/src/`; quote and storage logic plus their test files are in `app/src/lib/`. The file map and
workflow are in [AGENTS.md](https://github.com/JivExperimenters/group-business/blob/main/AGENTS.md). Requests are saved
only in the visitor's browser under `clubthread:requests:v1`. Nothing is sent anywhere.

## Check Results

### Current React app branch

| Check | Run? | Result |
| --- | --- | --- |
| `npm --prefix app run build` | Run, December 6 | TypeScript check and Vite production build passed; five HTML entries and local font assets emitted. |
| `npm run docs:build` | Run, December 6 | App production build and VitePress build passed; combined output includes the five app pages under `.vitepress/dist/app/`. |
| `npm test` | Not run | Quote and storage tests have not been run against this branch. |
| A/B flows, Shop Requests, keyboard and 375px phone checks | Not run | Requires browser review of the rebuilt app; see [#28](https://github.com/JivExperimenters/group-business/issues/28) and [#29](https://github.com/JivExperimenters/group-business/issues/29). |
| Uncoached peer test and launch choice | Not run | Requires a student outside the team and both teammates' decisions; see [#30](https://github.com/JivExperimenters/group-business/issues/30) and [#31](https://github.com/JivExperimenters/group-business/issues/31). |

### Historical checks against the superseded plain-HTML app

The following notes predate the React rebuild and do not verify the current implementation.

| Check | Run? | Result |
| --- | --- | --- |
| `npm test`, December 6 | Run | 45 tests: **9 pass** (storage), **36 fail** (price rules). The 36 are expected to fail until T3 is built; they are the spec for it. |
| Price-rule tests against a reference version | Run, outside the repo | To be sure the tests themselves are right, Minh ran them against a throwaway `quote.js` kept outside the repo: all 36 passed. It was never committed. |
| S1 estimate in B | Run with the reference `quote.js`, local only | $290.00, $7.25 per shirt; with back 1, $355.00, $8.88. Matches the plan. **Re-run after T3.** |
| S2 date check in B | Run with the reference `quote.js`, local only | 30 and 14 days Standard, 13 and 10 days Rush, 10 days total $333.50, 5 days blocked with focus on the date. **Re-run after T3.** |
| S3 save, reload, find in B | Run with the reference `quote.js`, local only | Saved with a `CTQ-` reference, no network request on Save, listed after reload, Find by Reference narrows the list and says "No request with that reference." for a miss. Print CSS shows only the receipt (read from the stylesheet; a print preview was not opened). |
| S3 failure paths in B | Run | Full storage: "Couldn't save in this browser…", no receipt, list unchanged. Unreadable saved data: a message and Clear Demo Data, which removes only our key. |
| S4 Shop list | Not run | Needs T7. |
| S5 messages in B | Partly run | A too-soon date names the field and moves focus; fixing a field clears its message (a stale-message bug was found and fixed here). Quantities 5, 12.5 and 400 not yet tried in the page; the tests cover the rule. |
| Keyboard in B, Minh's own pass | Run | Tab reaches skip link, logo, Start Your Estimate, then the date. Typed the date, Enter to step 2, filled it, Enter to step 3, Save with Enter; focus lands on "Request Saved". |
| Phone width in B, Minh's own pass | Run at 375px | No sideways scroll; every button and field at least 44px tall. Home, style guide and both hero previews also fit at 375px. |
| Keyboard and phone in B, Jivitesh's check ([#28](https://github.com/JivExperimenters/group-business/issues/28)) | Not run | The teammate check of Minh's version. |
| Keyboard and phone in A, Minh's check ([#29](https://github.com/JivExperimenters/group-business/issues/29)) | Not run | Needs T5. |
| Version A, S1 to S5 | Not run | Needs T5. |

## Uncoached Peer Test

Not run yet ([#30](https://github.com/JivExperimenters/group-business/issues/30)). A student outside the team tries A
and B with no help, using the task above. We record what they did, where they stopped, and which version they finished
faster.

## Launch Choice

Not made yet. The plan predicted A (D3). We choose after the peer test, and each of us writes one reason here.

## Who Built What

| Piece | Built by | Checked by | Issue |
| --- | --- | --- | --- |
| Combined plan | Minh, from both plans | Jivitesh | [#19](https://github.com/JivExperimenters/group-business/issues/19) |
| One Pages workflow (T0) | Jivitesh | Minh | [#20](https://github.com/JivExperimenters/group-business/issues/20) |
| Hero previews (T1) | Minh | Jivitesh | [#21](https://github.com/JivExperimenters/group-business/issues/21) |
| Look, logo, style guide (T2) | Minh | Jivitesh | [#22](https://github.com/JivExperimenters/group-business/issues/22) |
| Price rules (T3) | Tests: Minh. Rules: Jivitesh | Each checks the other's half | [#23](https://github.com/JivExperimenters/group-business/issues/23) |
| Storage and shared UI (T4) | Minh | Jivitesh | [#24](https://github.com/JivExperimenters/group-business/issues/24) |
| Version A (T5) | Jivitesh (page markup from Minh) | Minh | [#25](https://github.com/JivExperimenters/group-business/issues/25) |
| Version B (T6) | Minh | Jivitesh | [#26](https://github.com/JivExperimenters/group-business/issues/26) |
| Shop Requests (T7) | Jivitesh (page markup from Minh) | Minh | [#27](https://github.com/JivExperimenters/group-business/issues/27) |
| React rebuild, design system, app build integration (D13) | Working branch implementation | Team review pending | [#35](https://github.com/JivExperimenters/group-business/issues/35) |

"Checked by" means the reviewer has approved the PR; until then it is planned.
