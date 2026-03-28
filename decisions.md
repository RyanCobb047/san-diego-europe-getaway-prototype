# Decisions

## Decision log

### Entry
- Date/time: 2026-03-27 17:23 PDT
- Decision: Scope the MVP as a curated discovery product, not a broad flight-search engine.
- Why: A narrow product is more credible, buildable, and designable within prototype constraints. It also avoids dishonest market-coverage implications.
- Alternatives considered: Broad Europe-wide search engine coverage; full booking-oriented product.
- Impact: The builder should optimize for a small polished set of destinations, a strong browse flow, and trust-building copy.

### Entry
- Date/time: 2026-03-27 17:23 PDT
- Decision: Make editorial design quality a first-class requirement equal to core functionality.
- Why: The brief explicitly prioritizes a New York Times–inspired aesthetic as a top product goal, not decorative polish.
- Alternatives considered: Treat design as secondary to data plumbing; use generic travel-deals UI.
- Impact: The contract includes Design Quality as a weighted grading category, and the spec defines mood, typography, color direction, and anti-patterns.

### Entry
- Date/time: 2026-03-27 17:23 PDT
- Decision: Support SAN plus at least one nearby-airport comparison path in MVP, with LAX as the default assumption.
- Why: Nearby-airport savings is a core user question, but requiring too many airports would increase complexity without proportional validation value.
- Alternatives considered: SAN only; SAN plus multiple Southern California airports from day one.
- Impact: The builder must implement at least one credible airport comparison path and can expand only if low-cost to do so.

### Entry
- Date/time: 2026-03-27 17:23 PDT
- Decision: Treat fare recommendations as transparent heuristic labels, not predictive forecasts.
- Why: The brief requires a recommendation about booking vs watching, but prediction claims would be fragile and potentially misleading in a prototype.
- Alternatives considered: No recommendation layer; forecast-style recommendation language.
- Impact: The UI must explain Book Now / Good Deal / Watch in plain language and avoid certainty claims.

### Entry
- Date/time: 2026-03-27 17:23 PDT
- Decision: Allow three implementation data strategies: limited live source, hybrid cached data, or timestamped seed data.
- Why: The main planning unknown is data access. The product should stay buildable even if live flight data is constrained.
- Alternatives considered: Require live API integration; accept unlabeled fake data.
- Impact: The builder has flexibility, but must include freshness/coverage disclosures and should prefer the most realistic low-friction option available.

### Entry
- Date/time: 2026-03-27 17:23 PDT
- Decision: Focus the MVP on four main surfaces: home, discovery, destination detail, and methodology/about.
- Why: These surfaces cover inspiration, comparison, decision support, and trust without expanding into account, booking, or CRM complexity.
- Alternatives considered: Single-page prototype; full multi-feature travel platform.
- Impact: The milestone plan and feature list are built around these surfaces.
