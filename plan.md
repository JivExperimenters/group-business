# ClubThread Quotes — Group Business Plan (IS117-007 Review 2)

**Repository:** [JivExperimenters/group-business](https://github.com/JivExperimenters/group-business) · **Live Site:** [jivexperimenters.github.io/group-business](https://jivexperimenters.github.io/group-business/)  
**Version A Demo (Live after deploy):** [jivexperimenters.github.io/group-business/version-a.html](https://jivexperimenters.github.io/group-business/version-a.html)  
**Shared Pricing & Storage Module:** [`public/quote-shared.js`](https://github.com/JivExperimenters/group-business/blob/main/public/quote-shared.js)  
**Team Members:** **Jivitesh Duddu (`@JivExperimenters`)** & **Minh Nguyen (`@mnguyenht`)**

> **Demo Estimate Notice:** All prices shown in ClubThread Quotes are **demo estimates** for classroom testing, not live print-shop quotes. No real payment or personal contact information is collected.

## 1. Customer, Goal, Finish State & Two Ways to Finish the Same Task

* **Customer (from our shared research):** **Devon, 21 — Campus Club Treasurer** (requesting 12–100+ matching event shirts for a campus hackathon or club event).
* **Goal:** Estimate an honest per-shirt and total club budget quickly without hidden screen-setup fees and confirm whether the event date fits a standard ~2-week turnaround window.
* **What Devon Sees When Finished:** An itemized **`DEMO ESTIMATE`** receipt (blank cost, quantity-tier discount, extra ink-color fee, `$0.00` hidden setup fee, per-shirt cost, turnaround feasibility badge, and total) plus a saved quote reference (`QT-1001`) that reloads in the **Saved Demo Quote Queue**.

### Comparing Two Versions (Each Teammate Owns One Version)

| Dimension | Version A (Owner: `@JivExperimenters`): Single-Page 4-Field Quote Form + Instant Itemized Receipt | Version B (Owner: `@mnguyenht`): Teammate's Alternate Quote Flow *(Layout Finalized by `@mnguyenht`)* |
| --- | --- | --- |
| **How Devon Finishes the Task** | Enters 4 fields (*Garment Blank, Quantity, Ink Colors 1–4, Event Date Needed*) + fictional demo club name on one calm light-mode page while watching the itemized **`DEMO ESTIMATE`** receipt update live, then clicks **Save Demo Quote**. | Uses an alternate flow built and designed by `@mnguyenht` (such as a 3-Step Guided Quote Wizard or Clickable Quantity-Tier Picker) that finishes at the exact same itemized **`DEMO ESTIMATE`** receipt and saved quote reference. |
| **Tools & Shared Code** | GitHub Pages + VitePress + standalone HTML/CSS/JS (`public/version-a.html`) reusing `public/quote-shared.js` and `localStorage` (`clubthread_quotes_v1`). | GitHub Pages + VitePress + HTML/CSS/JS (`public/version-b.html`) reusing the same `public/quote-shared.js` pricing, validation, and `localStorage` key. |
| **Scope & Brand Carry-Forward** | Simple light Modernist palette (`#f8fafc` / `#ffffff`), Sage + Everyperson tone, and two honest persuasion elements: explicit **`DEMO ESTIMATE`** badge (`$0.00` hidden fees) and transparent `< 14 days` rush warning. | Carries the same brand voice, demo pricing rules, and honest turnaround warning while letting classmates compare which interaction flow causes less hesitation. |

## 2. Four User Stories, Steps, Expected Results & Browser Storage Plan

| ID & User Story | Steps | Expected Result (Observable Check) |
| --- | --- | --- |
| **US-1: Fast Itemized Club Estimate**<br>*As Devon, I want to pick a garment blank, quantity, and ink colors and immediately see the per-shirt and total demo cost.* | 1. Open `version-a.html`.<br>2. Select **Ringspun Soft Tee (`$9`)**, enter **Quantity `40`** (`25–47` tier `-10%`), and pick **2 Ink Colors** (`+$1.50/shirt`). | Receipt updates live to show `$360.00` blanks, `-$36.00` tier discount, `+$60.00` ink fee, `$0.00` hidden fees, **`$384.00` total (`$9.60/shirt`)**, labeled **`DEMO ESTIMATE`**. |
| **US-2: Turnaround Feasibility Check**<br>*As Devon with a tight campus event deadline, I want an upfront warning if my event is under 14 days away.* | 1. Choose an Event Date **10 days** from today.<br>2. Then change it to **21 days** from today. | 10-day date displays an amber **Rush Warning (`< 14 days`)**; 21-day date displays a green **Standard Turnaround Feasible** badge. |
| **US-3: Catch Invalid Entries Honestly**<br>*As Devon, I want clear error messages if I forget the club name or type an invalid quantity (`< 12`) or past date.* | 1. Leave club name blank and enter quantity `5`.<br>2. Click **Save Demo Quote**. | Submission is blocked and an accessible `role="alert"` box lists each specific fix needed. |
| **US-4: Save Demo Quote & Find It After Reload**<br>*As Devon preparing for a student senate budget meeting, I want my saved quote reference and total to still be there after I reload the page.* | 1. Submit a valid demo quote (e.g., `NJIT Hackathon Demo`).<br>2. Copy the generated reference (`QT-1001`) and total (`$384.00`).<br>3. Reload the browser page and type `QT-1001` into **Find Saved Quote**. | `QT-1001` and its exact total (`$384.00`), club name, blank, quantity, and turnaround status reappear from `localStorage`. |

### What JavaScript Saves & How Reload Finds It
* **Key:** `localStorage.getItem("clubthread_quotes_v1")` (JSON array of saved demo quote objects).
* **Fields Saved:** `{ reference: "QT-1001", version, clubName, blankName, qty, inkColors, eventDate, tierLabel, perShirtCents, totalCents, isRush, turnaroundStatus, createdAt }`.
* **After Reload:** On page load, `renderQueue()` reads `clubthread_quotes_v1` and displays every saved quote; typing `QT-1001` into the reference filter box highlights/filters that exact record.

## 3. Team Division (Every Task Has an Owner & a Different Reviewer)

| Teammate & GitHub | Role & Contributions | Owned Tasks | Reviews / Tests (Different Reviewer) |
| --- | --- | --- | --- |
| **Jivitesh Duddu (`@JivExperimenters`)** | **Version A Design/Dev, Repo & Shared Pricing Logic** — Set up `JivExperimenters/group-business` + VitePress/Pages, audited Custom Ink & Printful, built `public/quote-shared.js`, `public/version-a.html`, and drafted `plan.md`. | • Version A UI design & HTML/CSS/JS (`public/version-a.html`)<br>• Shared pricing/validation/storage module (`public/quote-shared.js`)<br>• Custom Ink & Printful research | • Reviews & tests Minh's **Version B** PRs, Bonfire research updates, keyboard/phone checks, and uncoached peer walkthrough. |
| **Minh Nguyen (`@mnguyenht`)** | **Version B Design/Dev & Co-QA** — Audits Bonfire & club quote patterns, designs and codes Version B (`public/version-b.html`), and runs uncoached peer testing on Version A. | • Version B UI design & HTML/CSS/JS (`public/version-b.html`)<br>• Bonfire pricing audit & peer task explain-back check | • Reviews & tests Jivitesh's **Version A** (`version-a.html`), `quote-shared.js` math, `plan.md`, and keyboard/phone checks. |

* **Real Peer Explain-Back Check (Planned):** Before Build A/B closes, a real peer outside our pair explains Devon's quote task back to us in their own words so we can catch any confusing wording on the form or receipt.

## 4. AI Review Process, Accessibility, Privacy & Analytics Plan

* **Using AI One Decision at a Time:** We used AI to review our Custom Ink, Bonfire, and Printful research one decision at a time (customer → two versions → user stories → `localStorage` fields → shared JS). We revised suggestions before writing code—fixing a quantity gap between 72 and 100 (`48–99` at `-20%`), choosing simple light colors for Version A, and marking Version B as owned by `@mnguyenht` instead of inventing his layout.
* **Keyboard Check (Planned):** Navigate all 4 form inputs, the Save button, and the Saved Quote search box using only `Tab`, `Shift+Tab`, and `Enter`, verifying visible focus rings on every control.
* **Phone Check (Planned):** Test `version-a.html` and `plan.md` at `375px` width to verify the 2-column grid stacks cleanly to 1 column with `>= 16px` text, `>= 44px` tap targets, and zero horizontal scrolling.
* **Protecting Private Data:** Strictly **fictional demo club names only** — zero personal emails, phone numbers, real student IDs, or payment fields are requested or stored in `localStorage`.
* **One Thing Worth Measuring & Tool (Planned Only):** Measure **Quote-to-Save Completion Rate** (percentage of visitors who adjust the 4 fields and save a demo quote) using **Cloudflare Web Analytics** (free, cookie-free) once the final site launches.

## 5. Peer Feedback & Issue Log

* **Shared Repository Issues:** [github.com/JivExperimenters/group-business/issues](https://github.com/JivExperimenters/group-business/issues)
* Every incoming peer or teammate issue will be triaged here (*Fix / Investigate / Save for Later / Decline* with reasoning), linked by issue number in commits/PRs, and retested by the reviewer before closing.
