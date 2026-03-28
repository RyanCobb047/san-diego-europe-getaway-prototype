import { datasetMeta } from "./data.js";
import { formatDateRange, formatMoney, formatPercent, slugifyLabel } from "./utils.js";

function renderComparisonNote(deal) {
  if (deal.cheaperAirportBy > 0) {
    const cheapestAirport = [...deal.alternateAirports].sort((left, right) => left.price - right.price)[0];
    return `${cheapestAirport.origin} is ${formatMoney(deal.cheaperAirportBy)} lower.`;
  }

  if (deal.cheaperDateBy > 0) {
    return `Another ${deal.route.origin} date window is ${formatMoney(deal.cheaperDateBy)} lower.`;
  }

  return `${deal.route.origin} already leads the current comparison set.`;
}

export function renderDealCard(deal) {
  const labelSlug = slugifyLabel(deal.recommendation.label);

  return `
    <article class="deal-card">
      <div class="deal-card__meta">
        <p class="eyebrow">${deal.eyebrow}</p>
        <span class="badge badge--${labelSlug}">${deal.recommendation.label}</span>
      </div>
      <h3 class="deal-card__title">
        <a href="./detail.html?id=${deal.id}&airport=${deal.route.origin}">${deal.city}, ${deal.country}</a>
      </h3>
      <p class="deal-card__price">${formatMoney(deal.route.price)}</p>
      <p class="deal-card__route">
        ${deal.route.origin} departure | ${formatDateRange(deal.route.depart, deal.route.return)} | ${deal.route.nights} nights
      </p>
      <p class="deal-card__deck">${deal.deck}</p>
      <dl class="deal-card__facts">
        <div>
          <dt>Routing</dt>
          <dd>${deal.route.routing}</dd>
        </div>
        <div>
          <dt>Below baseline</dt>
          <dd>${formatMoney(deal.recommendation.savingsAmount)} (${formatPercent(deal.recommendation.savingsRatio)})</dd>
        </div>
      </dl>
      <p class="deal-card__comparison">${renderComparisonNote(deal)}</p>
      <p class="deal-card__freshness">Updated ${datasetMeta.updatedLabel}</p>
    </article>
  `;
}
