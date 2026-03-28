import { datasetMeta } from "./data.js";
import { getHomeHighlights } from "./logic.js";
import { renderDealCard } from "./render.js";
import { formatDateRange, formatMoney } from "./utils.js";

const leadRoot = document.querySelector("#hero-highlight");
const featuredRoot = document.querySelector("#featured-grid");
const freshnessRoot = document.querySelector("#home-freshness");
const coverageRoot = document.querySelector("#home-coverage");
const airportSavingsRoot = document.querySelector("#airport-savings");

const { lead, featured, airportSavings } = getHomeHighlights();

leadRoot.innerHTML = `
  <div class="lead-visual lead-visual--${lead.tone}">
    <p class="lead-visual__kicker">Lead route</p>
    <h2>${lead.city}</h2>
    <p class="lead-visual__price">${formatMoney(lead.route.price)} from ${lead.route.origin}</p>
    <p class="lead-visual__date">${formatDateRange(lead.route.depart, lead.route.return)} | ${lead.route.nights} nights</p>
    <p class="lead-visual__note">${lead.recommendation.summary}</p>
    <a class="button button--primary" href="./detail.html?id=${lead.id}&airport=${lead.route.origin}">Read the route brief</a>
  </div>
`;

featuredRoot.innerHTML = featured.map((deal) => renderDealCard(deal)).join("");
freshnessRoot.textContent = `Snapshot refreshed ${datasetMeta.updatedLabel}.`;
coverageRoot.textContent = datasetMeta.coverageLabel;

airportSavingsRoot.innerHTML = airportSavings
  .map(
    (deal) => `
      <div class="mini-list__item">
        <strong>${deal.city}</strong>
        <span>LAX shaves ${formatMoney(deal.cheaperAirportBy)} from the current SAN read.</span>
      </div>
    `
  )
  .join("");
