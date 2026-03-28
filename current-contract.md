# Current Contract

## Round
Round 1 — MVP public prototype build

## In scope
- Publicly hosted mobile-friendly web prototype for cheap San Diego → Europe getaway discovery
- Editorial homepage with strong brand/design direction
- Deals/discovery page with core filters and sorting
- Destination detail page with current fare, alternate dates, alternate airports, and recommendation rationale
- Transparent methodology/freshness/coverage disclosure
- Narrow, honest data strategy using either limited live data, hybrid cached data, or clearly timestamped realistic seed data
- Phone-usable responsive layout and basic empty/error/fallback states

## Success criteria
- A publicly reachable URL exists and loads on mobile.
- The homepage clearly communicates the San Diego → Europe getaway value proposition within the first viewport.
- Users can browse multiple fare opportunities and narrow them by budget, month/season, and trip-length band.
- The product supports SAN plus at least one nearby-airport comparison path.
- At least one destination detail page includes current fare context, alternate date windows, alternate airports, and an explained recommendation label.
- The interface visibly communicates data freshness and coverage limits.
- The visual result feels premium and editorial rather than generic-dashboard styled.
- The implementation stays honest about source coverage and recommendation certainty.

## Grading criteria

| Criterion | Weight | Threshold | Notes |
|---|---|---|---|
| Functionality | 30% | 7/10 | Core browse/filter/detail flows work end-to-end on deployed site |
| Design Quality | 25% | 7/10 | Editorial visual execution, hierarchy, typography, polish |
| Completeness | 20% | 7/10 | All contract items present; no major stubbed areas |
| Usability | 15% | 7/10 | Mobile clarity, navigation, readability, recoverable states |
| Trust & Honesty | 10% | 7/10 | Freshness, methodology, limitation disclosure, non-misleading recommendations |

Weights total 100%. Any criterion below threshold = FAIL.

## Verification plan
- tests/build:
  - Run install/build/lint/type-check steps appropriate to the chosen stack.
  - Verify production build succeeds without unresolved TODO placeholders in core paths.
- browser/manual QA:
  - Verify homepage, discovery page, and destination detail page on phone-sized viewport.
  - Verify budget, month/season, trip-length, and airport comparison flows.
  - Verify public deployment URL and at least one empty/fallback or no-results scenario.
  - Capture visual/design evidence for editorial quality assessment.
- file/state checks:
  - Confirm supported features align with `feature-list.json`.
  - Confirm copy includes freshness and coverage disclosures.
  - Confirm no false claim of full-airline or exhaustive Europe coverage.

## Out of scope
- Booking/checkout
- User auth/accounts
- Alerts/notifications
- Full market airline coverage
- Advanced predictive pricing claims
- Comprehensive CMS/admin tooling
- Native mobile apps
- Hotel/car/activity products

## Constraints
- Must be narrow enough to build quickly as a prototype.
- Must prioritize NYT-inspired editorial quality without directly copying protected assets or branding.
- Must not require human credential signup during planning assumptions.
- Must remain credible if using limited or seed data by clearly disclosing freshness and source limitations.

## Risks / watchouts
- Builder may over-scope into a travel-engine product; avoid this.
- Builder may underinvest in design polish; design quality is a first-class grading category.
- Live data may be unreliable or unavailable; fallback strategy must still preserve trust.
- Recommendation labels can become misleading if not explicitly framed as heuristic.

## Blockers / approvals
- none at planning stage

## Max iterations
3

## Assigned shape
- planner complete; next step builder + verifier

## Contract review status
- [x] Builder reviewed (static seeded multi-page app implemented; deployment blocked by sandbox)
- [ ] Verifier reviewed (if applicable)
- [x] Orchestrator finalized
