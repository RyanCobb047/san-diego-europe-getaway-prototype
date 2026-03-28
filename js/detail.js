import { datasetMeta } from "./data.js";
import { buildDeal, getDestinationById } from "./logic.js";
import { formatDateRange, formatLongDate, formatMoney, formatPercent, slugifyLabel } from "./utils.js";

const detailRoot = document.querySelector("#detail-root");
const searchParams = new URLSearchParams(window.location.search);
const destinationId = searchParams.get("id");
const selectedAirport = searchParams.get("airport") ?? datasetMeta.defaultAirport;
const destination = destinationId ? getDestinationById(destinationId) : null;

function renderNotFound() {
  detailRoot.innerHTML = `
    <section class="empty-state empty-state--page">
      <p class="section-label">Route missing</p>
      <h1>That route is not in the current sample.</h1>
      <p>Return to the discovery board and choose one of the supported destinations.</p>
      <a class="button button--primary" href="./deals.html">Back to deals</a>
    </section>
  `;
}

if (!destination) {
  renderNotFound();
} else {
  const deal = buildDeal(destination, selectedAirport);
  const labelSlug = slugifyLabel(deal.recommendation.label);
  const sortedAirports = [...deal.alternateAirports].sort((left, right) => left.price - right.price);

  detailRoot.innerHTML = `
    <section class="detail-hero">
      <div class="detail-hero__copy">
        <p class="section-label">${deal.eyebrow}</p>
        <h1>${deal.city}, ${deal.country}</h1>
        <p class="detail-hero__dek">${deal.story}</p>
        <div class="chip-row">
          <span class="chip">Updated ${datasetMeta.updatedLabel}</span>
          <span class="chip">Coverage: SAN + LAX only</span>
          <span class="chip">Selected origin: ${deal.route.origin}</span>
        </div>
      </div>
      <div class="destination-plate destination-plate--${deal.tone}">
        <p class="destination-plate__kicker">${deal.bestFor}</p>
        <h2>${deal.city}</h2>
        <p>${deal.whyNow}</p>
      </div>
    </section>

    <section class="detail-grid">
      <article class="spotlight-card">
        <div class="spotlight-card__header">
          <p class="section-label">Current fare</p>
          <span class="badge badge--${labelSlug}">${deal.recommendation.label}</span>
        </div>
        <p class="spotlight-card__price">${formatMoney(deal.route.price)}</p>
        <p class="spotlight-card__route">
          ${deal.route.origin} departure | ${formatDateRange(deal.route.depart, deal.route.return)} | ${deal.route.nights} nights
        </p>
        <dl class="spotlight-card__facts">
          <div>
            <dt>Baseline</dt>
            <dd>${formatMoney(deal.route.baselinePrice)}</dd>
          </div>
          <div>
            <dt>Discount</dt>
            <dd>${formatMoney(deal.recommendation.savingsAmount)} (${formatPercent(deal.recommendation.savingsRatio)})</dd>
          </div>
          <div>
            <dt>Routing</dt>
            <dd>${deal.route.routing}</dd>
          </div>
          <div>
            <dt>Source class</dt>
            <dd>${deal.route.sourceLabel}</dd>
          </div>
        </dl>
        <p class="spotlight-card__note">${deal.recommendation.rationale}</p>
        <div class="button-row">
          <a class="button button--primary" href="./methodology.html#source-checklist">View source assumptions</a>
          <a class="button button--secondary" href="./deals.html?airport=${deal.route.origin}&budget=750&period=any&trip=any&sort=cheapest">Back to route board</a>
        </div>
      </article>

      <article class="detail-panel">
        <p class="section-label">Recommendation rationale</p>
        <h2>Why the label lands on ${deal.recommendation.label}</h2>
        <p>${deal.recommendation.summary}</p>
        <ul class="note-list">
          <li>${deal.comparisonSummary}</li>
          <li>Neighborhood fit: ${deal.neighborhood}</li>
          <li>Best fit: ${deal.bestFor}</li>
        </ul>
      </article>
    </section>

    <section class="detail-grid">
      <article class="detail-panel">
        <p class="section-label">Alternate dates</p>
        <h2>What happens if you slide the trip window?</h2>
        <table class="data-table">
          <thead>
            <tr>
              <th>Date window</th>
              <th>Trip length</th>
              <th>Fare</th>
            </tr>
          </thead>
          <tbody>
            ${deal.alternateDates
              .map(
                (dateWindow) => `
                  <tr>
                    <td>${dateWindow.label}</td>
                    <td>${Math.round(
                      (new Date(dateWindow.return).getTime() - new Date(dateWindow.depart).getTime()) / 86400000
                    )} nights</td>
                    <td>${formatMoney(dateWindow.price)}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </article>

      <article class="detail-panel">
        <p class="section-label">Nearby airports</p>
        <h2>SAN vs. LAX for this route</h2>
        <table class="data-table">
          <thead>
            <tr>
              <th>Origin</th>
              <th>Date window</th>
              <th>Fare</th>
            </tr>
          </thead>
          <tbody>
            ${sortedAirports
              .map(
                (airportRoute) => `
                  <tr>
                    <td>${airportRoute.origin}</td>
                    <td>${formatDateRange(airportRoute.depart, airportRoute.return)}</td>
                    <td>${formatMoney(airportRoute.price)}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </article>
    </section>

    <section class="detail-grid">
      <article class="detail-panel">
        <p class="section-label">Trip notes</p>
        <h2>What makes this destination fit a one-week getaway</h2>
        <p>${deal.deck}</p>
        <ul class="note-list">
          ${deal.practicalNotes.map((note) => `<li>${note}</li>`).join("")}
          <li>Selected departure date: ${formatLongDate(deal.route.depart)}</li>
          <li>Coverage disclaimer: curated sample itineraries only, not a comprehensive market scan.</li>
        </ul>
      </article>

      <article class="detail-panel">
        <p class="section-label">Trust note</p>
        <h2>Freshness and coverage disclosure</h2>
        <p>
          This route detail reflects the March 27, 2026 prototype snapshot. If you were shipping this publicly,
          you would still re-check the live fare before treating the number as available.
        </p>
        <ul class="note-list">
          <li>Freshness timestamp: ${datasetMeta.updatedLabel}</li>
          <li>Compared airports: SAN and LAX only</li>
          <li>No prediction claim: label is heuristic, not certainty</li>
        </ul>
      </article>
    </section>

    <footer class="site-footer">
      <p>Use the current fare as a decision aid, not as a promise that the same price will still be live later.</p>
    </footer>
  `;
}
