# Continue the BNA platform with Toras Emes as a school workspace

## Requested result

Use the existing BNA Operations/CRM product the operator already built. Establish Toras Emes as a registered school workspace, with its existing class/Leadership Board connected to the school and its linked student/family/contact records. Preserve the established workspace selector, school navigation, three-pane CRM, connected activity/conversations/tasks, roles and settings. The broader platform is distinct from the BNA school itself.

The complete private integration map and current classroom instructions are at:

- https://github.com/sdratler/toras-emes/blob/main/docs/bna-school-workspace-handoff.md
- https://github.com/sdratler/toras-emes/blob/main/TORAS-EMES-START-HERE.md
- https://github.com/sdratler/toras-emes/blob/main/docs/2026-12-14-ui-superprompt.md
- https://github.com/sdratler/toras-emes/blob/main/docs/visual-assets-source-of-truth.md

Use the existing authorized access. A permission failure for a private source is a source-access blocker, not a reason to invent its content or publish private data.

## BNA_GOAL_MODE_EXECUTION_PACKET

This is an operator-directed continuation of the existing software, with the explicit source correction recorded in RAW.md. Preserve current work and choose routine implementation order autonomously. Register the requirements once in the appropriate active run, execute in bounded slices and report actual evidence. This packet is input, not proof of implementation or permission beyond the operator's request.

Packet role: source reconciliation and first school integration. Lane: platform-toras-emes-school-adoption. Do not solve the whole parent ramble in one patch. Complete each bounded slice and record the next dependency or actual blocker. The attached DAG keeps the follow-on classroom/audio/program work connected rather than creating duplicate queues.

## Current source reality

Original BNA master inspected: `338f764ca6074f8d87561352bf9fdd2ea08a084f`. The accessible sdratler repository is a separate copy; do not use it as the default original.

- The current master serves `public/operations-bootstrap.html`, the generated split shell and shared CRM modules. Its main authoring source is `public/operations.html`.
- `renderWorkspaceSwitcher()` and `workspaceNavProfile()` already implement scoped selection and school navigation.
- `public/js/crm/contact-workspace.js` defines contacts list, selected contact and inspector; tabs include Overview, Activity, Conversations, Tasks, Access, Identity and Family.
- Directory/session/settings/users and contact/timeline/conversation/task APIs already exist in the original master `server.js`.
- [PR 134](https://github.com/shloimie-beep/bnei-neviim-academy/pull/134) is an open draft school summary/shell, unmerged, head `d23cbc2f321b55ea073b0bb0ee5c887bf7be50a7`.
- [PR 138](https://github.com/shloimie-beep/bnei-neviim-academy/pull/138) is an open draft isolated control-plane scaffold, unmerged, head `7d3778522f1d5614c9bc5a6b5442f5629fdfa879`.
- `codex/platform-bna-workspace-agent-actions` at `9e7efb3179c63bbb52571a9fc811773a24bccb7a` is 2 ahead/159 behind inspected master. Its local no-database preview is not a production school integration. Selectively reuse source; do not blindly merge the branch.

The July source's unknown-workspace fallback to `bna_school` is a concrete risk. A new school must have an explicit valid mapping and unknown/unauthorized keys must fail safely.

## First packet: current-source and design reconciliation

Read AGENTS, BNA-START-HERE, current MEMORY, active-run pointer, current handoff, dropoff guide and refreshed control tower. The committed tower inspected here is from July 13, so it cannot establish today's process ownership. Claim an isolated lane and preserve other agents' dirty work.

Inspect the existing shell/CRM plus current Toras routes. Record:

1. Actual source, deployed source, unfinished candidate source and local dirty changes separately.
2. Existing school/workspace key, if any, before adding an identity. Preserve Toras `toras-emes` and class/student mappings; use an explicit adapter if platform identifiers differ.
3. Route and action ownership across platform, school, teacher/class and projector.
4. Before screenshots of the current Operations selector, school screen, CRM, Toras roster/profile and classroom board. The existing July screenshot is only a historical reference.
5. A small Product Quality Compiler packet with fields/actions, roles, states, mobile/desktop behavior, exact source files, meaningful tests and release evidence. Run the repository's real validator; do not merely claim it passed.

## First implementation slice

Once the existing Definition of Ready is met, implement the minimal complete flow:

**Authorized workspace selector → School / Toras Emes → class → student → linked family/contact → activity/tasks → return to the same class/student.**

Reuse the BNA shell and contact components. Reconcile the useful school summary work. Keep the existing Toras school service/ledger authoritative through a reviewed adapter until any migration is explicitly prepared and verified. This is not a cosmetic BNA-label replacement.

Persisted tenant types remain `school`, `service_provider`, `family`. Super Admin is a role/global context. The separate leadership offering uses its own enrollment/program or provider scope. The operator has not selected a final product name. Shared UI must not silently grant cross-school or provider access.

Ordinary school navigation should show real school functions and data. Hide debug/Canonical scope/Isolation panels behind technical access. Reuse current BNA visual tokens and Toras school identity; do not transplant another provider's branding or recreate a disconnected design.

## Required state and action behavior

Workspace switching clears selected contacts and old scope caches, aborts obsolete requests, and rejects late responses. Back retains the school/class/student/filter context. Contacts open real linked people, family, history and tasks. Empty, loading, failed, forbidden, pending, uncertain save and retry states must be distinct. Unknown is never a fabricated zero. Disabled controls have specific reasons.

Scope is enforced server-side for list, detail, search, export, media and helper actions. Test an unknown school, another school, a provider identity, wrong student and expired membership. Teacher/classroom/parent permissions remain distinct; private teacher notes and communications remain protected. School expansion must preserve Toras signed net points, receipts and Undo rather than introduce a second points ledger.

## Follow-on order

After the first verified flow, connect remaining school modules and current Leadership Board/Teacher Desk capabilities. Reconcile outstanding r3 classroom UI/audio work with the already-merged Toras PR 26. Then add the separate leadership-program experience through shared platform primitives. Do not import fishing-program curriculum or create a new unrelated classroom app.

## Completion evidence

Record source/route/role reconciliation, actual patches and generated shell parity, targeted isolation/navigation checks, responsive screenshots, performance evidence, exact publication/deployment identity and live school readback. Run the required registry/PQC/watchdog/release gates applicable to the changed slice. Preserve one concise blocker per missing external dependency and continue unrelated work.

The documentation delivery is complete when these packet files are committed and readable. School adoption is complete only when its code, permissions, linked data and live workflows are verified. Pickup status must be written to status.json by the actual consuming agent; do not treat this packet's existence as proof the fleet is running.

