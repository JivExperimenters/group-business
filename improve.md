# Improve — ClubThread Quotes Revision & Peer Retry Log (IS117-007)

**Team:** **Jivitesh Duddu (`@JivExperimenters`)** & **Minh Nguyen (`@mnguyenht`)**  
**Chosen Launch Version:** **Version B — Date First, Three Steps** ([`app/b.html`](https://jivexperimenters.github.io/group-business/app/b.html))  
**Alternative Version Kept Live:** **Version A — Estimate Beside the Form** ([`app/a.html`](https://jivexperimenters.github.io/group-business/app/a.html))  
**Repository:** [github.com/JivExperimenters/group-business](https://github.com/JivExperimenters/group-business) · **Build A/B Record:** [`build.md`](./build.md) · **Plan:** [`plan.md`](./plan.md)

---

## 1. Outside-Team Walkthrough, Issue Found, Fix & Retry

* **Reviewer Outside Team:** **JL** (outside our team and outside IS117, tested without coaching using `#30`).
* **Where the Reviewer Got Stuck ([Issue #47](https://github.com/JivExperimenters/group-business/issues/47)):** On Version B (Round 1, `2:50`), JL got stuck on what **"Rush"** meant and what **"Front Colors"** counted.
* **Meaningful Fix Made ([PR #50](https://github.com/JivExperimenters/group-business/pull/50)):** Clarified the Rush timing explanation and Front Ink Colors wording/labels in Version B (`improve-peer-47` → merged to `main`).
* **Same-Reviewer Retry Result:**
  * **Round 2 (Version B, after PR #50):** JL repeated the task and **got stuck nowhere**, saving demo request **`CTQ-A43ABB4E`** and verifying it persisted after reload.
  * **Round 3 (Version A):** JL also tested Version A and got stuck nowhere, noting that *"Screen setup"* wording on the estimate could be clearer.

---

## 2. What Each Teammate Built & Checked for Someone Else

| Teammate & GitHub | What They Built | What They Checked for Someone Else |
| --- | --- | --- |
| **Jivitesh Duddu (`@JivExperimenters`)** | Built `app/src/lib/quote.js` pricing & date rules, publish script, initial React app (`#36`), shirt editor logic (`design.js` & `storage.js` for `#46`), and `plan.md` `D1–D14` sign-offs (`#44`). | Tested Minh's Version B & Shop (`#28`) and Version A (`#29`) on keyboard and `375px` phone; reviewed Minh's PRs `#33`, `#34`, `#38`; tested Minh's individual T-Shirt and Portfolio sites. |
| **Minh Nguyen (`@mnguyenht`)** | Built the combined `plan.md` & `build.md`, Version A & Version B UI, Shop Requests (`app/shop.html`), React rebuild, style guide, and PR `#50` fixes for `#47`. | Reviewed Jivitesh's `quote.js` and research/plan issues (`#6–#8`); ran automated & width checks; tested Jivitesh's individual T-Shirt (`#32`) and Portfolio (`#22`) sites. |

---

## 3. Setup, AI Help & What Still Needs Work

* **Repository & Setup:** `git clone https://github.com/JivExperimenters/group-business.git` → `npm ci && npm --prefix app ci` → `npm test` (price, date, and storage tests) → `npm --prefix app run build` / `npm run docs:build`. Browser requests save locally under `clubthread:requests:v1` (demo estimates only).
* **AI Help & How We Checked It:** AI assistants (Claude, Codex, Copilot, Gemini) helped scaffold React/VitePress files, draft tests, and organize docs. We verified all outputs by running `npm test`, manual keyboard and `375px` phone checks (`#28`, `#29`), and explicit `D1–D14` team sign-offs in `plan.md`.
* **What Still Needs Work:**
  1. Complete and hook up the **Version B Shirt Editor** UI (`#46`, editor logic ready in `design.js` / `storage.js`).
  2. Clean up the **12 lint warnings** in `npm --prefix app run lint`.
  3. Clarify *"Screen setup"* wording from Round 3 and evaluate bulk pricing for large orders (`#48`).
