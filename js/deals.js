import { datasetMeta, periodOptions, sortOptions, tripBandOptions } from "./data.js";
import { collectDeals, filterDeals, sortDeals } from "./logic.js";
import { clamp } from "./utils.js";
import { renderDealCard } from "./render.js";

const state = {
  airport: "SAN",
  budget: datasetMeta.budgetCeiling,
  period: "any",
  trip: "any",
  sort: "cheapest"
};

const form = document.querySelector("#deals-form");
const airportSelect = document.querySelector("#airport-select");
const budgetRange = document.querySelector("#budget-range");
const budgetOutput = document.querySelector("#budget-output");
const periodSelect = document.querySelector("#period-select");
const tripSelect = document.querySelector("#trip-select");
const sortSelect = document.querySelector("#sort-select");
const resultCount = document.querySelector("#result-count");
const resultsGrid = document.querySelector("#results-grid");
const appliedFilters = document.querySelector("#applied-filters");
const emptyState = document.querySelector("#empty-state");
const dealsFreshness = document.querySelector("#deals-freshness");
const resetButton = document.querySelector("#reset-filters");
const emptyResetButton = document.querySelector("#empty-reset");

function setSelectOptions(select, options) {
  select.innerHTML = options
    .map((option) => `<option value="${option.value}">${option.label}</option>`)
    .join("");
}

function readQueryState() {
  const searchParams = new URLSearchParams(window.location.search);
  const airport = searchParams.get("airport");
  const budget = Number(searchParams.get("budget"));
  const period = searchParams.get("period");
  const trip = searchParams.get("trip");
  const sort = searchParams.get("sort");

  state.airport = airport ?? state.airport;
  state.budget =
    Number.isFinite(budget) && budget > 0
      ? clamp(budget, datasetMeta.budgetFloor, datasetMeta.budgetCeiling)
      : state.budget;
  state.period = period ?? state.period;
  state.trip = trip ?? state.trip;
  state.sort = sort ?? state.sort;
}

function syncControls() {
  airportSelect.value = state.airport;
  budgetRange.value = String(state.budget);
  budgetOutput.value = `USD ${state.budget}`;
  periodSelect.value = state.period;
  tripSelect.value = state.trip;
  sortSelect.value = state.sort;
}

function syncUrl() {
  const searchParams = new URLSearchParams();
  searchParams.set("airport", state.airport);
  searchParams.set("budget", String(state.budget));
  searchParams.set("period", state.period);
  searchParams.set("trip", state.trip);
  searchParams.set("sort", state.sort);
  window.history.replaceState({}, "", `${window.location.pathname}?${searchParams.toString()}`);
}

function renderAppliedFilters() {
  const labels = [];

  labels.push(state.airport === "BEST" ? "Best of SAN + LAX" : `${state.airport} only`);
  if (state.period !== "any") {
    labels.push(state.period);
  }
  if (state.trip !== "any") {
    labels.push(`${state.trip} nights`);
  }
  labels.push(`Under USD ${state.budget}`);

  appliedFilters.innerHTML = labels
    .map((label) => `<span class="chip">${label}</span>`)
    .join("");
}

function renderDeals() {
  const deals = collectDeals(state.airport);
  const filteredDeals = filterDeals(deals, state);
  const sortedDeals = sortDeals(filteredDeals, state.sort);

  budgetOutput.value = `USD ${state.budget}`;
  renderAppliedFilters();
  syncUrl();

  if (sortedDeals.length === 0) {
    resultsGrid.innerHTML = "";
    resultCount.textContent = "No routes match the current filter set.";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  resultCount.textContent = `${sortedDeals.length} route${sortedDeals.length === 1 ? "" : "s"} on the current board.`;
  resultsGrid.innerHTML = sortedDeals.map((deal) => renderDealCard(deal)).join("");
}

function resetState() {
  state.airport = "SAN";
  state.budget = datasetMeta.budgetCeiling;
  state.period = "any";
  state.trip = "any";
  state.sort = "cheapest";
  syncControls();
  renderDeals();
}

setSelectOptions(periodSelect, periodOptions);
setSelectOptions(tripSelect, tripBandOptions);
setSelectOptions(sortSelect, sortOptions);
readQueryState();
syncControls();

dealsFreshness.textContent = `Snapshot refreshed ${datasetMeta.updatedLabel}. Coverage remains limited to SAN + LAX and the 10 routes listed here.`;

form.addEventListener("input", () => {
  state.airport = airportSelect.value;
  state.budget = Number(budgetRange.value);
  state.period = periodSelect.value;
  state.trip = tripSelect.value;
  state.sort = sortSelect.value;
  renderDeals();
});

resetButton.addEventListener("click", resetState);
emptyResetButton.addEventListener("click", resetState);

renderDeals();
