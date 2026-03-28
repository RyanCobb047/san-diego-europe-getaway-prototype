# Project Spec

## Scope
Build a publicly hosted, mobile-friendly prototype website for discovering cheap roughly one-week trips from San Diego to Europe. The MVP should feel premium and editorial rather than like a generic flight dashboard. It should help a traveler quickly answer three questions:
1. Where can I go cheapest from San Diego right now?
2. Can I save more by shifting nearby departure airports or date windows?
3. Is this fare worth booking now, or should I keep watching?

The prototype should be credible as a real product, but narrowly scoped enough to build quickly. It should prioritize a strong homepage/editorial browsing experience plus a lightweight search/filter flow over deep travel-engine coverage.

## Out of scope
- Booking flow or checkout
- User accounts, saved alerts, email/SMS notifications
- Full Europe-wide airline/OTA coverage claims
- Long-term fare prediction models presented as certainty
- Multi-city, open-jaw, or complex itinerary search
- Hotel/car/activity bundles
- Native app work
- Admin CMS beyond simple file-based editorial content if needed
- External API signups that require human credentials during planning

## Users / operator
### Primary user
A San Diego-based leisure traveler who is flexible on exact destination and dates, wants an affordable Europe getaway of about 6-9 days, and responds to an inspiring but practical browsing experience.

### Secondary user
Ryan and early testers validating whether a premium editorial layer can make cheap-flight discovery feel differentiated from raw fare search tools.

### Product promise
Show San Diego travelers the most compelling cheap Europe getaway options right now, with honest caveats, useful alternatives, and a confident editorial presentation.

## Design direction
### Visual identity
- Mood: calm, literate, premium, travel-journal meets newspaper travel desk
- Inspiration: NYT-style editorial hierarchy, restrained typography, strong whitespace, elegant dividers, serious headlines, quiet confidence
- Color direction: warm off-white paper background, charcoal text, muted gray UI chrome, occasional deep ink/navy accents, restrained highlight color for savings deltas
- Typography feel: authoritative serif headlines paired with clean sans-serif body and UI labels
- Imagery: destination photography used sparingly and intentionally, never as loud hero clutter
- Layout feel: story-first cards, generous margins, stacked mobile reading rhythm, polished table/card hybrids for fares

### Anti-patterns to avoid
- No generic SaaS dashboard layout
- No bright gradient blobs, glassmorphism, neon travel-deal styling, or crypto-looking UI
- No overcrowded filter sidebars on mobile
- No misleading “AI magic” claims
- No visual implication of direct NYT branding/trade dress copying

## Functional requirements
- Curated homepage that immediately communicates the product promise and surfaces the cheapest current Europe getaway options from San Diego.
- Cheap-fare listing for Europe destinations, showing current price, destination, sample date range, trip length, and a concise editorial angle.
- Ability to inspect alternative departure airports relevant to San Diego travelers. [ASSUMPTION: SAN is primary, with at least LAX as the required nearby comparison; SNA/ONT may be included if feasible.]
- Ability to inspect alternative date windows around the shown fare to reveal cheaper or more expensive options.
- Lightweight recommendation label for each fare such as Book Now / Good Deal / Watch, driven by transparent heuristic language rather than opaque prediction claims.
- Destination detail page with core trip information, fare context, quick alternatives, and editorial destination framing.
- Search/filter controls narrow enough for MVP: month/season, max budget, departure airport, and trip length band.
- Clear disclosure of data limitations and freshness so the product remains honest.
- Mobile-first layout that works cleanly on a phone without horizontal scrolling.
- Publicly accessible deployed site.

## Non-functional requirements
- performance: Primary pages should feel fast on mobile broadband. [ASSUMPTION: target is pleasant perceived performance rather than strict performance budgets during MVP.]
- reliability: If live fare retrieval fails, the UI should degrade gracefully with either cached/sample data and an honest freshness note.
- security/privacy: No personal user data collection required in MVP beyond standard anonymous usage if analytics are added.
- deployability: Must be straightforward to host publicly on a mainstream prototype-friendly platform.
- content integrity: All claims about fare coverage, recommendation confidence, and freshness must be supportable by the actual data source used.

## Interfaces / surfaces
- UI:
  - Home page
  - Deals/discovery page
  - Destination detail page
  - About methodology / data disclosure section or page
- API:
  - Internal read-only endpoints for fare cards, filters, route detail, and health/freshness metadata
  - Optional abstraction layer so the builder can swap between static seed data and a live data connector
- files/data:
  - Seed editorial content for destinations
  - Fare dataset or normalized response cache
  - Config for supported departure airports, trip lengths, and destination set

## Suggested MVP product shape
### Page 1: Home
Purpose: inspire and orient quickly.
Components:
- Editorial hero with clear promise for San Diego → Europe getaways
- “Best fares right now” lead story/card rail
- Small methodology/freshness summary
- Quick filters for month and budget
- Section for “Try nearby airports” explanation
- Section for “Worth booking?” recommendation framing

