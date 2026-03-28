import test from "node:test";
import assert from "node:assert/strict";

import { datasetMeta } from "../src/js/data.js";
import { buildDeal, collectDeals, filterDeals, getDestinationById, sortDeals } from "../src/js/logic.js";

test("SAN board includes all seeded destinations", () => {
  const deals = collectDeals("SAN");
  assert.equal(deals.length, 10);
  assert.equal(deals[0].route.origin, "SAN");
});

test("budget filter narrows the SAN board", () => {
  const deals = collectDeals("SAN");
  const filteredDeals = filterDeals(deals, { budget: 550, period: "any", trip: "any" });
  assert.deepEqual(
    filteredDeals.map((deal) => deal.id).sort(),
    ["lisbon", "london", "madrid"]
  );
});

test("period filter supports explicit month values", () => {
  const deals = collectDeals("SAN");
  const filteredDeals = filterDeals(deals, { budget: datasetMeta.budgetCeiling, period: "October", trip: "any" });
  assert.deepEqual(
    filteredDeals.map((deal) => deal.id).sort(),
    ["berlin", "paris"]
  );
});

test("trip-band filter keeps only longer stays", () => {
  const deals = collectDeals("SAN");
  const filteredDeals = filterDeals(deals, { budget: datasetMeta.budgetCeiling, period: "any", trip: "8-9" });
  assert.deepEqual(
    filteredDeals.map((deal) => deal.id).sort(),
    ["amsterdam", "barcelona", "rome"]
  );
});

test("best-of-airports mode selects the cheaper origin per route", () => {
  const londonDeal = buildDeal(getDestinationById("london"), "BEST");
  const berlinDeal = buildDeal(getDestinationById("berlin"), "BEST");
  assert.equal(londonDeal.route.origin, "LAX");
  assert.equal(berlinDeal.route.origin, "SAN");
});

test("recommendation heuristic stays transparent about stronger and weaker routes", () => {
  const berlinDeal = buildDeal(getDestinationById("berlin"), "SAN");
  const parisDeal = buildDeal(getDestinationById("paris"), "SAN");
  assert.equal(berlinDeal.recommendation.label, "Book Now");
  assert.equal(parisDeal.recommendation.label, "Watch");
});

test("best-value sorting prefers larger discounts to baseline", () => {
  const deals = collectDeals("SAN");
  const sortedDeals = sortDeals(deals, "best-value");
  assert.ok(sortedDeals[0].recommendation.savingsRatio >= sortedDeals[1].recommendation.savingsRatio);
});
