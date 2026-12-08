# Two-Person Team Roles, Cross-Review & Decision Log

## 1. Fair Division of Work Across 2 Team Members (Design, Development & QA)

| Team Member & GitHub Username | Assigned Split | Specific Responsibilities in `JivExperimenters/group-business` |
| --- | --- | --- |
| **Jivitesh Duddu (`@JivExperimenters`)** | **Development + Architecture + Co-QA** | Repo & VitePress/GitHub Pages setup, [Custom Ink](https://www.customink.com/help_center/get-a-price-quote) & [Printful](https://www.printful.com/bulk-custom-t-shirts) audit, reusing [IS117 Brand Studio](https://github.com/JivExperimenters/is117-brand-studio) & [T-Shirt](https://github.com/JivExperimenters/T-Shirt) patterns for B2B club quote math/SQLite queue, and QA cross-review of Design/Bonfire issues. |
| **Minh Nguyen (`@mnguyenht`)** | **Design + UX + Co-QA** | [Bonfire](https://www.bonfire.com/tools/t-shirt-pricing-calculator/) audit, 5-field quote form with separate front/back color inputs + itemized **`DEMO ESTIMATE`** receipt wireframes, Brand Studio visual hierarchy, 15-second classmate walkthrough check, and QA cross-review of Development/Printful issues. |

## 2. Cross-Review Workflow (`Peer Issue → Decision → Linked Commit → Verification → Retry`)

This guide is part of the contribution record in [#16](https://github.com/JivExperimenters/group-business/issues/16) and the issue-to-file backlinks tracked by [#18](https://github.com/JivExperimenters/group-business/issues/18). The shared issue-first process is tracked in [#17](https://github.com/JivExperimenters/group-business/issues/17).

| Issue | Files covered |
| --- | --- |
| [#16: Contribution history](https://github.com/JivExperimenters/group-business/issues/16) | `README.md`, `peer-feedback.md`, `docs/index.md` |
| [#17: Team workflow](https://github.com/JivExperimenters/group-business/issues/17) | `README.md`, `peer-feedback.md` |
| [#18: Documentation backlinks](https://github.com/JivExperimenters/group-business/issues/18) | `README.md`, `peer-feedback.md`, `docs/index.md` |

1. Open an issue before implementation. Include the goal, context or evidence, expected behavior or files, owner, reviewer, and acceptance checks. Keep related small edits together; give independent work its own issue.
2. The owner records decisions and progress in the issue. The other teammate asks questions or comments while the work is still easy to change.
3. Link the issue from the branch or PR and commit message. If documentation changes, update its issue-to-file index too; don't add code comments just to carry tracking numbers.
4. The reviewer checks the change against the acceptance checks and records feedback and verification in the issue or PR. The owner responds and fixes findings. Close the issue only after the change is merged and its checks pass.
5. Take turns opening and reviewing issues. Neither teammate reviews their own work.

## 3. Decision Log

| Issue | Reviewer & Observation | Decision & Linked Change | Verification & Retry Status |
| --- | --- | --- | --- |
| [#6 — Source check](https://github.com/JivExperimenters/group-business/issues/6) | Corrected the Custom Ink claims, identified the price ranges as illustrative, separated Printful's source-specific discount ceilings, corrected the Bonfire campaign interpretation, and fixed team-name typos. | Implemented in [PR #9](https://github.com/JivExperimenters/group-business/pull/9). | Docs build and rendered-page review. [Retested by @mnguyenht](https://github.com/JivExperimenters/group-business/issues/6#issuecomment-6931078191) on the live site, 2026-11-16 (with AI assistance); name bracket fixed in the log update. Closed. |
| [#7 — Print sides in quote form](https://github.com/JivExperimenters/group-business/issues/7) | Split front and back ink colors into separate fields and added a one-side vs. two-side estimate comparison to the planned check. | Implemented in the proposed design and check ([PR #9](https://github.com/JivExperimenters/group-business/pull/9)); application behavior remains unbuilt. | Docs build; estimate comparison remains a planned product check. [Retested by @mnguyenht](https://github.com/JivExperimenters/group-business/issues/7#issuecomment-6931078513) on the live site, 2026-11-16 (with AI assistance). Closed for the research stage. |
| [#8 — Conflicting research records](https://github.com/JivExperimenters/group-business/issues/8) | Kept `docs/` as a linked November 16 historical site walk-through and marked its first-draft personas and competitor selection as superseded by the README. | Implemented in [PR #9](https://github.com/JivExperimenters/group-business/pull/9); useful delivery/rush and Boise State context retained. | Docs build and rendered-page review. [Retested by @mnguyenht](https://github.com/JivExperimenters/group-business/issues/8#issuecomment-6931078861) on the live site, 2026-11-16 (with AI assistance). Closed. |
| [#47 — Peer test of Version B](https://github.com/JivExperimenters/group-business/issues/47) | JL (outside the team) didn't understand Rush and wasn't sure what the "Front Colors" fields counted; it took 2:50 to save a request. JL also expected a bulk discount at 300 shirts. | Clarified the Rush note and renamed the fields **Front Ink Colors** and **Back Ink Colors**, with help text, in [PR #50](https://github.com/JivExperimenters/group-business/pull/50). Bulk pricing stays a later decision because it changes the rules in both versions. | JL repeated the task on the live site on 2026-12-07 and completed it without getting stuck; see the [Build record](./build.md#uncoached-peer-test). |