### Page 2: Deals / Discovery
Purpose: browse and compare live or near-live options.
Components:
- List/grid of route cards with price, destination, airport, dates, duration, airline/coverage info if available, and recommendation label
- Filter controls for budget, trip length, month, departure airport
- Sort options: cheapest, best value, soonest departure
- Empty state when no matches

### Page 3: Destination Detail
Purpose: make one fare feel real enough to evaluate.
Components:
- Destination headline and lead image
- Current highlighted fare
- Alternative dates module
- Alternative airports module
- Recommendation rationale
- Practical notes: assumed trip length, best-fit travel window, data freshness, caveats
- CTA placeholder such as “View fare source” or “Track later” if supported

### Supporting surface: Methodology / About
Purpose: trust.
Components:
- What data source class is used
- What airports are compared
- What “Book / Watch” means
- What the prototype does not cover

## Data-source strategy
### Preferred MVP strategy
Use a narrow, honest route coverage model rather than chasing global completeness.

#### Option A — Live connector with limited scope
- Query a flight-data source that can return current or recent fares for a bounded set of San Diego-origin and nearby-airport routes into selected Europe destinations.
- Normalize into a common card schema.
- Show explicit freshness timestamp and coverage disclaimer.
- Best if a low-friction API/source exists without heavy credential/setup burden.

#### Option B — Hybrid seed + refreshable cache
- Use a normalized seed dataset of realistic recent fares for selected Europe destinations.
- Add a thin refresh mechanism or manual import path so the prototype can still feel current.
- Clearly label freshness and prototype limitations.
- Strong fallback if live source access is constrained.

#### Option C — Static prototype dataset
- Use curated sample fare data with timestamps and honest labeling.
- Only acceptable if framed explicitly as prototype/demo data.
- Weakest option for validation, but still viable for design and flow testing.

### Recommended initial destination coverage
[ASSUMPTION] Start with 8-15 high-interest Europe destinations that make sense for budget getaway validation, such as London, Paris, Lisbon, Madrid, Barcelona, Dublin, Amsterdam, Rome, Copenhagen, and Berlin.

### Recommendation heuristic
Avoid predictive claims. Use a transparent rules-based label such as:
- Book Now: current fare is materially below route baseline or among the cheapest options in the current set
- Good Deal: current fare is attractive but not the lowest observed in the available comparison set
- Watch: current fare is acceptable but nearby dates/airports show cheaper alternatives or confidence is limited

The UI should explain that this is a prototype heuristic, not guaranteed forecasting.

## Milestones
1. **M1 — Product framing and design system definition**
   - Finalize scope, design direction, supported routes, and data honesty rules.
2. **M2 — Core discovery experience**
   - Build the homepage, deals listing, filters, and core fare-card system using normalized data.
3. **M3 — Decision support and trust layer**
   - Add destination detail, alternative dates/airports, recommendation rationale, and methodology/freshness disclosures.
4. **M4 — Public prototype polish**
   - Mobile QA, empty/error states, deployment, and final content/design refinement.

## Acceptance criteria
- A user can open the public site on a phone and understand within one screen that the product helps San Diego travelers find cheap Europe getaways.
- The homepage presents at least one clearly visible set of current or clearly timestamped fare options.
- The prototype supports San Diego as origin and at least one nearby-airport comparison path.
- The deals/discovery experience lets the user narrow results by at least budget, month/season, and trip-length band.
- At least one destination detail view shows the current fare, nearby-airport comparison, date-window comparison, and recommendation rationale.
- Recommendation labels are explained in product language and do not overclaim predictive certainty.
- The interface includes clear data freshness and coverage disclosure.
- The overall visual system is editorial and premium rather than generic-dashboard styled.
- The site works cleanly on common mobile viewport widths without broken layout or required horizontal scrolling.
- The deployed prototype is publicly accessible.

## Proposed architecture direction
- Favor a simple web app with a content-forward frontend and a small data abstraction layer.
- Separate editorial copy/content from fare data so visual quality does not depend on live-source volatility.
- Normalize fare records into a stable schema early so the builder can swap data sources later without redesigning the UI.
- Treat “recommendation” as a transparent heuristic module, not a black-box ML requirement.
- Keep destination coverage deliberately small and polished in MVP.

## Open questions
- [NEEDS INPUT if available later] Preferred deployment target if Ryan already has an existing account or platform preference.
- [ASSUMPTION] Whether live fare data can be sourced without paid credentials during implementation.
- [ASSUMPTION] Whether the MVP should support SAN + LAX only, or SAN + multiple Southern California airport alternatives.

## Assumptions
- [ASSUMPTION] MVP prioritizes credibility and design quality over market-wide coverage.
- [ASSUMPTION] A working prototype may use limited live data, hybrid cached data, or realistic seed data as long as the product is honest about freshness.
- [ASSUMPTION] One-week getaway means approximately 6-9 nights.
- [ASSUMPTION] Europe coverage should be curated rather than exhaustive.
- [ASSUMPTION] Public hosting can be done on a standard frontend-friendly platform without unusual infrastructure.
