# Plan: Two Ways to Get a Club Shirt Estimate

Step 2 of the shared ClubThread Quotes record. It builds on the [research](./), the [competitor notes](./competitors.md) and the [brand and positions](./brand-studio.md).

**Status, 2026-12-03:** AI draft by Claude for Minh's planning branch (`Minh-Planning`). Jivitesh's own plan is on `main` ([PR #12](https://github.com/JivExperimenters/group-business/pull/12)); the team merges one. Every line marked **Team: pending** still needs a decision from both of us. No app code is written yet.

**What A and B mean on this page:** the two versions of the site we will build and compare for the same task. [A is "Estimate Beside the Form" and B is "Date First, Three Steps"](#two-ways-to-do-the-same-task). They are not the two visual directions in the brand brief; we pick one look and use it for both versions.

## The Customer, the Task, the Finish Line

| | |
| --- | --- |
| **Customer** | Devon, a campus club treasurer (primary persona, a hypothesis from the research, not an interview). |
| **Goal** | Price about 40 event shirts and get something he can attach to a club funding request, before anyone prints anything. |
| **The one task** | Enter five shirt details, read an itemized demo estimate with a date check, and save the request. |
| **What he sees at the end** | A receipt with a reference like `CTQ-4F9A21C7`: one line per cost, the total and per-shirt price, "Standard" or "Rush" timing, status **Pending**, and the label **Demo Estimate, Pending Shop Confirmation**. After a reload, the same receipt is in **My Requests**. |
| **Who finds it** | Elena, the print shop estimator (secondary persona), sees it in **Shop Requests**, with rush orders flagged. |

Why this task: Boise State has student groups get a vendor quote approved **before** printing, starting four weeks ahead ([Boise State, checked 2026-11-16](https://boisestate.campusgroups.com/studentlife/buying-apparel-items/)). The printers we studied price an order for someone ready to buy, not for someone who must ask for the money first. NJIT's own rules are still unknown (see [Limits](#limits)).

## Brand Brief, Carried Forward

| Decision | Record |
| --- | --- |
| Name | ClubThread Quotes (research). |
| Promise | "Know what your club's shirts will cost, line by line, before you ask for funding." AI draft. **Team: pending.** |
| Character | Sage with an Everyperson base (research): explains why each cost exists, in student-budget words. |
| Voice | Clear, plain, upfront. AI draft. **Team: pending.** Example line: "Each screen is set up once, so this fee is the same for 12 shirts or 300." |
| Hero copy, identical in A and B | Headline: "Price your club's shirts before you ask for the money." Supporting line: "Five details give you an itemized demo estimate and a date check you can attach to a funding request. Nothing is printed or charged." Button: "Start Your Estimate". AI draft. **Team: pending.** |
| Visual direction 1 (research choice: Modernist) | Wim Crouwel, *Vormgevers* poster, 1968, [MoMA](https://www.moma.org/collection/works/8735). Viewed 2026-12-03: a visible square grid over a black top half, lettering built from grid cells, small type locked to the top-left. **Translation:** a faint grid behind the receipt, numbers aligned in one right-hand column, black and white with one accent color on the Save button. |
| Visual direction 2 (alternate: Postmodern) | April Greiman, *Does It Make Sense?* (Design Quarterly #133), 1986, [MoMA](https://www.moma.org/collection/works/172729). Viewed 2026-12-03: a long fold-out in one blue ink on cream, photo, pixel type and small text layered over each other, a ruler strip along the bottom edge. **Translation:** a single-ink "print proof" look, overlapping receipt panels, the ruler strip reused as the event-date timeline. |
| How the two directions are used | Minh makes two hero previews with identical copy (task T1). The one we pick styles **both** A and B, so the A/B comparison changes only the flow. |
| Logo and style guide | Not made yet. A simple SVG wordmark and a live style guide page built from the same CSS variables (task T2). |

## Two Honest Reasons to Act

| Principle ([Cialdini](https://cialdini.com/principles)) | What is on the page | How it helps Devon | Limit |
| --- | --- | --- | --- |
| **Reciprocity** | The full itemized estimate, the date check and a one-line "why" under each cost, with no email, sign-up or contact form at any point. | He gets the answer he came for before we ask him for anything. | Effect not measured. |
| **Commitment** | Saving is optional; the estimate is useful without it. Once he chooses **Save This Request**, the receipt offers the next step that follows from it: "Print for Your Funding Request", and the reference to quote to the shop. | A small step he chose leads to the next one he already needs. | No pressure, timer or deadline. Effect not measured. |

Not used: reviews, "trusted by" counts, scarcity, countdowns, delivery guarantees, unlabeled prices. Every number on the page carries the demo label.

**Change from the research:** [brand-studio.md](./brand-studio.md) lists "Honest Transparency & Demo Labeling" as a persuasion element. Transparency is not one of Cialdini's principles, so it stays as a brand rule (every fee on its own line, every number labeled demo) and Commitment takes its slot. Minh approved (D4); Jivitesh pending.

## Demo Price Rules (Fictional, Same in A and B)

| Cost | Rule |
| --- | --- |
| Shirt blank, per shirt | Standard tee $4.00 · Heavyweight tee $6.00 · Long-sleeve tee $9.00 |
| Print, per color, per side, per shirt | $1.25 |
| Screen setup, once per color per side | $15.00 |
| Timing | Event 14 or more days away: **Standard**, $0. 7 to 13 days: **Rush**, +15% of the subtotal. Under 7 days or past: not saved, "Pick a date at least 7 days from today." |
| Limits | 12 to 300 shirts (12 matches the screen-print minimum seen at ooShirts). Front colors 1 to 4. Back colors 0 to 4. |

Where the rules come from: Custom Ink's quote form asks quantity, front colors and back colors, and its tips list "Rush options: 1-week (+15%) or 3-day (+30%)" ([Custom Ink, rechecked 2026-12-03](https://www.customink.com/quotes)). Standard delivery to Newark was 16 days out at Custom Ink and ooShirts on 2026-11-16, so 14 days is our demo cut-off. Bonfire still says "there's no upcharge for 2XL+ sizes" ([Bonfire, rechecked 2026-12-03](https://www.bonfire.com/custom/)), so the demo prices all sizes the same.

No quantity tiers: the setup fee already lowers the per-shirt price as the order grows (12 shirts with 2 front colors: $9.00 each; 100 shirts: $6.80 each). A print-price tier at 48 could make 48 shirts cost less in total than 47 (for example, $1.25 dropping to $0.90 per color: $335.50 for 47, $308.40 for 48), which reads like a bug in a demo.

## Two Ways to Do the Same Task

Same customer, same five details, same prices, same receipt, same saved data, same visual direction. **Only the order changes:** when the price and the date check appear.

| | **A: Estimate Beside the Form** | **B: Date First, Three Steps** |
| --- | --- | --- |
| Idea | One page. Form on the left, itemized estimate on the right, updating with every change. The date check appears once a date is entered. | Step 1 asks only the event date and answers at once: Standard, Rush or too soon. Step 2: shirt, quantity, colors. Step 3: the itemized estimate and Save. |
| Why it could work for Devon | His first question is "does it fit our budget?" He can switch 2 colors to 1 and watch the lines change, which is the Sage idea: the page shows why the price moves. | The deadline is the hard limit. He never prices an order that can't arrive in time. |
| Risk | He may price everything before noticing a rush charge. On a phone the estimate falls below the form. | The price stays hidden until Step 3, like the design-first flows we criticized. More clicks. Moving focus between steps is harder to get right for keyboard users. |
| Tools it needs | An `input` listener that re-runs the estimate; CSS grid, two columns on desktop and one on phones, with the total repeated under the Save button. | Three `<fieldset>` steps, one shown at a time; Next and Back buttons; focus moved to each step's heading; "Step 2 of 3" text. |
| Shared tools | Native form validation (`required`, `min`, `max`, `type="date"`), `quote.js` for the rules, `storage.js` for saving, `localStorage`, print CSS. No framework, no build step for the app pages. | |

```text
A: Estimate Beside the Form                 B: Date First, Three Steps
+---------------------+-------------------+  Step 1 of 3: When Is Your Event?
| Club name [Robotics]| DEMO ESTIMATE     |    Event date [2027-01-02]
| Shirt  [Standard]   | Blank 40 x $4.00  |    "Standard timing fits: 30 days away."
| Quantity [40]       |          $160.00  |    [Next]
| Front [2]  Back [0] | Front print $100  |  Step 2 of 3: Your Shirts
| Event date [01-02]  | Setup x2   $30.00 |    Club, shirt, quantity, front, back
|                     | Standard    $0.00 |    [Back] [Next]
| [Save This Request] | Total $290.00     |  Step 3 of 3: Review Your Estimate
|  Total $290.00      | $7.25 per shirt   |    (the same itemized lines)
+---------------------+-------------------+    [Back] [Save This Request]
| My Requests: CTQ-4F9A21C7 Pending $290 |
+-----------------------------------------+
```

**Which we expect to work better:** AI suggestion: **A**, because Devon's stated worry is the budget ("fit our $500 club budget" in the persona), and A answers it from the first field while still showing the date check before Save. **What would change our mind:** if peers using A save rush requests without noticing the rush line, or can't say the timing when asked, B's date-first order wins. Minh approved A (D3); his own reason and Jivitesh's prediction are still to come.

## User Stories, Steps and Expected Results

All checks are **planned, not run**. Each one runs the same way in A and B. "Today" means the day the check is run.

| # | Story | Steps | Expected result |
| --- | --- | --- | --- |
| S1 | As Devon, I want an itemized estimate from five details, so I can see what drives the price before I ask for funding. | 1. Open the version. 2. Club "Robotics Club", Standard tee, 40 shirts, front 2 colors, back 0, event date 30 days from today. 3. Read the estimate. 4. Change back colors to 1. | Blank $160.00, front print $100.00, screen setup $30.00, Standard $0.00, **total $290.00, $7.25 per shirt**, labeled Demo Estimate. After step 4: a back print line of $50.00 appears, setup becomes $45.00, **total $355.00** (exactly $65.00 more), $8.88 per shirt. |
| S2 | As Devon, I want to know right away whether my date fits standard printing, so I don't budget for shirts that can't arrive in time. | Same order as S1, trying event dates 30, 14, 13, 10 and 5 days from today. | 30 and 14: "Standard". 13 and 10: "Rush, +15%". At 10 days: rush line $43.50, **total $333.50**. 5 days: "Pick a date at least 7 days from today." and nothing can be saved. |
| S3 | As Devon, I want to save the request and print a receipt, so I can attach it to a funding form and find it again. | Finish S1 (back 0), press **Save This Request**, write down the reference, press **Print for Your Funding Request**, close the print preview, reload the page, open **My Requests**. | A receipt with a `CTQ-` reference, date saved, each cost line, total, Pending, and "Demo estimate, not an invoice". The print preview shows only the receipt. After reload, My Requests lists the same reference, $290.00 and Pending. The browser's Network tab shows no request sent on Save. |
| S4 | As Elena, I want every saved request in one list with rush orders flagged, so I can see which ones need press time first. | Save one request 30 days out in A and one 10 days out in B. Open **Shop Requests**. Reload it. Press **Clear Demo Data** and confirm. | Both requests listed newest first with reference, club, quantity, event date, total and an A/B tag; only the 10-day one shows **Rush**. Both are still there after reload. After clearing, the list says "No requests yet." |
| S5 | As Devon, I want clear messages when I miss or mistype something, so I can fix it without losing what I entered. | Fill S1's details, then empty the club name; then try quantities 5, 12.5 and 400; press Save after each. | The message names the field, for example "Quantity: enter a whole number from 12 to 300."; focus moves to that field; every other value stays; My Requests shows no new entry. 12 and 300 are accepted. |

**Essential:** S1 to S5, one feature each: estimate, date check, save and receipt, shop list, validation. Together they are the class's complete task: a visitor sends a request, sees a receipt, and the business can find it.

**Later, only if the essentials are done and checked:** a "Funding Approved" status the club can set; per-size counts (S, M, L…).

**Deferred:** real prices, payment, accounts, email or notifications, artwork upload, 2XL+ pricing, the shop changing a request's status, any server or database.

## What JavaScript Saves, and How to Find It After Reload

- **Where:** the browser's `localStorage` (a small key-value store each browser keeps per website), under the key `clubthread:requests:v1`, as a JSON list, newest first, at most 30. A and B use the same key, so the shop list shows requests from both.
- **Why that key name:** every project site under `jivexperimenters.github.io` shares one origin, so they share one `localStorage`. The `clubthread:` prefix keeps our data apart from the owner's other Pages sites.
- **One saved request:**

```json
{
  "reference": "CTQ-4F9A21C7",
  "savedAt": "2026-12-03T15:04:05.000Z",
  "version": "A",
  "club": "Robotics Club",
  "blank": "standard",
  "quantity": 40,
  "frontColors": 2,
  "backColors": 0,
  "eventDate": "2027-01-02",
  "timing": "standard",
  "lines": [
    { "label": "Blank: 40 x Standard tee", "cents": 16000 },
    { "label": "Front print: 2 colors x 40", "cents": 10000 },
    { "label": "Screen setup: 2 screens", "cents": 3000 }
  ],
  "totalCents": 29000,
  "status": "Pending"
}
```

- **Money in whole cents** (`29000`, not `290.00`), because JavaScript decimals drift (`0.1 + 0.2` is `0.30000000000000004`).
- **The lines are saved as shown,** so an old receipt keeps its numbers even if the demo prices change later.
- **Dates:** `"2027-01-02"` is compared as a local calendar day. `new Date("2027-01-02")` reads it as midnight UTC, which is the evening before in New Jersey and would move the 14-day cut-off by a day. S2's 13 and 14-day cases test this.
- **How to find it after reload:** **My Requests** on A and B, **Shop Requests** for the shop, or DevTools → Application → Local Storage → `https://jivexperimenters.github.io` → `clubthread:requests:v1`.
- **States to handle:** empty form; a missing or invalid field; date too soon; a valid estimate; saved (receipt with reference); storage blocked or full ("Couldn't save in this browser. Your estimate is still here; print it instead.", never a false success); unreadable saved data (message plus **Clear Demo Data**); empty shop list.
- **Reused code:** `storage.js` adapts `readRecords` and `saveRecord` from the class starter's [`prototype-storage.js`](https://github.com/kaw393939/is117-demo-days/tree/main/docs/public), changing the prefix to `CTQ-` and the key name.

## Where It Lives on GitHub Pages

| Page | Planned link |
| --- | --- |
| Version A | `https://jivexperimenters.github.io/group-business/app/a.html` |
| Version B | `https://jivexperimenters.github.io/group-business/app/b.html` |
| Shop Requests | `https://jivexperimenters.github.io/group-business/app/shop.html` |

Each app page ends with a small footer link to this record and the issues for its tasks.

The app pages are plain HTML, CSS and JavaScript in `public/app/`. VitePress copies `public/` into the published site as it is, so the docs site and the prototype deploy together with no new dependency. The rules in `quote.js` get small tests run with Node's built-in test runner (`node --test`), also no new dependency.

**Fix first (task T0):** main has two GitHub Pages workflows that both deploy on every push. On the last deploy (2026-11-16) the Jekyll one won and the VitePress one was cancelled; on 2026-12-03 the live site was Jekyll's plain render (`generator: Jekyll v3.10.0`), not the VitePress site. Jekyll would also publish `public/app/a.html` at a different address than VitePress. We keep one workflow before building.

## Three Planned Checks

**Keyboard check (planned).** Mouse unplugged, in both versions: Tab from the top reaches every field and button in the order they appear; each shows a visible focus ring; Enter on Save submits; an error moves focus to its field and is read out by a screen reader (`aria-describedby` and an `aria-live` message); in B, Next and Back move focus to the new step's heading; on Shop Requests, **Clear Demo Data** and its confirm dialog work from the keyboard. **Pass:** S3 finished with the keyboard only.

**Phone check (planned).** Chrome DevTools device mode at 375 × 667 px, then one real phone on the live GitHub Pages link: no sideways scrolling; buttons at least 44 px tall; the date field opens the phone's own date picker; in A the total is visible under the Save button; the receipt is readable without zooming. **Pass:** S3 finished on the real phone, then reload shows the request.

**Private data (plan).**
- The form has **no email, phone or person's name**. It asks only for a club name, with the hint "A made-up name is fine for this demo."
- Requests stay in that one browser's `localStorage`. Nothing is sent anywhere: the Network tab shows no request on Save (part of S3).
- Because the origin is shared with other `jivexperimenters.github.io` sites, we store nothing private there.
- **Clear Demo Data** deletes our key and nothing else.
- Screenshots in this public repo use made-up clubs only. Peers are recorded by GitHub username, with their permission.

## One Thing to Measure

**Time from opening the page to a saved request, and whether the peer can then state the per-shirt cost and the timing (Standard or Rush) within 15 seconds of seeing the receipt.** This reuses the check planned in the research.

- **Tool:** a phone stopwatch during the Build walkthroughs, with results in a table in [peer-feedback.md](./peer-feedback.md): peer, version, seconds to save, answered in 15 seconds yes or no, where they got stuck.
- **Optional online count:** GoatCounter can count named events sent from JavaScript ([docs, checked 2026-12-03](https://www.goatcounter.com/help/events)), for example `saved-a` and `saved-b`. It adds a third-party script, so we would add it only with a privacy note on the page. Not needed for class.

## AI Review, One Decision at a Time

Claude reviewed the research and this plan one decision at a time. **We read and answer each row before asking for any code.**

| # | Decision | AI suggestion (Claude, 2026-12-03) | Minh | Jivitesh |
| --- | --- | --- | --- | --- |
| D1 | Customer and task | Devon only; one task: estimate, date check, save. Elena only finds the request. | Approved, 2026-12-03 | Pending |
| D2 | What differs between [A and B](#two-ways-to-do-the-same-task) | Only the order: A shows the price beside the form; B asks the event date first and shows the price last. Copy, prices, data and visuals stay the same. | Approved, 2026-12-03 | Pending |
| D3 | Which version we expect to work better | [A, Estimate Beside the Form](#two-ways-to-do-the-same-task), because Devon's first worry is the budget. B wins instead if testers using A save rush requests without noticing the rush charge. | Approved A, 2026-12-03. Reason in his own words: not written yet. | Pending, with his own reason |
| D4 | Persuasion | Keep Reciprocity; replace "Honest Transparency" with Commitment. | Approved, 2026-12-03 | Pending |
| D5 | Where requests are stored | `localStorage`. The research mentions a SQLite queue, but GitHub Pages serves files only and cannot run a database. | Approved, 2026-12-03 | Pending |
| D6 | Price model | Three blanks, per-color print, per-screen setup, 15% rush, no quantity tiers. | Approved, 2026-12-03 | Pending |
| D7 | Pages deploy | Keep the VitePress workflow (`deploy.yml`) and remove the Jekyll one. | Approved, 2026-12-03 | Pending (he added the Jekyll workflow) |
| D8 | Personal data | No email or phone field at all. | Approved, 2026-12-03 | Pending |

## Who Builds and Who Reviews

Proposed in Minh's plan; to agree with Jivitesh. Each person designs, builds and tests, and nobody reviews their own task. Effort is in rough sittings.

| Task | Stories | Owner | Reviewer | Effort | Done when |
| --- | --- | --- | --- | --- | --- |
| T0 Keep one Pages workflow | | Jivitesh | Minh | 1 | One workflow runs on main; the live site shows the VitePress nav. |
| T1 Two hero previews, identical copy; team picks one | Brand | Minh | Jivitesh | 2 | Both previews viewed at desktop and phone width; choice and reason recorded here. |
| T2 Wordmark, CSS variables, live style guide page | Brand | Minh | Jivitesh | 2 | The style guide uses the same CSS file as A and B. |
| T3 `quote.js` rules and `node --test` tests | S1, S2, S5 | Jivitesh | Minh | 3 | Tests cover $290.00, $355.00, $333.50, days 13 and 14, quantities 5, 12, 12.5, 300, 400; reviewer recomputes one receipt by hand. |
| T4 `storage.js`, receipt, print CSS, My Requests | S3 | Minh | Jivitesh | 3 | S3 passes, including reload and the storage-blocked message. |
| T5 Version A page and its two-column layout | S1, S2, S5 | Jivitesh | Minh | 3 | S1, S2, S5 pass in A. |
| T6 Version B page, three steps with focus moves | S1, S2, S5 | Minh | Jivitesh | 3 | S1, S2, S5 pass in B. |
| T7 Shop Requests page and Clear Demo Data | S4 | Jivitesh | Minh | 2 | S4 passes. |
| T8 Keyboard and phone checks on B | All | Jivitesh (tester) | Minh (fixes) | 1 | Both checks recorded with what happened. |
| T9 Keyboard and phone checks on A | All | Minh (tester) | Jivitesh (fixes) | 1 | Both checks recorded with what happened. |
| T10 Real peer explains the task back (Plan) | | Minh | Jivitesh | 1 | Recorded below. |
| T11 Timed peer walkthrough of S3 in A and B (Build) | S3 | Jivitesh | Minh | 1 | Measurement table filled in. |

Totals: Jivitesh 11, Minh 12. If a task runs long, we move one review or check across and note it here.

### Team and Contributions to This Plan

| Member | GitHub | Contribution to the Plan |
| --- | --- | --- |
| Jivitesh Duddu | [@JivExperimenters](https://github.com/JivExperimenters) | Wrote his own plan, merged to `main` in [PR #12](https://github.com/JivExperimenters/group-business/pull/12); reviewing this plan's decisions and task split in [#13](https://github.com/JivExperimenters/group-business/issues/13); answered review issues #6 to #8 in [PR #9](https://github.com/JivExperimenters/group-business/pull/9), which this plan builds on. |
| Minh Nguyen | [@mnguyenht](https://github.com/mnguyenht) | Directed this AI draft on `Minh-Planning` ([#15](https://github.com/JivExperimenters/group-business/issues/15)) and approved decisions D1 to D8; owns the real-peer check ([#14](https://github.com/JivExperimenters/group-business/issues/14)); opened review issues #6 to #8 and retested the fixes on the live site. |

## Peer Explains the Task Back

**Done 2026-12-03** with a classmate outside the team; the full answer and its comparison are in [#14](https://github.com/JivExperimenters/group-business/issues/14#issuecomment-7390827782). The class asks for a real peer; an AI roleplay of Devon can suggest questions but does not count.

- **Task card to show the peer:** "You're the treasurer of a 40-member club. Your event is in three weeks. Find out what 40 two-color shirts would cost and save a request you could attach to a funding form."
- **Ask:** "In your own words: who is this for, what are they trying to get done, and what should they see at the end?"
- **It worked if they mention:** a club officer spending club money; an itemized estimate, not an order; the date check; a saved receipt or reference.

| Date | Peer (GitHub username, with permission) | Their explanation (short, their words) | What we changed |
| --- | --- | --- | --- |
| 2026-12-03 | A classmate (username to add, with permission) | "I need to find out how much money I need to set spend on the 40 shirts", "I make an itemized list of the prices", "I give that list to the student government", "if approved then I use the money to buy the shirts". Also: collect every member's size first, and compare bulk shirt companies. | Not decided yet. The date check and the saved receipt did not come up, and sizes came up twice; the proposed changes are listed in [#14](https://github.com/JivExperimenters/group-business/issues/14#issuecomment-7390827782). |

## Feedback That Shaped This Plan

| Feedback | What it changed here |
| --- | --- |
| [#7](https://github.com/JivExperimenters/group-business/issues/7) (Minh to Jivitesh): price front and back colors separately | Separate front and back fields; S1 checks that one back color adds exactly $65.00. |
| [#6](https://github.com/JivExperimenters/group-business/issues/6): Custom Ink's ranges are illustrative, not quotes | All prices here are our own fictional demo rules, labeled as such. |
| [#8](https://github.com/JivExperimenters/group-business/issues/8): keep `docs/` as history only | The task uses the Boise State quote-before-approval note from `docs/`, as context only. |

## Limits

- Devon and Elena are hypotheses. Nobody has interviewed a club treasurer or a print shop.
- NJIT's club purchasing rules are still unknown. NJIT's procurement manual returned "Access denied" (403) on 2026-12-03, so the receipt claims nothing about what NJIT accepts.
- All prices and timing rules are fictional and labeled demo.
- Requests live in one browser. They won't appear on another device, and clearing site data deletes them.
- Neither persuasion effect has been measured.

## AI Use

Claude (an AI assistant) drafted this page on 2026-12-03 from the README, competitors.md, brand-studio.md, peer-feedback.md, docs/index.md and the class Plan pages. It rechecked the Custom Ink quote page and Bonfire's custom page live, viewed the two MoMA records above, and tried NJIT's procurement manual (403) and Cooper Hewitt's Greiman record (blocked by a bot check, not attempted further). No form was submitted. The team's decisions are the rows marked pending above.

## Tracking Issues

Who did and reviewed what, as GitHub issues:

- **Research:** [#6](https://github.com/JivExperimenters/group-business/issues/6), [#7](https://github.com/JivExperimenters/group-business/issues/7), [#8](https://github.com/JivExperimenters/group-business/issues/8), opened by Minh and fixed by Jivitesh in [PR #9](https://github.com/JivExperimenters/group-business/pull/9).
- **Plan:** [#15](https://github.com/JivExperimenters/group-business/issues/15) Minh's draft · [#13](https://github.com/JivExperimenters/group-business/issues/13) Jivitesh's review of D1 to D8 and the task split · [#14](https://github.com/JivExperimenters/group-business/issues/14) real peer explains the task back · [PR #12](https://github.com/JivExperimenters/group-business/pull/12) Jivitesh's plan on `main`.
- **Build:** one issue per task, T0 to T11, opened once the task split is agreed.
