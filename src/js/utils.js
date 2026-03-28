export const moneyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const mediumDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric"
});

const longDate = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric"
});

export function formatMoney(value) {
  return moneyFormatter.format(value);
}

export function formatShortDate(dateString) {
  return mediumDate.format(new Date(dateString));
}

export function formatLongDate(dateString) {
  return longDate.format(new Date(dateString));
}

export function formatDateRange(depart, returnDate) {
  return `${formatShortDate(depart)} - ${formatShortDate(returnDate)}`;
}

export function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function slugifyLabel(label) {
  return label.toLowerCase().replace(/\s+/g, "-");
}
