# Task Board

## Milestones

### M1 — Scope + experience blueprint — Done
- Goal: Lock the MVP product shape, editorial design direction, supported user promise, data honesty rules, and implementation contract.
- Status: Planning artifacts drafted and aligned.
- Notes: Narrowed to a curated San Diego → Europe discovery prototype with transparent fare heuristics and limited route coverage.

### M2 — Foundation + data model — Builder complete
- Goal: Establish app shell, visual system, normalized fare schema, and initial data ingestion strategy.
- Status: Builder complete, awaiting verifier.
- Notes: Implemented as a static multi-page app with a timestamped seeded fare dataset, shared route logic, and a no-dependency build/test toolchain.

### M3 — Discovery flow — Builder complete
- Goal: Deliver homepage and deals/discovery experience with filters, route cards, and mobile-first editorial layout.
- Status: Builder complete, awaiting verifier.
- Notes: Homepage and deals page now ship with editorial cards, filters, sorting, empty state, and SAN/LAX comparison flows.

### M4 — Decision support + trust surfaces — Builder complete
- Goal: Add destination detail pages, nearby-airport and date-window comparisons, recommendation rationale, and methodology/freshness disclosure.
- Status: Builder complete, awaiting verifier.
- Notes: Detail and methodology surfaces now include alternate dates, airport comparison, recommendation rationale, freshness, and coverage disclosure.

### M5 — Public prototype QA + ship readiness — Blocked
- Goal: Deploy publicly, verify on phone-sized viewports, complete empty/error states, and tighten editorial polish.
- Status: Blocked in current sandbox.
- Notes: Static build is ready in `dist/`, but this environment blocks public deploy access and local HTTP port binding.

## Active tasks
- [x] Write product spec
- [x] Propose feature list with verifier-ready checks
- [x] Draft initial implementation contract
- [x] Capture planning decisions and assumptions
- [x] Hand off to builder for execution
- [ ] Verifier review
- [ ] Public deployment from unrestricted environment

## Blockers
- Public deployment cannot be completed from this restricted workspace.
- Local served-browser smoke testing cannot be completed here because `listen()` is blocked with `EPERM`.

## Waiting on approval
- none

## Done
- Project scope narrowed to a curated MVP instead of a broad flight engine.
- Editorial design direction defined with clear anti-patterns.
- Data-source strategy framed as live-limited, hybrid, or static-demo fallback.
- Contract and verification plan proposed.
- Round 1 MVP implemented as a deployable static app with seeded route data and mechanical gate coverage.

---

*This file is the human-readable view. `task-state.json` is the machine-readable authoritative state. Keep both in sync.*
