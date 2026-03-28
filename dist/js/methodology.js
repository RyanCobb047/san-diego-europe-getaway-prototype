import { datasetMeta, destinations } from "./data.js";

document.querySelector("#methodology-freshness").textContent =
  `Snapshot refreshed ${datasetMeta.updatedLabel}. The timestamp is repeated in the interface to make the data limits visible.`;

document.querySelector("#coverage-summary").textContent =
  `${datasetMeta.coverageLabel}. The board is deliberately narrow: it compares selected Europe destinations with one nearby-airport fallback so the signal stays readable.`;

document.querySelector("#supported-destinations").innerHTML = destinations
  .map((destination) => `<span class="chip">${destination.city}</span>`)
  .join("");
