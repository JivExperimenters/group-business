# Build A/B: Two Ways to Get an Estimate 

**Team:** Jivitesh Duddu ([`JivExperimenters`](https://github.com/JivExperimenters)) and Minh Nguyen ([`mnguyenht`](https://github.com/mnguyenht)) ·
**Repository:** [JivExperimenters/group-business](https://github.com/JivExperimenters/group-business) ·
**Plan:** [Two Ways to Get an Estimate](./plan.md) · **Tracking issue:** [#31](https://github.com/JivExperimenters/group-business/issues/31)

::: tip Version B is the main version
[Version B: Date First, Three Steps](https://jivexperimenters.github.io/group-business/app/b.html) is the version we
launched, and the one we keep building on, including the shirt editor. Version A stays live only so the two can be
compared.
:::

**Status, December 7, 2026:** the app is a Vite, React, TypeScript, Tailwind and shadcn/ui project (D13,
[#35](https://github.com/JivExperimenters/group-business/issues/35)). Version A, Version B, Shop Requests and the style
guide are built on Jivitesh's price rules from [#36](https://github.com/JivExperimenters/group-business/pull/36), and
all 56 tests pass. Under D14 ([#37](https://github.com/JivExperimenters/group-business/issues/37)) Minh builds the
interface and Jivitesh owns the logic and reviews. A tester outside the team tried Version B twice, once before the
Rush and ink color fixes and once after, then tried Version A (see the Uncoached Peer Test below). For the launch choice, both of us
picked Version B. Every
price on every page is a made-up demo price.

## Live Versions

`deploy.yml` publishes these from main. It has been the only Pages workflow since #38 deleted the Jekyll one (T0,
[#20](https://github.com/JivExperimenters/group-business/issues/20)), which had been putting the unbuilt page live.

| Page | Live link | Built? |
| --- | --- | --- |
| Version A: Estimate Beside the Form | [app/a.html](https://jivexperimenters.github.io/group-business/app/a.html) | Built (T5, [#25](https://github.com/JivExperimenters/group-business/issues/25)). Kept for comparison. |
| Version B: Date First, Three Steps | [app/b.html](https://jivexperimenters.github.io/group-business/app/b.html) | **Main version.** Built (T6, [#26](https://github.com/JivExperimenters/group-business/issues/26)). |
| Shop Requests | [app/shop.html](https://jivexperimenters.github.io/group-business/app/shop.html) | Built (T7, [#27](https://github.com/JivExperimenters/group-business/issues/27)). |
| Style Guide | [app/styleguide.html](https://jivexperimenters.github.io/group-business/app/styleguide.html) | Built. Reads its colors live from the same `app/src/index.css` as the app. |
| Hero previews | [Modernist](https://jivexperimenters.github.io/group-business/explorations/hero-modernist.html) · [Postmodern](https://jivexperimenters.github.io/group-business/explorations/hero-postmodern.html) | Built. Modernist chosen (D12), then replaced by the warm campus look (D13). |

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
npm ci && npm --prefix app ci
npm test                   # price-rule and storage tests
npm --prefix app run dev   # then open http://localhost:5173/group-business/app/
npm run docs:build         # builds the app and the docs site into .vitepress/dist
```

The app is a Vite, React, TypeScript, Tailwind and shadcn/ui project in `app/`; the file map with owners is in
[AGENTS.md](https://github.com/JivExperimenters/group-business/blob/main/AGENTS.md). Requests are saved only in the
visitor's browser under `clubthread:requests:v1`. Nothing is sent anywhere.

## Check Results

| Check | Run? | Result |
| --- | --- | --- |
| `npm test`, December 7 | Run | 49 tests, **49 pass** (36 price rules, 13 storage), against Jivitesh's `quote.js` from #36. The 4 new storage tests (a `null` entry, a missing reference, wrong-case timing, blocked storage) failed before the fix. |
| `npm --prefix app run build` (type check, then build) | Run | Passes. |
| `npm --prefix app run lint` | Run | 0 errors, 12 warnings: fast-refresh notes on the page files and two shadcn components, and state set inside effects (saved data, style guide colors). |
| `npm run docs:build` | Run | Passes. The five app pages land in `.vitepress/dist/app` next to the docs site. |
| S1 estimate, A and B | Run | $290.00, $7.25 per shirt; with back 1, $355.00, $8.88 (back print $50, setup $45). Same in both. |
| S2 date check | Run in B; partly in A | B: 10 days is Rush (+15%, $43.50), total $333.50; 5 days is blocked with focus on the date. A: the timing note updates as the date is typed (30 days shows Standard). Rush and too-soon not yet tried in A. |
| S3 save, reload, find | Run | Saved with a `CTQ-` reference in A and B, focus on "Request Saved", listed in My Requests. Requests from both were still listed after a reload. Find by Reference checked in B. Print CSS shows only the receipt (read from the stylesheet; a print preview was not opened). |
| S3 failure paths | Run | Storage blocked: "Couldn't save in this browser…" and nothing saved. In A the message sits right above Save, so it is on screen at 375px. Unreadable saved data (B), including a `null` entry: a message and Clear Demo Data, which removes only our key, then focus moves to the empty list. |
| S4 Shop list | Run | One request from A (30 days) and one from B (10 days): newest first, Rush only on the 10-day one, Version A and B tags, still there after a reload. Clear Demo Data asks first with focus on Cancel; Escape returns focus to the button; Delete Demo Data empties storage, hides the button and moves focus to "No requests yet." |
| S5 messages | Run in A; partly in B | A: an empty club and quantity 12.5 give the right messages, focus moves to the first wrong field, values stay, nothing is saved. B: a too-soon date names the field and moves focus. Quantities 5 and 400 not tried in the page; the tests cover the rule. |
| Keyboard, Minh's own pass | Run | B: skip link, logo, Start Your Estimate, then the date; Enter moves between steps and saves. A: Start Your Estimate moves focus to the form heading; every field filled from the keyboard; focus lands on "Request Saved", and Start Another Estimate clears the form and returns focus to its heading. |
| Widths, Minh's own pass | Run at 375, 768 and 1024px | All five pages: no sideways scroll. A shows the price card beside the form at 1024px and below it on phones, with the total repeated next to Save. Buttons, fields and links are 44px or more, apart from the style guide's Secondary and Ghost samples (40px), which the app doesn't use. |
| Keyboard and phone, Jivitesh's check of A and B ([#28](https://github.com/JivExperimenters/group-business/issues/28), [#29](https://github.com/JivExperimenters/group-business/issues/29)) | Run, December 7 | All passed (his comments on #28 and #29). Keyboard only: Tab reaches the form, a 40-shirt order saves with a receipt in A and B, an empty Quantity on Save shows the error and moves focus to Quantity, Next and Back work in B, and Clear Demo Data works in Shop. On his phone: no zooming, no sideways scroll, the date picker opens, Save works, and the request is still there after a reload. He found A "a bit crowded compared to Version B". |

## Uncoached Peer Test

JL, a friend of Minh's from high school, outside the team and outside IS117, tried both versions on the live site with
no coaching, using the task card from [#30](https://github.com/JivExperimenters/group-business/issues/30): Version B
(the one we'd launch) twice, then Version A. JL came to A already knowing B, which may make A feel easier. Jivitesh's
own keyboard and phone checks are in the Check Results above.

| Round | Version | Time to a saved request | Where they got stuck |
| --- | --- | --- | --- |
| 1, before the fixes ([#47](https://github.com/JivExperimenters/group-business/issues/47)) | B | 2:50. JL is slower than most with computers, so this is an upper bound, not a benchmark. | Didn't understand what Rush meant, and wasn't sure what the "Front Colors" fields counted. |
| 2, after the fixes in [PR #50](https://github.com/JivExperimenters/group-business/pull/50), December 7 | B | Not timed. | Nowhere. Rush and the ink color fields were clear this time. |
| 3, December 7 | A | Not timed. | Nowhere. The run was clean and JL had no comments on the flow. The one unclear part was what the "Screen setup" charge on the estimate is. |

**What changed between rounds:** the Rush note now says why (the event is under 14 days away, so rush printing adds
15%), and the color fields are now Front Ink Colors and Back Ink Colors, with a (?) that explains the count.

**Round 2's saved request:** CTQ-A43ABB4E. 40 standard tees, 2 front colors, no back print, event December 20,
2026: $333.50 with Rush (+15%, $43.50), $8.34 per shirt. JL picked a date 13 days away, so Rush applied, although the
task card says the event is three weeks out.

**Round 3, Version A:** as Minh relayed it, JL thought A would probably work better as just the mobile layout. A and
B share the fields and labels, so A already had the Rush and ink color fixes from round 2.

**Not fixed yet:** the estimate doesn't say what the "Screen setup" charge is (one screen per ink color). It is the
same line in both versions.

**Saved for later:** in round 1, JL also tried 300 shirts and expected a bulk discount. That changes the price rules
in both versions, so it has its own issue,
[#48](https://github.com/JivExperimenters/group-business/issues/48), for Jivitesh's call.

## Launch Choice

Jivitesh: I like Version B because it feels more realistic as a shopping site by taking you through multiple tabs, whereas Version A feels like a bit too much on one page.

Minh: I also prefer Version B because it's more concise and clearer about what to do. It feels like a form with actual progression and clarity.

## Who Built What

| Piece | Built by | Checked by | Issue |
| --- | --- | --- | --- |
| Combined plan | Minh, from both plans | Jivitesh | [#19](https://github.com/JivExperimenters/group-business/issues/19) |
| One Pages workflow (T0) | Publish script: Jivitesh (#36). Jekyll workflow removed: Minh (#38) | Each checks the other's half | [#20](https://github.com/JivExperimenters/group-business/issues/20) |
| Hero previews (T1) | Minh | Jivitesh | [#21](https://github.com/JivExperimenters/group-business/issues/21) |
| Look, logo, style guide (T2) | Minh | Jivitesh | [#22](https://github.com/JivExperimenters/group-business/issues/22) |
| Price rules (T3) | Tests: Minh. Rules: Jivitesh ([#36](https://github.com/JivExperimenters/group-business/pull/36)) | Each checks the other's half | [#23](https://github.com/JivExperimenters/group-business/issues/23) |
| Storage and shared UI (T4) | Minh | Jivitesh | [#24](https://github.com/JivExperimenters/group-business/issues/24) |
| React rebuild (D13) | Minh | Jivitesh | [#35](https://github.com/JivExperimenters/group-business/issues/35) |
| Joining both React versions (D14) | Minh | Jivitesh | [#37](https://github.com/JivExperimenters/group-business/issues/37) |
| Version A (T5) | Minh (moved by D14) | Jivitesh | [#25](https://github.com/JivExperimenters/group-business/issues/25) |
| Version B (T6) | Minh | Jivitesh | [#26](https://github.com/JivExperimenters/group-business/issues/26) |
| Shop Requests (T7) | Minh (moved by D14) | Jivitesh | [#27](https://github.com/JivExperimenters/group-business/issues/27) |

Jivitesh also built a React version of the whole app in #36. Under D14 we kept its price rules (`quote.js`) and Minh's
interface. "Checked by" means the reviewer has approved the PR; until then it is planned.
