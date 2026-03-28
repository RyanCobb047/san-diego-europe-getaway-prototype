import { datasetMeta, destinations } from "./data.js";

export function getDestinationById(id) {
  return destinations.find((destination) => destination.id === id) ?? null;
}

export function getRouteForAirport(destination, airportPreference = datasetMeta.defaultAirport) {
  const routes = [...destination.routeOptions];

  if (airportPreference === "BEST") {
    return routes.sort((left, right) => left.price - right.price)[0];
  }

  return routes.find((route) => route.origin === airportPreference) ?? routes[0];
}

export function getComparisonData(destination, selectedRoute) {
  const alternateDates = [...(destination.altDateWindows[selectedRoute.origin] ?? [])].sort(
    (left, right) => left.price - right.price
  );
  const alternateAirports = [...destination.routeOptions]
    .filter((route) => route.origin !== selectedRoute.origin)
    .sort((left, right) => left.price - right.price);

  const cheapestAltDate = alternateDates[0] ?? null;
  const cheapestAltAirport = alternateAirports[0] ?? null;
  const cheaperDateBy = cheapestAltDate ? selectedRoute.price - cheapestAltDate.price : 0;
  const cheaperAirportBy = cheapestAltAirport ? selectedRoute.price - cheapestAltAirport.price : 0;

  return {
    alternateDates,
    alternateAirports,
    cheapestAltDate,
    cheapestAltAirport,
    cheaperDateBy,
    cheaperAirportBy
  };
}

export function getRecommendation(destination, selectedRoute) {
  const comparison = getComparisonData(destination, selectedRoute);
  const savingsAmount = selectedRoute.baselinePrice - selectedRoute.price;
  const savingsRatio = savingsAmount / selectedRoute.baselinePrice;
  const biggestNearbyAdvantage = Math.max(
    Math.max(comparison.cheaperDateBy, 0),
    Math.max(comparison.cheaperAirportBy, 0)
  );

  let label = "Watch";

  if (savingsRatio >= 0.19 && biggestNearbyAdvantage <= 35) {
    label = "Book Now";
  } else if (savingsRatio >= 0.14 && biggestNearbyAdvantage <= 65) {
    label = "Good Deal";
  }

  const labelSummary =
    label === "Book Now"
      ? "Well below baseline with no clearly better nearby option."
      : label === "Good Deal"
        ? "Healthy discount, but the comparison board shows another angle worth checking."
        : "Usable fare, but the nearby date or airport board suggests patience could pay off.";

  return {
    label,
    savingsAmount,
    savingsRatio,
    comparison,
    summary: labelSummary,
    rationale: `Rule-based label from the current route sample. ${selectedRoute.origin} is ${
      savingsAmount > 0 ? `${Math.round(savingsRatio * 100)}% below` : "close to"
    } the recent route baseline, and the best nearby alternative is ${biggestNearbyAdvantage > 0 ? `$${biggestNearbyAdvantage} cheaper` : "not meaningfully cheaper"}.`
  };
}

export function buildDeal(destination, airportPreference = datasetMeta.defaultAirport) {
  const route = getRouteForAirport(destination, airportPreference);
  const recommendation = getRecommendation(destination, route);
  const comparison = recommendation.comparison;
  const bestAlternateAirport = comparison.cheapestAltAirport;
  const bestAlternateDate = comparison.cheapestAltDate;

  return {
    id: destination.id,
    city: destination.city,
    country: destination.country,
    eyebrow: destination.eyebrow,
    deck: destination.deck,
    story: destination.story,
    whyNow: destination.whyNow,
    bestFor: destination.bestFor,
    neighborhood: destination.neighborhood,
    tone: destination.tone,
    practicalNotes: destination.practicalNotes,
    route,
    recommendation,
    comparisonSummary:
      bestAlternateAirport && bestAlternateAirport.price < route.price
        ? `${bestAlternateAirport.origin} trims ${route.price - bestAlternateAirport.price} dollars from this route.`
        : bestAlternateDate && bestAlternateDate.price < route.price
          ? `${bestAlternateDate.label} is ${route.price - bestAlternateDate.price} dollars lower from ${route.origin}.`
          : `${route.origin} already looks like the cleanest option in the current sample.`,
    alternateDates: comparison.alternateDates,
    alternateAirports: destination.routeOptions,
    cheaperAirportBy: Math.max(comparison.cheaperAirportBy, 0),
    cheaperDateBy: Math.max(comparison.cheaperDateBy, 0)
  };
}

export function collectDeals(airportPreference = datasetMeta.defaultAirport) {
  return destinations.map((destination) => buildDeal(destination, airportPreference));
}

export function filterDeals(
  deals,
  {
    budget = datasetMeta.budgetCeiling,
    period = "any",
    trip = "any"
  } = {}
) {
  return deals.filter((deal) => {
    const withinBudget = deal.route.price <= budget;
    const withinPeriod =
      period === "any" || deal.route.month === period || deal.route.season === period;
    const withinTrip = trip === "any" || deal.route.tripBand === trip;

    return withinBudget && withinPeriod && withinTrip;
  });
}

export function sortDeals(deals, sortMode = "cheapest") {
  const sortedDeals = [...deals];

  if (sortMode === "best-value") {
    return sortedDeals.sort(
      (left, right) => right.recommendation.savingsRatio - left.recommendation.savingsRatio
    );
  }

  if (sortMode === "soonest") {
    return sortedDeals.sort(
      (left, right) => new Date(left.route.depart).getTime() - new Date(right.route.depart).getTime()
    );
  }

  return sortedDeals.sort((left, right) => left.route.price - right.route.price);
}

export function getHomeHighlights() {
  const sanDeals = sortDeals(collectDeals("SAN"), "cheapest");
  const airportSavings = sanDeals
    .filter((deal) => deal.cheaperAirportBy > 0)
    .sort((left, right) => right.cheaperAirportBy - left.cheaperAirportBy)
    .slice(0, 3);

  return {
    lead: sanDeals[0],
    featured: sanDeals.slice(0, 4),
    airportSavings
  };
}
